const variants = {
 archive:{title:'Récupération des pièces',subtitle:'Reconstitue la séquence de l’atelier avant d’ouvrir le dossier.',hint:'La fiche de consigne donne l’ordre. Lis les trois lignes avant de toucher aux pièces.', evidence:{title:'Bordereau restauré',details:'Les pièces ont été remises dans leur ordre d’origine.'}},
 lineup:{title:'Table des correspondances',subtitle:'Quatre fiches anonymisées, quatre objets. Replace chaque étiquette.',hint:'Lis le signe décrit sur chaque fiche et cherche le même signe sur un scellé.',evidence:{title:'Étiquettes recoupées',details:'Les marques permettent de rattacher les quatre objets aux bonnes fiches.'}},
 acoustic:{title:'Bande des tonalités',subtitle:'Reproduis le motif du lecteur. Le son est facultatif.',hint:'Lis le motif de gauche à droite. Sa position et son libellé identifient chaque note.',evidence:{title:'Motif confirmé',details:'La suite des tonalités correspond au repère du dossier.'}},
 photo:{title:'La photo qui manque',subtitle:'Cadre les repères demandés dans le même cliché, sans les confondre avec les leurres.',hint:'Observe les libellés, puis déplace ton viseur. La règle en bas rappelle les repères à inclure.',evidence:{title:'Photographie annotée',details:'Les deux inscriptions sont lisibles sur un seul cliché.'}},
 tram:{title:'La maquette des voies',subtitle:'Oriente les aiguillages de cette maquette pour rejoindre le bon terminus.',hint:'Suis le trait depuis le départ. A sélectionne la branche ; B inverse la sortie choisie par C.',evidence:{title:'Trajet reconstitué',details:'Le tracé permet de situer le point d’arrivée du dossier.'}}
};
const validGlyph = new Set(['page','cover','stamp','lock','dash','dots','triangle','notch','box','signal']);
const art = {
 page:'<rect x="14" y="6" width="36" height="48" rx="3"/><path d="M22 17h20M22 24h18M22 31h12M22 38h16"/>',
 cover:'<path d="M7 17h50v34H7zM11 17l5-8h16l8 8M14 25h36M14 32h17M14 39h13"/>',
 stamp:'<path d="M17 38h31l6 8H11zM22 37l4-7V13h13v17l5 8M16 49l32 0"/>',
 lock:'<rect x="17" y="27" width="30" height="21" rx="5"/><path d="M23 27v-8a9 9 0 0 1 18 0v8M29 36h5v5h-5z"/>',
 dash:'<path d="M19 18h27M19 28h27M19 38h27"/>',
 dots:'<circle cx="23" cy="24" r="3"/><circle cx="41" cy="24" r="3"/><circle cx="32" cy="36" r="3"/>',
 triangle:'<path d="m31 16 16 23H15z"/>',
 notch:'<path d="m14 21 18 16 18-16"/>',
 box:'<path d="m31 8 20 9v24l-20 11-19-11V17zM12 17l19 11 20-11M31 28v23M22 12l18 11"/>',
 signal:'<rect x="20" y="9" width="24" height="44" rx="4"/><circle cx="32" cy="20" r="3"/><circle cx="32" cy="30" r="3"/><circle cx="32" cy="40" r="3"/>'
};
const archiveDefault=[
 {label:'Identifier le paquet',glyph:'page',note:'« Note le numéro du paquet avant tout déplacement. »'},
 {label:'Ouvrir la chemise',glyph:'cover',note:'« Une fois le numéro relevé, ouvre la chemise pour voir le feuillet. »'},
 {label:'Reporter le cachet',glyph:'stamp',note:'« Relève le cachet quand la chemise est ouverte. »'},
 {label:'Reclasser le paquet',glyph:'lock',note:'« Le paquet retourne en réserve après le relevé du cachet. »'}
];
const marks=['dash','dots','triangle','notch'];
const lineupDefault=[
 {source:'A · Trois rayures parallèles',mark:'dash',description:'Enveloppe grise'},
 {source:'B · Trois points en quinconce',mark:'dots',description:'Boîte d’étain'},
 {source:'C · Silhouette à trois côtés',mark:'triangle',description:'Étui en papier'},
 {source:'D · Un creux en V',mark:'notch',description:'Chemise cousue'}
];
const photoDefault=[
 {id:'calendar',label:'Calendrier d’atelier',x:143,y:104},
 {id:'basket',label:'Étiquette d’inventaire',x:199,y:220},
 {id:'sign',label:'Plaque 17',x:380,y:158},
 {id:'clock',label:'Horloge arrêtée',x:495,y:212}
];
const stations={depot:'Vieux dépôt',archives:'Archives communales',quai:'Quai des Ateliers',gare:'Gare haute'};

