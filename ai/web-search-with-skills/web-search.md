# `web-search.js` — Detailed Technical Breakdown

`web-search.js` is a zero-dependency JavaScript agent harness that connects an OpenAI-compatible Chat Completions endpoint (targeted at a local `llama.cpp` TLS proxy, with a commented example for Google AI's OpenAI-compatible Gemini endpoint) to the **Tavily REST API** for web search (`web_search`) and page extraction (`web_fetch`).

Unlike `streaming-tools.js`, this harness uses **non-streaming** JSON requests/responses and tracks discovered URLs in a `Map` so tool outputs can be tagged with source IDs (`S1`, `S2`, ...) for `[S1]`-style citations.

---

## High-Level Architecture

The file is structured into five parts:

1. **Credentials & Tool Schemas (`TAVILY_API_KEY`, `TOOLS`):** Declares `web_search` and `web_fetch` in OpenAI function-calling format.
2. **Entry Point (IIFE):** Runs `runAgent` against a local endpoint for a current Node.js release question and logs `answer` and `sources`.
3. **Tavily HTTP Client (`tavilyPost`):** Sends authenticated `POST` requests to `https://api.tavily.com` using `fetch`.
4. **Tool Dispatcher (`runTool`):** Parses tool arguments, calls Tavily's `/search` or `/extract` endpoints, registers URLs in `sources`, and bounds returned text lengths.
5. **Agentic Loop (`runAgent`):** Injects current-date and citation system prompts, loops up to `maxSteps` (default `6`), executes requested `tool_calls`, isolates tool errors as `role: 'tool'` messages, and returns `{ answer, sources }`.

---

## 1. Configuration, Tool Schemas & Entry Point

### API Key & Tool Definitions
* `TAVILY_API_KEY` is declared as an empty string (`''`) at the top of the file, so requests to Tavily will fail with `401`/auth errors until populated (or read from `process.env`).
* `TOOLS` exposes two functions:
  * `web_search`: `{ query: string, max_results?: integer (default 5) }`, requiring `query`.
  * `web_fetch`: `{ urls: string[] }`, requiring `urls`.

### Entry Point
```js
(async () => {
  var baseUrl = '[https://127.0.0.1:8443/v1/chat/completions](https://127.0.0.1:8443/v1/chat/completions)';
  var query = "What is the latest release version of Node.js today, and what changed in it?";
  var result = await runAgent(query, { baseUrl });
  console.log(result.answer);
  console.log(result.sources);
})();
```
* Notice the **endpoint shape mismatch** with the earlier harness advice: `baseUrl` here already includes `/v1/chat/completions`, and `runAgent` posts directly to `baseUrl` without appending `/chat/completions`.
* No `model` or `apiKey` is passed in the IIFE, relying on the server to accept an unauthenticated request and pick a default model.
* A commented snippet shows how to swap to Google AI's OpenAI-compatible endpoint (`https://generativelanguage.googleapis.com/v1beta/openai` with `apiKey` and `model: 'gemini-2.5-flash'`).

---

## 2. Tavily REST Client (`tavilyPost`)

`tavilyPost(path, body)` wraps `fetch` against `https://api.tavily.com${path}`:

* Sets `authorization: Bearer ${TAVILY_API_KEY}` and `'content-type': 'application/json'`.
* Serializes `body` with `JSON.stringify(body)`.
* Throws `new Error(\`Tavily ${path} HTTP ${res.status}: ${await res.text()}\`)` on non-2xx responses.
* Returns `res.json()`.

---

## 3. Tool Execution & Source Registry (`runTool`)

`runTool(call, sources)` parses `call.function.arguments || '{}'` and dispatches by `call.function.name`:

| Tool | Tavily Endpoint | Request Normalization | Source Registration & Output Cap |
| :--- | :--- | :--- | :--- |
| `web_search` | `POST /search` | Clamps `max_results` to `[1, 8]` (default `5`), `search_depth: 'basic'` | Assigns `S<n>` per URL in `sources`; returns `{ id, title, url, snippet }` with `snippet` capped at `800` chars |
| `web_fetch` | `POST /extract` | Slices `urls` to at most `4`, `format: 'markdown'` | Assigns `S<n>` per URL in `sources`; returns `{ pages, failed }` with `text` capped at `3500` chars (`raw_content ?? content`) |
| *(anything else)* | *(none)* | *(none)* | Returns JSON `{ error: "Unknown tool: <name>" }` |

### Source ID Behavior
`var id = sources.get(r.url) ?? \`S${sources.size + 1}\`; sources.set(r.url, id);`
* Reuses an existing `S<n>` if the URL was already registered.
* Note that `sources.set(r.url, id)` is called unconditionally even when `r.url` already exists (a no-op on `Map`), and `web_fetch` does not upgrade a previously stored short snippet with full extracted text in `sources` (only in the returned `pages` payload).

---

## 4. Agentic Loop (`runAgent`)

1. **Prompt construction:**
   * Computes `today` in `YYYY-MM-DD` UTC (`new Date().toISOString().slice(0, 10)`).
   * Prepends **two** `system` messages (current date + freshness rule, and `web_search` → `web_fetch` + `[S1]` citation rule) followed by the `user` prompt.
2. **Turn loop (`step = 0` to `maxSteps - 1`):**
   * Sends `POST` to `baseUrl` with `{ model, messages, tools: TOOLS }` and optional `Authorization: Bearer ${apiKey}`.
   * Throws on non-OK HTTP status.
   * Reads `data.choices[0].message` and pushes it onto `messages`.
   * If `!msg.tool_calls?.length`, returns `{ answer: msg.content ?? '', sources }`.
3. **Tool batch & error isolation:**
   * Iterates sequentially over `msg.tool_calls`.
   * Wraps `runTool(call, sources)` in `try/catch` so failures become `{ error: err.message }` rather than aborting the run.
   * Appends `{ role: 'tool', tool_call_id: call.id, content: output }`.
4. **Max-step fallback:** Returns `{ answer: 'Stopped at maxSteps.', sources }` if the loop exhausts `maxSteps`.

---

## End-to-End Execution Flow

```text
runAgent(prompt, { baseUrl, apiKey, model, maxSteps=6 })
  ├─ Init messages (2x system with UTC date/rules + user) & sources Map
  └─ for step 0..maxSteps-1:
       ├─ POST baseUrl { model, messages, tools: TOOLS }
       ├─ Push assistant message to messages
       ├─ If no msg.tool_calls -> return { answer, sources }
       └─ For each call in msg.tool_calls:
            ├─ try runTool(call, sources) -> POST [api.tavily.com/(search](https://api.tavily.com/(search)|extract)
            ├─ catch -> JSON { error }
            └─ Push { role:'tool', tool_call_id, content }
```

---

## Bugs & Gotchas in This Draft

* **Base URL inconsistency with Gemini example:** `runAgent` posts directly to `baseUrl`, so the commented Gemini base URL (`.../v1beta/openai`) would need `/chat/completions` appended if used as-is with this `runAgent`.
* **No query/URL deduplication or SSRF/injection guards:** Repeated identical searches still spend Tavily credits, and fetched markdown is inserted directly into tool messages without sanitization.
 


