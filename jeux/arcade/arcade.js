import {W,H,clamp,label,color,gradient} from './lib.js';
import {runner} from './runner.js';
import {slice,jetpack,jump} from './reflex.js';
import {hill,rope,rhythm,crossing} from './other.js';
const $=s=>document.querySelector(s), canvas=$('#canvas'), c=canvas.getContext('2d');
const games={
runner:{name:'Dernière Ligne',icon:'▰',tag:'Runner sur trois voies',blurb:'Quais, trains et barrières. Slalome, saute et glisse.',keys:'← → changer de voie · ↑ sauter · ↓ glisser',buttons:[['left','←'],['jump','↑ Saut'],['down','↓ Glisse'],['right','→']],color:'#ffd389',factory:()=>runner(false)},
temple:{name:'Ruines du Zénith',icon:'◭',tag:'Course dans les ruines',blurb:'Survis aux pièges, puis prends le bon virage.',keys:'← → changer de voie et tourner · ↑ saut · ↓ glissade',buttons:[['left','←'],['jump','↑ Saut'],['down','↓ Glisse'],['right','→']],color:'#98dabb',factory:()=>runner(true)},
slice:{name:'Le Coupe-Fruits',icon:'✦',tag:'Précision et combos',blurb:'Tranche plusieurs fruits du même geste. Évite les bombes.',keys:'Maintiens et glisse le doigt ou la souris',buttons:[],color:'#ffa9ae',factory:slice},
jetpack:{name:'Vol à Contretemps',icon:'≈',tag:'Jetpack à poussée',blurb:'Maintiens pour monter, relâche pour descendre.',keys:'Maintiens Espace ou la zone de jeu pour la poussée',buttons:[['jump','↑ Maintenir pour monter']],color:'#a7c3ff',factory:jetpack},
jump:{name:'Sauts sur les Nuages',icon:'⤒',tag:'Plateformes verticales',blurb:'Rebondis de plateforme en plateforme, sans retomber.',keys:'← → pour te déplacer · les sauts sont automatiques',buttons:[['left','← Gauche'],['right','Droite →']],color:'#abe5f0',factory:jump},
hill:{name:'Pistes des Hauts',icon:'∿',tag:'Trial sur les collines',blurb:'Dose le gaz, garde tes roues au sol et trouve de l’essence.',keys:'→ accélérer · ← freiner/reculer · en l’air : inclinaison',buttons:[['left','← Frein'],['right','Accélère →']],color:'#f9a77d',factory:hill},
rope:{name:'Une Goutte de Miel',icon:'⬡',tag:'Énigmes à cordes',blurb:'Coupe les cordes et laisse tomber le miel jusqu’au blaireau.',keys:'Glisse sur une corde pour la couper · R : recommencer le niveau',buttons:[['restart','↻ Refaire le niveau']],color:'#ffd16a',factory:rope},
rhythm:{name:'Onde Carrée',icon:'◇',tag:'Plateforme rythmique',blurb:'Saute au rythme des obstacles sur six pistes.',keys:'Espace / ↑ / toucher : sauter · maintenir pour rebondir',buttons:[['jump','↑ Saut']],color:'#e4abff',factory:rhythm},
crossing:{name:'Quartier Traversant',icon:'▦',tag:'Traversée infinie',blurb:'Bondis entre les voitures et emprunte les troncs.',keys:'↑ avancer · ← / → décaler · ↓ revenir en arrière',buttons:[['left','←'],['jump','↑ Avancer'],['down','↓ Reculer'],['right','→']],color:'#afe28c',factory:crossing}
};
function read(key,fallback=0){try {return JSON.parse(localStorage.getItem('coin-arcade/'+key))??fallback;}catch{return fallback;}}
function save(key,value){try{localStorage.setItem('coin-arcade/'+key,JSON.stringify(value));}catch{}}
let id,game,mode='menu',last=performance.now(),acc=0,elapsed=0,soundOn=read('son',false),audio,liveScore=-1;
const progressLimits={
 runner:[180,650,1600,3200],temple:[180,660,1640,3300],slice:[100,300,700,1400],jetpack:[125,420,980,1900],
 jump:[140,470,1000,1900],hill:[240,700,1800,3900],rope:[100,420,760,1100],rhythm:[1000,2000,4000,6000],crossing:[120,275,640,1250]
};
const ranks=['Recrue','Bronze','Argent','Or','Légende'];
function rankFor(key){const record=read(key), n=progressLimits[key].filter(x=>record>=x).length;return {rank:ranks[n],next:progressLimits[key][n]};}
function updateRank(key){const {rank,next}=rankFor(key), rf=$('#rank'), label='Rang '+rank+(next?' · prochain à '+next.toLocaleString('fr-FR')+' points':' · rang maximum'); if(rf)rf.textContent=label; const m=$('#badge-'+key);if(m)m.textContent='Rang '+rank;}
const keys=new Set(),pressed=new Set(),ptr={active:false,x:0,y:0,px:0,py:0};
const actions={ArrowLeft:'left',a:'left',q:'left',ArrowRight:'right',d:'right',ArrowUp:'jump',' ':'jump',w:'jump',z:'jump',ArrowDown:'down',s:'down',r:'restart'};
const api={held:k=>keys.has(k),tap:k=>pressed.has(k),pointer:ptr,play:playTone,finish,setStatus:s=>{if($('#status').textContent!==s)$('#status').textContent=s;}};
function playTone(hz=430,duration=.08,type='sine'){
 if(!soundOn)return;
 try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume();const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime;o.type=type;o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(hz*.75,t+duration);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.07,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(v);v.connect(audio.destination);o.start();o.stop(t+duration+.01);}catch{}
}
function updateSound(){const b=$('#sound');b.textContent=soundOn?'Son activé':'Son coupé';b.setAttribute('aria-pressed',String(soundOn));}
updateSound();$('#sound').onclick=()=>{soundOn=!soundOn;save('son',soundOn);updateSound();playTone(480);};
function menu(){mode='menu';game=null;keys.clear();pressed.clear();ptr.active=false;$('#lobby').hidden=false;$('#play').hidden=true;if(location.hash)history.replaceState(null,'',location.pathname+location.search);}
function choose(key){
 if(!Object.hasOwn(games,key))return;
 id=key;const g=games[id];$('#lobby').hidden=true;$('#play').hidden=false;$('#game-title').textContent=g.name;$('#controls').textContent=g.keys;document.documentElement.style.setProperty('--color',g.color);$('#best').textContent=read(id);$('#score').textContent='0';updateRank(id);$('#touch').replaceChildren();g.buttons.forEach(([key,name])=>{const b=document.createElement('button');b.textContent=name;b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);press(key);});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>keys.delete(key));$('#touch').append(b);});
 history.replaceState(null,'','#'+key);game=g.factory();game.init(api);mode='ready';elapsed=0;liveScore=-1;$('#status').textContent='';overlay(g.tag,g.name,g.blurb,'Jouer',start);
}
function start(){if(!game)return;game=games[id].factory();game.init(api);mode='play';elapsed=0;liveScore=-1;acc=0;keys.clear();pressed.clear();ptr.active=false;$('#overlay').hidden=true;$('#status').textContent='';pauseLabel(false);playTone(520);}
function overlay(kicker,title,text,button,handler){$('#over-kicker').textContent=kicker;$('#over-title').textContent=title;$('#over-text').textContent=text;$('#resume').textContent=button;$('#resume').onclick=handler;$('#sync').textContent='';$('#overlay').hidden=false;$('#resume').focus({preventScroll:true});}
function pauseLabel(paused){const button=$('#pause');button.textContent=paused?'Reprendre':'Pause';button.setAttribute('aria-label',button.textContent);}
function pause(){
 if(mode==='play'){mode='pause';keys.clear();pressed.clear();ptr.active=false;pauseLabel(true);overlay('PAUSE',games[id].name,'Ta partie est suspendue.','Continuer',pause);}
 else if(mode==='pause'){mode='play';pauseLabel(false);$('#overlay').hidden=true;$('#pause').blur();}
}
function finish(message='Partie terminée',win=false){
 if(mode!=='play')return;mode='over';const finishedId=id, score=Math.max(0,Math.floor(game.score||0)), durationMs=Math.round(elapsed*1000), record=read(id);if(score>record){save(id,score);$('#best').textContent=score;}
 updateRank(id);$('#score').textContent=score;playTone(win?720:150,.22,'triangle');overlay(score>record?'NOUVEAU RECORD':win?'VICTOIRE':'RÉSULTAT',message,score.toLocaleString('fr-FR')+' points','Rejouer',start);
 if(score>0)import('../shared/backend.js').then(m=>m.submitScore(finishedId,score,durationMs)).then(result=>{if(mode==='over'&&id===finishedId&&result?.saved)$('#sync').textContent='Score synchronisé.';}).catch(()=>{});
}
function press(k){if(mode!=='play')return;if(!keys.has(k))pressed.add(k);keys.add(k);}
function keyboard(e){const k=actions[e.key];if(e.key==='Escape'){if(mode==='play'||mode==='pause'){e.preventDefault();pause();}return;}if(!k||mode!=='play')return;e.preventDefault();press(k);}
document.addEventListener('keydown',keyboard);document.addEventListener('keyup',e=>{keys.delete(actions[e.key]);});document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause();});window.addEventListener('blur',()=>{if(mode==='play')pause();});
function point(e){const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height];}
let touchStart=null;
canvas.addEventListener('pointerdown',e=>{if(mode!=='play'||ptr.active)return;canvas.setPointerCapture(e.pointerId);[ptr.x,ptr.y]=point(e);ptr.px=ptr.x;ptr.py=ptr.y;ptr.active=true;touchStart=[ptr.x,ptr.y];if(id==='jetpack'||id==='rhythm')press('jump');game?.drawPointer?.(ptr,api);});
canvas.addEventListener('pointermove',e=>{if(!ptr.active)return;ptr.px=ptr.x;ptr.py=ptr.y;[ptr.x,ptr.y]=point(e);game?.drawPointer?.(ptr,api);if(!touchStart||!['runner','temple','crossing','jump'].includes(id))return;const dx=ptr.x-touchStart[0],dy=ptr.y-touchStart[1];if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;const k=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'jump':'down');press(k);if(id!=='jump')keys.delete(k);touchStart=[ptr.x,ptr.y];});
function up(){ptr.active=false;touchStart=null;keys.clear();}
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,up);
function frame(t){let dt=clamp((t-last)/1000,0,.048);last=t;
 if(game){if(mode==='play'){acc+=dt;while(acc>=1/120&&mode==='play'){acc-=1/120;elapsed+=1/120;game.step(1/120,elapsed,api);pressed.clear();}}
 if(mode!=='menu'){game.draw(c,elapsed,mode==='play'?dt:0,api);const v=Math.floor(game.score||0);if(v!==liveScore){liveScore=v;$('#score').textContent=v.toLocaleString('fr-FR');}}}
 requestAnimationFrame(frame);
}
$('#pause').onclick=pause;$('#leave').onclick=menu;
Object.entries(games).forEach(([key,g],i)=>{const b=document.createElement('button');b.type='button';b.className='tile';b.style.setProperty('--tile',g.color);const number=document.createElement('span');number.className='number';number.textContent='0'+(i+1)+' / '+g.tag.toUpperCase();const icon=document.createElement('em');icon.textContent=g.icon;icon.setAttribute('aria-hidden','true');const title=document.createElement('b');title.textContent=g.name;const desc=document.createElement('small');desc.textContent=g.blurb;const badge=document.createElement('span');badge.className='minirank';badge.id='badge-'+key;badge.textContent='Rang '+rankFor(key).rank;const thumb=document.createElement('canvas');thumb.className='cover';thumb.width=300;thumb.height=180;thumb.setAttribute('aria-hidden','true');const thumbnail=thumb.getContext('2d');thumbnail.scale(300/W,180/H);const show=g.factory();show.init(api);show.draw(thumbnail,1.3,0,api);b.append(thumb,number,icon,title,desc,badge);b.onclick=()=>choose(key);$('#catalog').append(b);});
window.addEventListener('hashchange',()=>{if(location.hash&&Object.hasOwn(games,location.hash.slice(1)))choose(location.hash.slice(1));else if(!location.hash&&mode!=='menu')menu();});
if(location.hash)choose(location.hash.slice(1));requestAnimationFrame(frame);