function make(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!=null)node.textContent=text;return node;}
function svgArt(key){const icon=make('span','puzzle-glyph');icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 64 62" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+(art[key]||art.page)+'</svg>';return icon;}
function text(value,fallback){return typeof value==='string'&&value.trim()?value.trim().slice(0,440):fallback;}
function button(title,fn,cls=''){const b=make('button',cls,title);b.type='button';b.addEventListener('click',fn);return b;}
function strip(value){return String(value??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]));}
function cl(v,a,b){return Math.max(a,Math.min(v,b));}
function restoreFocus(host,id){host.querySelector('[data-puzzle-key="'+id+'"]:not(:disabled)')?.focus();}
function reorder(array){const order=[2,0,3,1,5,4];return order.filter(i=>i<array.length).map(i=>array[i]);}
function status(s,t,type=''){s.textContent=t;s.className='puzzle-message '+type;}
function appendStrike(order,b){
 const label=make('b','puzzle-strike');label.textContent=String(order+1).padStart(2,'0');b.prepend(label);
}
function getArchiveRows(o){
 const a=Array.isArray(o.archiveSteps)?o.archiveSteps.slice(0,6).map((p,i)=>({label:text(p?.label,''),glyph:validGlyph.has(p?.glyph)?p.glyph:['page','cover','stamp','lock'][i%4],note:text(p?.note,'')})).filter(r=>r.label):[];
 return a.length>=3&&new Set(a.map(r=>r.label)).size===a.length?a:archiveDefault;
}
function archive(body,o,c){
 const rows=getArchiveRows(o);
 const visual=make('div','puzzle-desk');
 visual.append(make('p','puzzle-toolbar','Fiche d’instructions · '+rows.length+' gestes'));
 const cues=make('ul','puzzle-notes');
 for(const [i,row] of [...rows].reverse().entries())cues.append(make('li',null,row.note||'« Étape '+(rows.length-i)+' : '+row.label+'. »'));
 visual.append(cues);body.append(visual);
 const cases=make('div','puzzle-cardgrid'), sequence=make('ol','puzzle-sequence');sequence.setAttribute('aria-label','Ordre sélectionné');
 const selected=[];
 const toolbar=make('div','puzzle-tools'), last=button('Retirer le dernier',()=>{selected.pop();draw();}), check=button('Vérifier l’ordre',verify,'puzzle-primary');
 toolbar.append(last,check);
 body.append(make('h3','puzzle-minor','À remettre dans l’ordre'),cases,sequence,toolbar);
 function verify(){
  if(selected.length!==rows.length){status(c.message,'Sélectionne les '+rows.length+' gestes.');return;}
  if(selected.every((id,n)=>id===n))return c.complete();
  const bad=selected.findIndex((id,n)=>id!==n);
  status(c.message,'La première incohérence est à l’étape '+(bad+1)+'. Compare-la à la fiche.','error');
 }
 function draw(){
  const focused=document.activeElement?.dataset.puzzleKey;
  cases.replaceChildren();sequence.replaceChildren();
  for(const [i,r] of reorder(rows.entries?Array.from(rows.entries()):[])){
   const active=selected.includes(i), b=button(r.label,()=>{selected.push(i);status(c.message,'Geste '+selected.length+' sur '+rows.length+' ajouté.');draw();});
   b.className='puzzle-chip';b.dataset.puzzleKey='archive-'+i;b.disabled=active;b.append(svgArt(r.glyph));cases.append(b);
  }
  selected.forEach((i,j)=>{const s=make('li',null,rows[i].label);appendStrike(j,s);sequence.append(s);});
  last.disabled=selected.length===0;check.disabled=selected.length!==rows.length;
  if(focused)restoreFocus(body,focused);
 }
 draw();
 c.setHelp(()=>{const first=Array.from({length:rows.length},(_,i)=>i).find(i=>selected[i]!==i);return first===undefined?'Le dossier est prêt. Vérifie ton ordre.':'À l’étape '+(first+1)+', tu veux : '+rows[first].label+'.';});
}

