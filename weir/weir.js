const mode="weir";
class LumenControl extends HTMLElement {
  static observedAttributes=['value','disabled'];
  #value=0;
  #control;
  #graphic;
  #output;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    root.innerHTML=`<style>:host{display:block;color:#eaf7ed;font:500 .94rem/1.5 system-ui,sans-serif}article{border:1px solid #5a827b;border-radius:14px;overflow:hidden;background:linear-gradient(152deg,#244045,#112427 68%)}svg{width:100%;display:block;aspect-ratio:2/1;background:#112125}section{padding:.8rem 1rem 1.15rem}h2{font:600 1.4rem/1.2 Georgia,serif;margin:0}p{color:#c8dfd9;margin:.26rem 0 .75rem}.row{display:flex;flex-wrap:wrap;gap:.45rem 1rem;align-items:center;justify-content:space-between}input{accent-color:#88f8c8;box-sizing:border-box;max-width:100%;min-height:44px}select,button{color:#ecfaef;background:#102528;border:1px solid #7db7a6;border-radius:7px;padding:.42rem .75rem;min-height:44px;font:inherit}:is(input,button,select):focus-visible{outline:3px solid #fbd59b;outline-offset:4px}output{font:600 .83rem/1.5 system-ui,sans-serif;color:#bff6da;letter-spacing:.085em}.gate,.column,.marker,.branch,.spill,.signal{transition-property:transform,opacity,fill;transition-duration:540ms;transition-timing-function:cubic-bezier(.2,.8,.29,1)}.gate{transform:translateY(0)}.spill,.branch{opacity:.17}.spill{transition-delay:0s;opacity:.04}.signal{fill:#e5ab76}.open .gate{transform:translateY(-92px)}.open .spill{transition-delay:120ms;opacity:1}.open .signal{fill:#8dffca}.race0 .b0,.race1 .b1,.race2 .b2{opacity:1}.column{transform:translateY(var(--column,0px))}.marker{transform:translateY(var(--marker,0px))}@media(prefers-reduced-motion:reduce){.gate,.column,.marker,.branch,.spill,.signal,.open .spill{transition:none}}</style><article><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 360" aria-hidden="true"><defs>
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
<g clip-path="url(#bay)"><path d="M198 203h326v62H198z" fill="url(#water)"/><path d="M196 203Q222 192 259 204T320 205T382 204T450 203T526 203" stroke="#cbffee" fill="none" stroke-width="2"/>
<g class="gate"><rect x="295" y="112" width="130" height="125" rx="6" fill="url(#steel)" stroke="#111e20" stroke-width="4"/><rect x="304" y="122" width="112" height="103" fill="url(#mach)"/><path d="M314 143h92m-92 23h92m-92 23h92m-92 23h92" stroke="#cae2d7" opacity=".45"/><path d="M306 232h109" stroke="url(#brass)" stroke-width="7"/><rect x="352" y="56" width="16" height="62" fill="url(#brass)" stroke="#382a25"/></g>
<g class="spill"><path d="M300 200q54-22 120 0l25 65H278z" fill="url(#water)"/><path d="M319 201L304 264m38-70l-6 72m30-75l5 75m18-71l19 68" stroke="#b6fff0" opacity=".65" stroke-width="2"/></g></g><path d="M199 252l171-156h29L232 252zM418 97h11L263 254h-16z" fill="#cbfff1" opacity=".11"/><path d="M194 125V99h328" fill="none" stroke="#c2ebd8" opacity=".63"/>
<path d="M291 97v164m138-164v164" stroke="url(#brass)" stroke-width="5"/><path d="M552 139h32v72h-32m-384-72h-32v72h32" fill="none" stroke="#699288" stroke-width="4"/><circle class="signal" cx="611" cy="175" r="11" fill="#e9a979"/><circle cx="611" cy="175" r="17" fill="none" stroke="#a58f73"/></svg><section><h2>Weir Gate</h2><p>Lift the upstream gate and watch the siphon catch.</p><div class="row"><button type="button" aria-pressed="false">Lift gate</button><output aria-hidden="true"></output></div></section></article>`;
    this.#control=root.querySelector('button,input,select');
    this.#graphic=root.querySelector('svg');
    this.#output=root.querySelector('output');
    this.#control.addEventListener("click",()=>this.#update(1-this.#value,true));
  }
  connectedCallback(){this.#render()}
  attributeChangedCallback(name,oldValue,newValue){
    if(name==='value')this.#update(newValue??0,false);
    else this.#render();
  }
  get value(){return this.#value}
  set value(value){this.#update(value,false)}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(value){this.toggleAttribute('disabled',Boolean(value))}
  #update(value,emit){
    if((typeof value!=='number'&&typeof value!=='string')||String(value).trim()===''||!Number.isFinite(Number(value)))return;
    const prior=this.#value;
    this.#value=Math.min(1,Math.max(0,Math.round(Number(value))));
    this.#render();
    if(emit&&prior!==this.#value)this.dispatchEvent(new CustomEvent('lumen-value-change',{bubbles:true,composed:true,detail:{value:this.#value}}));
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
