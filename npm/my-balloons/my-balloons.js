




        const balloons = create({ zIndex: 50, drawStrings: true });
        
        balloons.launch({
            sprites,
            count: 28,
            swayAmp: 22,
            breeze: 14,      // gentle drift to the right
            breezeGust: 10,  // optional soft gusts
            stagger: 0.09,
        });
        
        
        
        
        function create({zIndex=9999,par=document.body}={}){
        
              var imgs      = {};
              imgs.blue     = 'data:image/webp;base64,UklGRrYDAABXRUJQVlA4WAoAAAAQAAAAHQAALgAAQUxQSGcBAAABkLNtm2m78udb28e2bduMbauyKpa2badKldpJZaeyba6zZ6bSN4mICSD/NQBggRWS0zRoWK+yeBcggG/EmSe/KO35eHVZEmhB2rF/lHHOOWP+O91uDav2Zg9XpB9muJQg4YqfK7OPHU6VwGOM6z7KV4BBNtem61wy70Gqx+8mggji7nDEP/1lxZ8x/FstSd9/GPS8WzLRxmB3vJIJOPdl7X8x6BW3JOcNhn+PQ0TCL2D8HgIS53qK8DCZyBt/6rGdHgXPfqb1swUUIPUuVWP2Sh9RdUz4zZToxVBQIp6l31XYi1aLaLoW/pax1y0W0Q6a/oQK6IN+DoLoqLltU0btC2kOghs+8finUxPDCDY4Yk63O4lBx9xhoSZgWnKpkclBRUbGhtRaeFbWgrzBgOccM2dpOsG32g5UgYnOgynEoKtlVbMJT82GWhNhc872AQPga40lRpODzMQZig81k2AGEiPMJERrAABWUDggKAIAABANAJ0BKh4ALwA+bSqRRiQiIaE1VAgAgA2JbACdM1DAL4B+QHKb7K96clj5ywnfMwahz6IH6AdZJ/miKa/Zz2A/4r/WP9119vQg/SUx87Ydv5YlVUukSn2EolUiYBWTz35ZsVGDNO9gs0FQdrkUlZwAAP0SvFmg+pYg3l9KpsSs7RtLH0xPF99UA2MaU8TMZxx7ldN+5XUDmgwKKQ6v9rGdfu7GNlR81G7yxFaVD+BQWRprpP6qHC/6HYu7a0Qe7j7oikrn9Po9svDNDqBinJdNt8hTDyMSh8kV0G+HTEZWPuLWqYaMzC6iXmzQ5UH6uT5jm2Gw/IdYQy+9mQy4uGw7Y1xubeFmuXBHjPa+B6fiHc8uLafkeiqTvD42q3PoKPNLQ8Ni7J92+sO+71US2PndjfSJOXhEpg1om+smjtGhp97605oQJmxAsaX/iSk9muPU6LHu37bJXUMh+/ZT5bEASMoa0wcB4f/5CGuiLRiGkAv7ug9WTOKHnZ7EaU0m89n/pHo7czv/BJM2J653zJ6oL5jGymxPYbz8ELqEwd/0zZfltWg6/crvZQiX+lStM6yvjzBljkxVkZDvOv3/1541GSy2rznORoMt73mWcJqUanf+DX/+MPaWWfB2j0D1B7GhkD/knQgivjw4raQlP+wYFm/+1bv7uRdaBrz9YZmekeZhA87wBBK5J43huOEfXQ6zd6TtctKP3PoH3b+PtpCX0mPY3D8AAA==';
              imgs.bunch1   = 'data:image/webp;base64,UklGRhYEAABXRUJQVlA4WAoAAAAQAAAAHQAAJgAAQUxQSNoBAAABkCsAkCFZVTNzfrZt27ZfZjuzFdu2bRupbduz9m5XJd03eF8QERMA/2+x0ZMa5NUBdR0dwE73fJHvC4rWn7d2RtVstFX4VoiZA1OfBYmeNs601fN3gpk5QczM+0qiNU0bYCYl9cc2eTQLRuM5U4dYo9CxutmoSp//KRT9FkhZYRb3amSpunyPMzNFksIK07xCCn1RhJiZH90OW+JrpRTGhpji/YuotX3FFdqCoJCEEJJIkBTrn0+Bg30pKVefKdG5sumq0dZICGYm/8RCuoTpk4PCilr4TnXJpwFAkyM/U2SP4+GfswoDZJ4PpNjJeND3qoEBbb4KdpIi3r9fJ2bBgJ/saDJo/no7MRvqfSUnklG/+fNpSwOM3T4nUhG/+WdDMQSoffFfXNghige+7q+eCQBYdPwNX1JByUiKmYn439bexTMQZCx2yU+Sf/fqECkulklDyL3B07h0u93QP0JKzchBsKi1v/gvmvSOrd3lXYyJ6FplHSxrhXouXLmiedWGu/4lEub5ZjlgF42MQpUr1p684dDS7iUz0RYAYIVKDWoUykrXEZwtWLV5YQ2cT6/dIscNvXbrTHQBG3TJcAMads8AN8t0TXel8chMV+r1zHClbEXDlbz5NBtWUDggFgIAAHALAJ0BKh4AJwA+ZSqQRaQioZqt/ABABkS2ADwnmBzhxhuracBtr9wBvI3oS9J35MF2ifRuWB3AygTlvoAboB+oA6dfnc3nkutRvRG/j+/dV8BiXz/YuejR2mBAC24JX+CJN1AA/vYJ3cqzAqcnnE6GzGACPTG8j3bHPbKVCu42FmkpKxpfc5zUogTFPgn5ne05+XVG6kltGHu+CfoIDaYFUqx/rqp6ViFPF/W4mAbxfsbUx1/EOJGl1MoCyFpgj4seJfLBvFOAKXpd3/nwcVGt25YpAdTABbrfNwjndymdNDV6HeHfZsJYr+vXrx9IkWBvdq7HvAv4kEcPLPF9h2JD0RC/VG65eb5gjnCKL5HgexXXnPM2a/pXdq8Z14nlWY0X6AYNiUAnJohrbKMcjDksvMjTymMaLXWrX6bGcLHzy/8cOPnT9Wz2BzttLJ68MIVQiBVu3qKiU+/mCtJK88tXKoRf6ibRr7z43VjZwO9XGgfkOP7YHeiI9sm/zHjLz8I5hEslf/B9tAd2OB5zCaLyYX0Q0XMrjbmxaEfpjz+185pSYgNrT7P9/VV6w0X7Li8zSuzo1QQHOegQVs8LZAlmwMVeED5RueM83WAFSFLzQQDEb8Z73W2IkFYjNp/D+V//40Zv4UPY++M/9+v59XmNRROFa+GxeyMntQUdH//BqO3v+/a+Qd//x6caxECSqnuOgAAAAA==';
              imgs.bunch2   = 'data:image/webp;base64,UklGRuAEAABXRUJQVlA4WAoAAAAQAAAAHQAAOwAAQUxQSC4CAAABkLRtmyG7E/q+qunuObZt27adlW1nZWdnbG0nO9t2srRtjqqimZrqiJgAECd+GQVpXghy0XPCxSevHx+tU6Rg0KofjHPOPvTTJKD3VhO3/6hAgqH/d+bAup6iM+h/l3GH7H0UcYYMMXNBUz/qjLaDiZgXGJwJuMSFljgVdUdsnnN3hUy9qRhiyDWhT9EUUYAG5zdcEWG3ujoLfdEeek68+vzdTxFu+vLl+bF65T/0WvqNcYm2xzUUALS5v7jkyz4AmPaIyTINBqDjrNwxe/3AJmLbQkDbx0XunhPiJzTwfC7CzWYufNIIod+EnGR7qS6WGQCeL+R9ygbQDkljG40AdJJNxGQVYC+KEQAznzJHll33bA7YzykuAAAuK0zMnu1+yvzvzI7t40Ij/oeB+y3sP/ZhAPVe+YMxZrM+HOUJ9jF692fGufX5AlfA3AtHbt8+viCBogMgft1r79xcXJtDAGO6/SMj/TUEYaL2maxGBCPQLCNIDU4gWSpAVBjKcU8iBQTULAJy1SyajxgcgJJooTGLGPIMIBlLvaJJciBIKwkIdMtAeeXBAZG+IK8gNjSX6pBcUuGJ0lSf+JGZBGRjdnD1Yh8d/Iu6F2WmGGQBePXPTc91lZdRSD08UBq2dxDQEXs1h6AezXnp/qhDRrN/QSCRBuExlS7JfijNNy0iQitQpNE6Y4XimyQNUyP80w1p0kCtIDlEk0fKSAaCDkXorksJ6KoW6pPirY87SgFWUDggjAIAAPAMAJ0BKh4APAA+bS6TRiQioaEsGqswgA2JbAC+gcD+AaED8VeGnMPumroA3QDpD942/Z/0QLtOyF8z3xp/SvsBfqh1ZPQA/WY9DrFGo+xtRihVsA1ph/URmD95uu6HaUDkE8eIl7Ixzx7x0ZCW0QAA/v86QdSYbsL/c9zCMAhL475GdLpv4WhaTa418ZJXpZkbHxamemY8r6ibKRJ7za1TvV2HhqNj96Qn7Mvegqil/LiGLWIESz5+E5ZVGC02S7O/jLV8+Ol7XkLi7/0+q9b64o6lSOWyAC4/9BTruGvYJTwwWrQD5WW90f+cw9tW8SGyH5G7SNy8XLD/2w5MI1lnYe/4Wnc9bu20PKzs8ujZzvKr9LdO+/WjHHu4AjjaPUjzmgmI0Bk46z9ZQaPLGKLQJVb+DxPdlwpoCw6PADmnZtak6Rs1AfA8IVcViUEihuNf3QpygZ92prRdZHnGFx1RETuqfxLfg0ynG+6M/p+57KGZdZ+XaNV6D+WbRUHmd56OjUS91YxvnF8xnyTBLhHRp0mh/vjk1CXBU1L8RlAzyLJBWNadDqdyvAeGTpFopXX5cofs0ddBb20vZ/8p83XokdSxECjzt1tQ/kzRK7HFPGVh/1Ot6nf5X9HR5z0acPPMjiDJgPmEyW4M723nr0GxcS/8k+5GhmgwbxPJZ/oYO7mTJOVBsnFCxGnBse8PQRaHEy/xkCFZm3e2ZXJtzzRZhc0aLgGB6cQgGQOl9IzfDj95FAkHPZOPVInJkFsV+86W/A9vJAng3/rl1QCL4f9i/S41ai8XC9atOeZ1+LwbQmXMs4t/84v+Ec3j+0g92wJDf36+GvTwlzEzn74L2VgJFxSaqrrW9sQAAAA=';
              imgs.green    = 'data:image/webp;base64,UklGRsgBAABXRUJQVlA4WAoAAAAQAAAAHQAAEwAAQUxQSMAAAAABgJtt27Hn+W0brbEAY6dKnQlYcgCnSzqrSqcBnM62Ottvvt///z7fBhExAZAzT6LRSnmAzNXVbX587TabuCgc+9RnLBaLfc87uBiKjo9Yxt9RLQIncBXL+lDIoxPUkWxMv4ROOhzLcVlJJ5vOZV1NJxnIZUFJx68lOfSJ6cB1ke0lykWQd31nIjNGQOR410gac1HMwwB+2cl/LMbcNskAV1xz8Etu2jWALQ72DlarAJ9rdPGBTZ0UWLWJ2ZEKaQBWUDgg4gAAAHAFAJ0BKh4AFAA+bTCVRyQjIiEoCqiADYlsAMN8EdrEpsk2ZS28a6CQeo1Eg4ra3oI5egAA/v8a3fkLvxj5AnYBm+v0eY8maBqe18kGgXwegsrYAuRS0kFceVafw1R5C0Ydlory6f/1TE/8OI+1f/+UrO0/mPruAwQ8g3l5wYkpDgGGPj7+c2wGF05MANpESu01Z4m0GNe1a/KwH9sbHux/Nepp+mDZuz1h8eUFu0i/CKfk9D+gPf0hR/1gRC13FJ3aoUTI6I5+mIy5iL/3Yf//aZdQALj456j/ffbshI3eIAA=';
              imgs.orange   = 'data:image/webp;base64,UklGRsgBAABXRUJQVlA4WAoAAAAQAAAAHQAAEwAAQUxQSMAAAAABgJtt27Hn+W0brbEAY6dKnQlYcgCnSzqrSqcBnM62Ottvvt///z7fBhExAZAzT6LRSnmAzNXVbX587TabuCgc+9RnLBaLfc87uBiKjo9Yxt9RLQIncBXL+lDIoxPUkWxMv4ROOhzLcVlJJ5vOZV1NJxnIZUFJx68lOfSJ6cB1ke0lykWQd31nIjNGQOR410gac1HMwwB+2cl/LMbcNskAV1xz8Etu2jWALQ72DlarAJ9rdPGBTZ0UWLWJ2ZEKaQBWUDgg4gAAAHAFAJ0BKh4AFAA+bTCVRyQjIiEoCqiADYlsAMN8EdrEpsk2ZS28a6CQeo1Eg4ra3oI5egAA/v8a3fkLvxj5AnYBm+v0eY8maBqe18kGgXwegsrYAuRS0kFceVafw1R5C0Ydlory6f/1TE/8OI+1f/+UrO0/mPruAwQ8g3l5wYkpDgGGPj7+c2wGF05MANpESu01Z4m0GNe1a/KwH9sbHux/Nepp+mDZuz1h8eUFu0i/CKfk9D+gPf0hR/1gRC13FJ3aoUTI6I5+mIy5iL/3Yf//aZdQALj456j/ffbshI3eIAA=';
              imgs.red      = 'data:image/webp;base64,UklGRoACAABXRUJQVlA4WAoAAAAQAAAAHQAAJwAAQUxQSNUAAAABgDIAtKnnzLZtO9q22Va/tGab0Uk/wIr2mtEWnbx93jnvTDkiJgD+g8ZlA+MjlSEqwmg1PYoVP3eihTBbF3/9XkvT3hSjq0ldYvx7OMHhiSDeIjSJySG4Q1oVSvOZNoUy/6StoCwFWERpv9LGUHBKE+EGSZ+euAjSKuBVtigpBAh/x80AuRt1bUNTn0bcBIGA2pNfnPqCoCrlV2Kx+K5VH4RWzzjK0wHGxBtb4PTp1WaBLOANteQBF54Ye54C4C005dFx56nQYTEJBFYb4NUL51ERkQAAVlA4IIQBAADwBwCdASoeACgAPm0okEWkIqGarAQAQAbEtgBOl9xO7+2eSZdgNwBvGfoAdKJgABfZCUwQEA+cCxWog/kDJ8Ep9Q7CGWIWS4AA/rfJcRRytv/uREdvZN8ZBSxHbthBapEpKgq36MzpIr3uVddHagPjDilUBdS8igd0qckX78f7Ox8VHKGVL44VyXc2UpkZ2b9bYOppt2tqzOgAPw01XInb4ZfMFu3sDxu8Nobbi7eNch6vnt/SNq1uteQizXmY5oiRJ1UXUg0jfJYEnIv9gxybmdmPgPwG1roakqsbm9SZmeZIKxFkgjB0YMsz/mnLdGeCCQnIC8Ou6cKdv1haIdTerwei6br5U/BMpfQsRKLmdKmXEZ3Q41VIrfnf3/zf3bh5fgzXg/4/6Y339KTAamX//tA9ZH/86fpHO+7/xjT1rXusub9Xh4G+3t6793P3zA/9XPz8/If3v/ydTS54Zv7elp5f29JBxUtt7v7hBwl03G8RF90N//pXakFFV0RxMWjOIAAA';
              imgs.yellow   = 'data:image/webp;base64,UklGRgYEAABXRUJQVlA4WAoAAAAQAAAAHQAANAAAQUxQSMIBAAABkHNt2yHJ4p+3qppj27YnWtu2bdu7qa3MTr2ZbXts2zXe6vfbiJgA/LdkdPSPifVzMBAHxR55+C0jOzvj28PDsWQJRZ/5VlDdpLa2tjRWFXw9E02alPHviptaNTYVv52oaNDNT6trtbA+bZH+H/KIv82tFjenjZK7i3mvtjKqH+O60R+raWWtPW3okpqu8qhZvQDIp6pamWvOKoDd82aulneOQFhWK3teLDC2lK9iAbCikq/mANGOGr76c0S7avkaLhFtqhFwhjCrkq9uJ6FPMV/VBCDkD19+HOD8gO+DN2DY18ylXrMGpF6FXLXTZABu17le+xEA06QGnpbNNgAged/k+R2jdIG5V5nK0DDfDt1KjvubLGt57Cl3B53X/RZL1F+JRvxbSX2tWlAwzUAayNDji6qpeJY1QStZx91TNaQNcZSgnazD95Sq3TTf6OkgwWKD+8DraY11GTdnB1gRGMnk2+vPlUR/axncw7I/+YFf2luUNlGAHLQuzo34yNzbS4FAyWWcXgQMgUP0IsgU3ZMEQDJNU0TANF8nghKHyiLcxtuSAOsVbjIERg4wQqTn0nAhRuc1tiJg3uRPIgwOJm1WUDggHgIAALALAJ0BKh4ANQA+ZSqPRaQioRv8BABABkS2AFqNqsPr3f5AOmgefgb7bu7K94sruVJHLAz8HQN5oHnv1IOm56I36gCpLeDgbaBRcFQK35Qqx10WciHV22f2UWZ2fdl0vxoiHvWf4AD+rurKDH8YKj9k7yoD35HyzvWV1tPVpJZzFfhjBfBQ0+qx9XNxEmtVud47dsdWcOn+5DHrtRO4B7ZTRdX3n4C+WaBe4aV0sXZye0YWxr/pdXUB69Qh+jVYLtjNzpMVR9w7Q1HatoQ3sGkwxkTwW+Z2p3pGwyCwa5XCaAKnINOsOHXIZz443Wk4kuG21X3+vZciFQoDAnrnr7ZP2Hpawnsfe2jJdlPi91mjRX3XVvoOKfBYsWugvnacSatsjWwih486pZhRd9dLOMuPDf0FAYvBRV37zj+9w7u3/pPs2+lScNMeLsZn/o4uIXwZxMOWh+AiaaxYjm9tNROoMFyjmFF4D5wTypHlY+sqhwSAiFIwj4JIWMzrRoSfM4tL2F+XnH8/y9Tm5kDpo1Gvge+oO41S4Ywi/69nqK05N+PhVp6Yv/Sn21UQjOk+TisBQ5ViYE4+hV+923LNrXpfYrOzrD1T4fAMGPRoKNw4ZI2bbBzWszv+ufZRMMv/Z4xYmHaK2bGAnm4ct49Qq+i68dkI0O8v7kEeOrqrsqKYhB+8bEBuU4xhZ2V68enbfJFTdlUVE8Fb/gNPQAAA';
              
              
              var canvas    = document.createElement('canvas');
              var ctx       = canvas.getContext('2d');
              
              canvas.style.cssText = `
                  position: fixed;
                  inset: 0;
                  width: 100%;
                  height: 100%;
                  pointer-events: none;
                  z-index: ${zIndex};
              `;
              par.appendChild(canvas);
              
              let width = 0;
              let height = 0;
              let dpr = 1;
              
              resize();
              window.addEventListener('resize',resize,{passive:true});
              
              const balloons    = [];
              let rafId         = null;
              let lastTime      = 0;
              
              
              
              function resize(){
              
                  dpr             = Math.min(window.devicePixelRatio || 1,2);
                  width           = window.innerWidth;
                  height          = window.innerHeight;
                  canvas.width    = Math.round(width*dpr);
                  canvas.height   = Math.round(height*dpr);
                  ctx.setTransform(dpr,0,0,dpr,0,0);
                  
              }//resize
              
              
              
              function resolveSprites(sprites) {
              
                  return Promise.all(
                      sprites.map((sprite) => {
                          if (typeof sprite !== 'string') return Promise.resolve(sprite);
                          return new Promise((resolve, reject) => {
                              const img = new Image();
                              img.onload = () => resolve(img);
                              img.onerror = reject;
                              img.src = sprite;
                          });
                      })
                  );
                  
              }//resolveSprites
              
              
              function rand(min,max){
              
                    return min+Math.random()*(max-min);
                    
              }//rand
              
              
              
              async function launch({
              
                  sprites,
                  count = 24,
                  speed = [90, 170],       // px/sec upward
                  size = [20,35],         // px width (aspect ratio preserved)
                  swayAmp = 18,            // horizontal sway amplitude in px
                  swayFreq = [1.2, 2.4],   // radians/sec
                  breeze = 0,              // constant wind in px/sec (+ right, - left)
                  breezeGust = 0,          // optional slow gust in px/sec
                  spawnSpread = [0.05, 0.95],
                  stagger = 0.08,          // seconds between spawns (0 = all at once)
                  alpha = [0.85, 1],
                  
              }={}){
              
              
                    if(!sprites){
                          sprites   =[];
                          Object.keys(imgs).forEach(key=>sprites.push(imgs[key]));
                    }
                    
                    
                    var loaded    = await resolveSprites(sprites);
                    var now       = performance.now() / 1000;
                    
                    for(let i=0;i<count;i++){
                    
                        const sprite = loaded[i % loaded.length];
                        const w = rand(size[0], size[1]);
                        const aspect = (sprite.naturalHeight || sprite.height || 1) / (sprite.naturalWidth || sprite.width || 1);
                        const h = w * aspect;
                        
                        balloons.push({
                            sprite,
                            x: rand(width * spawnSpread[0], width * spawnSpread[1]),
                            y: height + h + rand(0, 60),
                            w,
                            h,
                            vy: rand(speed[0], speed[1]),
                            swayAmp: rand(swayAmp * 0.5, swayAmp * 1.35),
                            swayFreq: rand(swayFreq[0], swayFreq[1]),
                            breeze,
                            breezeGust,
                            phase: rand(0, Math.PI * 2),
                            tiltMax: rand(0.06, 0.16),
                            alpha: rand(alpha[0], alpha[1]),
                            delay: i * stagger,
                            age: 0,
                            seed: rand(0, 100),
                        });
                        
                    }//for
                    
                    if (!rafId) {
                        lastTime = now;
                        rafId = requestAnimationFrame(tick);
                    }
                    
              }//launch
              
              
              function tick(nowMs){
              
                    const now   = nowMs/1000;
                    const dt    = Math.min(now-lastTime,0.05);
                    lastTime    = now;
                    
                    ctx.clearRect(0,0,width,height);
                    
                    for(let i=balloons.length-1;i>=0;i--){
                    
                          const b = balloons[i];
                          b.age += dt;
                          if (b.age < b.delay) continue;
                          
                          const activeTime = b.age - b.delay;
                          const swayVx = Math.cos(activeTime * b.swayFreq + b.phase) * b.swayAmp * b.swayFreq;
                          
                          const gustVx = b.breezeGust ? Math.sin(now * 0.7 + b.seed) * b.breezeGust : 0;
                          b.x += (b.breeze + gustVx + swayVx * 0.35) * dt;
                          b.y -= b.vy * dt;
                          
                          const swayOffset = Math.sin(activeTime * b.swayFreq + b.phase) * b.swayAmp;
                          const drawX = b.x + swayOffset;
                          const angle = Math.cos(activeTime * b.swayFreq + b.phase) * b.tiltMax + (b.breeze + gustVx) * 0.0008;
                          
                          
                          
                          
                          ctx.save();
                          ctx.globalAlpha   = b.alpha;
                          ctx.translate(drawX,b.y);
                          ctx.rotate(angle);
                          
                          ctx.drawImage(b.sprite,-b.w/2,-b.h/2,b.w,b.h);
                          ctx.restore();
                          
                          if(b.y<-b.h*1.8){
                                balloons.splice(i,1);
                          }
                          
                          
                    }//for
                    
                    if(balloons.length>0){
                          rafId   = requestAnimationFrame(tick);
                    }else{
                          rafId   = null;
                    }
                    
              }//tick
              
              
              function destroy(){
              
                    cancelAnimationFrame(rafId);
                    window.removeEventListener('resize', resize);
                    canvas.remove();
                    
              }//destroy
              
              
              return {launch,destroy};
              
              
        }//create
        
        
        