function getLineupRows(o){
 const a=Array.isArray(o.lineupRows)?o.lineupRows.slice(0,4).map(x=>({source:text(x?.source,''),mark:x?.mark,description:text(x?.description,'')})).filter(x=>x.source&&x.description&&marks.includes(x.mark)):[];
 return a.length>=3&&new Set(a.map(x=>x.mark)).size===a.length?a:lineupDefault;
}
function lineup(body,o,c){
 const rows=getLineupRows(o), map=new Array(rows.length).fill(null), order=reorder(Array.from(rows.keys()));
 const left=make('div','puzzle-line-left'), right=make('div','puzzle-line-right'), layout=make('div','puzzle-lineup');
 const bar=make('div','puzzle-tools');
 let index=0;
 const check=button('Vérifier le recoupement',()=>{if(map.every((x,j)=>x===j))return c.complete();const failed=map.findIndex((x,j)=>x!==j);index=failed;map[failed]=null;status(c.message,'Un signe ne correspond pas sur cette fiche. Elle a été rouverte.','error');draw();},'puzzle-primary');
 const reset=button('Effacer les liens',()=>{map.fill(null);index=0;status(c.message,'Liens effacés.');draw();});
 bar.append(reset,check);
 layout.append(left,right);body.append(layout,bar);
 function draw(){
  const focused=document.activeElement?.dataset.puzzleKey;
  left.replaceChildren(make('h3','puzzle-minor','Fiches à identifier'));right.replaceChildren(make('h3','puzzle-minor','Objets et marques'));
  for(const [i,r] of rows.entries()){
   const b=button('',()=>{index=i;draw();});
   b.className='puzzle-fiche';b.dataset.puzzleKey='line-source-'+i;b.setAttribute('aria-pressed',String(i===index));
   b.append(make('b',null,r.source),make('span',null,map[i]===null?'Aucun objet associé':'Associé : '+rows[map[i]].description));left.append(b);
  }
  for(const i of order){
   const r=rows[i], existing=map.indexOf(i);
   const b=button('',()=>{
    if(existing>=0&&existing!==index)map[existing]=null;
    map[index]=i;const next=map.indexOf(null);status(c.message,rows[index].source.split(' · ')[0]+' : '+r.description+' associée.');
    if(next>=0)index=next;draw();
   });
   b.className='puzzle-object';b.dataset.puzzleKey='line-object-'+i;b.append(svgArt(r.mark),make('b',null,r.description));
   if(existing>=0)b.append(make('small',null,'Fiche '+(existing+1)));
   right.append(b);
  }
  check.disabled=map.some(x=>x===null);
  if(focused)restoreFocus(body,focused);
 }
 draw();
 c.setHelp(()=>{const r=rows[index];return 'Pour « '+r.source+' », regarde du côté de « '+r.description+' ».';});
}

