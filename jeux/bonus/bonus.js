import {submitScore} from '../shared/backend.js';
import {plants} from './plants.js';
import {shark} from './shark.js';
import {candy} from './candy.js';
import {birds} from './birds.js';
import {cat} from './cat.js';
const $=s=>document.querySelector(s), screen=$('#screen'), ctx=screen.getContext('2d',{alpha:false}), curtain=$('#curtain'), keys=new Set();
let game,id,request,stamp,start,ended=false,ac,sound=false,run=0,xOffset=0;
const small=matchMedia('(max-width: 580px)');
function fit(){xOffset=id==='candy'&&small.matches?185:0;screen.width=xOffset?430:800;screen.height=500;}
small.addEventListener('change',fit); 
const ids={plants,shark,candy,birds,cat};
const covers={
plants:['#8eaa57','#304c3f','<path d="M0 102h380v68H0" fill="#709353"/><path d="M0 134h380M70 102v68m70-68v68m70-68v68m70-68v68" fill="none" stroke="#304c3f" stroke-opacity=".5"/><path d="M141 118V70m0 29q-29 1-30-29 24 0 30 29m0 0q28-2 28-29-24 0-28 29" fill="#357747" stroke="#24583d" stroke-width="5"/><circle cx="142" cy="58" r="20" fill="#f3c668"/><path d="M226 112V76q0-24 25-24t25 24v36z" fill="#685a79"/><circle cx="243" cy="76" r="4" fill="#e1edcb"/><circle cx="259" cy="76" r="4" fill="#e1edcb"/>'],
shark:['#42a49e','#0f4661','<path d="M0 65q90 17 166-8t214 7V0H0" fill="#93dcbb" fill-opacity=".72"/><path d="M106 100l-36-25 9 44-9 12 42-16q71 37 148-11-13-31-59-33l-19-24-14 28q-48 5-62 25z" fill="#214d68"/><path d="M116 113q65 25 144-9-13 22-62 27-44 1-82-18z" fill="#d3e4d8"/><circle cx="235" cy="93" r="4" fill="#f5d894"/><g fill="#e6c690"><circle cx="282" cy="80" r="4"/><circle cx="302" cy="71" r="5"/><circle cx="318" cy="107" r="4"/></g>'],
candy:['#c27684','#543250','<g transform="translate(113 41) rotate(-17)"><path d="M2 32l-29-19v37zM58 32l29-19v37z" fill="#ffc47f"/><rect width="61" height="57" x="0" y="4" rx="14" fill="#f0934e"/><path d="M5 33h50" stroke="#ffe0a2" stroke-width="10"/></g><g transform="translate(202 59) rotate(19)"><path d="M2 32l-29-19v37zM58 32l29-19v37z" fill="#da9ec5"/><rect width="61" height="57" x="0" y="4" rx="14" fill="#a76b9f"/><path d="M5 33h50" stroke="#efbedb" stroke-width="10"/></g>'],
birds:['#eca060','#664534','<path d="M0 135l120-20 78 13 182-12v54H0z" fill="#845f45"/><path d="M106 139V61m0 40-35-32m35 32 29-34" stroke="#633e35" stroke-width="11" stroke-linecap="round"/><path d="M71 69l28-11 36 9" fill="none" stroke="#ffe2a4" stroke-width="4"/><path d="M99 48q48-42 107 1t55 38" fill="none" stroke="#f1daac" stroke-width="2" stroke-dasharray="4 10"/><circle cx="100" cy="52" r="16" fill="#913e32"/><path d="M110 51l14 6-14 2z" fill="#f9d16c"/><path d="M257 126V82h53v44m-58 0h63" fill="none" stroke="#4d5545" stroke-width="9"/><circle cx="284" cy="89" r="16" fill="#8f9b59"/>'],
cat:['#7472a1','#30334d','<path d="M90 140h200v17H90z" fill="#c19d87"/><path d="M133 100l-5-63 54 28 41-4 39-25-3 69q-1 48-63 48-56 0-63-53z" fill="#f0c687"/><path d="M141 54l30 17-28 12zm108-1-18 17 19 13z" fill="#c77d71"/><ellipse cx="169" cy="97" rx="6" ry="9" fill="#32334b"/><ellipse cx="221" cy="97" rx="6" ry="9" fill="#32334b"/><path d="M187 109h17l-9 10z" fill="#ab665c"/><path d="M177 125q18 17 36 0" fill="none" stroke="#77544e" stroke-width="3"/>']
};
function tone(f=440,d=.13){if(!sound)return;try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.095,t+.019);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.02);}catch{}}
function button(n,cb){const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=cb;$('#actions').append(b);return b;}
function info(str){if($('#gameinfo').textContent!==str)$('#gameinfo').textContent=str;}
function end(score,message,tag='PARTIE TERMINÉE'){
  if(ended)return;ended=true;curtain.hidden=false;$('#resultTag').textContent=tag;$('#result').textContent=message;
  const k='bt-bonus-best-'+id;let best=score;try{best=Math.max(score,Number(localStorage.getItem(k))||0);localStorage.setItem(k,best);}catch{}
  $('#details').textContent=score.toLocaleString('fr')+' pts · Record local : '+best.toLocaleString('fr');$('#sync').textContent='';
  $('#retry').focus({preventScroll:true});const activeRun=run;if(score>0&&id!=='cat')submitScore(id,score,performance.now()-start).then(r=>{if(ended&&activeRun===run&&r?.saved)$('#sync').textContent='Score enregistré en ligne.';}).catch(()=>{});
}
function enter(name){
  cancelAnimationFrame(request);game?.dispose?.();keys.clear();$('#actions').replaceChildren();info('');
  id=name;fit();run++;ended=false;curtain.hidden=true;$('#lobby').hidden=true;$('#game').hidden=false;
  const model=ids[name];$('#title').textContent=model.title;$('#how').textContent=model.how;$('#tag').textContent=model.tag;
  start=performance.now();stamp=0;
  game=model.make({ctx,screen,keys,tone,button,end,info,isSoundOn:()=>sound});
  screen.focus({preventScroll:true});request=requestAnimationFrame(frame);
}
function frame(now){ if(!game)return;const dt=Math.min(.045,(now-(stamp||now))/1000);stamp=now;if(!ended)game.update?.(dt);ctx.setTransform(1,0,0,1,-xOffset,0);game.draw(dt);request=requestAnimationFrame(frame);}
function route(){const i=location.hash.slice(1);if(Object.hasOwn(ids,i))enter(i);else{cancelAnimationFrame(request);game?.dispose?.();game=null;run++;keys.clear();$('#game').hidden=true;$('#lobby').hidden=false;}}
$('#retry').onclick=()=>enter(id);$('#leave').onclick=()=>{location.hash='';};
$('#sound').onclick=()=>{sound=!sound;$('#sound').setAttribute('aria-pressed',String(sound));$('#sound').textContent=sound?'Couper le son':'Activer le son';if(sound)tone(510,.11);};
screen.addEventListener('keydown',e=>{if(!game||ended)return;const k=e.key.toLowerCase();if(k===' '||k.startsWith('arrow'))e.preventDefault();keys.add(k);if(!e.repeat)game.key?.(k);});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());
function point(e){const r=screen.getBoundingClientRect();return {x:xOffset+(e.clientX-r.left)*screen.width/r.width,y:(e.clientY-r.top)*500/r.height};}
screen.addEventListener('pointerdown',e=>{if(ended||!game)return;screen.setPointerCapture?.(e.pointerId);screen.focus({preventScroll:true});game.down?.(point(e));});
screen.addEventListener('pointermove',e=>{if(!ended)game?.move?.(point(e));});
screen.addEventListener('pointerup',e=>{if(!ended)game?.up?.(point(e));});
screen.addEventListener('pointercancel',()=>game?.cancel?.());
for(const [id,n] of Object.entries(ids)){
  const [bg,ink,art]=covers[id],a=document.createElement('a');a.className='tile';a.href='#'+id;
  a.innerHTML='<svg viewBox="0 0 380 170" aria-hidden="true"><rect width="380" height="170" fill="'+bg+'"/><circle cx="190" cy="85" r="77" fill="'+ink+'" opacity=".22"/><path d="M0 25h380m0 120H0M33 0v170m314 0V0" fill="none" stroke="'+ink+'" opacity=".18"/>'+art+'</svg><div class="tile-text"><small>'+n.tag+'</small><h2>'+n.title+'</h2><p>'+n.description+'</p></div>';$('#catalog').append(a);
}
window.addEventListener('hashchange',route);route();
