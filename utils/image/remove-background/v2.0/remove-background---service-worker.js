

/*


  https://ext-code.com/utils/image/remove-background/
  
  
       var {zip}               = await import('https://cdn.jsdelivr.net/gh/javascript-2020/libs/js/io/tiny-unzip/tiny-unzip.m.js');
       
       
                    jszip   = (await import('https://cdn.jsdelivr.net/npm/jszip/+esm')).default;
                    jszip   = jszip.default;
                    
                    
*/




                                                                                console.log('remove-background---service-worker.js','v2.0.4');
                                                                                console.log();
                                                                                
                                                                                
        var asset_url     = 'https://ext-code.com/utils/image/remove-background/imgly/';
        
        var urls          = {};
        urls.jsdelivr     = 'https://cdn.jsdelivr.net/gh/javascript-2020/storage@main/imgly/1.5.5/';
        urls.github       = 'https://raw.githubusercontent.com/javascript-2020/storage/main/imgly/1.5.5/';
        
        
        self.addEventListener('install',event=>event.waitUntil(install));
        
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

        self.addEventListener('fetch',event=>{
        
              var {request}   = event;
              var url         = request.url;
                                                                                console.log('[ sw ] fetch',request.url);
              if(!request.url.startsWith(asset_url))return;
              event.respondWith(cache(request,url,event));
              
        });
        
        
        
        
        //var files       = ["064e16ef5bd663f4c8b2d2531c018973282906db2b80c9995731340b84d28a47","085ff37b1bd552c861cce6ac9f8df2efbdd5c6756c83925570ac429429e67d9d","0a2415f50fe3072be594f7c4c66787f9465efed8dae6010b02f8575ea36bf81b","0aeaf1375d3fb1d52b664c8732db566b5eac418b522da85695fdb0b4273e2f52","0bf2586e39af70a1af544c1c64082c94bcdcedcae4c0b6af435cb3eba27317f2","0c1abd569a55ac843f4e5df23ad51a4779b54866e5a1c3ce848f318be6cbc431","0db78d66131c248c23d9d38d3cf8768f42241ef6c42d1c9455c914d347b1098d","0f2d9dc6abc71fb5022921f7a47c7252d749661f7aba9792e2917b8fba3a8d9f","12086412521285f855c2921ae13d3370ab243c9a250ebe340430075780f4624b","1281ba71469328f09e1981c86c547b843e73c579925585139d0a6f85edf44487","1570e009bf5b5cf282eb113e18f46b5c0c4624ab7daa11930ecdb2b700400c2f","1d20c98bd16f6bbbf2bdc57226481c94b1a1063db7dcf7d80f2dad3482a4c8fe","26a663c5a768f39155009f52e0f66815f36983ae275eec676365f7d09ef97edd","2a9f2f43b3c0b04201eebe1106da3d6871c1ea2c1eb9e55ee6b697a3f4708e2b","2b31a8e2868ab1c8ca4d43e392765153415bf794af35237d49004ef44238444b","346dc831419c1b3b6f810222843d404e0c2dc6ae6db05338da5da7a437722009","36608de0355a4006027f536874cb21139fddc5499ad82c4d8b5b999755664b6d","378cd0ab154b324c0b1fe3136a605a8618865d4ce38824a30c938cc1e6312ce4","380ff773dfe6625015f931c2c9481e235e78d1cef52c5c017e8b2271792735ff","391ce9664d3a506e4333adb82581fc2dc6fbef0354f497ab417c050cb6eba6c4","3b33cf5cd61db85ae510613cd2420862450e9b0d53624274fff0611844f1ab69","3ff495406dfe5fc6c2e08260d846a1994cac68e1a608c4966a4ba8fdd7c9d872","417316220b16ddd1c2a4730a315206ec0405aac7b64a878bdbe514e687b07b6f","42d63b4a2ea543a5886321042be8d3cf390412ed4daea8a972dd76e745956717","43b5db92e2b6a56d7c98133818a01e1502b50c2746899738f92dfca1778d44ea","481bb38147295fb1846da9c0cde68eb4dc4b15f2749eb708d8a301c3ad453128","4c60d73f366c9f81579eb30730a99362df9a1c218a91844804210a8316c55354","4e58aa7ccbd85e9d0a5375ad271209e37c12e1e178ae694eb367314c153d1b47","542787b61d12fd4c22c5e8fbc9ce7d95a69e29cc081dd4ebe3598560cf6ade43","55b38ece3a166e88e8be91b198b489f4e779699f8bba8fe5eaa228b38d478b10","575b47681e9860bcca88cfbbc425ae6ba1e54f381eda6c9eed43ff2a8bd73f98","59d99a408b4c9e2a1b59f4051e29cce17ab740f0e82c63f6216871dfb7d1eb97","5ee53ffb0773030fec50804d92e9e89742f87b1fbbe8bef92c1e8ff39a681fa0","632ba4ef807508781a02e3bcd9f0fb9a32e77a9e01c403802cc969b856b274bd","681339f248dcb0ba49afae438c05d18ec99a24cadc968c6095e97355fc0782da","68b3e9147457aa9505d8cf980061c56d2ca2f10089964cbf430d166457b1d912","69da69be25b97e0148ba3b97dcd323aa43317e02ad5c0fa15ec30e157e1f8103","71466d935f14531311df7a32b983ca1e8add036bcc01771f76648784684a2935","72487c55c32c9f91e0088b597cbfdaf509e3d21c854b461c6cf0f64397eec70c","7b64520a3747dd5dcf6ac48f612504bb3b1e273a08b42b5a7efd614b9e4a397c","7b95dd2733643f999b985105afb755122ca36de12decadc7855ebfbdab6920e6","7c5e4cf3b63fa98419f46aeea25e5070df85cad351e24ec0e95083bdeb0479e9","7d3248a72ab7618b02e3c5d0a6222ff417a6c9492f7648123ea5ce75013cec4b","829842727f98368990f103f052e112e521dd27123b9f6b8615efa6cb32bfaa4f","889bbd02dff6119232964a40990065d4c32c4e9db02a77a9adc9705117accd92","8b0a6cd845b0f47f7fb835ff3d53f8128896bfd210b6597fce12d765ab691f33","8b993f75a6dc28aab79d1f216e62b59aaa6b3a15e62159bcad4a2ac197c4db0a","8d5ea48683ed3cd24bbf5d7ea844e9f38b800d3d76e0f81800860198fd9f5870","8f623e0bef85f9c51169ce5b8d20a5810b9bf7bf18055d5c5947f47325800ddf","90741e8ae8b47de7666ae4163ba26087500d534973a853bbd02cea715f24b5ee","968e74d6502bfcf23d7e504de5fb8a25b8c8fb0a906f7299bcec3e27fe504e17","9d4c548caff42434be7b42d2f46e35a0da25f4d679ff4218b72bc8cf8fd4d291","9f0512f9be98be0f44ad2f9ec9fe706ae626f2037aca910df6d1396a06a30d41","9f86a09c7d4a3e199c5d845726272092985ebdda0ec521f0c42ad15c2541537b","a16be294e8f355ba587001dd240054b2599ff8d0324591296dec2c66edd10844","a2385cccf96fda2efcf32b61349bc9c3a8ccb9be2246e45db6bfca6e37b78117","a2a1f2d68cd58b5a6262755e434dee496fc0f27c0ba8fcbb5d57c56ffa1bb15f","a7c025136641ea0dd31026c4f24dbb3589dfc53c5d1a1990f38bfdd64f96f9b2","a984abd436e7a8119dc170730260a37436ce0d0542984b71c5a1a386777ab7fd","ab7a8f9f3709ad408b6a6ffcc9f1c1453edf93151f4128a34ba9e013a778c0d0","ac2831584b644cd1f3ab1a82ff7a770355f0f182db38663dfd58994e5b30c916","af8fb2b72ffb03ed999778c4de73fd4ade196890be6e0253230b198dd11e9db0","b275d60a2e1790daff7c9040fd99a3897bfdf7d1550da1ccf8bea60902e9c585","b53229786ebfbaabcfec4955c248135ba47a13972bf700116a2ff85b86507d2e","b5b4a881eb1c9fda3963816602a389cc90643e30cc657c5479a72da6ed512222","b705685bb9b636fb316130355e942e327a25a589bc2cd4f7142bcc9b7402a646","b7b88898b9ab9e43209322097282f88e9e02315273e291373366261cd0a77059","bbf8e366b8f11bb64e60c8532fc2ffed21535fa1cf981464ac45485972107855","c041d34958be7a3acb4410c7617256d207ce9bf8e71232384b251fb935138be5","c1e9bb9b2df589645b3fdfb0b0047591f0d723536cb32ac5db656eb9b39c617a","c1eba9d5d2ee58ba832bf98b50624ea8813f2279505643401c23674c6b326d0b","c46dbfc4f56f4e84e8b7468883b3919b941951e3bea8b69b52f6000ea68ccb4f","c8c3fc74264dc6b805871b8a57e4ed94aa009c3cf27730684e655dbf7d94215e","c9f954707cb992edf62319d9aed365b4fc9ec3f08693a020db30040c0f953198","cad6b95099faeba3ea1299d717990453208cc075b53332db9123a4e2bdaf160c","cee8b1cdc68963942f2bf3ba53088d955f8fc6e43e08361d5af8047a36371b25","cf5a5c441aeb30f7ebf78f6334de15cb769c060df8a3de47949a4afe5476ddce","d1d12e61ed9394f19d5d7df2836715fb2cd5d915d806f17797a55de0699394d6","d822c052392a15da1fb2689d5262af5fd3c89c98e78c48fce987ee717c749291","d916ac311e5f7d2e747005f6ddaa997a0ba01de8f7b32165ef803876fc78fe1c","dd4fad06953738263bc4d5f94974376467fc74081cba665cef18af8223894ed4","e19e79b121a53023092311df4e3fbdb7b90625757295a9c07045cb4ab80fdd07","e383a2bd1ee394136941e081631d78dd777d57b3ddba05585a72ee55a46ce098","e57a35056b1480bc581977524cf0c19994542cb044626cfffca0b304a6cf227c","e76c52dd27eb111b3503d5ffd182d332197f632a0d47050472de81447ea5bc30","e91e6b0508bad89d7010fe265108dc6f96c02df395439f1157f8bd9918b217fc","e9445ca5ac21e04579658183cd886440f3524caafe6a8947dd20a73b34fba5b0","e9922d1bf1981a767d99a8b2d9fde5e2c1b138bdff55c0c67693c00905d29e9f","ea46f83f60203065638f183fc8a5446dfc28a163d7ba1922fc3bc6cf40347fa2","ef08462567a199c89e0701ad47876c8fdc1b5eb487bbd6c2b58dd65fdc8bdc47","ef7fb517ae63534f48efa657702b3821fb5d59e4fd372016793edc0389341cc0","ef92d2f7fb33a30c446aaf53e972b5bd74a6837d77ebab7dbc5152ee0b726f66","f040f407cea576fb3b15d40cb9e02baf12e61d63c5ad1855bf9a4a0afaa262cb","f27ae13d9f59f61a6a1b5d9a91c203f2c613346083f02072c27c91672ccda8cf","f3ce5fa0c5dc650423b4cb885d9fce1dbf043ee002c4a161688f36c2d2a122e0","f40c284b3684588ee58b6e9b0ae88c7098df6f339940d9ed214869d309caf825","f69890cf74d0a687904dd088c0aaadce598c8bc217366ebee6993eadd4d56208","f6e7e01556358ed875f260bdfb22fb6f7213ac6fd4098ed72c0e7af081f0c23c","f75d21d1f6972c76e79712314fb1f843fc8717df864f7bc659b54d092eff63a2","fa3e4102c796fb6d1dab5417c5c0b4b5d219e6b9624d045d7361a033e7db183f","resources.json"]
        
        var file    = {};
        
        
        
        
        async function install(){
        
              await self.skipWaiting();
              
        }//install
        
        
        async function cache(request,url,event){
        
              var i           = url.lastIndexOf('/');
              var fn          = url.slice(i+1);
              
              var root        = await navigator.storage.getDirectory();
              var dpath       = '/imgly/1.5.5/';
              var dir         = root;
              var arr         = dpath.split('/').filter(Boolean);
              for(var dn of arr){
              
                    dir   = await dir.getDirectoryHandle(dn,{create:true});
                    
              }//for
              
              var blob        = await file.read(dir,fn);
              if(blob){
                                                                                console.log('[ sw ] cache hit',fn);
              }else{
                    var {blob,error}          = await get(urls.jsdelivr,fn);
                    if(error){
                          var {blob,error}    = await get(urls.github,fn);
                          if(error){
                                                                                console.log('[ sw ] error');
                                return;
                          }
                    }
                    await file.write(dir,fn,blob);
              }
              
              var res   = build(blob);
              return res;
              
        }//cache
        
        
        async function get(url,fn){
                                                                                console.log('[ sw ] get',url,fn);
              var err;
              try{
              
                    var res   = await fetch(url+fn);
                    
              }//try
              catch(err2){
              
                    err   = err2;
                    
              }//catch
              if(err){
                    var error   = err;
                    return {error};
              }
              if(!res.ok){
                    var error   = res.status;
                    return {error};
              }
              
              var blob    = await res.blob();
              return {blob};
              
        }//get
        
        
        file.read   = async function(dir,fn){
        
              var err;
              try{
              
                    var handle    = await dir.getFileHandle(fn,{create:false});
                    var blob      = await fileHandle.getFile();
                    
              }//try
              catch(err2){
              
                    err   = err2;
                    
              }//catch
              if(err){
                                                                                console.error(err);
                    return null;
              }
              return blob;
              
        }//file.read
        
        
        file.write    = async function(dir,fn,blob){
        
              var handle      = await dir.getFileHandle(fn,{create:true});
              var writable    = await handle.createWritable();
              await writable.write(blob);
              await writable.close();
              
        }//write
        
        
        function build(blob){
        
              var headers   = new Headers({
                    'content-length'  : blob.size,
                    'cache-control'   : 'public, max-age=31536000, immutable',
              });
              
              var res   =  new Response(blob,{status:200,statusText:'ok',headers});
              return res;
              
        }//build
        
        
        
        
