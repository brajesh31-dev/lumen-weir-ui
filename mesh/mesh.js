
const cap=(value,min,max)=>Math.min(max,Math.max(min,Math.round(value)));
const normalize=(value,fallback,max)=>{
  if((typeof value!=='number'&&typeof value!=='string')||String(value).trim()===''||!Number.isFinite(Number(value)))return fallback;
  return cap(Number(value),0,max);
};
class LumenControl extends HTMLElement{
 static observedAttributes=['value','disabled'];
 #value=1;
 #controls; #svg; #output; #field;
 
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>:host{display:block;color:#ecf8ef;font:500 .95rem/1.5 system-ui,sans-serif}article{overflow:hidden;border:1px solid #5a827b;border-radius:14px;background:linear-gradient(152deg,#244045,#112427 68%)}svg{width:100%;display:block;aspect-ratio:2/1;background:#112125}.under{padding:.85rem 1rem 1.15rem}h2{font:600 1.42rem/1.2 Georgia,serif;margin:0}p{color:#c8dfd9;margin:.27rem 0 .7rem}fieldset{display:flex;flex-wrap:wrap;gap:.55rem 1rem;align-items:center;min-inline-size:0;padding:0;border:0;margin:0}label{display:flex;align-items:center;gap:.45rem}button{color:#ecfaef;background:#102528;border:1px solid #7db7a6;border-radius:7px;padding:.42rem .75rem;min-height:44px;font:inherit}input{accent-color:#88f8c8;box-sizing:border-box;max-width:100%;min-height:44px}input[type=range]{width:clamp(88px,31vw,148px)}progress{max-width:100%;accent-color:#88f8c8}:is(input,button):focus-visible{outline:3px solid #fbd59b;outline-offset:4px}button:disabled{opacity:.61}output{display:block;margin-top:.5rem;font:600 .83rem/1.5 system-ui,sans-serif;color:#bff6da;letter-spacing:.07em}.pipe{fill:none;stroke:url(#water);stroke-width:18;stroke-linecap:round;stroke-linejoin:round}.left,.right,.yoke,.charge,.piston,.band,.low,.high,.arc,.needle,.screen{transition:transform 470ms cubic-bezier(.2,.8,.3,1),opacity 470ms ease,stroke-width 470ms ease}.yoke{transform-origin:360px 138px}.charge{transform-origin:360px 254px}.band{transform-origin:180px 0}.needle{transform-origin:360px 177px;transition:none}.arc{transition:none}.screen{opacity:.12}.screen.on{opacity:1}@media(prefers-reduced-motion:reduce){.left,.right,.yoke,.charge,.piston,.band,.low,.high,.arc,.needle,.screen{transition:none}}</style><article><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 360" aria-hidden="true"><defs><linearGradient id="plate" x2="0" y2="1"><stop stop-color="#253b40"/><stop offset="1" stop-color="#112528"/></linearGradient><linearGradient id="glass" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#102d34"/><stop offset=".38" stop-color="#28706f"/><stop offset=".44" stop-color="#184b51"/><stop offset="1" stop-color="#89b8b1"/></linearGradient><linearGradient id="metal"><stop stop-color="#314141"/><stop offset=".36" stop-color="#d4dbbd"/><stop offset=".6" stop-color="#7c8b80"/><stop offset="1" stop-color="#b29a74"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#88fee0" stop-opacity=".73"/><stop offset="1" stop-color="#1f7778"/></linearGradient><pattern id="optic" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 0H24M0 0V24" stroke="#c0eccf" stroke-opacity=".14"/><circle fill="#aad6bd" fill-opacity=".4" r="1"/></pattern><radialGradient id="ambient"><stop stop-color="#91f5c0" stop-opacity=".230"/><stop offset="1" stop-color="#91f5c0" stop-opacity="0"/></radialGradient></defs><rect x="5" y="5" width="710" height="350" rx="18" fill="#152225" stroke="#688786" stroke-width="2"/><rect x="18" y="18" width="684" height="324" rx="9" fill="url(#plate)" stroke="#526e70"/><rect x="18" y="18" width="684" height="324" rx="9" fill="url(#optic)"/><ellipse cx="360" cy="181" rx="239" ry="111" fill="url(#ambient)"/><path d="M28 67V28H67M653 28H692V67M692 293V332H653M67 332H28V293" fill="none" stroke="#b58455" stroke-width="2"/><path d="M42 282h636m-636 9h636" stroke="#a3cab8" opacity=".25"/><rect x="47" y="44" width="192" height="24" rx="3" fill="#152426" stroke="#58817b"/><text x="56" y="61" fill="#c6e0cd" font-family="monospace" font-size="12" letter-spacing="3">MESH / 08</text><defs><pattern id="coarse" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h8v8" fill="none" stroke="#ebca93" stroke-width="1.1"/></pattern><pattern id="fine" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0h5v5" fill="none" stroke="#aee9d2" stroke-width="1.1"/></pattern><pattern id="polish" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0h3v3" fill="none" stroke="#e6d4ff" stroke-width=".7"/></pattern></defs><path d="M209 236l165-60 134 50-165 47z" fill="url(#glass)" stroke="#95c8ba" stroke-width="2"/><g class="layers"><path class="screen s1" d="M209 223l165-60 134 50-165 47z" fill="url(#coarse)" stroke="#ebca93"/><path class="screen s2" d="M209 219l165-60 134 50-165 47z" fill="url(#fine)" stroke="#aee9d2"/><path class="screen s4" d="M209 215l165-60 134 50-165 47z" fill="url(#polish)" stroke="#e6d4ff"/></g><path d="M209 227v-86m299 77v-86m-165 131v-86m31-81v-18" stroke="url(#metal)" opacity=".7" stroke-width="3"/><text x="49" y="313" fill="#b5ccbf" font-family="monospace" font-size="12" letter-spacing="3">FLOW INSTRUMENTATION</text></svg><div class="under"><h2>Screen Stack</h2><p>Combine three independent filter screens and inspect the layered result.</p><fieldset aria-label="Screen Stack"><label><input id="main" type="checkbox" data-bit="1" checked> Coarse</label><label><input type="checkbox" data-bit="2"> Fine</label><label><input type="checkbox" data-bit="4"> Polish</label></fieldset><output aria-hidden="true"></output></div></article>`;
  this.#svg=root.querySelector('svg');
  this.#output=root.querySelector('output');
  this.#field=root.querySelector('fieldset');
  this.#controls=[...root.querySelectorAll('button,input')];
  const [a,b]=this.#controls;
  for(const input of this.#controls)input.addEventListener('change',()=>this.#set(this.#controls.reduce((n,el)=>n|(el.checked?+el.dataset.bit:0),0),true));
 }
 connectedCallback(){this.#render()}
 
 attributeChangedCallback(name,_,value){
   if(name==='value'){
    this.value=value===null?1:value;
   } else {
    
    this.#render();
   }
 }
 get value(){return this.#value}
 set value(value){this.#set(value,false)}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(value){this.toggleAttribute('disabled',Boolean(value))}
 #set(value,emit){
  const last=this.#value;
  this.#value=normalize(value,last,7);
  this.#render();
  if(emit&&last!==this.#value)this.dispatchEvent(new CustomEvent('lumen-value-change',{bubbles:true,composed:true,detail:{value:this.value}}));
 }
 
 #render(){
  if(!this.#field)return;
  this.#field.disabled=this.disabled;
  const a=this.#controls[0],b=this.#controls[1],v=this.#value;
  const s=selector=>this.#svg.querySelector(selector).style;
  for(const input of this.#controls){
    const bit=+input.dataset.bit, enabled=!!(v&bit), screen=this.#svg.querySelector('.s'+bit);
    input.checked=enabled;screen.classList.toggle('on',enabled);
    screen.style.transform='translateY('+(enabled?-14*Math.log2(bit)-13:0)+'px)';
  }
  const count=this.#controls.filter(el=>el.checked).length;
  this.#output.value=count+' OF 3 SCREENS';
 }
}
if(!customElements.get('lumen-mesh'))customElements.define('lumen-mesh',LumenControl);
export {LumenControl};
