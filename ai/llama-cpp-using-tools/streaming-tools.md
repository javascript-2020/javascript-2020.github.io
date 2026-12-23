# `streaming-tools.js` — Detailed Technical Breakdown

`streaming-tools.js` is a standalone, zero-dependency JavaScript script that implements a **multi-step agentic tool-calling loop over Server-Sent Events (SSE)** against an OpenAI-compatible `/v1/chat/completions` endpoint (such as a local `llama-server` proxy running over HTTPS on port `8443`).

Instead of waiting for the entire HTTP response to finish before inspecting whether the model wants to run a tool, it consumes the response stream chunk by chunk, reassembles both regular text tokens and fragmented `tool_calls`, executes any requested local JavaScript functions, appends the results to the conversation history, and loops until the model emits a final text answer (or hits the step limit).

---

## High-Level Architecture

The script is organized into four parts:

1. **Configuration & Endpoint:** Points `ENDPOINT` at `https://127.0.0.1:8443/v1/chat/completions`.
2. **Local Tool Registry (`localHandlers` + `tools`):** Pairs executable JavaScript functions with the JSON Schema definitions sent to the LLM.
3. **Orchestration Loop (`runStreamingTool`):** Manages the `messages` transcript, runs up to 4 turns, dispatches tool calls to `localHandlers`, and feeds outputs back as `role: 'tool'` messages.
4. **SSE Stream Parser (`streamTurn`):** Performs the raw `fetch` with `stream: true`, decodes UTF-8 chunks across arbitrary packet boundaries, parses `data: ` frames, and stitches fragmented `tool_calls` back together using an index-keyed `Map`.

---

## 1. Configuration & Tool Definitions

### Endpoint
```js
var ENDPOINT = '[https://127.0.0.1:8443/v1/chat/completions](https://127.0.0.1:8443/v1/chat/completions)';
```
Because it uses the standard OpenAI-compatible Chat Completions path, it works with local inference servers (`llama.cpp` behind a TLS proxy, vLLM, etc.) without any vendor SDK.

### `localHandlers` (Execution Layer)
A dictionary mapping tool names to synchronous JavaScript callbacks that receive a destructured arguments object:

| Tool Name | Input | Side Effect / Log | Return Value |
| :--- | :--- | :--- | :--- |
| `square_number` | `{ n }` | Logs `[ Tool ] square_number(n)` | `{ result: n * n }` |
| `read_file` | `{ name }` | Logs `[ read_file ] <name>` | `'hello world'` (mocked) |
| `list_files` | *(none)* | Logs `[ list_files ]` | `['test.txt']` (mocked) |

### `tools` (Schema Layer)
An array formatted according to the OpenAI function-calling schema (`type: 'function'`, `function: { name, description, parameters }`). Keeping `localHandlers` and `tools` separate ensures the model only sees structured metadata (name, description, JSON Schema parameters) and never directly executes code.

### Entry Point
```js
var prompt = 'write a tool definition for : ' + localHandlers.read_file;
console.log(prompt);
var msg = await runStreamingTool(prompt);
console.log(msg);
```
Because it concatenates `localHandlers.read_file` into a string, JavaScript coerces the function to its source code text and sends that to `runStreamingTool` as the user prompt.

---

## 2. The Multi-Step Loop (`runStreamingTool`)

`runStreamingTool(userPrompt)` drives the conversation state across turns:

1. **Initialize `messages`:**
   * `system`: `'Use provided tools when asked to calculate.'`
   * `user`: the passed `userPrompt`.
2. **Bounded loop (`step = 1` to `4`):**
   * Calls `await streamTurn(messages, tools)` and destructures `{ message, usage }`.
   * Logs token accounting for the turn: `Step <step> | Prompt: <prompt_tokens> | Completion: <completion_tokens>`.
3. **Exit condition:**
   * If `!message.tool_calls`, the model did not request any tools and has produced its final answer—return `message.content`.
4. **Tool execution & transcript update:**
   * Pushes the assistant `message` (which contains `tool_calls`) onto `messages`. This is required by the Chat Completions protocol so every subsequent `tool` message has a matching `tool_call_id` on the preceding assistant turn.
   * Loops through `message.tool_calls`:
     * Parses `call.function.arguments` from a JSON string into an object (`args`).
     * Invokes `localHandlers[call.function.name](args)`.
     * Appends `{ role: 'tool', tool_call_id: call.id, content: JSON.stringify(result) }` to `messages`.
   * Loops back to step 2 so the model sees the tool results and decides whether to call another tool or answer.