async function listOPFSDir(path = "", { recursive = false } = {}) {
  const root = await navigator.storage.getDirectory();
  const dir = await walkOPFSDir(root, path, { create: false });
  if (!dir) return [];
  
  const results = [];
  
  for await (const [name, handle] of dir.entries()) {
    const entryPath = path ? `${path.replace(/^\/+|\/+$/g, "")}/${name}` : name;
    
    if (handle.kind === "file") {
      const file = await handle.getFile();
      results.push({ kind: "file", name, path: entryPath, size: file.size });
    } else if (handle.kind === "directory") {
      results.push({ kind: "directory", name, path: entryPath });
      if (recursive) {
        const nested = await listOPFSDir(entryPath, { recursive: true });
        results.push(...nested);
      }
    }
  }
  
  return results;
}

async function deleteOPFSDir(path, { recursive = true } = {}) {
  const parts = path.split("/").filter(Boolean);
  if (parts.length === 0) {
    throw new Error("Refusing to delete OPFS root directly; specify a subdirectory.");
  }
  
  const targetName = parts.pop();
  const root = await navigator.storage.getDirectory();
  const parent = await walkOPFSDir(root, parts.join("/"), { create: false });
  if (!parent) return false;
  
  try {
    await parent.removeEntry(targetName, { recursive });
    return true;
  } catch (err) {
    if (err.name === "NotFoundError") return false;
    throw err;
  }
}





/*

(async()=>{


        var jszip   = (await import('https://cdn.jsdelivr.net/npm/jszip/+esm')).default;
        var {'file-server':fs}      = await import('https://libs.ext-code.com/js/io/file-server/file-server.m.js');
        
        fs.auth   = 'auth-123';
        fs.url    = 'https://localhost:3013/';
        var path    = 'imgly/package/dist/';
        
        var {dir,files,error}   = await fs.dir.read({path});
        var txt   = JSON.stringify(files);
        await navigator.clipboard.writeText(txt);
        console.log('done');
        return;
        
        
        var fn    = files[0];
        
        var {blob}    = await fs.file.load(path+fn);
        console.log(blob.size);
        
        var zip   = new jszip();
        zip.file(path+fn,blob);
        var blob2      = await zip.generateAsync({type:'blob'});
        console.log(blob2.size);
        
        
})();


*/