function acoustic(body,o,c){
 const custom=Array.isArray(o.motif)?o.motif.slice(0,9):[];
 const motif=custom.length>=3&&custom.every(x=>Number.isInteger(x)&&x>=0&&x<3)?custom:[0,1,0,2,1];
 const found=[], name=['Grave','Médium','Aigu'], pitch=[220,330,495];
 const cassette=make('div','puzzle-cassette'), trace=make('div','puzzle-wave'), attempt=make('div','puzzle-sequence');attempt.setAttribute('aria-label','Motif saisi');trace.setAttribute('aria-label','Motif à reproduire');
 const toolbar=make('div','puzzle-tools'), keys=make('div','puzzle-audio-keys');let audio=null;
 const column=(v,i)=>{const s=make('span','puzzle-note n'+v);s.append(make('b',null,String(i+1)),make('i',null,name[v]));return s;};
 const play=(v,delay=0)=>{if(!audio)return;
  try {const oscillator=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+delay;oscillator.type='sine';oscillator.frequency.setValueAtTime(pitch[v],t);gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.055,t+.025);gain.gain.exponentialRampToValueAtTime(.001,t+.26);oscillator.connect(gain);gain.connect(audio.destination);oscillator.start(t);oscillator.stop(t+.32);}catch{}
 };
 const listen=button('Écouter le motif',()=>{
  try{audio??=new AudioContext();audio.resume();motif.forEach((v,i)=>play(v,.34*i));}
  catch{status(c.message,'Le motif reste visible au-dessus.');}
 });
 cassette.append(make('span','puzzle-toolbar','PISTE A · REPÈRE'),trace,listen);
 motif.forEach((v,i)=>trace.append(column(v,i)));
 function draw(){attempt.replaceChildren(...found.map(column));last.disabled=!found.length;check.disabled=found.length!==motif.length;keys.querySelectorAll('button').forEach(x=>{x.disabled=found.length>=motif.length;});}
 const last=button('Effacer la dernière note',()=>{found.pop();draw();});
 const check=button('Comparer le motif',()=>{
  if(found.every((x,i)=>x===motif[i]))return c.complete();
  const i=found.findIndex((x,i)=>x!==motif[i]);
  found.splice(i);draw();status(c.message,'La note '+(i+1)+' diffère. Reprends à partir de là.','error');
 },'puzzle-primary');
 for(const [i,t] of name.entries()){
  keys.append(button(t,()=>{if(found.length<motif.length){found.push(i);if(audio)play(i);draw();status(c.message,'Note '+found.length+' sur '+motif.length+' enregistrée.');}},'puzzle-tone n'+i));
 }
 toolbar.append(last,check);body.append(cassette,make('h3','puzzle-minor','Rejoue le motif'),keys,attempt,toolbar);
 draw();c.setHelp(()=>{const i=Array.from(motif.keys()).find(i=>found[i]!==motif[i]);return i===undefined?'Ton motif correspond. Tu peux le vérifier.':'La note '+(i+1)+' est « '+name[motif[i]]+' ».';});
 c.clean.push(()=>{if(audio)audio.close().catch(()=>{});});
}

