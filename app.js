const scenes=[...document.querySelectorAll('.scene')];
const steps=[...document.querySelectorAll('.progress span')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,busy=false;
function shower(){
 if(reduced.matches)return;
 document.querySelectorAll('.petal').forEach(p=>p.remove());
 for(let i=0;i<32;i++){
  const p=document.createElement('span');p.className='petal';p.setAttribute('aria-hidden','true');
  p.style.left=Math.random()*100+'vw';p.style.setProperty('--drift',(Math.random()*180-90)+'px');p.style.setProperty('--duration',(4+Math.random()*2)+'s');p.style.animationDelay=Math.random()*.8+'s';
  document.body.append(p);setTimeout(()=>p.remove(),7000);
 }
}
function show(index){
 scenes[current].hidden=true;scenes[current].classList.remove('active','leaving');current=index;
 scenes[current].hidden=false;scenes[current].classList.add('active');
 steps.forEach((s,i)=>{if(i===(index===0?0:index===3?2:1))s.setAttribute('aria-current','step');else s.removeAttribute('aria-current')});
 scenes[current].querySelector('h1').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});busy=false;
 if(index===3)shower();
}
document.querySelectorAll('[data-next]').forEach(button=>button.addEventListener('click',()=>{
 if(busy)return;busy=true;scenes[current].classList.add('leaving');
 setTimeout(()=>show(Number(button.dataset.next)),reduced.matches?0:(current<2?650:150));
}));
document.getElementById('replay').addEventListener('click',()=>{document.querySelectorAll('.petal').forEach(p=>p.remove());show(0)});
document.getElementById('petals').addEventListener('click',shower);
// Layered, open French-style rose with turned outer petals and a dense rosette.
const roseLayers=[{n:9,r:27,w:20,h:22,offset:0},{n:11,r:20,w:15,h:17,offset:17},{n:10,r:13,w:11,h:13,offset:5},{n:8,r:7,w:7,h:9,offset:24}];
const rosePetals=roseLayers.map((layer,j)=>Array.from({length:layer.n},(_,i)=>{
 const a=i*360/layer.n+layer.offset,w=layer.w,h=layer.h,r=layer.r;
 return '<g transform="rotate('+a+') translate(0 '+(-r)+')"><path d="M'+(-w)+' 3 C'+(-w-3)+' '+(-h+3)+' '+(-w*.38)+' '+(-h-5)+' 0 '+(-h*.78)+' C'+(w*.48)+' '+(-h-5)+' '+(w+4)+' '+(-h+4)+' '+w+' 3 Q'+(w*.48)+' '+(h*.7)+' 0 '+(h*.65)+' Q'+(-w*.65)+' '+(h*.62)+' '+(-w)+' 3Z" fill="url(#frenchPetal'+(j%2)+')" stroke="#8f0b23" stroke-width=".6"/><path d="M'+(-w+2)+' 0 Q'+(-w*.8)+' '+(-h*.9)+' 0 '+(-h*.68)+' Q'+(w*.8)+' '+(-h*.9)+' '+(w-2)+' 0" fill="none" stroke="#ff8585" stroke-opacity=".55" stroke-width="1.1"/><path d="M'+(-w*.65)+' 3 Q0 '+(h*.6)+' '+(w*.6)+' 3" fill="none" stroke="#72061c" stroke-opacity=".28" stroke-width="1"/></g>';
}).join('')).join('');
const rose='<linearGradient id="frenchPetal0" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#f55660"/><stop offset=".35" stop-color="#d61d36"/><stop offset="1" stop-color="#85091f"/></linearGradient><linearGradient id="frenchPetal1" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#ef4655"/><stop offset=".45" stop-color="#bd102c"/><stop offset="1" stop-color="#70071d"/></linearGradient><g id="rose"><circle r="40" fill="#8f0b23"/>'+rosePetals+'<path d="M-4 1Q-7-7 2-7Q10-3 4 4Q-2 8-4 1" fill="#b81330" stroke="#f15d65" stroke-width="1"/></g>';
document.getElementById('flowers').innerHTML=`<svg viewBox="0 0 390 350" role="img" aria-label="Букет семи красных французских роз с пышными многослойными лепестками в бумажной обёртке с красной атласной лентой"><defs><linearGradient id="red" x2="1" y2="1"><stop stop-color="#ff6670"/><stop offset=".45" stop-color="#dc233c"/><stop offset="1" stop-color="#8c0925"/></linearGradient><radialGradient id="inner" cx=".3" cy=".2"><stop stop-color="#f04c5b"/><stop offset="1" stop-color="#a30929"/></radialGradient><linearGradient id="paper" x2="1" y2="1"><stop stop-color="#fff7e8"/><stop offset="1" stop-color="#cba77e"/></linearGradient>${rose}</defs><g stroke="#607550" stroke-width="4" fill="none"><path d="M196 296L120 112M196 296L160 76M196 296L219 77M196 296L267 118M196 296L194 136"/></g><g fill="#46664b" stroke="#91a479" stroke-width=".7"><path d="M160 227Q79 195 64 130Q133 142 160 227Z"/><path d="M229 226Q306 183 325 122Q253 140 229 226Z"/><path d="M157 165Q104 128 108 65Q157 105 157 165Z"/><path d="M225 171Q291 121 279 67Q230 100 225 171Z"/><path d="M181 135Q149 76 183 32Q202 88 181 135Z"/><path d="M159 219L78 151M229 218L311 143" fill="none"/></g><g><use href="#rose" transform="translate(148 87) rotate(-25) scale(.88)"/><use href="#rose" transform="translate(219 83) rotate(15) scale(.94)"/><use href="#rose" transform="translate(102 139) rotate(-32) scale(.85)"/><use href="#rose" transform="translate(273 137) rotate(28) scale(.85)"/><use href="#rose" transform="translate(191 130) rotate(8)"/><use href="#rose" transform="translate(143 176) rotate(-12) scale(.88)"/><use href="#rose" transform="translate(235 179) rotate(20) scale(.88)"/></g><path d="M78 183L166 329L213 336L310 185L198 238Z" fill="url(#paper)"/><path d="M78 183L198 238L213 336L152 279Z" fill="#fff3de"/><path d="M310 185L198 238L166 329" fill="none" stroke="#b8916e" opacity=".6"/><path d="M94 203L158 291M290 209L227 301" stroke="#fff7e8" opacity=".6" fill="none"/><path d="M163 286Q193 299 227 285" stroke="#b51a35" stroke-width="13" fill="none"/><path d="M194 291C143 251 125 295 194 291C239 252 261 298 194 291M194 291L165 325M194 291L226 329" fill="none" stroke="#d92d43" stroke-width="8" stroke-linecap="round"/><path d="M194 291C143 251 125 295 194 291C239 252 261 298 194 291" fill="none" stroke="#ff7780" stroke-width="1.5"/></svg>`;
