const WIDTH=780, HEIGHT=430, BODY=11, PI=Math.PI, TAU=2*PI;
const cl=(n,a,b)=>Math.max(a,Math.min(b,n));
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const p=(x,y)=>({x,y});
const rect=(x,y,w,h,t='stone')=>({x,y,w,h,t});
const inks={stone:'#384248',wood:'#635044',metal:'#34464b',glass:'#3b5f62',car:'#435057',hedge:'#394b46',lamp:'#784e42'};
const motion=u=>Math.max(0,Math.min(1,u));
const routes={
 filature:{
  name:'Dans le sillage',label:'FILATURE / 01',subtitle:'Traverse les rues en restant à distance. Marque les trois points d’observation dans l’ordre.',hint:'La silhouette visée et les points d’observation sont distincts : tu n’as pas besoin de t’approcher de la silhouette.',
  theme:'street',start:p(90,354),
  walls:[rect(42,66,156,194),rect(239,58,162,100),rect(458,68,263,112),rect(240,253,174,124,'hedge'),rect(485,309,146,69,'car'),rect(668,260,55,111,'stone')],
  lamps:[p(219,180),p(437,239),p(648,204),p(129,341)],
  targets:[{x:210,y:283,label:'Observer la sortie',hint:'La silhouette quitte le passage sans saluer le gardien.'},{x:448,y:204,label:'Relever le détour',hint:'Elle attend le tram, puis repart sans monter.'},{x:681,y:211,label:'Identifier l’arrêt',hint:'Deux brèves lueurs éclairent les lettres sur la portière.'}],
  moving:[{pts:[p(161,294),p(218,296),p(429,289),p(432,214),p(659,208),p(655,242),p(447,233),p(199,267)],pace:36,lead:30}],
  evidence:{title:'Marquage F‑17',details:'Au dernier arrêt, la silhouette a rejoint une fourgonnette à portière sombre portant le marquage F‑17. Ce n’est ni une immatriculation complète ni l’identité du conducteur.'},
  backup:'Une vendeuse a vu deux fois la même fourgonnette. Elle t’écrit qu’elle a lu F‑17 sur la portière.'
 },
 entrepot:{
  name:'Sous les lampes',label:'REPÉRAGE / 02',subtitle:'Suis le chemin entre les rayons, relève les deux étiquettes puis trouve la caisse correspondante.',hint:'Les deux étiquettes sont indépendantes. Les bandes orangées signalent une zone surveillée : la poussière y accroche la lumière.',
  theme:'warehouse',start:p(92,338),
  walls:[rect(139,70,42,247,'metal'),rect(276,123,53,235,'wood'),rect(439,66,45,245,'wood'),rect(590,122,43,239,'metal'),rect(687,72,48,100,'wood'),rect(359,232,42,78,'metal')],
  lamps:[p(96,174),p(228,322),p(390,191),p(544,238),p(685,334)],
  targets:[{x:226,y:184,label:'Fiche de l’étagère nord',hint:'Le ruban porte un triangle, à moitié effacé.'},{x:539,y:172,label:'Étiquette du lot',hint:'La date 26/11 n’est pas écrite de la même main.'},{x:678,y:291,label:'Comparer avec la caisse',hint:'Triangle, date et lot correspondent. Une seule caisse convient.'}],
  beams:[{x:196,y:258,w:63,h:25,phase:.2},{x:337,y:90,w:88,h:26,phase:1.75},{x:500,y:293,w:73,h:24,phase:3.43},{x:643,y:206,w:87,h:24,phase:5.1}],
  evidence:{title:'Étiquette du lot 26/11',details:'Deux étiquettes d’étagère et le registre de la caisse portent le même triangle. La date de sortie, 26/11, a été ajoutée à la main.'},
  backup:'L’inventaire papier resté au comptoir contient le même numéro de lot, la date 26/11 et le triangle.'
 },
 relais:{
  name:'Le pli sous la verrière',label:'COURSE / 03',subtitle:'Rattrape le chariot parti seul. Ramasse les deux pièces qu’il a perdues et rejoins le point de remise.',hint:'Les papiers ne disparaissent pas : le délai ne commence qu’une fois que tu as ramassé le premier. Maintiens Maj pour courir.',
  theme:'station',start:p(78,321),
  walls:[rect(133,128,74,160,'glass'),rect(259,62,107,80,'stone'),rect(301,238,172,46,'metal'),rect(476,80,54,93,'glass'),rect(565,263,77,105,'wood'),rect(658,79,73,125,'glass')],
  lamps:[p(89,210),p(231,173),p(416,147),p(593,210),p(682,254)],
  targets:[{x:238,y:314,label:'Ramasser le bordereau',hint:'Une écriture reste lisible sur le papier plié.'},{x:402,y:193,label:'Récupérer le talon',hint:'L’autre moitié contient un numéro de consigne.'},{x:690,y:320,label:'Recouper les deux pièces',hint:'Superposés, les deux feuillets révèlent le nom complet et le lieu.'}],
  moving:[{pts:[p(243,313),p(480,328),p(541,185),p(643,217),p(690,320),p(754,329)],pace:63,lead:68}],
  evidence:{title:'Bordereau L. Morel',details:'Le bordereau et son talon recoupent L. Morel et la consigne 12 de la verrière. Cela établit l’adresse d’un retrait, pas qui s’est réellement présenté.'},
  backup:'La personne restée au comptoir a réuni les deux feuillets et a gardé une copie du bordereau de la consigne 12.'
 }
};
export const actionScenes=Object.freeze(Object.fromEntries(Object.entries(routes).map(([id,z])=>[id,Object.freeze({id,title:z.name,subtitle:z.subtitle,evidence:z.evidence})])));
const closeKey=['escape'], interactKeys=['e','enter',' '], direction={arrowup:[0,-1],z:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],q:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};
function box(c,x,y,w,h,fill,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();}
function dot(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill();}
function mark(c,x,y,x1,y1,color,th=1){c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.lineWidth=th;c.strokeStyle=color;c.stroke();}
function poly(c,v,color){c.beginPath();v.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill();}
function shade(c,x,y,r,center){const t=c.createRadialGradient(x,y,0,x,y,r);t.addColorStop(0,center);t.addColorStop(1,'#11191e00');c.fillStyle=t;c.fillRect(x-r,y-r,2*r,2*r);}
function text(c,s,x,y,n=14,col='#f4ddab',end=false){c.font='600 '+n+'px system-ui';c.fillStyle=col;c.textAlign=end?'right':'left';c.fillText(s,x,y);}
function blocked(a, walls){return a.x<BODY+16||a.y<BODY+54||a.x>WIDTH-(BODY+16)||a.y>HEIGHT-(BODY+16)||walls.some(r=>a.x+B0>r.x&&a.x-B0<r.x+r.w&&a.y+B0>r.y&&a.y-B0<r.y+r.h);}
const B0=BODY*.77;
function scenery(c,z){
 const t=c.createLinearGradient(0,40,780,430);
 for(const [i,v] of (z.theme==='street'?['#384340','#202f35','#19252b']:z.theme==='warehouse'?['#4a473b','#29343b','#25272b']:['#35474b','#26363f','#24283b']).entries())t.addColorStop(i/2,v);
 c.fillStyle=t;c.fillRect(0,0,WIDTH,HEIGHT);
 for(let y=59;y<HEIGHT;y+=11)for(let x=14;x<WIDTH;x+=13){const n=((x*713+y*229)%1237)/1237;box(c,x+n*4,y+n*6,2+n*1.6,1,n>.52?'#d6bd8b28':'#070a132f');}
 if(z.theme==='street'){
   box(c,15,267,631,27,'#695f4b22',3);box(c,190,154,40,152,'#81868a2b',3);
   for(let i=0;i<14;i++){const x=i*58+20;box(c,x,310,30,3,'#c4ab7830',2);}
   for(let i=0;i<5;i++)box(c,441+i*8,180,4,50,'#c5c8a83d',1);
 }else if(z.theme==='warehouse'){
  for(let i=0;i<19;i++){const x=i*42+10;mark(c,x,60,x,420,'#a5a58b22');}
  for(let i=0;i<10;i++){const y=i*41+52;mark(c,10,y,769,y,'#babea422');}
  for(let j=0;j<9;j++){const x=j*10+58;poly(c,[[x,380],[x+5,380],[x+1,388],[x-4,388]],'#e5b87064');}
 }else{
   for(let i=0;i<10;i++){const x=i*77-58;poly(c,[[x,58],[x+17,58],[x+213,430],[x+183,430]],'#b2dfd01a');}
   mark(c,19,351,752,351,'#cfb37e38',2);
   mark(c,43,357,757,357,'#cfb37e2d');
 }
 for(const r of z.walls){
  box(c,r.x+5,r.y+10,r.w+7,r.h+3,'#0e171c82',3);box(c,r.x,r.y,r.w,r.h,inks[r.t]||inks.stone,3);
  box(c,r.x,r.y,r.w,4,'#c8d0b72b',1);box(c,r.x,r.y+r.h-6,r.w,6,'#14212877',1);
  if(r.t==='car'){box(c,r.x+r.w*.28,r.y+10,r.w*.34,r.h-23,'#1c3440',7);mark(c,r.x+10,r.y+r.h-8,r.x+r.w-9,r.y+r.h-8,'#ce997359',2);box(c,r.x+4,r.y+10,7,9,'#d7ad6e',1);}
  else if(r.t==='hedge'){for(let i=1;i<r.w/9;i++){dot(c,r.x+i*9,r.y+9+(i*11)%16,3+(i%4),'#62755b');}}
  else if(r.t==='glass'){for(let x=r.x+13;x<r.x+r.w-2;x+=14)mark(c,x,r.y+8,x-7,r.y+r.h-7,'#c0ddd238',1);}
  else if(r.t==='metal'||r.t==='wood'){for(let y=r.y+12;y<r.y+r.h;y+=15){mark(c,r.x+5,y,r.x+r.w-5,y,'#c4af8b45');dot(c,r.x+5,y,1,'#b0a78e');}}
  else{for(let x=r.x+16;x<r.x+r.w-11;x+=27){box(c,x,r.y+13,13,16,'#192832',2);box(c,x+2,r.y+15,9,10,'#79775b56',1);} }
 }
 for(const a of z.lamps){shade(c,a.x,a.y,65,'#efc88e54');dot(c,a.x,a.y,3.8,'#fae0a6');}
 box(c,0,0,WIDTH,43,'#182326e0');
}
function sample(obj,clock, once=false){
 const more=obj.pts, lens=more.map((u,i)=>i?d(u,more[i-1]):0), len=lens.reduce((a,b)=>a+b,0);
 const max=once?len:len+d(more.at(-1),more[0]);
 let t=Math.max(0,clock*obj.pace+obj.lead);t=once?Math.min(max,t):t%max;
 for(let i=1;i<more.length;i++){if(t<=lens[i]){const a=more[i-1],b=more[i],r=motion(t/lens[i]);return {x:a.x+(b.x-a.x)*r,y:a.y+(b.y-a.y)*r,dir:Math.atan2(b.y-a.y,b.x-a.x)};}t-=lens[i];}
 const a=more.at(-1),b=more[0],r=motion(t/(max-len||1));return{x:a.x+(b.x-a.x)*r,y:a.y+(b.y-a.y)*r,dir:Math.atan2(b.y-a.y,b.x-a.x)};
}
function marker(c,a,center,done,now){
  const n=done?'#a7cbb4':center?'#ffe2a1':'#c3cdbf';
  if(center){shade(c,a.x,a.y,34,'#f9ce8055');c.beginPath();c.arc(a.x,a.y,18+Math.sin(now*5)*3,0,TAU);c.strokeStyle='#e5c28588';c.lineWidth=1.5;c.stroke();}
  poly(c,[[a.x,a.y-7],[a.x+7,a.y],[a.x,a.y+7],[a.x-7,a.y]],n);
  dot(c,a.x,a.y,2.1,'#293635');
}
function occupant(c,a,face,co, hero=false){
 dot(c,a.x+2,a.y+5,12,'#1019197a');dot(c,a.x,a.y,hero?10.4:9.6,co);
 const x=Math.cos(face),y=Math.sin(face);mark(c,a.x-x*7,a.y-y*7,a.x+x*4,a.y+y*4,hero?'#94745e':'#586265',4);
 dot(c,a.x+x*4,a.y+y*4,hero?3.9:3,hero?'#fbd99d':'#d6b37d');
}
function css(){
 if(document.querySelector('link[data-dossier-action]'))return;
 const k=document.createElement('link');k.rel='stylesheet';k.href=new URL('./action.css', import.meta.url).href;k.dataset.dossierAction='1';document.head.append(k);
}
export function openAction({host=document.body,id='filature',onComplete,onClose,sceneOverride}={}){
 const base=routes[id];if(!base)throw new RangeError('Mission inconnue');
 const o=sceneOverride||{},s=(v,fallback)=>typeof v==='string'&&v.trim()?v:fallback;
 const z={...base,name:s(o.title,base.name),subtitle:s(o.subtitle,base.subtitle),hint:s(o.hint,base.hint),
   backup:s(o.backup,base.backup),
   targets:base.targets.map((a,i)=>({...a,label:s(o.targets?.[i]?.label,a.label),hint:s(o.targets?.[i]?.hint,a.hint)})),
   evidence:{title:s(o.evidence?.title,base.evidence.title),details:s(o.evidence?.details,base.evidence.details)}};
 css();const dialog=document.createElement('dialog');dialog.className='dd-action';dialog.setAttribute('aria-label',z.name);
 dialog.innerHTML='<header><div><div class="dda-kicker"></div><h2></h2></div><button type="button" class="dda-close" aria-label="Quitter la mission">×</button></header><p class="dda-description"></p><div class="dda-stage"><canvas width="780" height="430" tabindex="0" aria-label="Terrain de mission : flèches pour bouger, E pour interagir"></canvas><div class="dda-result" hidden><div class="dda-kicker"></div><h3></h3><p></p><button type="button" class="dda-next"></button></div></div><div class="dda-current" role="status" aria-live="polite"></div><div class="dda-tools"><div class="dda-pad" aria-label="Déplacement"><button data-dir="arrowleft" aria-label="Gauche" type="button">←</button><button data-dir="arrowup" aria-label="Haut" type="button">↑</button><button data-dir="arrowdown" aria-label="Bas" type="button">↓</button><button data-dir="arrowright" aria-label="Droite" type="button">→</button></div><button class="dda-act" type="button">Observer (E)</button><button class="dda-sprint" type="button" aria-pressed="false">Courir</button><button class="dda-help" type="button" aria-expanded="false">Options</button></div><div class="dda-options" hidden><p></p><button class="dda-assist" type="button" aria-pressed="false">Activer le mode guidé</button><button class="dda-backup" type="button">Récupérer la copie sans action</button><button class="dda-retry" type="button">Recommencer</button></div>';
 host.append(dialog);
 const $=q=>dialog.querySelector(q), screen=$('canvas'), c=screen.getContext('2d',{alpha:false}), status=$('.dda-current'), overlay=$('.dda-result'), act=$('.dda-act');
 $('.dda-kicker').textContent=z.label;
 $('h2').textContent=z.name;$('.dda-description').textContent=z.subtitle;$('.dda-options p').textContent=z.hint;
 const bg=document.createElement('canvas');bg.width=WIDTH;bg.height=HEIGHT;scenery(bg.getContext('2d'),z);
 const held=new Set();let you=iStart(), facing=0, started=false, time=0, stage=0, meter=0, limit=34, assist=false, finished=false, stopped=false, fail=false, sprint=false, pointer=null, pointerId=null, last=0, frameId=0, stateMsg='', stateUntil=0, nudge='';
 function iStart(){return {...z.start};}
 function cue(s){stateMsg=s;stateUntil=time+3.1;}
 function target() {
   const choice=z.targets.findIndex((a,k)=>a&&!(stage&(1<<k)));
   return choice<0?null:z.targets[choice];
 }
 function pick() {
  if(finished||fail)return; started=true;
  const candidates=z.targets.map((a,i)=>({a,i})).filter(({a,i})=>!(stage&(1<<i))&&d(you,a)<(assist?59:43)).sort((x,y)=>d(x.a,you)-d(y.a,you));
  if(!candidates.length){cue('Rapproche-toi d’un losange avant d’observer.');return;}
  const {a,i}=candidates[0];
  if((id==='filature'||id==='relais')&&a!==target()){cue('Il te reste un point précédent à relever.');return;}
  if(id==='entrepot'&&i===2&&(stage&3)!==3){cue('Il te faut relever les deux étiquettes avant de comparer la caisse.');return;}
  stage|=1<<i;meter=Math.max(0,meter-.18);cue(a.hint);
  if(stage===7)finish(false);
 }
 function show(tag,title,desc,next,cb){
  overlay.hidden=false;overlay.querySelector('.dda-kicker').textContent=tag;overlay.querySelector('h3').textContent=title;overlay.querySelector('p').textContent=desc;const b=overlay.querySelector('button');b.textContent=next;b.onclick=cb;b.focus({preventScroll:true});
 }
 function finish(backup){
  finished=true;held.clear();pointer=null;act.disabled=true;
  const t=backup?z.backup:z.evidence.details;
  show(backup?'COPIE AU DOSSIER':'INDICE RELEVÉ',z.evidence.title,t,'Ajouter au dossier',()=>{
    try{onComplete?.({id,title:z.name,evidence:{...z.evidence,...(backup?{alternate:z.backup}:{})},outcome:'complete',assisted:assist||backup});}finally{dialog.close();}
  });
 }
 function stopTry(note){
  if(assist)return;fail=true;held.clear();pointer=null;act.disabled=true;
  show('MISSION INTERROMPUE','Reprends tranquillement',note,'Réessayer',reset);
 }
 function reset(){
  if(finished)return;you=iStart();time=0;last=0;stage=0;meter=0;limit=34;started=false;fail=false;pointer=null;pointerId=null;stateMsg='';stateUntil=0;nudge='';held.clear();overlay.hidden=true;act.disabled=false;screen.focus({preventScroll:true});
 }
 function aim(e){const a=screen.getBoundingClientRect();return p((e.clientX-a.left)*WIDTH/a.width,(e.clientY-a.top)*HEIGHT/a.height);}
 function directionVector(){
  let x=0,y=0;
  for(const k of held){if(direction[k]){x+=direction[k][0];y+=direction[k][1];}}
  if(pointer){const dx=pointer.x-you.x,dy=pointer.y-you.y;if(Math.hypot(dx,dy)>7){x+=dx/Math.max(18,Math.abs(dx));y+=dy/Math.max(18,Math.abs(dy));}}
  return [x,y];
 }
 function move(dt){
  const [x,y]=directionVector(), n=Math.hypot(x,y);
  if(n){
   started=true;facing=Math.atan2(y,x);
   const v=(sprint||held.has('shift'))?220:158;
   const candidate=p(you.x+v*dt*x/n,you.y);
   if(!blocked(candidate,z.walls))you.x=candidate.x;
   candidate.x=you.x;candidate.y=you.y+v*dt*y/n;
   if(!blocked(candidate,z.walls))you.y=candidate.y;
  }
  if(!started||finished||fail)return;time+=dt;
  if(id==='filature'){
   const npc=sample(z.moving[0],time), dist=d(you,npc), seeing=dist<38||((sprint||held.has('shift'))&&dist<73);
   meter=cl(meter+(seeing?(dist<28?1.12:.72):-.5)*dt,0,1);
   if(meter>.98)stopTry('Tu t’es trop approché. Contourne les bâtiments et observe depuis les losanges.');
  }
  if(id==='entrepot'){
   const danger=z.beams.some(b=>Math.sin(time*1.34+b.phase)>.16&&you.x>b.x-8&&you.x<b.x+b.w+8&&you.y>b.y-4&&you.y<b.y+b.h+4);
   meter=cl(meter+(danger?1.25:-.68)*dt,0,1);
   if(meter>.98)stopTry('Tu es resté trop longtemps dans une bande éclairée. Attends son extinction, ou prends le mode guidé.');
  }
  if(id==='relais'&&stage>0&&stage!==7){
   limit-=dt;if(limit<=0)stopTry('Le point de remise a fermé. Utilise Courir, ou active le mode guidé pour retirer le délai.');
  }
 }
 function updateStatus(){
  const q=target();
  const next=finished?'Indice prêt à être ajouté.':fail?'Mission interrompue. Réessaie ou ouvre Options.':stateUntil>time&&stateMsg?stateMsg:q?q.label:'Tous les points sont relevés.';
  const txt=(!finished&&!fail?String(z.targets.filter((_,k)=>stage&(1<<k)).length)+'/3 · ':'')+next;
  if(status.textContent!==txt)status.textContent=txt;
  if(q&&!finished&&!fail){const near=z.targets.some((a,k)=>!(stage&(1<<k))&&d(a,you)<(assist?59:43)),name=id==='relais'?'Ramasser (E)':'Observer (E)';if(act.textContent!==name)act.textContent=name;act.classList.toggle('dda-near',near);}
 }
 function render(){
  c.drawImage(bg,0,0);
  for(const q of z.beams||[]){
   const danger=Math.sin(time*1.34+q.phase)>.16;
   box(c,q.x,q.y,q.w,q.h,danger?'#e6a97665':'#95b8a52a',3);
   for(let x=q.x+1;x<q.x+q.w-4;x+=8)mark(c,x,q.y+q.h,x+5,q.y,danger?'#f5c3827b':'#9ab9a74b');
  }
  if(z.moving){
   const mover=sample(z.moving[0],time,id==='relais');
   if(id==='relais'){box(c,mover.x-12,mover.y-7,24,14,'#5e716b',4);box(c,mover.x-9,mover.y-5,13,11,'#afa581',2);dot(c,mover.x+8,mover.y-4,2,'#dcd3a4');}
   else{shade(c,mover.x,mover.y,43,'#e1aa6d2b');c.beginPath();c.arc(mover.x,mover.y,37,0,TAU);c.lineWidth=1;c.strokeStyle='#cf9d6c77';c.stroke();occupant(c,mover,mover.dir,'#9b795e');}
  }
  z.targets.forEach((a,i)=>marker(c,a,target()===a,stage&(1<<i),time));
  if(assist&&target()){const q=target();c.save();c.setLineDash([6,8]);mark(c,you.x,you.y,q.x,q.y,'#ecd19a6c');c.restore();}
  shade(c,you.x,you.y,32,'#feeb9c3c');occupant(c,you,facing,'#f1cb85',true);
  text(c,'POINTS  '+z.targets.filter((_,k)=>stage&(1<<k)).length+'/3',20,27,15);
  if(assist)text(c,'MODE GUIDÉ',752,27,12,'#bee9d0',true);
  else if(id==='relais')text(c,stage?'REMISE  '+Math.max(0,Math.ceil(limit))+' s':'DÉLAI AU PREMIER PLI',752,27,12,'#e4d7b8',true);
  else{box(c,606,20,145,7,'#d8c99a3b',3);box(c,606,20,145*meter,7,meter>.63?'#db8e70':'#b9c9ae',3);text(c,id==='filature'?'REPÉRAGE':'EXPOSITION',591,27,12,'#e0cba3',true);}
 }
 function frame(now){
  if(stopped)return;
  const dt=cl((now-(last||now))/1000,0,.043);last=now;
  if(!finished&&!fail)move(dt);updateStatus();render();frameId=requestAnimationFrame(frame);
 }
 const clean=()=>{
  if(stopped)return;stopped=true;cancelAnimationFrame(frameId);held.clear();dialog.remove();onClose?.();
 };
 $('.dda-close').onclick=()=>dialog.close();
 $('.dda-help').onclick=()=>{const q=$('.dda-options');q.hidden=!q.hidden;$('.dda-help').setAttribute('aria-expanded',String(!q.hidden));};
 $('.dda-assist').onclick=()=>{assist=!assist;const b=$('.dda-assist');b.textContent=assist?'Désactiver le mode guidé':'Activer le mode guidé';b.setAttribute('aria-pressed',String(assist));if(fail)reset();};
 $('.dda-backup').onclick=()=>{if(!finished)finish(true);};
 $('.dda-retry').onclick=reset;
 $('.dda-sprint').onclick=()=>{sprint=!sprint;$('.dda-sprint').setAttribute('aria-pressed',String(sprint));screen.focus({preventScroll:true});};
 dialog.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(closeKey.includes(k))return;if(direction[k]||k==='shift'){if(e.target instanceof HTMLButtonElement&&k.length===1)return;e.preventDefault();held.add(k);}else if(interactKeys.includes(k)&&e.target===screen){e.preventDefault();if(!e.repeat)pick();}});
 dialog.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));
 dialog.addEventListener('focusout',e=>{if(!dialog.contains(e.relatedTarget))held.clear();});
 act.onclick=()=>{pick();if(!finished)screen.focus({preventScroll:true});};
 for(const b of dialog.querySelectorAll('button[data-dir]')){
  let pid=null;
  b.addEventListener('pointerdown',e=>{e.preventDefault();pid=e.pointerId;b.setPointerCapture?.(pid);held.add(b.dataset.dir);});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,e=>{if(e.pointerId===pid){held.delete(b.dataset.dir);pid=null;}});
  b.addEventListener('click',e=>{if(e.detail!==0)return;const [dx,dy]=direction[b.dataset.dir],q=p(you.x+dx*18,you.y+dy*18);facing=Math.atan2(dy,dx);if(!blocked(q,z.walls)){you=q;started=true;}});
 }
 screen.addEventListener('pointerdown',e=>{e.preventDefault();screen.focus({preventScroll:true});pointer=aim(e);pointerId=e.pointerId;screen.setPointerCapture?.(e.pointerId);});
 screen.addEventListener('pointermove',e=>{if(pointerId===e.pointerId)pointer=aim(e);});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])screen.addEventListener(event,e=>{if(pointerId===e.pointerId){pointer=null;pointerId=null;}});
 dialog.addEventListener('close',clean,{once:true});dialog.showModal();screen.focus({preventScroll:true});frameId=requestAnimationFrame(frame);
 return {close(){if(dialog.open)dialog.close();else clean();}};
}