function getPhoto(o){
 const rows=Array.isArray(o.photoTargets)?o.photoTargets.slice(0,6).filter(x=>typeof x?.id==='string'&&/^[a-zA-Z0-9._-]{1,30}$/.test(x.id)&&Number.isFinite(x.x)&&Number.isFinite(x.y)).map(x=>({id:x.id,label:text(x.label,x.id),x:cl(x.x,80,540),y:cl(x.y,60,280)})):[];
 const custom=rows.length>=3&&new Set(rows.map(x=>x.id)).size===rows.length;
 const items=custom?rows:photoDefault;
 const ids=Array.isArray(o.photoRequired)?[...new Set(o.photoRequired)].filter(id=>items.some(x=>x.id===id)).slice(0,3):[];
 const asked=ids.length>=2?ids:items.slice(-2).map(x=>x.id);
 const chosen=items.filter(x=>asked.includes(x.id));
 // Ensure every supplied target combination remains solvable.
 const spread=(key)=>Math.max(...chosen.map(x=>x[key]))-Math.min(...chosen.map(x=>x[key]));
 if(spread('x')>174||spread('y')>104)return {items:photoDefault,asked:['sign','clock']};
 return {items,asked};
}
function photo(body,o,c){
 let {items,asked}=getPhoto(o);
 const candidate=(x,y)=>{const a=items.filter(object=>Math.abs(object.x-x)<=102&&Math.abs(object.y-y)<=64).map(i=>i.id);return asked.every(i=>a.includes(i))&&a.every(i=>asked.includes(i));};
 const angles=(step,lo,hi,mid)=>Array.from(new Set([lo,hi,...Array.from({length:31},(_,i)=>cl(mid+(i-15)*step,lo,hi))]));
 let best;
 function findCenter(){const required=items.filter(i=>asked.includes(i.id)), midX=required.reduce((n,i)=>n+i.x,0)/required.length, midY=required.reduce((n,i)=>n+i.y,0)/required.length;const positions=angles(24,102,498,300).flatMap(x=>angles(22,64,266,165).map(y=>({x,y}))).filter(p=>candidate(p.x,p.y));return positions.sort((p,q)=>Math.hypot(p.x-midX,p.y-midY)-Math.hypot(q.x-midX,q.y-midY))[0];}
 best=findCenter();if(!best){items=photoDefault;asked=['sign','clock'];best=findCenter();}
 const world=make('div','puzzle-photo');world.setAttribute('role','img');world.setAttribute('aria-label','Scène d’atelier avec caméra mobile');
 let x=300,y=165;
 const controls=make('div','puzzle-camera-controls'), hints=make('p','puzzle-targets','À cadrer : '+items.filter(i=>asked.includes(i.id)).map(i=>i.label).join(' et '));
 const shot=button('Prendre la photo',()=>{
  const included=items.filter(object=>Math.abs(object.x-x)<=102&&Math.abs(object.y-y)<=64).map(i=>i.id);
  if(asked.every(i=>included.includes(i))&&included.every(i=>asked.includes(i)))return c.complete();
  status(c.message,asked.every(i=>included.includes(i))?'Un autre repère est dans le cadre. Recadre plus précisément.':'Il manque au moins un repère demandé dans le viseur.','error');
 },'puzzle-primary');
 const bodyArt='<defs><linearGradient id="puzz-wall" y2="1" x2="0"><stop stop-color="#476067"/><stop offset="1" stop-color="#293a43"/></linearGradient><radialGradient id="puzz-glow"><stop stop-color="#d8b484" stop-opacity=".55"/><stop offset="1" stop-color="#a97343" stop-opacity="0"/></radialGradient></defs><rect width="600" height="330" fill="#19262d"/><path d="M0 0h600v257H0z" fill="url(#puzz-wall)"/><path d="M0 257h600v73H0z" fill="#524437"/><path d="M0 278h600M0 309h600" stroke="#382f31" stroke-width="4"/><path d="M0 245h600v12H0z" fill="#a88e6c"/><ellipse cx="437" cy="134" rx="213" ry="155" fill="url(#puzz-glow)"/><path d="M26 26h137v133H26z" fill="#7b7765"/><path d="M33 33h123v119H33z" fill="#728589"/><path d="M33 92h123M94 33v119" stroke="#544f48" stroke-width="6"/><path d="M307 71h267v19H307zM307 129h267v16H307z" fill="#655248" stroke="#9e7a59" stroke-width="2"/><path d="M54 209h200v13H54zM74 221h10v67H74zM228 221h10v67h-10z" fill="#6c5047" stroke="#bf9270" stroke-width="2"/><path d="M302 229h263v20H302zM322 249v50M548 249v50" fill="#7e5747" stroke="#b18665" stroke-width="3"/><path d="M402 38h75l23 32H383z" fill="#af8361" stroke="#422b33" stroke-width="4"/><path d="M440 0v37" stroke="#362f3a" stroke-width="4"/>';
 function draw(){
  const bits=items.map((p,i)=>{
   const label=strip(p.label);const color=['#6c5347','#83654d','#5f6b60','#875f48','#756d5a','#485b5b'][i];
   const notes=i%2===0?'<path d="M-19 -13h38v27h-38zM-11 -5h22M-11 0h16M-11 5h19" fill="none" stroke="#ebcc99" stroke-width="2"/>':'<circle cy="1" r="14" fill="none" stroke="#ebcc99" stroke-width="2"/><path d="M0-9v11l8 3" fill="none" stroke="#ebcc99" stroke-width="2"/>';
   const w=Math.min(142,Math.max(58,p.label.length*5.9));
   return '<g transform="translate('+p.x+' '+p.y+')"><rect x="-25" y="-19" width="50" height="38" rx="5" fill="'+color+'" stroke="#2b2731" stroke-width="3"/>'+notes+'<rect x="'+(-w/2)+'" y="22" width="'+w+'" height="16" rx="4" fill="#212c33"/><text y="33" fill="#eee1c8" font-size="9" font-family="system-ui" text-anchor="middle" textLength="'+Math.min(w-8,p.label.length*5)+'" lengthAdjust="spacingAndGlyphs">'+label+'</text></g>';
  }).join('');
  world.innerHTML='<svg viewBox="0 0 600 330" aria-hidden="true">'+bodyArt+bits+'<g transform="translate('+x+' '+y+')" pointer-events="none"><path d="M-102-39v-25h25m154 0h25v25m0 78v25H77m-154 0h-25V39" fill="none" stroke="#ffe0a2" stroke-width="3.5"/><path d="M-12 0h24M0-12v24" stroke="#ffe0a2" stroke-width="1.5"/><rect x="-102" y="-64" width="204" height="128" rx="2" fill="#f3cf8416"/></g></svg>';
 }
 const move=(dx,dy)=>{x=cl(x+dx,102,498);y=cl(y+dy,64,266);draw();};
 const keyMap={ArrowUp:[0,-22],ArrowDown:[0,22],ArrowLeft:[-24,0],ArrowRight:[24,0]};
 for(const [title,dx,dy,label] of [['←',-24,0,'Déplacer à gauche'],['↑',0,-22,'Déplacer vers le haut'],['↓',0,22,'Déplacer vers le bas'],['→',24,0,'Déplacer à droite']]){
  const item=button(title,()=>move(dx,dy));item.setAttribute('aria-label',label);controls.append(item);
 }
 body.addEventListener('keydown',e=>{if(keyMap[e.key]){e.preventDefault();move(...keyMap[e.key]);}});
 controls.append(shot);world.addEventListener('pointerdown',e=>{
  const bounds=world.getBoundingClientRect();x=cl((e.clientX-bounds.left)/bounds.width*600,102,498);y=cl((e.clientY-bounds.top)/bounds.height*330,64,266);draw();
 });
 body.append(hints,world,controls);draw();c.setHelp(()=>{
  x=best.x;y=best.y;draw();return 'Le viseur a été centré entre les repères. Vérifie le cliché.';
 });
}

