import {spawn} from "node:child_process";
import {mkdir,mkdtemp,readFile,rm,writeFile} from "node:fs/promises";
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

 const evidence=process.env.LUMEN_MOTION_EVIDENCE;
 if(evidence)await mkdir(evidence,{recursive:true});
 const snap=async(name,tag)=>{
  if(!evidence)return;
  const clip=await expr("(()=>{const r=document.querySelector("+JSON.stringify(tag)+").getBoundingClientRect();return {x:scrollX+r.x,y:scrollY+r.y,width:r.width,height:r.height,scale:1}})()");
  const shot=await cdp("Page.captureScreenshot",{format:"png",captureBeyondViewport:true,clip});
  await writeFile(join(evidence,name+".png"),Buffer.from(shot.data,"base64"));
 };
 const target=(m,selector,prop)=>inspect(m,`getComputedStyle(e.shadowRoot.querySelector('${selector}')).${prop}`);
 const offset=async(m,selector)=>Number((await target(m,selector,"transform")).split(",").at(-1)?.replace(")","")||0);
 const opacity=async(m,s)=>Number(await target(m,s,"opacity"));
 await cdp("Runtime.enable");
 await cdp("Emulation.setDeviceMetricsOverride",{width:1280,height:960,deviceScaleFactor:1,mobile:false});
 await go("/","lumen-weir");
 assert.equal(await expr("document.querySelectorAll('main>section').length"),8);
 await inspect("weir","(window.historyValues=[],e.addEventListener('lumen-value-change',ev=>historyValues.push(ev.detail.value)),b.focus(),null)");
 await snap("01-gate-desktop-rest","lumen-weir");
 await cdp("Input.dispatchKeyEvent",{type:"keyDown",key:" ",code:"Space",windowsVirtualKeyCode:32,nativeVirtualKeyCode:32});
 await sleep(560);
 assert.equal(await inspect("weir","e.value"),0,"holding primes without committing");
 assert.ok(await opacity("weir",".drawbar")>.7,"held keyboard visibly primes the drawbar");
 await snap("02-gate-desktop-prime","lumen-weir");
 await cdp("Input.dispatchKeyEvent",{type:"keyUp",key:" ",code:"Space",windowsVirtualKeyCode:32,nativeVirtualKeyCode:32});
 assert.equal(await inspect("weir","e.value"),1);
 assert.equal(await inspect("weir","b.getAttribute('aria-pressed')"),'true');
 assert.deepEqual(await expr("historyValues"),[1]);
 await sleep(180);
 assert.ok(await opacity("weir",".spill")<.08,"gate starts moving before flow");
 assert.ok(await offset("weir",".gate")<-12);
 await sleep(270);
 assert.ok(await opacity("weir",".spill")>.54,"passage releases a full stream");
 assert.ok(await opacity("weir",".stream-light")>.26,"water, not the switch, lights the glass");
 assert.ok(await offset("weir",".upstream")>0,"upstream drawdown begins after clearance");
 let longPeak=await opacity("weir",".impact");
 for(let i=0;i<9&&longPeak<.86;i++){await sleep(28);longPeak=Math.max(longPeak,await opacity("weir",".impact"))}
 assert.ok(longPeak>.86,"a sustained hold generates a strong threshold splash");
 await snap("03-gate-desktop-release","lumen-weir");
 const opened=await offset("weir",".gate");
 await key(" ","Space",32);
 assert.equal(await inspect("weir","e.value"),0);
 assert.ok(Math.abs(await offset("weir",".gate")-opened)<14,"reversal starts from the current pose");
 await sleep(985);
 assert.equal(await opacity("weir",".spill"),.04);
 assert.equal(await offset("weir",".gate"),0);
 assert.equal(await opacity("weir",".splash"),0);
 assert.deepEqual(await expr("historyValues"),[1,0]);
 await key(" ","Space",32);
 let quickPeak=0;
 const finish=Date.now()+860;
 while(Date.now()<finish){quickPeak=Math.max(quickPeak,await opacity("weir",".impact"));await sleep(32)}
 assert.ok(quickPeak>.39&&quickPeak<longPeak-.13,"a quick tap makes a quieter impact than a long hold");
 await sleep(540);
 assert.equal(await offset("weir",".gate"),-92);
 assert.equal(await offset("weir",".upstream"),13);
 assert.equal(await opacity("weir",".spill"),1);
 assert.equal(await opacity("weir",".splash"),0);
 assert.equal(await opacity("weir",".impact"),0);
 await snap("04-gate-desktop-settled","lumen-weir");
 await inspect("weir","(e.disabled=true,null)");
 assert.equal(await inspect("weir","b.disabled"),true);
 await inspect("weir","(e.value=0,null)");
 assert.deepEqual(await expr("historyValues"),[1,0,1]);
 await go("/purge/","lumen-purge");
 await inspect("purge","(b.focus(),null)");
 await key(" ","Space",32);
 await sleep(485);
 assert.ok(await opacity("purge",".pressure")>.6,"prime builds pressure before opening");
 assert.ok(await opacity("purge",".pipe-flow")<.1,"no stream before the valve cracks");
 await snap("05-purge-desktop-pressure","lumen-purge");
 await sleep(900);
 assert.ok(await opacity("purge",".pipe-flow")>.5,"open seat sends water through conduits");
 assert.ok(await offset("purge",".seat")<-18);
 assert.ok(await opacity("purge",".wash-flare")>.35,"a separate light layer responds to flow");
 assert.ok(await opacity("purge",".wash-spark")>.41,"a transient jet crown marks the release threshold");
 await snap("06-purge-desktop-stream","lumen-purge");
 await key(" ","Space",32);
 const held=await target("purge",".runner","transform");
 const frozen=await inspect("purge","e.value");
 await sleep(220);
 assert.equal(await target("purge",".runner","transform"),held);
 assert.equal(await inspect("purge","e.value"),frozen);
 await key(" ","Space",32);
 for(let n=0;n<40&&await inspect("purge","e.value")!==100;n++)await sleep(100);
 assert.equal(await inspect("purge","e.value"),100);
 assert.equal(await opacity("purge",".pipe-flow"),0);
 assert.equal(await opacity("purge",".wash-spark"),0);
 assert.equal(await offset("purge",".seat"),0);
 await snap("07-purge-desktop-settled","lumen-purge");
 await cdp("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});
 await cdp("Emulation.setTouchEmulationEnabled",{enabled:true,maxTouchPoints:1});
 await go("/weir/","lumen-weir");
 await inspect("weir","(b.scrollIntoView({block:'center'}),null)");
 const gateTouch=await inspect("weir","(r=>({x:r.x+r.width/2,y:r.y+r.height/2}))(b.getBoundingClientRect())");
 await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[gateTouch]});
 await cdp("Input.dispatchTouchEvent",{type:"touchCancel",touchPoints:[]});
 assert.equal(await inspect("weir","e.value"),0,"a cancelled touch does not open the gate");
 assert.equal(await opacity("weir",".drawbar"),0);
 await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[gateTouch]});
 await cdp("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
 assert.equal(await inspect("weir","e.value"),1);
 await sleep(510);
 assert.ok(await opacity("weir",".spill")>.7);
 await snap("08-gate-mobile-release","lumen-weir");
 await go("/purge/","lumen-purge");
 await inspect("purge","(b.focus(),null)");
 await key(" ","Space",32);
 await sleep(1400);
 assert.ok(await opacity("purge",".plume")>.5);
 await snap("09-purge-mobile-stream","lumen-purge");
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
   assert.equal(await offset("weir",".gate"),-92);
   assert.equal(await opacity("weir",".splash"),0);
   assert.equal(await opacity("weir",".impact"),0);
   await snap("10-gate-mobile-reduced","lumen-weir");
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
   assert.equal(await target("purge",".runner","transform"),"none");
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
 console.log("Chromium passed: nine routes, all eight controls, hold-scaled gate splash, reversible settling, purge pressure/strike/drain, verified keyboard, touch abort, mobile, and reduced motion.");
}finally{
 socket?.close();browser.kill();server.close();await sleep(200);await rm(dir,{recursive:true,force:true,maxRetries:3});
}
