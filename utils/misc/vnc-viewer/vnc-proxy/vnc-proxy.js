



        var fs                  = require('fs');
        var path                = require('path');
        var https               = require('https');
        var net                 = require('net');
        var {WebSocketServer}   = require('ws');
        
        
        
        var transferDir   = path.join(__dirname,'transfers');
        fs.mkdirSync(transferDir,{recursive:true});
        
        var cert      = fs.readFileSync('cert.pem');
        var key       = fs.readFileSync('key.pem');
        
        var server    = https.createServer({cert,key},request);
        
        
        
        function request(req, res){
        
              if(req.method=='GET' && req.url=='/files-list'){
                    var files   = fs.readdirSync(transferDir);
                    var txt     = JSON.stringify(files);
                    res.write(txt);
                    return;
              }
              if(req.method==='GET' && req.url==='/files'){
                    var files   = fs.readdirSync(transferDir);
                    var links   = files.map((f) => `<li><a href="/download/${encodeURIComponent(f)}">${f}</a></li>`).join('');
                    
                    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
                    res.end(`
                          <h3>Laptop File Transfer</h3>
                          <form method="POST" action="/upload" enctype="application/octet-stream">
                                <input type="file" id="picker" />
                                <button type="button" onclick="sendFile()">Upload to Laptop</button>
                          </form>
                          <h4>Files on Laptop (./transfers)</h4>
                          <ul>${links || '<li>No files yet</li>'}</ul>
                          <script>
                          
                                async function sendFile() {
                                
                                      var file    = document.getElementById('picker').files[0];
                                      if(!file)return alert('Pick a file first');
                                      var resp    = await fetch('/upload',{method:'POST',headers:{'x-filename':file.name},body:file});
                                      alert(resp.ok ? 'Uploaded!' : 'Upload failed');
                                      location.reload();
                                      
                                }//sendFile
                                
                          </script>
                    `);
                    return;
              }
              
              if(req.method==='POST' && req.url==='/upload'){
                    var rawName   = path.basename(req.headers['x-filename'] || `upload-${Date.now()}.bin`);
                    var dest      = path.join(transferDir, rawName);
                    var out       = fs.createWriteStream(dest);
                    req.pipe(out);
                    out.on('finish',()=>{
                    
                          res.writeHead(200,{'Content-Type':'text/plain'});
                          res.end('OK');
                          
                    });
                    return;
              }
              
              if(req.method==='GET' && req.url.startsWith('/download/')){
                    var name        = path.basename(decodeURIComponent(req.url.replace('/download/','')));
                    var filePath    = path.join(transferDir,name);
                    
                    if(fs.existsSync(filePath) && fs.statSync(filePath).isFile()){
                          res.writeHead(200,{'Content-Disposition':`attachment; filename="${name}"`});
                          fs.createReadStream(filePath).pipe(res);
                          return;
                    }
              }
              
              res.writeHead(404);
              res.end('Not found');
              
        }//request
        
        
        var wss = new WebSocketServer({server});
        
        wss.on('connection',ws=>{
        
                                                                                console.log('noVNC WSS client connected');
              var vncSocket   = net.connect(5900,'127.0.0.1');
              
              ws.on('message',data=>{
              
                    if(vncSocket.writable)vncSocket.write(data);
                    
              });
              
              vncSocket.on('data',chunk=>{
              
                    if(ws.readyState===ws.OPEN)ws.send(chunk,{binary:true});
                    
              });
              
              ws.on('close',()=>vncSocket.destroy());
              vncSocket.on('close',()=>ws.close());
              vncSocket.on('error',err=>{
                                                                                console.error('VNC TCP error:', err.message);
                    ws.close();
                    
              });
              
        });
        
        server.listen(6080,'0.0.0.0',()=>{
                                                                                console.log('WSS + File proxy listening on https://0.0.0.0:6080');
        });
        
        
        
        
        
        
        
        
        