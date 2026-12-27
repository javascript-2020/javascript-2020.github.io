


/*



*/


        var host                = '127.0.0.1';
        var port                = 3011;
        
        var https               = require('node:https');
        var {text,json}         = require('node:stream/consumers');
        var cp                  = require('node:child_process');
        
        //var wsmod               = require('wsmod.js');
        var {key,cert}          = require('server-cert.js');
        
        
        var process;
        var controller;
        var signal;
        
        
        
        var server    = https.createServer({key,cert},request);
        server.on('error',err=>{
        
              console.error(err);
              
        });
        
        server.on('upgrade',(req,head,res)=>{
        });
        
        server.listen({host,port});
        
        
        
        function request(req,res){
        
              if(cors(req,res))return;
              
              switch(req.url){
              
                case '/init'              : init(req,res);              break;
                
                case '/status'            : status(req,res);            break;
                case '/start'             : start(req,res);             break;
                case '/quit'              : quit(req,res);              break;
                
                case '/nvidia-smi'        : nvidia_smi(req,res);        break;
                case 'free'               : free(req,res);              break;
                
              }//switch
              
              notfound(req,res);
              
        }//request
        
        
        function cors(req,res){
        
              if(req.method!='OPTIONS'){
                    return;
              }
              res.writeHead(200);
              res.end();
              
        }//cors
        
        
        function status(){
        }//status
        
        
        function quit(req,res){
        
              controller.abort();
              process.kill();
              
        }//quit
        
        
        async function start(req,res){
        
/*

./build/bin/llama-server   -m ~/ai/models/Qwen3-4B-Instruct-2507-Q4_K_M.gguf
  -c 8182   -n 4096   -ngl 99   --temp 0.7 --top-p 0.8 --top-k 20   --log-verbosity 3
  --host 127.0.0.1   --port 8443   --ssl-cert-file ~/.config/llama.cpp/certs/cert.pem
  --ssl-key-file ~/.config/llama.cpp/certs/key.pem --jinja
  
*/
              var data    = await json(req);
              res.writeHead(200);
              
              
              controller      = new AbortController();
              var {signal}    = controller;
              
              var cmd         = '~/ai/llama/llama.cpp/build/bin/llama-server';
              var args        = `
                    -m ~/ai/models/Qwen3-4B-Instruct-2507-Q4_K_M.gguf -c 8182   -n 4096 -ngl 99 --temp 0.7 --top-p 0.8
                    --top-k 20   --log-verbosity 3 --host 127.0.0.1 --port 8443
                    --ssl-cert-file ~/.config/llama.cpp/certs/cert.pem --ssl-key-file ~/.config/llama.cpp/certs/key.pem
                    --jinja
              `;
              args    = args.split(' ').filter(Boolean).map(s=>s.trim());
              
              process         = cp.spawn(cmd,args,{signal});
              
              
              process.on('error',err=>{
                                                                                console.error(err);
                    res.write(`error: ${err.name} ${err.message}`);
                    
              });
              
              process.stdout.on('data', (data) => {
                                                                                console.log(`stdout: ${data}`);
                    res.write(`stdout: ${data}`);
                    
              });
              
              process.stderr.on('data', (data) => {
                                                                                console.error(`stderr: ${data}`);
                    res.write(`stderr: ${data}`);
                    
              });
              
              process.on('exit', (code) => {
                                                                                console.log(`child process exited with code ${code}`);
                    res.end();
                    
              });
              
              
        }//start
        
        
        
        