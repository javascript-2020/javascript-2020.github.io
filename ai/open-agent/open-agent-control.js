


/*




./build/bin/llama-server   -m ~/ai/models/Qwen3-4B-Instruct-2507-Q4_K_M.gguf
  -c 8182   -n 4096   -ngl 99   --temp 0.7 --top-p 0.8 --top-k 20   --log-verbosity 3
  --host 127.0.0.1   --port 8443   --ssl-cert-file ~/.config/llama.cpp/certs/cert.pem
  --ssl-key-file ~/.config/llama.cpp/certs/key.pem --jinja
  
sudo kill -9 986047

sudo ss -tulpn | grep :8443



*/
                                                                                console.clear();
                                                                                terminal_title('open-agent-control');
                                                                                console.log();
                                                                                console.json=(...args)=>args.forEach(v=>console.log(JSON.stringify(v,null,4)));
                                                                                
                                                                                
//console.log(process.env);
process.on('exit',()=>{
                                  console.log('on.exit');
      if(controller){
            controller.abort();
      }
      if(engine){
            engine.kill();
      }
      
});

        var host                = '127.0.0.1';
        var port                = 3020;
        
        var https               = require('node:https');
        var {text,json}         = require('node:stream/consumers');
        var cp                  = require('node:child_process');
        var fs                  = require('node:fs');
        
        //var wsmod               = require('wsmod.js');
        var {key,cert}          = require('server-cert.js');
        
        
        var engine;
        var controller;
        var signal;
        
        
        
        var server    = https.createServer({key,cert},request);
        server.on('error',err=>{
        
              console.error(err);
              
        });
        
        server.on('upgrade',(req,head,res)=>{
        });
        
        server.listen({host,port});
                                                                                console.log(`listening https://${host}:${port}/`);
                                                                                
                                                                                
        function request(req,res){
        
              if(cors(req,res))return;
                                                                                console.log(req.url);
              var f   = true;
              switch(req.url){
              
                case '/init'              : init(req,res);              break;
                
                case '/status'            : status(req,res);            break;
                case '/start'             : start(req,res);             break;
                case '/quit'              : quit(req,res);              break;
                
                case '/models'            : models(req,res);            break;
                
                case '/nvidia-smi'        : nvidia(req,res);            break;
                case '/free'              : free(req,res);              break;
                
                default                   : f=false;
                
              }//switch
              
              if(!f)notfound(req,res);
              
        }//request
        
        
  //:
  
  
        function cors(req,res){
        
              var hdrs   = {'access-control-allow-origin':'*'};
              for(key in hdrs)
                    res.setHeader(key,hdrs[key]);
                    
              if(req.method!='OPTIONS'){
                    return;
              }
              res.writeHead(200);
              res.end();
              
        }//cors
        
        
        function notfound(req,res){
        
              res.writeHead(404);
              res.end(req.url);
              
        }//notfound
        
        
        function badreq(req,res,error){
                                                                                request.log(400,req);
              res.writeHead(400);
              res.end(error);
              
        }//badreq
        
        
  //:
  
  
        function status(req,res){
        
              var status    = !!engine ? 'running' : 'stopped';
              res.end(status);
              
        }//status
        
        
        function quit(req,res){
        
              controller.abort();
              engine.kill();
              res.end('quit:ok');
              
        }//quit
        
        
        async function start(req,res){
        
              if(engine){
                                                                                badreq(req,res,'already running');
                    return;
              }
              
              var payload   = await json(req);
                                                                                console.log('payload',payload);
                                                                                
              var cmd       = payload.cmd;
              var args      = ['-m',payload.model];
              for(var key in payload.args){
              
                    args.push(key,payload.args[key]);
                    
              }//for
              
              
              res.writeHead(200);
              
              controller      = new AbortController();
              var {signal}    = controller;
              
              /*
              var cmd         = '/home/matt/ai/llama/llama.cpp/build/bin/llama-server';
              var args        = `
                    -m /home/matt/ai/models/Qwen3-4B-Instruct-2507-Q4_K_M.gguf -c 8182   -n 4096 -ngl 99 --temp 0.7 --top-p 0.8
                    --top-k 20   --log-verbosity 3 --host 127.0.0.1 --port 8443
                    --ssl-cert-file /home/matt/.config/llama.cpp/certs/cert.pem --ssl-key-file /home/matt/.config/llama.cpp/certs/key.pem
                    --jinja
              `;
              args    = args.split(' ').map(s=>s.trim()).filter(Boolean);
              */
                                                                                console.log(cmd);
                                                                                console.log(args);
              //res.write(cmd+'\n');
              //res.write(JSON.stringify(args,null,4)+'\n');
              
              
              engine         = cp.spawn(cmd,args,{signal});//,env:{ ...process.env}});    //,shell:true});
                                                                                console.log('process',process.pid);
                                                                                
              engine.on('error',err=>{
              
                    if(err.name=='AbortError')return;
                                                                                console.error(err);
                    res.write(`error: ${err.name} ${err.message}`);
                    
              });
              
              engine.stdout.on('data', (data) => {
                                                                                console.log(`stdout: ${data}`);
                    res.write(`stdout: ${data}`);
                    
              });
              
              engine.stderr.on('data', (data) => {
                                                                                console.error(`stderr: ${data}`);
                    res.write(`stderr: ${data}`);
                    
              });
              
              engine.on('exit', (code) => {
                                                                                console.log(`child process exited with code ${code}`);
                    res.end('engine exit');
                    controller      = null;
                    engine          = null;
                    
              });
              
              
        }//start
        
        
  //:
  
  
        async function models(req,res){
        
              var abs   = await text(req);
              
              var err;
              try{
              
                    var list    = fs.readdirSync(abs,{withFileTypes:true});
                    
              }//try
              catch(err2){
              
                    err   = err2;
                    
              }//catch
              if(err){
                    var error   = to_error(err,abs);
                                                                                badreq(req,res,error);
                    return {error};
              }
              
              if(!abs.endsWith('/')){
                    abs  += '/';
              }
              
              var files   = [];
              
              list.forEach(file=>{
              
                    if(file.name=='.' || file.name=='..'){
                          return;
                    }
                    
                    var {stat,err}    = stat_sync(abs+file.name);
                    if(err)return;
                    
                    if(stat.isFile()){
                          var o   = {
                                name    : file.name,
                                size    : stat.size,
                          };
                          files.push(o);
                    }
                    
              });
              
              var str   = JSON.stringify({files});
              res.end(str);
              
        }//models
        
        
        function stat_sync(fn){
        
              var err;
              try{
              
                    var stat    = fs.statSync(fn);
                    
              }//try
              catch(err2){
              
                    err   = err2;
                    
              }//catch
              if(err){
                    return {err};
              }
              return {stat};
              
        }//stat_sync
        
        
        
  //:
  
  
  
        function nvidia(){
        
              var cmd             = 'nvidia-smi';
              var args            = [];
              
              nvidia.controller   = new AbortController();
              var {signal}        = nvidia.controller;
              
              nvidia.process      = cp.spawn(cmd,args,{signal});
              
              
              nvidia.process.on('error',err=>{
              
                    if(err.name=='AbortError')return;
                                                                                console.error(err);
                    res.write(`error: ${err.name} ${err.message}`);
                    
              });
              
              nvidia.process.stdout.on('data',data=>{
              
                    res.write(`stdout: ${data}`);
                    
              });
              
              nvidia.process.stderr.on('data',data=>{
                                                                                console.error(`stderr: ${data}`);
                    res.write(`stderr: ${data}`);
                    
              });
              
              nvidia.process.on('exit',code=>{
                                                                                console.log(`child process exited with code ${code}`);
                    res.end('nvidia exit');
                    nvidia.controller   = null;
                    nvidia.process      = null;
                    
              });
              
        }//nvidia
        
        
        function free(){
        
              var cmd           = 'free';
              var args          = [];
              
              free.controller   = new AbortController();
              var {signal}      = free.controller;
              
              free.process      = cp.spawn(cmd,args,{signal});
              
              
              free.process.on('error',err=>{
              
                    if(err.name=='AbortError')return;
                                                                                console.error(err);
                    res.write(`error: ${err.name} ${err.message}`);
                    
              });
              
              free.process.stdout.on('data',data=>{
              
                    res.write(`stdout: ${data}`);
                    
              });
              
              free.process.stderr.on('data',data=>{
                                                                                console.error(`stderr: ${data}`);
                    res.write(`stderr: ${data}`);
                    
              });
              
              free.process.on('exit',code=>{
                                                                                console.log(`child process exited with code ${code}`);
                    res.end('free exit');
                    free.controller   = null;
                    free.process      = null;
                    
              });
              
        }//free
        
        
        
        
        
        
        
  //:
  
  
  
        function terminal_title(str){
                                                                                console.log(str);
              var esc   = String.fromCharCode(27);
              var c7    = String.fromCharCode(7);
              var cmd   = `${esc}]0;${str}${c7}`;
                                                                                process.stdout.write(cmd);
                                                                                
        }//terminal_title
        
        
        
        
        
        
        
        
        
        
        
        
        