> **Edge case:** If all 4 steps emit `tool_calls` without a final text response, the function exits the loop and implicitly returns `undefined`.

---

## 3. Streaming & Reassembly (`streamTurn`)

When `stream: true` is enabled on `/v1/chat/completions`, the server returns a stream of Server-Sent Events (`text/event-stream`). Each line looks like `data: { ...json... }`, terminated by `data: [DONE]`.

### Request Payload
```js
{
  messages,
  tools: activeTools,
  temperature: 0.2,
  stream: true,
  stream_options: { include_usage: true }
}
```
Setting `stream_options: { include_usage: true }` instructs the server to emit a final chunk containing `chunk.usage` (`prompt_tokens`, `completion_tokens`) before closing the stream.

### Handling Chunk Boundaries Safely
Network packets do not align with SSE line breaks. `streamTurn` handles this with the standard `ReadableStream` line-buffer pattern:

1. Reads raw `Uint8Array` chunks via `res.body.getReader()`.
2. Decodes them with `TextDecoder('utf-8')` using `{ stream: true }` so multi-byte UTF-8 characters split across packets are not corrupted.
3. Appends to `buffer`, splits on `'\n'`, and pops the trailing incomplete fragment back into `buffer` via `buffer = lines.pop()`.
4. Ignores any line that does not start with `'data: '`, strips the 6-character prefix, and stops on `'[DONE]'`.

### Reassembling Text and Fragmented `tool_calls`
Each parsed `chunk` is handled in three ways:

* **Usage chunk:** If `chunk.usage` is present, it is stored in `usage` and the loop continues.
* **Regular text (`delta.content`):** Appended directly to `content`.
* **Tool calls (`delta.tool_calls`):** Unlike plain text, streamed tool calls arrive in pieces—first the `id` and `function.name`, followed by many small fragments of `function.arguments` (sometimes a single token at a time).
  * Each fragment carries an `index` (defaulting to `0`).
  * `toolCallsMap` maps `index` → `{ id, type: 'function', function: { name, arguments } }`.
  * When a new `index` is seen, a blank entry is initialized.
  * Subsequent chunks concatenate onto `entry.function.name` and `entry.function.arguments`, and overwrite `entry.id` when present.

### Constructing the Normalized Assistant Message
After the stream ends:

```js
var tool_calls = Array.from(toolCallsMap.values());
var message = { role: 'assistant', content: content || null };

if (tool_calls.length > 0) {
  message.tool_calls = tool_calls;
}
return { message, usage };
```
Setting `content: content || null` and omitting `tool_calls` when empty produces a clean OpenAI-compatible assistant message object that can be pushed straight back into `messages` for the next turn.

---

## End-to-End Execution Flow

```text
runStreamingTool(prompt)
  └─ for step 1..4:
       ├─ streamTurn(messages, tools)
       │    ├─ POST /v1/chat/completions (stream: true)
       │    ├─ Read Uint8Array chunks -> UTF-8 decode -> line buffer
       │    ├─ Parse "data: {json}" frames until "[DONE]"
       │    ├─ Accumulate delta.content + reassemble delta.tool_calls by index
       │    └─ Return { message, usage }
       ├─ Log token usage
       ├─ If no message.tool_calls -> return message.content
       ├─ Push assistant message (with tool_calls) to messages
       └─ For each call: JSON.parse(arguments) -> localHandlers[name](args) -> push role:'tool'
```

---

## Notable Characteristics & Gotchas

* **No `try/catch` around `JSON.parse` or `localHandlers`:** If the model emits malformed JSON in `arguments`, hallucinates an unknown tool name, or if a handler throws, the entire script rejects instead of returning an error string to the model so it can self-correct.
* **No HTTP status check (`res.ok`):** If the server returns a `4xx`/`5xx` JSON error body, `res.body.getReader()` will simply find no `data: ` lines and return an empty assistant message.
* **Synchronous handlers only:** `localHandlers[call.function.name](args)` is not `await`ed; adding async I/O tools (like real `fetch` web search or `fs.promises.readFile`) requires changing that call to `await`.
* **System prompt phrasing:** The system prompt currently says `'Use provided tools when asked to calculate.'`, which biases the model toward `square_number` and does not explicitly mention `read_file` or `list_files`.
* **Missing fallback return:** If all 4 steps trigger tool calls, `runStreamingTool` returns `undefined`.
* **Nested `break` on `[DONE]`:** The `if (payload === '[DONE]') break;` statement exits the inner `for (var line of lines)` loop, relying on the server closing the HTTP stream (`done === true`) to exit the outer `while (true)` loop.