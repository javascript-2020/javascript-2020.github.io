





                                                                                console.log('web-search.js');
                                                                                console.log();
                                                                                console.json=v=>console.log(JSON.stringify(v,null,4));
                                                                                console.map=v=>console.log(JSON.stringify(Object.fromEntries(v),null,4));
                                                                                
        var TAVILY_API_KEY    = '';
        
        
        
        var SKILLS    = {
        
              'web-research'    : `1. Search broad, then fetch primary URLs.\n2. Cross-check dates.\n3. Cite every claim as [S#].`,
              
        }//skills
        
        console.log(SKILLS['web-research']);
        
        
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
              
              {
                    type        : 'function',
                    function    : {
                          name          : 'load_skill',
                          description   : 'Load instructions for a specialized workflow.',
                          parameters    : {
                                type          : 'object',
                                properties    : {
                                      name    : {
                                            type    : "string",
                                            enum    : Object.keys(SKILLS)
                                      }
                                },
                                required      : ['name']
                          }
                    }
              },
              
        ]//tools
        
        
        var FN    = {};
        
        
        
                                                                                // Local llama.cpp server:
        var baseUrl   = 'https://127.0.0.1:8443/v1/chat/completions';
        
        
        // Google AI (OpenAI-compatible endpoint):
        // await runAgent('...', { baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', apiKey: process.env.GEMINI_API_KEY, model: 'gemini-2.5-flash' });
        
        
        
        
  //:
  
  
        setTimeout(start,50);
        
        
        async function start(){
        
        
return;

              var system    = `
              
                    Today is ${today}.
                    
                    Available skills (call load_skill before following a workflow):
                    - web-research: Multi-hop verification, source comparison, and strict [S#] citations.
                    
                    Use web_search for current facts or anything after your training cutoff.
                    Use web_search then web_fetch. Cite sources as [S1].
                    
              `;
              
              
              var prompt              = "What is the latest release version of Node.js today, and what changed in it?";
              
              
              var result              = await runAgent(prompt,{baseUrl});
              var {answer,sources}    = result;
              
                                                                                console.log(answer);
                                                                                console.map(sources);
                                                                                
                                                                                
        }//start
        
        
        
        
        
        
  //:
  
  
        async function runAgent(prompt,{baseUrl,apiKey,model,maxSteps=6}){
        
              var today   = new Date().toISOString().slice(0,10);
              var messages    = [
                    {role:'system',content:system},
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
        
        
        async function runTool(call,sources){
        
              var args    = JSON.parse(call.function.arguments || '{}');
              
              
              if(call.function.name==='web_search'){
              
                    var query           = args.query;
                    var max_results     = Math.min(Math.max(args.max_results ?? 5,1),8);
                    var search_depth    = 'basic';
                    
                    var result          = await FN.web_search(query,max_results,search_depth,sources);
                    return result;
                    
              }//web_search
              
              
              if(call.function.name==='web_fetch'){
              
                    var urls      = (args.urls ?? []).slice(0,4);
                    var format    = 'markdown';
                    
                    var result    = await FN.web_fetch(urls,format);
                    return result;
                    
              }//web_fetch
              
              
              if(call.function.name==='load_skill'){
              
                    var name      = args.name;
                    
                    var result    = await FN.load_skill(name);
                    return result;
                    
              }//load_skill
              
              
              return JSON.stringify({error:`Unknown tool: ${call.function.name}`});
              
              
        }//runTool
        
        
  //:
  
  
        async function tavilyPost(path,body){
        
              var headers   = {
                      'authorization'   : `Bearer ${TAVILY_API_KEY}`,
                      'content-type'    : 'application/json',
              };
              var body    = JSON.stringify(body);
              
              var res     = await fetch(`https://api.tavily.com${path}`,{method:'post',headers,body});
              
              if(!res.ok){
                    throw new Error(`Tavily ${path} HTTP ${res.status}: ${await res.text()}`);
              }
              
              return res.json();
              
        }//tavilyPost
        
        
  //:
  
  
        FN.web_search   = async function(query,max_results,search_depth,sources){
                                                                                console.log('web_search',query);
                                                                                
              var data    = await tavilyPost('/search',{query,max_results,search_depth});
                                                                                console.json(data);
                                                                                
              var results   = data.results||[];
              results       = results.map(r=>{
              
                    var {url,title,content}   = r;
                    var snippet               = (content||'').slice(0,800);
                    
                    var id    = sources.get(url) ?? `S${sources.size+1}`;
                    sources.set(url,id);
                    
                    return {id,title,url,snippet};
                    
              });
              
              var str   = JSON.stringify({results});
              return str;
              
        }//web_search
        
        
        FN.web_fetch    = async function(urls,format){
                                                                                console.log('web_fetch');
                                                                                
              var data    = await tavilyPost('/extract',{urls,format});
                                                                                console.json(data);
                                                                                
              var pages   = (data.results ?? []).map((r)=>{
              
                    var id    = sources.get(r.url) ?? `S${sources.size+1}`;
                    sources.set(r.url,id);
                    return {id,url:r.url,text:(r.raw_content ?? r.content ?? '').slice(0,3500)};
                    
              });
              return JSON.stringify({pages,failed:data.failed_results ?? []});
              
        }//web_fetch
        
        
        FN.load_skill   = function(skill){
                                                                                console.log('load_skill',skill);
            var instructions    = SKILLS[skill] ?? 'Unknown skill';
            
            var str             = JSON.stringify({skill,instructions});
            return str;
            
        }//load_skill
        
        
        
  //:
  
  
        var log   = {};
        
        log.json    = v=>console.log(JSON.stringify(v,null,4));
        
        
        log.sources   = function(){
                                                                                console.log('--   sources   --');
                                                                                console.log();
        }//sources
        
        
        
        
        
        
        
        
        
        
        