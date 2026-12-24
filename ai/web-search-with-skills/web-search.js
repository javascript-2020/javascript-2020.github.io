


                                                                                console.log('web-search.js');
                                                                                console.log();
                                                                                console.json=v=>console.log(JSON.stringify(v,null,4));
        var TAVILY_API_KEY    = '';
        
        var TOOLS   = [
        
              {
                    type        : 'function',
                    function    : {
                          name          : 'web_search',
                          description   : 'Search the web for URLs and short snippets.',
                          parameters    : {
                                type          : 'object',
                                properties    : {
                                      query         : {type:'string'},
                                      max_results   : {type:'integer',default:5},
                                },
                                required      : ['query'],
                          },
                    },
              },
              
              {
                    type        : 'function',
                    function    : {
                          name          : 'web_fetch',
                          description   : 'Extract markdown text from specific URLs.',
                          parameters    : {
                                type          : 'object',
                                properties    : {
                                      urls    : {type:'array',items:{type:'string'}},
                                },
                                required      : ['urls'],
                          },
                    },
              },
              
        ];
        
        
        
        
        // Local llama.cpp server:
        
        
        (async()=>{
        
              var baseUrl   = 'https://127.0.0.1:8443/v1/chat/completions';
              var query     = "What is the latest release version of Node.js today, and what changed in it?";
              var result    = await runAgent(query,{baseUrl});
              
              console.log(result.answer);
              console.log(result.sources);
              
        })();
        
        
        
        
        // Google AI (OpenAI-compatible endpoint):
        // await runAgent('...', { baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', apiKey: process.env.GEMINI_API_KEY, model: 'gemini-2.5-flash' });
        
        
        
        
        async function tavilyPost(path,body){
        
              var headers   = {
                      authorization     : `Bearer ${TAVILY_API_KEY}`,
                      'content-type'    : 'application/json',
              };
              var body    = JSON.stringify(body);
              
              var res     = await fetch(`https://api.tavily.com${path}`,{method:'post',headers,body});
              
              if(!res.ok){
                    throw new Error(`Tavily ${path} HTTP ${res.status}: ${await res.text()}`);
              }
              
              return res.json();
              
        }//tavilyPost
        
        
        async function runTool(call,sources){
        
              var args    = JSON.parse(call.function.arguments || '{}');
              
              if(call.function.name==='web_search'){
                                                                                console.log('web_search',args.query);
                    var data    = await tavilyPost('/search',{
                          query           : args.query,
                          max_results     : Math.min(Math.max(args.max_results ?? 5,1),8),
                          search_depth    : 'basic',
                    });
                                                                                console.json(data);
                    var results   = (data.results ?? []).map((r)=>{
                    
                          var id    = sources.get(r.url) ?? `S${sources.size+1}`;
                          sources.set(r.url,id);
                          return {id,title:r.title,url:r.url,snippet:(r.content ?? '').slice(0,800)};
                          
                    });
                    return JSON.stringify({ results });
                    
              }
              
              if(call.function.name==='web_fetch'){
                                                                                console.log('web_fetch',args.urls);
                    var data    = await tavilyPost('/extract',{
                          urls      : (args.urls ?? []).slice(0,4),
                          format    : 'markdown',
                    });
                    
                    var pages   = (data.results ?? []).map((r)=>{
                    
                          var id    = sources.get(r.url) ?? `S${sources.size+1}`;
                          sources.set(r.url,id);
                          return {id,url:r.url,text:(r.raw_content ?? r.content ?? '').slice(0,3500)};
                          
                    });
                    return JSON.stringify({pages,failed:data.failed_results ?? []});
              }
              
              return JSON.stringify({error:`Unknown tool: ${call.function.name}`});
              
        }//runTool
        
        
        
        
        async function runAgent(prompt,{baseUrl,apiKey,model,maxSteps=6}){
        
              var today   = new Date().toISOString().slice(0,10);
              var messages    = [
                    {role:'system',content:`Today is ${today}. Use web_search for current facts or anything after your training cutoff.`},
                    {role:'system',content:'Use web_search then web_fetch. Cite sources as [S1].'},
                    {role:'user',content:prompt},
              ];
              
              var sources     = new Map();
              
              for(var step=0;step<maxSteps;step++){
              
                    var headers   = {
                          'Content-Type': 'application/json',
                          ...(apiKey ? {Authorization:`Bearer ${apiKey}`} : {}),
                    };
                    var body    = JSON.stringify({model,messages,tools:TOOLS});
                    
                    
                    var res = await fetch(baseUrl,{method:'POST',headers,body});
                    
                    if(!res.ok){
                          throw new Error(`LLM HTTP ${res.status}: ${await res.text()}`);
                    }
                    
                    
                    var data    = await res.json();
                    var msg     = data.choices[0].message;
                    messages.push(msg);
                    
                    if(!msg.tool_calls?.length){
                          return {answer:msg.content ?? '',sources};
                    }
                    
                    for(var call of msg.tool_calls){
                    
                          var output;
                          
                          try{
                          
                                output    = await runTool(call,sources);
                                
                          }//try
                          
                          catch(err){
                          
                                output    = JSON.stringify({error:err.message});
                                
                          }//catch
                          
                          messages.push({role:'tool',tool_call_id:call.id,content:output});
                          
                    }//for
                    
              }//for
              
              
              return {answer:'Stopped at maxSteps.',sources};
              
              
        }//runAgent
        
        
        
        
        
        
        
        
        