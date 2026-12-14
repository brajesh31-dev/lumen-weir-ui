const mode="weir";
const unit=n=>Math.min(1,Math.max(0,n));
const stage=(t,a,b)=>unit((t-a)/(b-a));
const smooth=v=>v*v*(3-2*v);
const decay=v=>1-(1-v)**3;
const mix=(x,y,t)=>x+(y-x)*t;
const rest=open=>({lift:open?92:0,spill:open?1:0,reach:open?1:0,head:open?1:0,tension:0,glow:open?.54:0,splash:0,impact:0});
class LumenControl extends HTMLElement {
  static observedAttributes=['value','disabled'];
  #value=0;
  #control;
  #graphic;
  #output;
  #motion=matchMedia('(prefers-reduced-motion: reduce)');
  #frame=0;
  #pose=rest(false);
  #parts;
  #motionChanged=()=>this.#snap();
  #primeAt=null;
  #readyAt=0;
  #strength=.58;
  #pointerCancel=()=>{this.#graphic.classList.remove('primed');this.#primeAt=null;this.#readyAt=0;this.#strength=.58};
  #prime=()=>{if(!this.disabled&&!this.#value&&!this.#motion.matches&&this.#primeAt===null){
    this.#primeAt=performance.now();this.#graphic.classList.add('primed')
  }};
  #releasePrime=()=>{if(this.#primeAt===null)return;
    this.#strength=.58+.42*unit((performance.now()-this.#primeAt)/520);
    this.#readyAt=performance.now();this.#primeAt=null;this.#graphic.classList.remove('primed')
  };
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    root.innerHTML=`<style>:host{display:block;color:#eaf7ed;font:500 .94rem/1.5 system-ui,sans-serif}article{border:1px solid #5a827b;border-radius:14px;overflow:hidden;background:linear-gradient(152deg,#244045,#112427 68%)}svg{width:100%;display:block;aspect-ratio:2/1;background:#112125}section{padding:.8rem 1rem 1.15rem}h2{font:600 1.4rem/1.2 Georgia,serif;margin:0}p{color:#c8dfd9;margin:.26rem 0 .75rem}.row{display:flex;flex-wrap:wrap;gap:.45rem 1rem;align-items:center;justify-content:space-between}input{accent-color:#88f8c8;box-sizing:border-box;max-width:100%;min-height:44px}select,button{color:#ecfaef;background:#102528;border:1px solid #7db7a6;border-radius:7px;padding:.42rem .75rem;min-height:44px;font:inherit}:is(input,button,select):focus-visible{outline:3px solid #fbd59b;outline-offset:4px}output{font:600 .83rem/1.5 system-ui,sans-serif;color:#bff6da;letter-spacing:.085em}.gate,.spill,.splash,.upstream,.stream-light,.drawbar,.signal{transition:none}
.primed .drawbar{animation:take-load 225ms ease-out both}.primed .priming-ring{animation:take-load 430ms ease-out both}
@keyframes take-load{0%{opacity:.42}65%{opacity:.92}100%{opacity:1}}.priming-ring{opacity:.15;transition:opacity 90ms ease-out}
@media(prefers-reduced-motion:reduce){.priming-ring{transition:none}.primed .drawbar,.primed .priming-ring{animation:none}}</style><article><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 360" aria-hidden="true"><defs>
<linearGradient id="night" x2="0" y2="1"><stop stop-color="#182b2e"/><stop offset="1" stop-color="#09191c"/></linearGradient>
<linearGradient id="glass" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#163237"/><stop offset=".48" stop-color="#45797a"/><stop offset=".54" stop-color="#1b444a"/><stop offset="1" stop-color="#93b6b5"/></linearGradient>
<linearGradient id="steel"><stop stop-color="#344749"/><stop offset=".32" stop-color="#b8bbb1"/><stop offset=".52" stop-color="#465b5b"/><stop offset="1" stop-color="#788584"/></linearGradient>
<linearGradient id="brass" x2="0" y2="1"><stop stop-color="#b39366"/><stop offset=".47" stop-color="#f4c381"/><stop offset=".53" stop-color="#947049"/><stop offset="1" stop-color="#453630"/></linearGradient>
<linearGradient id="water" x2="0" y2="1"><stop stop-color="#a1f6d6" stop-opacity=".5"/><stop offset=".2" stop-color="#66ebc8" stop-opacity=".84"/><stop offset=".9" stop-color="#196866" stop-opacity=".85"/><stop offset="1" stop-color="#0c434e"/></linearGradient>
<radialGradient id="flare"><stop stop-color="#a8fbd0" stop-opacity=".34"/><stop offset="1" stop-color="#a8fbd0" stop-opacity="0"/></radialGradient>
<pattern id="mach" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M-1 1L1-1M0 11L11 0M10 12L12 10" stroke="#b4d0bd" opacity=".095"/></pattern>
<pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 0H28M0 0V28" stroke="#d8efe5" opacity=".11"/><circle r="1.4" fill="#eff8eb" opacity=".14"/></pattern>
</defs><rect x="5" y="5" width="710" height="350" rx="18" fill="#111b1e" stroke="#5e7775" stroke-width="2"/><rect x="18" y="18" width="684" height="324" rx="9" fill="url(#night)" stroke="#536f70"/><rect x="18" y="18" width="684" height="324" rx="9" fill="url(#grid)"/><path d="M28 67V28H67M653 28H692V67M692 293V332H653M67 332H28V293" fill="none" stroke="#b17f52" stroke-width="2"/>
<g fill="url(#brass)"><circle cx="35" cy="35" r="4"/><circle cx="685" cy="35" r="4"/><circle cx="35" cy="325" r="4"/><circle cx="685" cy="325" r="4"/></g>
<rect x="47" y="44" width="160" height="22" rx="2" fill="#182629" stroke="#395c59"/><text x="56" y="59" fill="#b5ccbf" font-family="monospace" font-size="11" letter-spacing="3">LUMEN / LAB 03</text>
<path d="M48 291H672" stroke="#73958a" opacity=".3"/><text x="49" y="314" fill="#b5ccbf" opacity=".88" font-family="monospace" font-size="12" letter-spacing="3">FLOW INSTRUMENTATION</text><rect x="179" y="82" width="362" height="199" rx="12" fill="url(#steel)" stroke="#a2b1ab"/><rect x="189" y="92" width="342" height="179" rx="7" fill="url(#glass)" stroke="#19292b" stroke-width="3"/><rect x="193" y="96" width="334" height="171" rx="5" fill="url(#mach)"/><ellipse cx="391" cy="181" rx="215" ry="127" fill="url(#flare)"/><defs><clipPath id="bay"><rect x="196" y="98" width="328" height="167" rx="4"/></clipPath></defs>
<g clip-path="url(#bay)">
<g class="upstream"><path d="M198 203h326v78H198z" fill="url(#water)"/><path class="surface" d="M196 203Q222 192 259 204T320 205T382 204T450 203T526 203" stroke="#cbffee" fill="none" stroke-width="2"/></g>
<ellipse class="stream-light" cx="359" cy="226" rx="129" ry="85" fill="url(#flare)"/>
<g class="spill"><path d="M302 161Q359 143 418 161C417 189 439 223 452 265H268Q293 217 302 161Z" fill="url(#water)"/><path d="M309 161Q304 204 285 263M327 158Q320 210 319 263M350 157Q349 208 348 263M376 156Q377 208 387 263M400 159Q404 215 432 263" stroke="#ccfff2" opacity=".71" fill="none" stroke-width="2"/><path d="M292 234q23-4 41 4m19-6q13 1 31 5m12 5q16-1 32 8" stroke="#e0fff5" opacity=".68" fill="none" stroke-width="3" stroke-linecap="round"/></g>
<g class="splash" fill="none" stroke="#d5fff0" stroke-width="2"><ellipse cx="360" cy="259" rx="89" ry="5"/><ellipse cx="360" cy="258" rx="51" ry="2"/><path d="M296 250q-14-18-27-19m21 21q-20-9-38-7m179 12q12-14 30-16m-28 12q15-8 27-7"/></g>
<g class="impact" fill="none" stroke="#d2ffe5">
<path d="M273 255q16-16 25-17m-43 18q12-11 30-12m153-8q18 4 38 19m-32-7q19 1 26 9" stroke-width="2.6" stroke-linecap="round"/>
<path d="M274 257q53-8 91-3t91 3m-176 3q62-7 99-4t69 5" stroke-opacity=".74" stroke-width="2"/>
<path d="M272 239l1-7m19 3l4-5m142 4l8-4m12 15l5-8m-6-6l9-1" stroke-width="2.6" stroke-linecap="round"/>
</g><g class="gate"><rect x="295" y="112" width="130" height="125" rx="6" fill="url(#steel)" stroke="#111e20" stroke-width="4"/><rect x="304" y="122" width="112" height="103" fill="url(#mach)"/><path d="M314 143h92m-92 23h92m-92 23h92m-92 23h92" stroke="#cae2d7" opacity=".45"/><path d="M306 232h109" stroke="url(#brass)" stroke-width="7"/><rect x="352" y="56" width="16" height="62" fill="url(#brass)" stroke="#382a25"/><path class="drawbar" d="M352 118h16v21h-16z" fill="#ffdda2"/><path d="M302 199q37-6 57 0t61-1" fill="none" stroke="#e1fff5" stroke-opacity=".45"/></g>
</g><path d="M199 252l171-156h29L232 252zM418 97h11L263 254h-16z" fill="#cbfff1" opacity=".11"/><path d="M194 125V99h328" fill="none" stroke="#c2ebd8" opacity=".63"/>
<path d="M291 97v164m138-164v164" stroke="url(#brass)" stroke-width="5"/><path d="M552 139h32v72h-32m-384-72h-32v72h32" fill="none" stroke="#699288" stroke-width="4"/><circle class="priming-ring" cx="611" cy="175" r="24" fill="none" stroke="#ffce83" stroke-width="2"/><circle class="signal" cx="611" cy="175" r="11" fill="#e9a979"/><circle cx="611" cy="175" r="17" fill="none" stroke="#a58f73"/></svg><section><h2>Weir Gate</h2><p>Lift the upstream gate and watch the siphon catch.</p><div class="row"><button type="button" aria-pressed="false">Lift gate</button><output aria-hidden="true"></output></div></section></article>`;
    this.#control=root.querySelector('button,input,select');
    this.#graphic=root.querySelector('svg');
    this.#output=root.querySelector('output');
    this.#parts=Object.fromEntries(['gate','spill','splash','upstream','stream-light','drawbar','signal','impact'].map(n=>[n,this.#graphic.querySelector('.'+n)]));
    this.#control.addEventListener('pointerdown',this.#prime);
    this.#control.addEventListener('pointerup',this.#releasePrime);
    for(const name of ['pointercancel','blur'])this.#control.addEventListener(name,this.#pointerCancel);
    this.#control.addEventListener('pointerleave',()=>{if(this.#primeAt!==null)this.#pointerCancel()});
    this.#control.addEventListener('keyup',event=>{if(event.key===' '||event.key==='Enter')this.#releasePrime()});
    this.#control.addEventListener('keydown',event=>{if(event.key===' '||event.key==='Enter')this.#prime()});
    this.#control.addEventListener("click",()=>{
      this.#releasePrime();
      const effort=performance.now()-this.#readyAt<250?this.#strength:.58;
      this.#pointerCancel();
      this.#update(1-this.#value,true,effort);
    });
    this.#paint(this.#pose);
  }
  connectedCallback(){this.#motion.addEventListener('change',this.#motionChanged);this.#snap();this.#render()}
  disconnectedCallback(){this.#motion.removeEventListener('change',this.#motionChanged);this.#pointerCancel();this.#snap()}
  attributeChangedCallback(name,oldValue,newValue){
    if(name==='value')this.#update(newValue??0,false);
    else { if(this.disabled)this.#pointerCancel();this.#render() }
  }
  get value(){return this.#value}
  set value(value){this.#update(value,false)}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(value){this.toggleAttribute('disabled',Boolean(value))}
  #update(value,emit,effort=.58){
    if((typeof value!=='number'&&typeof value!=='string')||String(value).trim()===''||!Number.isFinite(Number(value)))return;
    const prior=this.#value;
    this.#value=Math.min(1,Math.max(0,Math.round(Number(value))));
    this.#render();
    if(prior!==this.#value)this.#animate(effort);
    if(emit&&prior!==this.#value)this.dispatchEvent(new CustomEvent('lumen-value-change',{bubbles:true,composed:true,detail:{value:this.#value}}));
  }
  #snap(){
    cancelAnimationFrame(this.#frame);this.#frame=0;
    this.#paint(rest(Boolean(this.#value)));
  }
  #animate(effort){
    cancelAnimationFrame(this.#frame);
    if(!this.isConnected||this.#motion.matches){this.#snap();return}
    const from={...this.#pose}, start=performance.now(), open=Boolean(this.#value);
    const duration=open?1310:940;
    const tick=now=>{
      const t=Math.max(0,now-start);
      if(t>=duration){this.#snap();return}
      let pose;
      if(open){
        const lift=decay(stage(t,132,505)), brake=stage(t,505,742);
        const spill=smooth(stage(t,250,544)), fall=smooth(stage(t,273,625)), draw=smooth(stage(t,377,1160));
        const recoil=(from.lift<24?1:0)*(3+6*effort)*Math.sin(brake*Math.PI)*(1-brake);
        pose={lift:mix(from.lift,92,lift)+recoil,spill:mix(from.spill,1,spill),
          reach:mix(from.reach,1,fall),head:mix(from.head,1,draw),
          tension:mix(from.tension,0,smooth(stage(t,172,490)))+Math.sin(Math.PI*stage(t,0,270))*.9*(1-from.lift/100),
          glow:mix(from.glow,.54,spill)+.41*Math.sin(Math.PI*stage(t,300,1140)),
          splash:mix(from.splash,0,smooth(stage(t,190,1070)))+(.55+.32*effort)*Math.sin(Math.PI*stage(t,390,1240))**2,
          impact:mix(from.impact,0,smooth(stage(t,0,340)))+(.24+.74*effort)*Math.sin(Math.PI*stage(t,477,793))**2};
      }else{
        const slide=smooth(stage(t,0,470)), cutoff=smooth(stage(t,138,550)), drain=smooth(stage(t,330,890));
        pose={lift:mix(from.lift,0,slide),spill:mix(from.spill,0,cutoff),
          reach:mix(from.reach,0,smooth(stage(t,204,670))),head:mix(from.head,0,drain),
          tension:mix(from.tension,0,smooth(stage(t,0,240))),
          glow:mix(from.glow,0,smooth(stage(t,190,800))),
          splash:mix(from.splash,0,smooth(stage(t,140,820)))+.33*from.spill*Math.sin(Math.PI*stage(t,338,890))**2,
          impact:mix(from.impact,0,smooth(stage(t,0,196)))};
      }
      this.#paint(pose);
      this.#frame=requestAnimationFrame(tick);
    };
    this.#frame=requestAnimationFrame(tick);
  }
  #paint(pose){
    this.#pose=pose;
    const {gate,spill,splash,upstream,drawbar,signal,impact}=this.#parts;
    gate.style.transform='translateY('+(-pose.lift)+'px)';
    spill.style.opacity=String(.04+.96*pose.spill);
    spill.style.transform='translateY('+((1-pose.reach)*161)+'px)';
    upstream.style.transform='translateY('+(pose.head*13)+'px)';
    const f=unit(pose.splash);
    splash.style.opacity=String(f);splash.style.transform='translate('+((1-f)*17)+'px '+((1-f)*7)+'px) scale('+(1-(1-f)*.045)+')';
    const energy=unit(pose.impact);
    impact.style.opacity=String(energy);
    impact.style.transform='translateY('+((1-energy)*8)+'px)';
    this.#parts['stream-light'].style.opacity=String(unit(pose.glow+energy*.29));
    drawbar.style.opacity=String(unit(pose.tension));
    const g=unit(pose.glow*1.6);
    signal.style.fill='rgb('+Math.round(mix(229,141,g))+' '+Math.round(mix(171,255,g))+' '+Math.round(mix(118,202,g))+')';
  }
  #render(){
    this.#control.disabled=this.disabled;
    const open=this.#value===1;
    this.#graphic.classList.toggle('open',open);
    this.#control.setAttribute('aria-pressed',String(open));
    this.#control.textContent=open?'Lower gate':'Lift gate';
    this.#output.value=open?'DISCHARGING':'SEALED';
  }
}
if(!customElements.get('lumen-'+mode))customElements.define('lumen-'+mode,LumenControl);
export {LumenControl};
