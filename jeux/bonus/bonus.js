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
const references={plants:'Plants vs. Zombies',shark:'Hungry Shark',candy:'Candy Crush Saga',birds:'Angry Birds',cat:'Talking Tom'};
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
  id=name;fit();run++;ended=false;curtain.hidden=true;$('#game').hidden=false;
  const model=ids[name];document.title=references[name]+' · Arcade';$('#title').textContent=references[name];$('#edition').textContent='Version maison · '+model.title;$('#overlay-title').textContent=references[name];$('#how').textContent=model.how;$('#tag').textContent=model.tag;
  start=performance.now();stamp=0;
  game=model.make({ctx,screen,keys,tone,button,end,info,isSoundOn:()=>sound});
  screen.focus({preventScroll:true});request=requestAnimationFrame(frame);
}
function frame(now){ if(!game)return;const dt=Math.min(.045,(now-(stamp||now))/1000);stamp=now;if(!ended)game.update?.(dt);ctx.setTransform(1,0,0,1,-xOffset,0);game.draw(dt);request=requestAnimationFrame(frame);}
function route(){const i=location.hash.slice(1);if(Object.hasOwn(ids,i))enter(i);else{cancelAnimationFrame(request);game?.dispose?.();game=null;run++;keys.clear();$('#game').hidden=true;location.replace('../arcade/');}}
$('#retry').onclick=()=>enter(id);$('#leave').onclick=()=>{location.assign('../arcade/');};
$('#sound').onclick=()=>{sound=!sound;$('#sound').setAttribute('aria-pressed',String(sound));$('#sound').textContent=sound?'Couper le son':'Activer le son';if(sound)tone(510,.11);};
screen.addEventListener('keydown',e=>{if(!game||ended)return;const k=e.key.toLowerCase();if(k===' '||k.startsWith('arrow'))e.preventDefault();keys.add(k);if(!e.repeat)game.key?.(k);});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());
function point(e){const r=screen.getBoundingClientRect();return {x:xOffset+(e.clientX-r.left)*screen.width/r.width,y:(e.clientY-r.top)*500/r.height};}
screen.addEventListener('pointerdown',e=>{if(ended||!game)return;screen.setPointerCapture?.(e.pointerId);screen.focus({preventScroll:true});game.down?.(point(e));});
screen.addEventListener('pointermove',e=>{if(!ended)game?.move?.(point(e));});
screen.addEventListener('pointerup',e=>{if(!ended)game?.up?.(point(e));});
screen.addEventListener('pointercancel',()=>game?.cancel?.());
window.addEventListener('hashchange',route);route();
window.addEventListener('pagehide',()=>{game?.dispose?.();cancelAnimationFrame(request);});
window.addEventListener('pageshow',e=>{if(e.persisted)route();});
