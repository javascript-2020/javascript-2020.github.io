




        const ENDPOINT    = "https://127.0.0.1:8443/v1/chat/completions";
        
        const localHandlers   = {
        
              square_number   : ({n})=>{
                                                                                console.log(`%c[Tool] square_number(${n})`, "color: #00ff88");
                    return {result:n*n};
                    
              }
              
        };
        
        const tools   = [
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
        ];
        
                                                                                // Single streamed API turn that reassembles text + fragmented tool_calls
        async function streamTurn(messages,activeTools){
        
              const res   = await fetch(ENDPOINT,{
                    method    : "POST",
                    headers   : {"Content-Type":"application/json"},
                    body      : JSON.stringify({
                                      messages,
                                      tools             : activeTools,
                                      temperature       : 0.2,
                                      stream            : true,
                                      stream_options    : {include_usage:true}
                                })
              });
              
              const reader    = res.body.getReader();
              const decoder   = new TextDecoder("utf-8");
              
              let buffer      = "";
              let content     = "";
              let usage       = null;
                                                                                // Map of tool_call index -> assembled tool_call object
              const toolCallsMap    = new Map();
              
              while(true){
              
                    const {value,done}    = await reader.read();
                    if(done)break;
                    
                    buffer       += decoder.decode(value,{stream:true});
                    const lines   = buffer.split("\n");
                    buffer        = lines.pop();
                    
                    for(const line of lines){
                    
                          const trimmed   = line.trim();
                          if(!trimmed.startsWith("data: "))continue;
                          
                          const payload   = trimmed.slice(6);
                          if(payload==="[DONE]")break;
                          
                          const chunk   = JSON.parse(payload);
                          if(chunk.usage){
                                usage   = chunk.usage;
                                continue;
                          }
                          
                          const delta   = chunk.choices?.[0]?.delta;
                          if(!delta)continue;
                          
                                                                                // 1. Accumulate regular text tokens
                          if(delta.content){
                                content  += delta.content;
                          }
                          
                                                                                // 2. Reassemble fragmented tool_calls by index
                          if(delta.tool_calls){
                                for(const tc of delta.tool_calls){
                                
                                      const idx   = tc.index ?? 0;
                                      
                                      if(!toolCallsMap.has(idx)){
                                            toolCallsMap.set(idx,{
                                                  id          : tc.id || "",
                                                  type        : "function",
                                                  function    : {name:"",arguments:""}
                                            });
                                      }
                                      
                                      const entry   = toolCallsMap.get(idx);
                                      
                                      if(tc.id){
                                            entry.id    = tc.id;
                                      }
                                      if(tc.function?.name){
                                            entry.function.name  += tc.function.name;
                                      }
                                      if(tc.function?.arguments){
                                            entry.function.arguments   += tc.function.arguments;
                                      }
                                      
                                }//for
                          }
                          
                    }//for
                    
              }//while
              
              const tool_calls    = Array.from(toolCallsMap.values());
              const message       = {role:"assistant",content:content || null};
              
              if(tool_calls.length>0){
                    message.tool_calls    = tool_calls;
              }
              
              return { message, usage };
              
        }//streamTurn
        
        
                                                                                // Multi-step streaming tool loop
        async function runStreamingTool(userPrompt) {
        
              const messages    = [
                    {role:"system",content:"Use provided tools when asked to calculate."},
                    {role:"user",content:userPrompt}
              ];
              
              for (let step=1;step<=4;step++){
              
                    const {message,usage}    = await streamTurn(messages, tools);
                    console.log(`Step ${step} | Prompt: ${usage?.prompt_tokens} | Completion: ${usage?.completion_tokens}`);
                    
                    if(!message.tool_calls){
                          console.log(message.content);
                          return message.content;
                    }
                    
                    messages.push(message);
                    
                    for(const call of message.tool_calls){
                    
                          const args      = JSON.parse(call.function.arguments);
                          const result    = localHandlers[call.function.name](args);
                          messages.push({
                                role            : "tool",
                                tool_call_id    : call.id,
                                content         : JSON.stringify(result)
                          });
                          
                    }//for
                    
              }//for
              
        }//runStreamingTool
        
        await runStreamingTool("What is the square of 64?");