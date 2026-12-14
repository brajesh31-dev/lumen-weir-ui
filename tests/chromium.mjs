import {spawn} from "node:child_process";
import {mkdtemp,readFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,resolve,sep} from "node:path";
import {createServer} from "node:http";
import assert from "node:assert/strict";
const browserPath=process.env.CHROMIUM_BIN||"chromium";
const root=resolve("site"),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const dir=await mkdtemp(join(tmpdir(),"lumen-browser-"));
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,"http://localhost").pathname;
  let path=resolve(root,"."+decodeURIComponent(pathname)+(pathname.endsWith("/")?"index.html":""));
  if(!path.startsWith(root+sep))return res.writeHead(403).end();
  const body=await readFile(path);
  const types={html:"text/html",css:"text/css",js:"text/javascript"};
  res.writeHead(200,{"Content-Type":types[path.split(".").pop()]||"text/plain"}).end(body);
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port;
const browser=spawn(browserPath,["--no-sandbox","--headless","--disable-dev-shm-usage","--user-data-dir="+dir,"--remote-debugging-port=0","about:blank"],{stdio:"ignore"});
let socket,seq=0;const slots=new Map(),errors=[];
try{
 const port=await (async()=>{for(let j=0;j<100;j++){try{return (await readFile(join(dir,"DevToolsActivePort"),"utf8")).split("\n")[0]}catch{await sleep(70)}}throw Error("Chromium did not start")})();
 const [tab]=await(await fetch("http://127.0.0.1:"+port+"/json/list")).json();
 socket=new WebSocket(tab.webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{socket.addEventListener("open",ok,{once:true});socket.addEventListener("error",fail,{once:true})});
 socket.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);if(slots.has(m.id)){const [ok,fail]=slots.get(m.id);slots.delete(m.id);m.error?fail(Error(m.error.message)):ok(m.result)}});
 const cdp=(method,params={})=>new Promise((ok,fail)=>{const id=++seq;slots.set(id,[ok,fail]);socket.send(JSON.stringify({id,method,params}))});
 const expr=async expression=>{const r=await cdp("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
 const go=async (route,tag)=>{await cdp("Page.navigate",{url:base+route});for(let j=0;j<100;j++){try{if(await expr("location.pathname==="+JSON.stringify(route)+" && !!customElements.get("+JSON.stringify(tag)+") && !!document.querySelector("+JSON.stringify(tag)+")?.shadowRoot"))return}catch{}await sleep(40)}throw Error("Route not ready: "+route)};
 const key=async(key,code=key,v=0)=>{for(const type of ["keyDown","keyUp"])await cdp("Input.dispatchKeyEvent",{type,key,code,windowsVirtualKeyCode:v,nativeVirtualKeyCode:v})};
 const inspect=(m,s)=>expr("(()=>{const e=document.querySelector('lumen-"+m+"');const b=e.shadowRoot.querySelector('input,button,select');return "+s+"})()");

 await cdp("Runtime.enable");
 await go("/","lumen-weir");
 assert.equal(await expr("document.querySelectorAll('main>section').length"),8);
 await inspect("weir","(window.historyValues=[],e.addEventListener('lumen-value-change',ev=>historyValues.push(ev.detail.value)),b.focus(),null)");
 await key(" ","Space",32);
 assert.equal(await inspect("weir","e.value"),1);
 assert.equal(await inspect("weir","b.getAttribute('aria-pressed')"),'true');
 assert.deepEqual(await expr("historyValues"),[1]);
 const target=(m,selector,prop)=>inspect(m,`getComputedStyle(e.shadowRoot.querySelector('${selector}')).${prop}`);
 await sleep(110);
 assert.equal(Number(await target("weir",".spill","opacity"))<1,true);
 await sleep(670);
 assert.equal(await target("weir",".spill","opacity"),"1");
 assert.equal(await target("weir",".gate","transform"),"matrix(1, 0, 0, 1, 0, -92)");
 await inspect("weir","(e.disabled=true,null)");
 assert.equal(await inspect("weir","b.disabled"),true);
 await inspect("weir","(e.value=0,null)");
 assert.deepEqual(await expr("historyValues"),[1]);
 await cdp("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});
 await cdp("Emulation.setTouchEmulationEnabled",{enabled:true,maxTouchPoints:1});
 await cdp("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
 for(const m of ["weir","head","race"]){
  await go("/"+m+"/","lumen-"+m);
  assert.equal(await expr("document.documentElement.scrollWidth <= innerWidth"),true,m);
  assert.equal(await expr("['weir','head','race'].filter(m=>customElements.get('lumen-'+m)).length"),1);
  await inspect(m,"(b.focus(),null)");
  if(m==="weir"){
   await key(" ","Space",32);
   assert.equal(await target("weir",".spill","opacity"),"1");
   assert.equal(await target("weir",".spill","transitionDuration"),"0s");
   await inspect("weir","(b.scrollIntoView({block:'center'}),null)");
   const pt=await inspect("weir","(r=>({x:r.x+r.width/2,y:r.y+r.height/2}))(b.getBoundingClientRect())");
   await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[pt]});
   await cdp("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
   assert.equal(await inspect("weir","e.value"),0);
   assert.equal(await target("weir",".spill","opacity"),"0.04");
   await inspect("weir","(e.setAttribute('value','1'),null)");
  }
  if(m==="head"){
   await key("End","End",35);
   assert.equal(await target("head",".column","transform"),"matrix(1, 0, 0, 1, 0, 0)");
  }
  if(m==="race"){
   await key("End","End",35);
   await key("Enter","Enter",13);
   assert.equal(await target("race",".b2","opacity"),"1");
   assert.equal(Number(await target("race",".b1","opacity"))<.3,true);
  }
  assert.equal(await inspect(m,"e.value"),({weir:1,head:100,race:2})[m],m);
 }

 const modes=["weir","head","race","divider","primer","float","purge","mesh"];
 const deep=(m,body)=>expr("(async()=>{const e=document.querySelector('lumen-"+m+"');const root=e.shadowRoot;const input=(sel)=>root.querySelector(sel);"+body+"})()");
 for(const m of modes.slice(3)){
  await go("/"+m+"/","lumen-"+m);
  assert.equal(await expr("document.documentElement.scrollWidth <= innerWidth"),true,m);
  assert.equal(await expr(JSON.stringify(modes)+".filter(m=>customElements.get('lumen-'+m)).length"),1,m);
  await deep(m,"window.values=[];e.addEventListener('lumen-value-change',ev=>values.push(ev.detail.value));input('#main').focus()");
  if(m==="divider"){
   await key("End","End",35);
   assert.equal(await inspect(m,"e.value"),100);
   assert.deepEqual(await expr("values"),[100]);
   assert.equal(await target(m,".yoke","transitionDuration"),"0s");
  }
  if(m==="primer"){
   for(let i=0;i<4;i++)await key(" ","Space",32);
   assert.equal(await inspect(m,"e.value"),4);
   assert.equal(await deep(m,"return input('#main').disabled"),true);
   await deep(m,"input('#reset').focus()");
   await key(" ","Space",32);
   assert.deepEqual(await expr("values"),[1,2,3,4,0]);
  }
  if(m==="float"){
   await key("End","End",35);
   assert.deepEqual(await inspect(m,"e.value"),[72,72]);
   await deep(m,"input('#upper').focus()");
   await key("End","End",35);
   assert.deepEqual(await inspect(m,"e.value"),[72,100]);
   assert.deepEqual(await expr("values"),[[72,72],[72,100]]);
   await deep(m,"e.setAttribute('value','80,20');const arr=e.value;arr.pop()");
   assert.deepEqual(await inspect(m,"e.value"),[20,80]);
  }
  if(m==="purge"){
   await key(" ","Space",32);await sleep(350);
   await key(" ","Space",32);
   const paused=await inspect(m,"e.value");
   assert.equal(paused>0&&paused<100,true,paused);
   await sleep(220);
   assert.equal(await inspect(m,"e.value"),paused);
   await key(" ","Space",32);
   for(let n=0;n<40&&await inspect(m,"e.value")!==100;n++)await sleep(100);
   assert.equal(await inspect(m,"e.value"),100);
   assert.deepEqual(await expr("values"),[100]);
   await deep(m,"input('#reset').focus()");
   await key(" ","Space",32);
   assert.deepEqual(await expr("values"),[100,0]);
  }
  if(m==="mesh"){
   await key(" ","Space",32);
   await deep(m,"input('[data-bit=\"4\"]').focus()");
   await key(" ","Space",32);
   assert.equal(await inspect(m,"e.value"),4);
   assert.deepEqual(await expr("values"),[0,4]);
   assert.equal(await deep(m,"return root.querySelector('.s4').classList.contains('on')"),true);
  }
 }
 assert.deepEqual(errors,[]);
 await go("/", "lumen-weir");
 if(process.env.LUMEN_SCREENSHOT){
  const {writeFile}=await import('node:fs/promises');
  const img=await cdp('Page.captureScreenshot',{format:'png'});
  await writeFile(process.env.LUMEN_SCREENSHOT,Buffer.from(img.data,'base64'));
 }
 console.log("Chromium passed: nine routes, all eight controls, keyboard, delayed spill and resting style, disabled state, mobile touch, float boundaries, purge pause/resume, and reduced motion.");
}finally{
 socket?.close();browser.kill();server.close();await sleep(200);await rm(dir,{recursive:true,force:true,maxRetries:3});
}
