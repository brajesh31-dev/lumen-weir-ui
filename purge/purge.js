
const unit=n=>Math.min(1,Math.max(0,n));
const stage=(t,a,b)=>unit((t-a)/(b-a));
const smooth=v=>v*v*(3-2*v);
const cap=(value,min,max)=>Math.min(max,Math.max(min,Math.round(value)));
const normalize=(value,fallback,max)=>{
  if((typeof value!=='number'&&typeof value!=='string')||String(value).trim()===''||!Number.isFinite(Number(value)))return fallback;
  return cap(Number(value),0,max);
};
class LumenControl extends HTMLElement{
 static observedAttributes=['value','disabled'];
 #value=0;
 #controls; #svg; #output; #field;
 #start=0; #from=0; #request=0; #running=false;
 #motion=matchMedia('(prefers-reduced-motion: reduce)');
 #last=0;
 #parts;
 #motionChanged=()=>this.#flow(this.#last);
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>:host{display:block;color:#ecf8ef;font:500 .95rem/1.5 system-ui,sans-serif}article{overflow:hidden;border:1px solid #5a827b;border-radius:14px;background:linear-gradient(152deg,#244045,#112427 68%)}svg{width:100%;display:block;aspect-ratio:2/1;background:#112125}.under{padding:.85rem 1rem 1.15rem}h2{font:600 1.42rem/1.2 Georgia,serif;margin:0}p{color:#c8dfd9;margin:.27rem 0 .7rem}fieldset{display:flex;flex-wrap:wrap;gap:.55rem 1rem;align-items:center;min-inline-size:0;padding:0;border:0;margin:0}label{display:flex;align-items:center;gap:.45rem}button{color:#ecfaef;background:#102528;border:1px solid #7db7a6;border-radius:7px;padding:.42rem .75rem;min-height:44px;font:inherit}input{accent-color:#88f8c8;box-sizing:border-box;max-width:100%;min-height:44px}input[type=range]{width:clamp(88px,31vw,148px)}progress{max-width:100%;accent-color:#88f8c8}:is(input,button):focus-visible{outline:3px solid #fbd59b;outline-offset:4px}button:disabled{opacity:.61}output{display:block;margin-top:.5rem;font:600 .83rem/1.5 system-ui,sans-serif;color:#bff6da;letter-spacing:.07em}.pipe{fill:none;stroke:url(#water);stroke-width:18;stroke-linecap:round;stroke-linejoin:round}.left,.right,.yoke,.charge,.piston,.band,.low,.high,.arc,.needle,.screen{transition:transform 470ms cubic-bezier(.2,.8,.3,1),opacity 470ms ease,stroke-width 470ms ease}.yoke{transform-origin:360px 138px}.charge{transform-origin:360px 254px}.band{transform-origin:180px 0}.needle{transform-origin:360px 177px;transition:none}.arc{transition:none}.screen{opacity:.12}.screen.on{opacity:1}@media(prefers-reduced-motion:reduce){.left,.right,.yoke,.charge,.piston,.band,.low,.high,.arc,.needle,.screen{transition:none}}.pipe-flow,.plume,.wash-flare,.seat,.pressure,.vane,.runner{transition:none}
 .pressure{transform-origin:360px 177px}.vane,.runner{transform-origin:360px 177px}.pipe-flow{stroke-linecap:round}
 </style><article><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 360" aria-hidden="true"><defs><linearGradient id="plate" x2="0" y2="1"><stop stop-color="#253b40"/><stop offset="1" stop-color="#112528"/></linearGradient><linearGradient id="glass" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#102d34"/><stop offset=".38" stop-color="#28706f"/><stop offset=".44" stop-color="#184b51"/><stop offset="1" stop-color="#89b8b1"/></linearGradient><linearGradient id="metal"><stop stop-color="#314141"/><stop offset=".36" stop-color="#d4dbbd"/><stop offset=".6" stop-color="#7c8b80"/><stop offset="1" stop-color="#b29a74"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#88fee0" stop-opacity=".73"/><stop offset="1" stop-color="#1f7778"/></linearGradient><pattern id="optic" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 0H24M0 0V24" stroke="#c0eccf" stroke-opacity=".14"/><circle fill="#aad6bd" fill-opacity=".4" r="1"/></pattern><radialGradient id="ambient"><stop stop-color="#91f5c0" stop-opacity=".230"/><stop offset="1" stop-color="#91f5c0" stop-opacity="0"/></radialGradient></defs><rect x="5" y="5" width="710" height="350" rx="18" fill="#152225" stroke="#688786" stroke-width="2"/><rect x="18" y="18" width="684" height="324" rx="9" fill="url(#plate)" stroke="#526e70"/><rect x="18" y="18" width="684" height="324" rx="9" fill="url(#optic)"/><ellipse cx="360" cy="181" rx="239" ry="111" fill="url(#ambient)"/><path d="M28 67V28H67M653 28H692V67M692 293V332H653M67 332H28V293" fill="none" stroke="#b58455" stroke-width="2"/><path d="M42 282h636m-636 9h636" stroke="#a3cab8" opacity=".25"/><rect x="47" y="44" width="192" height="24" rx="3" fill="#152426" stroke="#58817b"/><text x="56" y="61" fill="#c6e0cd" font-family="monospace" font-size="12" letter-spacing="3">PURGE / 07</text><defs><radialGradient id="purge-light"><stop stop-color="#a2ffda" stop-opacity=".58"/><stop offset="1" stop-color="#a2ffda" stop-opacity="0"/></radialGradient><linearGradient id="efflux" x1="0" x2="1"><stop stop-color="#58bdad" stop-opacity=".31"/><stop offset=".42" stop-color="#c1ffe2" stop-opacity=".94"/><stop offset="1" stop-color="#3b7e79" stop-opacity=".05"/></linearGradient><clipPath id="purge-conduit"><path d="M177 209h47v-43h82v23h-60v42h-69zm237-43h82v43h48v22h-70v-42h-60z"/></clipPath></defs>
 <ellipse class="wash-flare" cx="360" cy="177" rx="150" ry="128" fill="url(#purge-light)"/>
 <path d="M281 177h-49v44h-52m259-44h49v44h52" fill="none" stroke="url(#metal)" stroke-width="25" stroke-linejoin="round"/>
 <path d="M281 177h-49v44h-52m259-44h49v44h52" fill="none" stroke="#102c32" stroke-width="20" stroke-linejoin="round"/>
 <g clip-path="url(#purge-conduit)" fill="none"><path class="pipe-flow" pathLength="100" d="M180 221h52v-44h55m146 0h55v44h52" stroke="#a7fddd" stroke-width="7" stroke-dasharray="9 8 17 6"/><path class="plume" d="M441 178h47v42h51" stroke="url(#efflux)" stroke-width="17" stroke-linejoin="round"/></g>
 <g class="wash-spark" fill="none" stroke="#d4fff0" stroke-width="2.4" stroke-linecap="round"><path d="M541 217l27-9m-23 13h36m-37 4l23 10m-12-16l30-3m-30 15l18 10"/><ellipse cx="551" cy="220" rx="11" ry="17" stroke-opacity=".52"/></g><circle cx="360" cy="177" r="88" fill="url(#glass)" stroke="url(#metal)" stroke-width="8"/><circle cx="360" cy="177" r="69" fill="#132b30" stroke="#b9dac8" stroke-opacity=".45" stroke-width="3" stroke-dasharray="2 7"/>
 <circle cx="360" cy="177" r="59" fill="none" stroke="#adffdb" stroke-opacity=".2" stroke-width="10"/><circle class="arc" cx="360" cy="177" r="59" pathLength="100" fill="none" stroke="#adffdb" stroke-width="10" stroke-linecap="round" transform="rotate(-90 360 177)"/>
 <circle cx="360" cy="177" r="39" fill="#264342" stroke="#80aa9c" stroke-width="2"/><circle class="pressure" cx="360" cy="177" r="37" fill="url(#purge-light)"/>
 <g class="runner" fill="url(#metal)"><path class="vane" d="M361 172q15-31 35-18l-11 8-19 17z"/><path class="vane" d="M364 181q21 27-1 42l-4-13-4-23z"/><path class="vane" d="M355 177q-30 12-37-13l13 1 27 5z"/></g>
 <g class="needle"><path d="M357 181l3-56 3 56z" fill="#ffd192"/><circle cx="360" cy="177" r="8" fill="url(#metal)"/></g>
 <rect class="seat" x="467" y="155" width="29" height="43" rx="6" fill="url(#metal)" stroke="#e1ca9f"/>
 <path d="M176 221h15m338 0h16" stroke="#aec7b6" stroke-width="3" stroke-linecap="round"/>
 </svg><div class="under"><h2>Purge Cycle</h2><p>Start, pause, resume, or reset a three-second purge cycle.</p><fieldset aria-label="Purge Cycle"><button id="main" type="button">Start purge</button><button id="reset" type="button">Reset</button><progress value="0" max="100" aria-label="Purge completion"></progress></fieldset><output aria-hidden="true"></output></div></article>`;
  this.#svg=root.querySelector('svg');
  this.#output=root.querySelector('output');
  this.#parts=Object.fromEntries(['pipe-flow','plume','wash-flare','seat','pressure','runner','wash-spark'].map(name=>[name,this.#svg.querySelector('.'+name)]));
  this.#field=root.querySelector('fieldset');
  this.#controls=[...root.querySelectorAll('button,input')];
  const [a,b]=this.#controls;
  a.addEventListener('click',()=>{this.#running?this.#stop():this.#run();this.#render()});
  b.addEventListener('click',()=>{this.#stop();this.#set(0,true);this.#flow(0)});
 }
 connectedCallback(){this.#motion.addEventListener('change',this.#motionChanged);this.#render();this.#flow(this.#last)}
 disconnectedCallback(){this.#motion.removeEventListener('change',this.#motionChanged);this.#stop()}

 attributeChangedCallback(name,_,value){
   if(name==='value'){
    this.value=value===null?0:value;
   } else {
    if(this.disabled)this.#stop();
    this.#render();
   }
 }
 get value(){return this.#value}
 set value(value){this.#stop();this.#set(value,false);this.#flow(this.#value)}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(value){this.toggleAttribute('disabled',Boolean(value))}
 #set(value,emit){
  const last=this.#value;
  this.#value=normalize(value,last,100);
  this.#render();
  if(emit&&last!==this.#value)this.dispatchEvent(new CustomEvent('lumen-value-change',{bubbles:true,composed:true,detail:{value:this.value}}));
 }
 #stop(){cancelAnimationFrame(this.#request);this.#request=0;this.#running=false}
 #run(){
  if(this.#value===100){this.#set(0,false);this.#flow(0)}
  this.#start=performance.now();this.#from=this.#value;this.#running=true;
  const tick=now=>{
   if(!this.#running)return;
   const visual=Math.min(100,this.#from+(now-this.#start)/30);
   const next=visual===100?100:Math.floor(visual);
   this.#flow(visual);
   if(next===100)this.#stop();
   if(next!==this.#value)this.#set(next,next===100);
   if(this.#running)this.#request=requestAnimationFrame(tick);
  };
  this.#request=requestAnimationFrame(tick);
 }
 #flow(value){
  this.#last=value;
  const v=value/100;
  const reduced=this.#motion.matches;
  const {plume,seat,pressure,runner}=this.#parts;
  const feed=this.#parts['pipe-flow'],light=this.#parts['wash-flare'];
  const charging=smooth(stage(v,0,.19))*(1-smooth(stage(v,.24,.46)));
  const opened=reduced?(v>=.41&&v<.85?1:0):smooth(stage(v,.22,.41))*(1-smooth(stage(v,.68,.92)));
  const drain=reduced?(v>=.50&&v<1?.58:0):smooth(stage(v,.34,.50))*(1-smooth(stage(v,.70,1)));
  const flutter=reduced?1:.79+.21*Math.sin(78*v)**2;
  const hose=opened*flutter;
  seat.style.transform='translateY('+(-opened*28)+'px)';
  feed.style.opacity=String(hose);
  feed.style.strokeDashoffset=reduced?'0':String(-169*v);
  plume.style.opacity=String(drain*flutter);
  pressure.style.opacity=String(.15+.75*charging+.17*opened);
  pressure.style.transform=reduced?'':('scale('+(1+.18*charging)+')');
  const strike=reduced||v<=.40||v>=.64?0:Math.sin(Math.PI*stage(v,.40,.64))**2;
  const hit=this.#parts['wash-spark'];
  hit.style.opacity=String(strike);
  hit.style.transform='translateX('+((1-strike)*-11)+'px)';
  light.style.opacity=String(unit(Math.max(charging*.53,drain*.75+strike*.23)));
  runner.style.transform=reduced?'':('rotate('+(v*132+smooth(stage(v,.15,.78))*510)+'deg)');
 }
 #render(){
  if(!this.#field)return;
  this.#field.disabled=this.disabled;
  const a=this.#controls[0],b=this.#controls[1],v=this.#value;
  const s=selector=>this.#svg.querySelector(selector).style;
  a.textContent=this.#running?'Pause purge':v===0?'Start purge':v===100?'Run again':'Resume purge';
  b.disabled=!v&&!this.#running;
  this.shadowRoot.querySelector('progress').value=v;
  s('.arc').strokeDasharray=v+' 100';s('.needle').transform='rotate('+(v*3.6)+'deg)';
  this.#output.value=v===100?'PURGED':v+'% · '+(this.#running?'RUNNING':v?'PAUSED':'READY');
 }
}
if(!customElements.get('lumen-purge'))customElements.define('lumen-purge',LumenControl);
export {LumenControl};
