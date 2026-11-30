import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
const root=process.argv[2]||'review-output';
const chrome=process.env.CHROME||'google-chrome';
const proc=spawn(chrome,['--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--remote-debugging-port=9223','--user-data-dir=/tmp/miuraya-cdp-'+process.pid,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let endpoint;
for(let i=0;i<60;i++){try{endpoint=await (await fetch('http://127.0.0.1:9223/json/version')).json();break;}catch{await sleep(250)}}
if(!endpoint)throw Error('Chrome devtools not ready');
let id=0; const socket=new WebSocket(endpoint.webSocketDebuggerUrl);
await new Promise((ok,fail)=>{socket.onopen=ok;socket.onerror=fail});
const pending=new Map();
socket.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const {resolve,reject,timer}=pending.get(m.id);clearTimeout(timer);pending.delete(m.id);if(m.error)reject(Error(JSON.stringify(m.error)));else resolve(m.result)}};
const send=(method,params={},sessionId)=>new Promise((resolve,reject)=>{const n=++id; const timer=setTimeout(()=>{pending.delete(n);reject(Error('CDP timeout '+method))},40000);pending.set(n,{resolve,reject,timer});socket.send(JSON.stringify({id:n,method,params,...(sessionId?{sessionId}:{})}))});
const results=[];
try {
 for(const design of ['a','b']) for(const lang of ['index','en']) for(const [w,h] of [[1440,900],[1024,768],[768,1024],[390,844],[360,800]]) {
   const {targetId}=await send('Target.createTarget',{url:'about:blank'});
   const {sessionId:s}=await send('Target.attachToTarget',{targetId,flatten:true});
   await send('Page.enable',{},s);
   await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:false},s);
   const evalIn=async expression=>{const x=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true},s);if(x.exceptionDetails)throw Error(JSON.stringify(x.exceptionDetails));return x.result.value};
   await send('Page.navigate',{url:'http://127.0.0.1:8765/'+design+'/'+lang+'.html'},s);
   for(let i=0;i<60;i++){const ready=await evalIn('document.readyState === "complete" && document.querySelectorAll("main>section").length === 16').catch(()=>false);if(ready)break;await sleep(250)}
   const stats=await evalIn('(async()=>{ await document.fonts.ready; await Promise.all([...document.images].map(img=>{img.loading="eager";return img.decode().catch(()=>{});})); await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))); return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,images:document.images.length,broken:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),sections:document.querySelectorAll("main>section").length}; })()');
   const item={design,lang,viewport:[w,h],...stats};
   if(stats.width!==w||stats.scrollWidth!==w||stats.broken.length||stats.sections!==16)throw Error(JSON.stringify(item));
   if(w<=768){const test=await evalIn('(()=>{const b=document.querySelector(".menu-toggle"),p=document.getElementById("mobile-nav");b.click();const opened=!p.hidden&&b.getAttribute("aria-expanded")==="true";document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}));return opened&&p.hidden&&b.getAttribute("aria-expanded")==="false"})()');if(!test)throw Error('Mobile menu failed '+JSON.stringify(item));}
   if(w===1440||w===390){
     await send('Runtime.evaluate',{expression:'window.scrollTo(0,0)'},s);
     const {data}=await send('Page.captureScreenshot',{format:'png',fromSurface:true},s);fs.writeFileSync(path.join(root,'screenshots',design+'-'+lang+'-'+w+'x'+h+'.png'),Buffer.from(data,'base64'));
     if(lang==='index'){const {data:full}=await send('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:true,clip:{x:0,y:0,width:w,height:stats.height,scale:1}},s);fs.writeFileSync(path.join(root,'screenshots',design+'-'+lang+'-'+w+'-full.png'),Buffer.from(full,'base64'));}
   }
   console.log('PASS',JSON.stringify(item));results.push(item);await send('Target.closeTarget',{targetId});
 }
 fs.writeFileSync(path.join(root,'verification.json'),JSON.stringify(results,null,2));
} finally {socket.close();proc.kill();}