function tram(body,o,c){
 const dest=Object.hasOwn(stations,o.tramTarget)?o.tramTarget:'archives';
 let a=0,b=0,cx=0;
 const routes=['depot','archives','quai','gare'];
 const layout=make('div','puzzle-tram'), switches=make('div','puzzle-switches');
 const route=()=>routes[a*2+(b^cx)];
 const required=make('p','puzzle-targets','Trajet à reproduire : départ → '+stations[dest]+'.');
 const left=button('',()=>{a^=1;draw();}), flip=button('',()=>{b^=1;draw();}), exit=button('',()=>{cx^=1;draw();});
 const check=button('Tracer le trajet',()=>{
  if(route()===dest)return c.complete();
  status(c.message,'Ta maquette mène à « '+stations[route()]+' ». Choisis une autre sortie.','error');
 },'puzzle-primary');
 switches.append(left,flip,exit);const tool=make('div','puzzle-tools');tool.append(check);
 const cheats=make('p','puzzle-route-note','A choisit la branche. C choisit la sortie. B inverse la sortie de C quand il est activé.');
 function draw(){
  left.textContent='A · '+(a?'Branche basse':'Branche haute');flip.textContent='B · '+(b?'Inverser':'Normal');exit.textContent='C · Sortie '+(cx?'2':'1');
  left.setAttribute('aria-pressed',String(Boolean(a)));flip.setAttribute('aria-pressed',String(Boolean(b)));exit.setAttribute('aria-pressed',String(Boolean(cx)));
  const ys=[56,117,185,246], mainColor='#80a29a', active='#ffe1a0';
  const lines=ys.map((y,i)=>{
   const dest=routes[i], level=i<2?90:218, going=route()===dest, above=(i<2?a===0:a===1);
   return '<path d="M74 151h104l48 '+(level-151)+'h115l45 '+(y-level)+'h110" fill="none" stroke="'+(going?active:above?mainColor:'#4a5b63')+'" stroke-width="'+(going?5:3.5)+'"/><circle cx="496" cy="'+y+'" r="'+(going?7:4)+'" fill="'+(going?active:mainColor)+'"/><text x="511" y="'+(y+4)+'" fill="'+(going?active:'#d0dfd7')+'" font-size="14">'+strip(stations[dest])+'</text>';
  }).join('');
  layout.innerHTML='<svg viewBox="0 0 650 302" role="img" aria-label="Le trajet actuel mène à '+strip(stations[route()])+'"><rect width="650" height="302" rx="8" fill="#192b34"/><path d="M16 35h618M16 266h618" stroke="#608079" stroke-width="1" opacity=".45"/><circle cx="74" cy="151" r="8" fill="#efe9c7"/><text x="34" y="132" fill="#efe9c7" font-size="14">Départ</text>'+lines+'<circle cx="178" cy="151" r="11" fill="#223c45" stroke="#ffe1a0"/><text x="174" y="155" fill="#ffe1a0" font-size="12">A</text><text x="265" y="146" fill="#aed1c6" font-size="14">B : '+(b?'×':'=')+'</text><text x="351" y="146" fill="#aed1c6" font-size="14">C : '+(cx?'2':'1')+'</text></svg>';
 }
 body.append(required,layout,cheats,switches,tool);draw();c.setHelp(()=>{const n=routes.indexOf(dest);return 'Mets A sur la branche '+(n>1?'basse':'haute')+', B sur Normal et C sur la sortie '+(n%2+1)+'.';});
}

