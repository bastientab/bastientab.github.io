const WIDTH=780, HEIGHT=430, TAU=2*Math.PI;
const lim=(n,a,b)=>Math.max(a,Math.min(b,n));
const supports={
 galerie:{
  title:'Galerie des marquages',label:'RECONSTITUTION / 04',subtitle:'Pose des marques de peinture sur les trois panneaux tramés qui défilent. Les cartons sans hachures ne comptent pas.',
  hint:'Tu disposes de dix marques. Vise le centre tramé, puis laisse la réponse s’afficher. Les panneaux ne sont pas des personnes.',
  backup:'La régisseuse t’a prêté le calque de préparation. La forme y figure déjà.',
  evidence:{title:'Pictogramme incomplet',details:'Les trois cartons reproduisent les trois arcs d’un marquage : une moitié de cercle ouverte vers la droite. On peut comparer cette forme au bordereau.'},
  goals:[{x:166,y:190,r:35,n:'Arc bas'},{x:387,y:240,r:36,n:'Arc haut'},{x:638,y:180,r:34,n:'Angle droit'}],
  decoys:[{x:254,y:295,r:25},{x:496,y:170,r:23},{x:556,y:264,r:24}]
 },
 balises:{
  title:'Les balises de nuit',label:'RECONSTITUTION / 05',subtitle:'Impulse le signal de couleur correspondant aux balises du décor d’essai. Trois confirmations ouvrent le calque de la scène.',
  hint:'Utilise le bouton Couleur ou C pour alterner entre ambre, menthe et lilas. Les symboles donnent aussi la couleur : cercle, triangle et losange.',
  backup:'La technicienne t’a transmis l’impression du calque obtenu par son équipe lors de la répétition.',
  evidence:{title:'Trace sur le calque',details:'Sur le calque obtenu, la trace paraît deux fois au même emplacement. Ce détail oriente la comparaison avec la photographie, sans identifier personne.'},
  goals:[{x:154,y:242,r:35,n:'Cercle ambre',color:0},{x:397,y:151,r:35,n:'Triangle menthe',color:1},{x:647,y:230,r:34,n:'Losange lilas',color:2}],
  decoys:[{x:280,y:279,r:24},{x:507,y:280,r:22},{x:577,y:138,r:24}]
 }
};
const colors=[['#edbf78','#5b503e','Ambre · cercle'],['#9bddbb','#325c51','Menthe · triangle'],['#bcb0ee','#554969','Lilas · losange']];
const directions={arrowup:[0,-1],z:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],q:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};
export const aimScenes=Object.freeze(Object.fromEntries(Object.entries(supports).map(([id,z])=>[id,Object.freeze({id,title:z.title,subtitle:z.subtitle,evidence:z.evidence})])));
function box(c,x,y,w,h,fill,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();}
function dot(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill();}
function edge(c,x,y,X,Y,stroke,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}
function poly(c,v,fill,stroke){c.beginPath();v.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=2;c.strokeStyle=stroke;c.stroke();}}
function word(c,t,x,y,{s=13,color='#eddbb7',align='left',face='system-ui'}={}){c.font='650 '+s+'px '+face;c.fillStyle=color;c.textAlign=align;c.fillText(t,x,y);}
function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);}
function icon(c,x,y,r,k,col){
 if(k===0)dot(c,x,y,r,col);
 if(k===1)poly(c,[[x,y-r],[x+r,y+r*.73],[x-r,y+r*.73]],col);
 if(k===2)poly(c,[[x,y-r],[x+r,y],[x,y+r],[x-r,y]],col);
}
function css(){
 if(document.querySelector('link[data-dossier-action]'))return;
 const k=document.createElement('link');k.rel='stylesheet';k.href=new URL('./action.css', import.meta.url).href;k.dataset.dossierAction='1';document.head.append(k);
}
function backdrop(ctx,isPaint){
 const c=ctx;
 const g=c.createLinearGradient(0,0,WIDTH,HEIGHT);
 (isPaint?['#382e2c','#292e2e','#171e21']:['#2c4050','#2c3041','#1c2528']).forEach((col,i)=>g.addColorStop(i/2,col));
 c.fillStyle=g;c.fillRect(0,0,WIDTH,HEIGHT);
 for(let y=47;y<HEIGHT;y+=11)for(let x=14;x<WIDTH;x+=13){const n=((x*713+y*229)%1237)/1237;box(c,x+n*4,y+n*6,2+n,1,n>.52?'#d6bd8b28':'#070a132f');}
 if(isPaint){
  for(const yy of [142,214,287,352]){box(c,20,yy,740,5,'#83746125',2);box(c,20,yy+5,740,7,'#151c2046',1);}
  for(let i=0;i<6;i++)box(c,30+i*144,46,16,342,'#b99f7626',2);
  glow(c,160,63,150,'#efca8c44');glow(c,607,63,150,'#efca8c44');
 }else{
  for(const yy of [95,160,225,290,355])edge(c,27,yy,751,yy,'#a5bac523');
  for(let i=0;i<10;i++)edge(c,46+i*76,55,46+i*76,403,'#a5baca37');
  for(const x of [51,390,733])glow(c,x,211,162,'#a5bbd63d');
 }
 box(c,0,0,WIDTH,43,'#192324e9');box(c,0,389,WIDTH,41,'#152123e0');
}
function card(c,a,t,done,decoy){
 const {x,y,r}=a;
 box(c,x-r+4,y-r+8,r*2,r*2,'#191a1a94',6);
 box(c,x-r,y-r,r*2,r*2,done?'#5c7768':decoy?'#675e52':'#9d8266',6);
 if(!decoy&&!done){c.save();c.beginPath();c.rect(x-r+4,y-r+4,2*r-8,2*r-8);c.clip();for(let i=-r*2;i<r*3;i+=8)edge(c,x+i,y+r,x+i+r*1.53,y-r,'#d7ba887e',2);c.restore();}
 if(decoy){edge(c,x-r*.36,y-r*.36,x+r*.36,y+r*.36,'#87796b',2);edge(c,x-r*.36,y+r*.36,x+r*.36,y-r*.36,'#87796b',2);}
 else if(done){dot(c,x,y,r*.54,'#bfd7c2');dot(c,x+3,y-1,r*.18,'#8baa98');dot(c,x-4,y+2,r*.18,'#96b49d');}
 else {dot(c,x,y,r*.52,'#d8bd8c');dot(c,x,y,r*.31,'#4d5552');dot(c,x,y,r*.12,'#e5ce9e');}
}
function panel(c,a,t,done,decoy){
 const {x,y,r,color}=a,col=colors[color??0];const wave=.54+.25*Math.sin((a.index+1)+t*5);
 glow(c,x,y,r*1.55,done?'#84c1aa35':decoy?'#55536531':col[0]+'69');
 dot(c,x,y,r,done?'#4c6a63':decoy?'#46515b':col[1]);
 c.beginPath();c.arc(x,y,r*(.6+wave*.3),0,TAU);c.strokeStyle=decoy?'#75828577':col[0];c.lineWidth=2;c.stroke();
 if(decoy)edge(c,x-r*.31,y,x+r*.31,y,'#b0a7a5',2);
 else{icon(c,x,y,r*.35,color,done?'#e1e9d8':col[0]);if(done)word(c,'OK',x,y+r+15,{color:'#c6e5cb',s:10,align:'center',face:'monospace'});}
}
export function openAimAction({host=document.body,id='galerie',onComplete,onClose,sceneOverride}={}){
 const base=supports[id];if(!base)throw new RangeError('Mission de reconstitution inconnue.');
 const s=(v,def)=>typeof v==='string'&&v.trim()?v:def,o=sceneOverride||{},z={...base,title:s(o.title,base.title),subtitle:s(o.subtitle,base.subtitle),hint:s(o.hint,base.hint),backup:s(o.backup,base.backup),evidence:{title:s(o.evidence?.title,base.evidence.title),details:s(o.evidence?.details,base.evidence.details)}};
 css();const modal=document.createElement('dialog');modal.className='dd-action dda-aim';modal.setAttribute('aria-label',z.title);
 modal.innerHTML='<header><div><div class="dda-kicker"></div><h2></h2></div><button type="button" class="dda-close" aria-label="Quitter la mission">×</button></header><p class="dda-description"></p><div class="dda-stage"><canvas width="780" height="430" tabindex="0" aria-label="Reconstitution arcade : souris ou flèches pour viser, Espace pour marquer"></canvas><div class="dda-result" hidden><div class="dda-kicker"></div><h3></h3><p></p><button type="button"></button></div></div><div class="dda-current" role="status" aria-live="polite"></div><div class="dda-tools"><button class="dda-act">Marquer (Espace)</button><button class="dda-sprint" type="button">Couleur (C)</button><button class="dda-help" type="button" aria-expanded="false">Options</button></div><div class="dda-options" hidden><p></p><button class="dda-assist" type="button" aria-pressed="false">Activer le mode guidé</button><button class="dda-backup" type="button">Récupérer la copie sans action</button><button class="dda-retry" type="button">Recommencer</button></div>';
 host.append(modal);
 const $=q=>modal.querySelector(q),screen=$('canvas'),c=screen.getContext('2d',{alpha:false}),overlay=$('.dda-result'),status=$('.dda-current'),paint=id==='galerie', colorButton=$('.dda-sprint');
 $('.dda-kicker').textContent=z.label;$('h2').textContent=z.title;$('.dda-description').textContent=z.subtitle;$('.dda-options p').textContent=z.hint;colorButton.hidden=paint;
 const bg=document.createElement('canvas');bg.width=WIDTH;bg.height=HEIGHT;backdrop(bg.getContext('2d'),paint);
 let cursor={x:390,y:220},now=0,last=0,frameId=0,finish=false,failed=false,stopped=false,started=false,assist=false,marks=10,mode=0,msg='',until=0,pulse=0,pulseAt=null,success=false,held=new Set(),done=new Set();
 const updateColor=()=>{colorButton.textContent='Couleur : '+colors[mode][2]+' (C)';};updateColor();
 function fit(a,i,target){
  const t=(assist?.47:1)*now;
  let x=a.x+(target?28:37)*Math.sin(t*(.98+i*.13)+i*2.7),y=a.y+(target?24:13)*Math.sin(t*(.75+i*.095)+i*1.1);
  return {...a,x,y,index:i};
 }
 function position(e){const r=screen.getBoundingClientRect();return{x:lim((e.clientX-r.left)*WIDTH/r.width,20,760),y:lim((e.clientY-r.top)*HEIGHT/r.height,47,384)};}
 function note(t){msg=t;until=now+2.35;}
 function show(label,title,body,button,fn){
  overlay.hidden=false;overlay.querySelector('.dda-kicker').textContent=label;overlay.querySelector('h3').textContent=title;overlay.querySelector('p').textContent=body;const el=overlay.querySelector('button');el.textContent=button;el.onclick=fn;el.focus({preventScroll:true});
 }
 function end(backup){
  finish=true;failed=false;held.clear();
  show(backup?'COPIE AU DOSSIER':'INDICE RELEVÉ',z.evidence.title,backup?z.backup:z.evidence.details,'Ajouter au dossier',()=>{
    try{onComplete?.({id,title:z.title,evidence:{...z.evidence,...(backup?{alternate:z.backup}:{})},outcome:'complete',assisted:assist||backup});}finally{modal.close();}
  });
 }
 function fire(){
  if(finish||failed||pulse>.32)return;
  started=true;pulseAt={...cursor};pulse=.48;success=false;
  const targets=z.goals.map((a,i)=>fit(a,i,true)).filter(a=>!done.has(a.index)).filter(a=>Math.hypot(a.x-cursor.x,a.y-cursor.y)<a.r*(assist?1.18:.82)).sort((a,b)=>Math.hypot(a.x-cursor.x,a.y-cursor.y)-Math.hypot(b.x-cursor.x,b.y-cursor.y));
  const a=targets[0];
  if(a&&(!paint&&!assist&&a.color!==mode)){note('Le symbole indique une autre couleur.');return;}
  if(paint&&!assist)marks--;
  if(a){done.add(a.index);success=true;note(a.n+' validé.');if(done.size===3){end(false);return;}}
  else note(paint?'Touche le centre d’un carton tramé.':'Choisis une balise portant un symbole.');
  if(marks===0&&done.size<3){failed=true;held.clear();show('RÉSERVE ÉPUISÉE','Tu peux réessayer','Attends un panneau tramé, utilise le mode guidé ou récupère le calque sans action.', 'Réessayer',reset);}
 }
 function reset(){if(finish)return;done.clear();held.clear();cursor={x:390,y:220};now=0;marks=10;mode=0;pulse=0;started=false;failed=false;until=0;overlay.hidden=true;msg='';updateColor();screen.focus({preventScroll:true});}
 function cycle(){if(paint||finish||failed)return;mode=(mode+1)%3;updateColor();}
 function draw(){
  c.drawImage(bg,0,0);const drawItem=paint?card:panel;
  z.decoys.forEach((v,i)=>drawItem(c,fit(v,i,false),now,false,true));
  z.goals.forEach((v,i)=>{const a=fit(v,i,true);if(assist&&!done.has(i)){c.beginPath();c.arc(a.x,a.y,a.r+6,0,TAU);c.lineWidth=2;c.strokeStyle='#dfdeb4';c.stroke();}drawItem(c,a,now,done.has(i),false);});
  if(pulseAt&&pulse>0){const {x,y}=pulseAt,r=(.48-pulse)*77+4;for(let i=0;i<9;i++){const t=i*TAU/9;dot(c,x+Math.cos(t)*r,y+Math.sin(t)*r,2+4*pulse,success?'#cede94':'#e6a180');}dot(c,x,y,Math.max(1,pulse*14),success?'#e7e6ac':'#df9f7a');}
  const {x,y}=cursor,k=paint?'#fce5b5':colors[mode][0];
  c.beginPath();c.arc(x,y,14,0,TAU);c.lineWidth=2;c.strokeStyle='#111f24';c.stroke();
  c.beginPath();c.arc(x,y,12.5,0,TAU);c.lineWidth=2;c.strokeStyle=k;c.stroke();
  for(let i=0;i<4;i++){const a=i*TAU/4;edge(c,x+Math.cos(a)*15,y+Math.sin(a)*15,x+Math.cos(a)*20,y+Math.sin(a)*20,k,2);}
  dot(c,x,y,2,k);
  word(c,'MARQUAGES '+done.size+'/3',20,27,{s:15});word(c,assist?'MODE GUIDÉ':paint?'RÉSERVE '+marks:'SIGNAL '+colors[mode][2].toUpperCase(),752,27,{align:'right',s:12,color:paint?'#f1d8ae':colors[mode][0]});
  word(c,paint?'PANNEAUX TRAMÉS SEULEMENT':'LES SYMBOLES CORRESPONDENT AUX COULEURS',22,414,{s:12,color:'#cab891',face:'monospace'});
 }
 function frame(stamp){
  if(stopped)return;const dt=lim((stamp-(last||stamp))/1000,0,.045);last=stamp;
  if(!finish&&!failed){let dx=0,dy=0;for(const k of held){if(directions[k]){dx+=directions[k][0];dy+=directions[k][1];}}const n=Math.hypot(dx,dy);
   if(n){cursor.x=lim(cursor.x+dx/n*dt*(assist?240:290),20,760);cursor.y=lim(cursor.y+dy/n*dt*(assist?240:290),47,384);}
   if(n||started){started=true;now+=dt;}
  }
  pulse=Math.max(0,pulse-dt);
  const next=finish?'Indice prêt à être ajouté.':failed?'Tu peux réessayer ou récupérer la copie dans Options.':until>now?msg:paint?'Pose une marque sur un panneau tramé.':'Fais correspondre couleur et symbole.';
  const txt=done.size+'/3 · '+next;if(status.textContent!==txt)status.textContent=txt;
  draw();frameId=requestAnimationFrame(frame);
 }
 const clean=()=>{if(stopped)return;stopped=true;cancelAnimationFrame(frameId);held.clear();modal.remove();onClose?.();};
 $('.dda-close').onclick=()=>modal.close();
 $('.dda-help').onclick=()=>{const x=$('.dda-options');x.hidden=!x.hidden;$('.dda-help').setAttribute('aria-expanded',String(!x.hidden));};
 $('.dda-assist').onclick=()=>{assist=!assist;const e=$('.dda-assist');e.textContent=assist?'Désactiver le mode guidé':'Activer le mode guidé';e.setAttribute('aria-pressed',String(assist));if(failed)reset();};
 $('.dda-backup').onclick=()=>{if(!finish)end(true);};
 $('.dda-retry').onclick=reset;
 $('.dda-act').onclick=()=>{fire();if(!finish&&!failed)screen.focus({preventScroll:true});};
 colorButton.onclick=()=>{cycle();screen.focus({preventScroll:true});};
 screen.addEventListener('pointermove',e=>{if(!finish&&!failed){cursor=position(e);started=true;}});
 screen.addEventListener('pointerdown',e=>{e.preventDefault();cursor=position(e);screen.focus({preventScroll:true});fire();});
 modal.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(directions[k]&&e.target===screen){e.preventDefault();held.add(k);}else if(k==='c'&&e.target===screen&&!e.repeat){e.preventDefault();cycle();}else if([' ','enter','e'].includes(k)&&e.target===screen){e.preventDefault();if(!e.repeat)fire();}});
 modal.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));
 modal.addEventListener('focusout',e=>{if(!modal.contains(e.relatedTarget))held.clear();});
 modal.addEventListener('close',clean,{once:true});modal.showModal();screen.focus({preventScroll:true});frameId=requestAnimationFrame(frame);
 return {close(){if(modal.open)modal.close();else clean();}};
}
