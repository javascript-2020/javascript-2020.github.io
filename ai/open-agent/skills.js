

/*


What You'll See in the Console
Step 1: activeTools only has load_skill. Qwen3 sees "square of 73", matches math_precision from the directory list, and emits load_skill({ name: "math_precision" }).

Harness injection: Your JS loop injects skill.instructions inside the { role: "tool" } response and pushes square_number onto activeTools for Step 2.

Step 2: Now seeing both the skill rule and square_number in its schema, Qwen3 calls square_number({ n: 73 }).

Step 3: Your JS runs 73 * 73, sends 5329 back, and Qwen3 outputs the final reply.

(If you start llama-server with --jinja, llama-server handles the <tool_call> parsing and <tool_response> formatting automatically across every step.)


*/





const ENDPOINT = "https://127.0.0.1:8443/v1/chat/completions";

// 1. Your skill registry (instructions + optional domain tools)
const SKILLS = {
  math_precision: {
    description: "Use when asked to square numbers or perform exact integer math.",
    instructions: [
      "SKILL LOADED: math_precision",
      "Rule 1: Never compute squares mentally; always call `square_number`.",
      "Rule 2: Return the final answer clearly."
    ].join("\n"),
    tools: [
      {
        type: "function",
        function: {
          name: "square_number",
          description: "Returns the exact square of a number.",
          parameters: {
            type: "object",
            properties: { n: { type: "number" } },
            required: ["n"]
          }
        }
      }
    ],
    handlers: {
      square_number: ({ n }) => {
        console.log(`%c[Skill Tool] square_number(${n})`, "color: #00ff88");
        return { result: n * n };
      }
    }
  },
  
  code_reviewer: {
    description: "Use when asked to audit or review a JavaScript snippet.",
    instructions: [
      "SKILL LOADED: code_reviewer",
      "Check for: 1) mutating inputs, 2) missing edge-case guards, 3) uncaught errors.",
      "Format output as a short bullet list of concrete fixes."
    ].join("\n"),
    tools: [],
    handlers: {}
  }
};

// 2. Build the compact directory list for the system prompt
function buildSystemPrompt() {
  const index = Object.entries(SKILLS)
    .map(([name, s]) => `- ${name}: ${s.description}`)
    .join("\n");
    
  return [
    "You are a concise assistant.",
    "Before answering a task that matches an available skill, call `load_skill` first.",
    "Available skills:",
    index
  ].join("\n");
}

// 3. Base meta-tool so the model can request a skill on demand
const LOAD_SKILL_TOOL = {
  type: "function",
  function: {
    name: "load_skill",
    description: "Loads full instructions and tools for a skill by name.",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string", enum: Object.keys(SKILLS) }
      },
      required: ["name"]
    }
  }
};

// 4. Agent loop with dynamic tool expansion
async function runWithSkills(userPrompt) {
  const messages = [
    { role: "system", content: buildSystemPrompt() },
    { role: "user", content: userPrompt }
  ];
  
  // Start with ONLY `load_skill` in the tools array (minimal token overhead)
  const activeTools = [LOAD_SKILL_TOOL];
  const activeHandlers = {};
  
  for (let step = 1; step <= 5; step++) {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages,
        tools: activeTools,
        temperature: 0.2,
        stream: false
      })
    });
    
    const data = await res.json();
    const msg = data.choices[0].message;
    console.log(`Step ${step} | Prompt tokens: ${data.usage.prompt_tokens}`);
    
    // No tool calls -> model has finished answering
    if (!msg.tool_calls || msg.tool_calls.length === 0) {
      return msg.content;
    }
    
    messages.push(msg);
    
    for (const call of msg.tool_calls) {
      const fnName = call.function.name;
      const args = JSON.parse(call.function.arguments);
      let toolResult;
      
      if (fnName === "load_skill") {
        const skill = SKILLS[args.name];
        console.log(`%c[Harness] Loading skill: ${args.name}`, "color: #ffaa00");
        
        // Dynamically unlock that skill's tools and handlers for subsequent steps
        for (const t of skill.tools) {
          if (!activeTools.some(x => x.function.name === t.function.name)) {
            activeTools.push(t);
          }
        }
        Object.assign(activeHandlers, skill.handlers);
        
        // Return the skill's playbook text as the tool response
        toolResult = skill.instructions;
      } else if (activeHandlers[fnName]) {
        toolResult = JSON.stringify(activeHandlers[fnName](args));
      } else {
        toolResult = JSON.stringify({ error: `Unknown tool: ${fnName}` });
      }
      
      messages.push({
        role: "tool",
        tool_call_id: call.id,
        content: toolResult
      });
    }
  }
}

// Test 1: Triggers `math_precision` -> unlocks `square_number` -> executes -> answers
await runWithSkills("What is the square of 73?");

// Test 2: General chat -> skips `load_skill` completely, paying zero skill token cost
// await runWithSkills("Say hi in 3 words.");