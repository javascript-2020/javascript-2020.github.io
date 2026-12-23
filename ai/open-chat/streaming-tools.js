




        var ENDPOINT    = 'https://127.0.0.1:8443/v1/chat/completions';
        
        
        
        
        var localHandlers   = {
        
              square_number   : ({n})=>{
                                                                                console.log(`[ Tool ] square_number(${n})`);
                    return {result:n*n};
                    
              },
              read_file       : ({name})=>{
                                                                                console.log('[ read_file ]',name);
                    return 'hello world';
                    
              },
              list_files       : ()=>{
                                                                                console.log('[ list_files ]');
                    return ['test.txt'];
                    
              },
              
        };
        
        
        var tools   = [
              {
                    type: 'function',
                    function: {
                          name: 'square_number',
                          description: 'Returns the exact square of a number.',
                          parameters: {
                                type: 'object',
                                properties: { n: { type: 'number' } },
                                required: ['n']
                          }
                    }
              },
              {
                    type        : 'function',
                    function    : {
                          name          : 'read_file',
                          description   : 'read file contents',
                          parameters    : {
                                type          : 'object',
                                properties    : {name:{type:'string'}},
                                required      : ['name']
                          }
                    }
              },
              {
                    type        : 'function',
                    function    : {
                          name          : 'list_files',
                          description   : 'list file names available',
                          parameters    : {
                                type          : 'object',
                                properties    : {},
                                required      : []
                          }
                    }
              },
              
        ];
        
        
        
        var prompt    = 'wwrite a tool definition for : '+localHandlers.read_file;
                                                                                console.log(prompt);
        var msg       = await runStreamingTool(prompt);
                                                                                console.log(msg);
                                                                                
                                                                                
                                                                                
                                                                                // Multi-step streaming tool loop
        async function runStreamingTool(userPrompt){
        
              var messages    = [
                    {role:'system',content:'Use provided tools when asked to calculate.'},
                    {role:'user',content:userPrompt}
              ];
              
              for(var step=1;step<=4;step++){
              
                    var {message,usage}    = await streamTurn(messages,tools);
                                                                                console.log(`Step ${step} | Prompt: ${usage?.prompt_tokens} | Completion: ${usage?.completion_tokens}`);
                                                                                
                    if(!message.tool_calls){
                          return message.content;
                    }
                    
                    messages.push(message);
                    
                    for(var call of message.tool_calls){
                    
                          var args      = JSON.parse(call.function.arguments);
                          var result    = localHandlers[call.function.name](args);
                          messages.push({
                                role            : 'tool',
                                tool_call_id    : call.id,
                                content         : JSON.stringify(result)
                          });
                          
                    }//for
                    
              }//for
              
        }//runStreamingTool
        
        
        
        
                                                                                // Single streamed API turn that reassembles text + fragmented tool_calls
        async function streamTurn(messages,activeTools){
        
              var body    = JSON.stringify({
                    messages,
                    tools             : activeTools,
                    temperature       : 0.2,
                    stream            : true,
                    stream_options    : {include_usage:true}
              });
              var res             = await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body});
              
              var reader          = res.body.getReader();
              var decoder         = new TextDecoder('utf-8');
              
              var buffer          = '';
              var content         = '';
              var usage           = null;
                                                                                // Map of tool_call index -> assembled tool_call object
              var toolCallsMap    = new Map();
              
              
              while(true){
              
                    var {value,done}    = await reader.read();
                    if(done)break;
                    
                    buffer       += decoder.decode(value,{stream:true});
                    var lines     = buffer.split('\n');
                    buffer        = lines.pop();
                    
                    for(var line of lines){
                    
                          var trimmed   = line.trim();
                          if(!trimmed.startsWith('data: '))continue;
                          
                          var payload   = trimmed.slice(6);
                          if(payload==='[DONE]')break;
                          
                          var chunk   = JSON.parse(payload);
                          if(chunk.usage){
                                usage   = chunk.usage;
                                continue;
                          }
                          
                          var delta   = chunk.choices?.[0]?.delta;
                          if(!delta)continue;
                          
                                                                                // 1. Accumulate regular text tokens
                          if(delta.content){
                                content  += delta.content;
                          }
                          
                                                                                // 2. Reassemble fragmented tool_calls by index
                          if(delta.tool_calls){
                                for(var tc of delta.tool_calls){
                                
                                      var idx   = tc.index ?? 0;
                                      
                                      if(!toolCallsMap.has(idx)){
                                            toolCallsMap.set(idx,{
                                                  id          : tc.id || '',
                                                  type        : 'function',
                                                  function    : {name:'',arguments:''}
                                            });
                                      }
                                      
                                      var entry   = toolCallsMap.get(idx);
                                      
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
              
              
              var tool_calls    = Array.from(toolCallsMap.values());
              var message       = {role:'assistant',content:content || null};
              
              if(tool_calls.length>0){
                    message.tool_calls    = tool_calls;
              }
              
              
              return {message,usage};
              
        }//streamTurn
        
        
        
        
        
        
        
        
        
        
        