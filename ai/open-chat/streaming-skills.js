const SKILLS = {
  math_precision: {
    description: "Use when asked to square numbers or perform exact integer math.",
    instructions: "SKILL LOADED: Always call `square_number` instead of mental math.",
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
  }
};

const LOAD_SKILL_TOOL = {
  type: "function",
  function: {
    name: "load_skill",
    description: "Loads instructions and tools for a skill by name.",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string", enum: Object.keys(SKILLS) }
      },
      required: ["name"]
    }
  }
};

async function runStreamingSkills(userPrompt) {
  const skillIndex = Object.entries(SKILLS)
    .map(([name, s]) => `- ${name}: ${s.description}`)
    .join("\n");
    
  const messages = [
    {
      role: "system",
      content: `Call \`load_skill\` before answering tasks matching a skill.\nSkills:\n${skillIndex}`
    },
    { role: "user", content: userPrompt }
  ];
  
  // Step 1 starts with ONLY `load_skill`
  const activeTools = [LOAD_SKILL_TOOL];
  const activeHandlers = {};
  
  for (let step = 1; step <= 5; step++) {
    // Reuses streamTurn() from Example 1
    const { message, usage } = await streamTurn(messages, activeTools);
    console.log(`Step ${step} | Active tools: ${activeTools.length} | Prompt tokens: ${usage?.prompt_tokens}`);
    
    if (!message.tool_calls) {
      console.log(message.content);
      return message.content;
    }
    
    messages.push(message);
    
    for (const call of message.tool_calls) {
      const fnName = call.function.name;
      const args = JSON.parse(call.function.arguments);
      let output;
      
      if (fnName === "load_skill") {
        const skill = SKILLS[args.name];
        console.log(`%c[Skill Loaded] ${args.name}`, "color: #ffaa00");
        
        // Expand tools + handlers for Step 2+
        for (const t of skill.tools) {
          if (!activeTools.some(x => x.function.name === t.function.name)) {
            activeTools.push(t);
          }
        }
        Object.assign(activeHandlers, skill.handlers);
        output = skill.instructions;
      } else {
        output = JSON.stringify(activeHandlers[fnName](args));
      }
      
      messages.push({
        role: "tool",
        tool_call_id: call.id,
        content: output
      });
    }
  }
}

await runStreamingSkills("What is the square of 81?");