const factory={archive,lineup,acoustic,photo,tram};
export const puzzleIds = Object.freeze(Object.keys(factory));

export function openPuzzle(host,id,onComplete,onClose,sceneOverride={}){
 if(!Object.hasOwn(variants,id))return null;
 const css=new URL('./action-pistes.css',import.meta.url).href;
 if(!Array.from(document.querySelectorAll('link[rel=stylesheet]')).some(node=>node.href===css)){
  const link=make('link');link.rel='stylesheet';link.href=css;document.head.append(link);
 }
 const o=sceneOverride||{}, p=variants[id], evidence=o.evidence??p.evidence;
 const title=text(o.title,p.title), subtitle=text(o.subtitle,p.subtitle), hint=text(o.hint,p.hint), backup=text(o.backup,'');
 const dialog=make('dialog','action-puzzle');dialog.setAttribute('aria-label',title);
 const root=make('div','puzzle-panel'), heading=make('div','puzzle-heading');
 const label=make('span','puzzle-kicker','MISSION DE TERRAIN'), close=button('×',end,'puzzle-x');close.setAttribute('aria-label','Quitter la mission');
 heading.append(label,close);
 const body=make('section','puzzle-body'), message=make('p','puzzle-message','');message.setAttribute('role','status');message.setAttribute('aria-live','polite');
 const foot=make('div','puzzle-footer');let helpFunc=()=>hint, used=false, closed=false, done=false;
 const assist=button('Demander un indice',()=>{used=true;status(message,helpFunc()||hint,'hint');},'puzzle-help');
 if(backup)assist.title=backup;
 foot.append(assist,button('Obtenir la pièce sans jouer',()=>complete(true),'puzzle-access'),button('Revenir au dossier',end));
 const cues=make('details','puzzle-instructions');cues.append(make('summary',null,'Rappel des consignes'),make('p',null,hint));
 root.append(heading,make('h2','puzzle-title',title),make('p','puzzle-subtitle',subtitle),cues,body,message,foot);
 dialog.append(root);
 const clean=[];
 function end(){
  if(closed)return;closed=true;clean.forEach(f=>f());if(dialog.open)dialog.close();dialog.remove();onClose?.();
 }
 function complete(alternative=false){
  if(closed||done)return;done=true;
  const outcome={id,title,evidence:{title:text(evidence.title,p.evidence.title),details:text(evidence.details,p.evidence.details)},outcome:'complete',assisted:used||alternative};
  if(alternative)outcome.evidence.alternate=backup||'Le dossier est consultable sans passer par la scène.';
  try{onComplete?.(outcome);}finally{end();}
 }
 factory[id](body,o,{complete,message,clean,setHelp:f=>{helpFunc=f;}});
 dialog.addEventListener('cancel',e=>{e.preventDefault();end();});(host||document.body).append(dialog);
 dialog.showModal();
 return end;
}
