import {dossiers} from './dossiers.js';
import {renderScene} from './scenes.js';
import {normalizeRewards,earnCaseReward,earnFieldReward,hasUpgrade,renderCabinet,fieldLauncher,fieldPlans} from './campaign-extra.js';
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const KEY='bastien-jeux-dormants-v1';
const playId=()=>globalThis.crypto?.randomUUID?.()||`partie-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const initial=()=>({version:1,playId:playId(),revision:0,chapter:0,rooms:{},seen:[],found:[],solved:{},flags:[],crosses:[],field:{}});
const valid=x=>x?.version===1&&Number.isInteger(x.chapter)&&dossiers[x.chapter]&&x.rooms&&x.solved&&Array.isArray(x.found)&&Array.isArray(x.seen)&&Array.isArray(x.flags);
const normalized=x=>({...x,playId:x.playId||playId(),revision:x.revision||0,crosses:Array.isArray(x.crosses)?x.crosses:x.cross?[2]:[],field:x.field&&typeof x.field==='object'&&!Array.isArray(x.field)?x.field:{}});
function restore(){
 try{
  const x=JSON.parse(localStorage.getItem(KEY));
  if(valid(x))return normalized(x);
 }catch{}
 return initial();
}
let state=restore(),selected=0,audio=false,context,syncTimer;
const dlg=$('dialog');
const body=$('dialog-body');
let dossier,room,sceneKey='',raf=0,onArrival=null,previousTime=0;
const spawn={x:156,y:466};
let position={...spawn},destination={...spawn};
const keysDown=new Set();
const moves={arrowleft:[-1,0],q:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],z:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]};
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const walkable=(x,y)=>({x:clamp(x,80,843),y:clamp(y,399,489)});
const approach=p=>walkable(p.x-28,Math.max(406,p.y+74));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function updatePosition(moving){
 const marker=$('marker');if(!marker)return;
 marker.style.transform=`translate(${position.x.toFixed(2)}px,${position.y.toFixed(2)}px)`;
 marker.classList.toggle('walking',moving&&!motion.matches);
 const trail=$('walkpath');
 if(trail){trail.setAttribute('d',moving&&distance(position,destination)>12?`M${position.x},${position.y}Q${(position.x+destination.x)/2},${Math.max(position.y,destination.y)+8} ${destination.x},${destination.y}`:'');}
}
function selectNearby(){
 const options=room.props.map((p,i)=>[i,distance(approach(p),position)]).sort((a,b)=>a[1]-b[1]);
 if(options[0]?.[1]<=77&&options[0][0]!==selected)select(options[0][0]);
}
function step(t){
 raf=0;
 const dt=previousTime?Math.min(.038,(t-previousTime)/1000):1/60;previousTime=t;
 let moving=false;
 if(keysDown.size){
  let dx=0,dy=0;for(const key of keysDown){dx+=moves[key][0];dy+=moves[key][1];}
  const length=Math.hypot(dx,dy)||1;
  position=walkable(position.x+dx/length*285*dt,position.y+dy/length*135*dt);
  destination={...position};selectNearby();moving=!!(dx||dy);
 }else{
  const left=distance(position,destination);
  if(left>1.5){
   const ratio=Math.min(1,dt*480/left);
   position={x:position.x+(destination.x-position.x)*ratio,y:position.y+(destination.y-position.y)*ratio};moving=true;
  }else{
   position={...destination};const next=onArrival;onArrival=null;
   if(next)next();else selectNearby();
  }
 }
 updatePosition(moving);
 if(moving||onArrival||keysDown.size){if(!raf)raf=requestAnimationFrame(step);}else previousTime=0;
}
function walk(point,next=null){
 keysDown.clear();destination=walkable(point.x,point.y);onArrival=next;
 if(motion.matches){position={...destination};updatePosition(false);const done=onArrival;onArrival=null;if(done)done();else selectNearby();return;}
 if(!raf)raf=requestAnimationFrame(step);
}
function examine(){
 const p=room.props[selected];
 if(distance(position,approach(p))<=34){inspect();return;}
 walk(approach(p),inspect);
}
function walkableClick(e){
 if(e.target.closest('[data-index],[data-exit]'))return;
 const svg=$('world').querySelector('svg');const matrix=svg?.getScreenCTM();if(!matrix)return;
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
 if(p.y<385||p.x<0||p.x>900)return;
 walk(p);
}
function stopMovement(){
 keysDown.clear();if(raf)cancelAnimationFrame(raf);raf=0;previousTime=0;onArrival=null;destination={...position};updatePosition(false);
}
const seq=index=>String(index+1).padStart(2,'0');
const found=id=>state.found.includes(id);
const areas=i=>dossiers[i].rooms.filter(r=>r.id!=='vault'||found('janitor')||state.flags.includes('trust-lea')&&found('hooks'));
const available=i=>i===0||!!state.solved[i-1];
const parts=[
 {title:'I · Les premiers dossiers',start:0,end:7},
 {title:'II · Nouvelles affaires',start:7,end:15},
 {title:'III · Affaires ouvertes',start:15,end:22},
 {title:'IV · Le dernier audit',start:22,end:Infinity}
];
const traceIds=['photo','hooks','transfer','sound','slip7','copy7','a9_mirror','a12_map','a14_trace','b17_register','b20_original','b20_print','b22_grid','b22_spine','f23_accord','f24_recoup','f25_double'];
const linksFor=(d,i)=>[d.cross,...(d.links??[])].filter(Boolean).map((cross,n)=>({...cross,key:n===0?i:`${i}:${n}`}));
const linkReady=cross=>(Array.isArray(cross.from)?cross.from:[cross.from]).every(found)&&cross.requires.every(found);
function chapter(index){
 if(!dossiers[index]||!available(index))return;
 state.chapter=index;selected=0;updateSave();updateBoard();
 if(!state.seen.includes(index))intro();else if(dlg.open)dlg.close();
}

let fieldHandle;
function migrateRewards(){
 normalizeRewards(state);
 for(const id of Object.keys(state.field))if(Object.values(fieldPlans).some(m=>m.id===id))earnFieldReward(state,id);
}
function cabinetView(){
 panel('CABINET LENOIR','Retour au cabinet','<div id="cabinet-view"></div>');
 const host=$('cabinet-view');
 renderCabinet(host,{state,save:()=>{updateSave();updateBoard();},onBack:()=>dlg.close(),caseTitle:id=>dossiers[Number(id)]?.title||'Dossier '+seq(Number(id))});
 host.previousElementSibling?.remove();
 host.previousElementSibling?.remove();
}
function fieldMenu(){
 const index=state.chapter,spec=fieldPlans[index];if(!spec)return;
 const previous=state.field[spec.id];
 panel('ANNEXE FACULTATIVE',spec.title,`<p>${esc(spec.brief)}</p>${previous?`<p class="note"><b>Observation conservée au carnet.</b> ${esc(spec.confirmation)}</p>`:''}<div class="rowbuttons">${choice('field-start',previous?'Rejouer la mission':'Commencer la mission','class="accent"')}${choice('field-back','Revenir à l’affaire')}</div>`);
 $('field-back').onclick=()=>dlg.close();
 $('field-start').onclick=async()=>{
  const start=$('field-start');start.disabled=true;
  let complete=false;
  try{
   const launch=await fieldLauncher(spec);
   if(!dlg.open||$('field-start')!==start||state.chapter!==index)return;
   dlg.close();stopMovement();
   fieldHandle=launch({id:spec.id,sceneOverride:{title:spec.title,...spec.scene},onComplete(result){
    if(!result)return;complete=true;
    if(state.field[spec.id])return;
    state.field[spec.id]={assisted:!!result.assisted,title:String(result.evidence?.title||spec.title).slice(0,120),details:String(result.evidence?.alternate||result.evidence?.details||'').slice(0,420)};
    earnFieldReward(state,spec.id);updateSave();updateBoard();
   },onClose(){
    fieldHandle=null;
    if(complete&&state.chapter===index){
     panel('ANNEXE FACULTATIVE','Observation au dossier',fieldNote()+choice('field-next','Revenir à l’affaire','class="accent"'));
     $('field-next').onclick=()=>dlg.close();
    }else $('field')?.focus();
   }});
  }catch{
   panel('ANNEXE FACULTATIVE','Mission indisponible',`<p>Tu peux continuer l’affaire sans cette mission.</p>${choice('field-back','Revenir à l’affaire')}`);
   $('field-back').onclick=()=>dlg.close();
  }
 };
}
function fieldNote(){
 const spec=fieldPlans[state.chapter],result=spec&&state.field[spec.id];
 return result?`<div class="entry"><h3>${esc(result.title||'Observation de terrain')}</h3>${result.details?`<p>${esc(result.details)}</p>`:''}<p class="note">${esc(spec.confirmation)}</p></div>`:'';
}
function toolsForRoom(){
 if(!hasUpgrade(state,'scan'))return '';
 const findNew=r=>r.props.find(p=>!found(p.id)&&p.needs.every(found));
 const destination=([room,...areas(state.chapter)]).find(r=>findNew(r));
 const next=destination&&findNew(destination);
 return `<div class="entry tool-note"><strong>Repérage</strong><p>${next?esc(destination.label)+' · '+esc(next.label)+'.':'Aucun nouvel indice accessible pour le moment.'}</p></div>`;
}
function toolNotes(proofs){
 if(!hasUpgrade(state,'notes')||!proofs.length)return '';
 const places=Map.groupBy?Map.groupBy(proofs,p=>p.place):new Map(proofs.map(p=>[p.place,proofs.filter(x=>x.place===p.place)]));
 const entries=[...places].map(([place,items])=>`<p><b>${esc(place)} :</b> ${items.map(p=>esc(p.label)).join(' · ')}</p>`).join('');
 return `<details class="entry tool-note"><summary>Synthèse du carnet par lieu</summary>${entries}</details>`;
}

function updateSave({sync=true}={}){
 try{localStorage.setItem(KEY,JSON.stringify(state));$('save-status').textContent='Sauvegarde sur cet appareil';}
 catch{$('save-status').textContent='Sauvegarde indisponible sur cet appareil';}
 clearTimeout(syncTimer);
 if(!sync||!state.found.length)return;
 const revision=++state.revision;
 try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}
 syncTimer=setTimeout(async()=>{
  try{
   if(!navigator.onLine||!localStorage.getItem('bt-jeux-auth-v1'))return;
   const backend=await import('../shared/backend.js');
   if(typeof backend.saveProgress!=='function'||typeof backend.getProgress!=='function')return;
   const remote=await backend.getProgress();
   if(state.revision!==revision)return;
   if(valid(remote?.save)&&remote.save.found.length&&(remote.save.playId!==state.playId||remote.save.revision>=state.revision)){
    $('save-status').textContent='Sauvegarde du compte disponible dans Dossiers';
    return;
   }
   const result=await backend.saveProgress({chapter:state.chapter+1,completed:Object.keys(state.solved).length,save:structuredClone(state)});
   if(result?.saved===true)$('save-status').textContent='Sauvegarde sur cet appareil et en ligne';
  }catch{}
 },1200);
}
function ping(ok=true){
 if(!audio)return;
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 try{
  context??=new C();context.resume().catch(()=>{});
  const t=context.currentTime,g=context.createGain(),o=context.createOscillator();
  o.connect(g);g.connect(context.destination);o.type='sine';o.frequency.setValueAtTime(ok?494:220,t);o.frequency.exponentialRampToValueAtTime(ok?659:185,t+.14);g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.start();o.stop(t+.26);
 }catch{}
}
function updateBoard(){
 dossier=dossiers[state.chapter];
 const options=areas(state.chapter);
 room=options.find(r=>r.id===state.rooms[state.chapter])||options[0];
 state.rooms[state.chapter]=room.id;
 const key=state.chapter+':'+room.id;
 if(key!==sceneKey){stopMovement();sceneKey=key;position={...spawn};destination={...spawn};}
 selected=Math.max(0,Math.min(selected,room.props.length-1));
 $('current').textContent='DOSSIER '+seq(state.chapter);
 $('place').textContent=room.label;
 $('casename').textContent=dossier.title;
 $('brief').textContent=dossier.brief;
 const total=dossier.rooms.flatMap(r=>r.props);
 const count=total.filter(p=>found(p.id)).length;
 const solved=!!state.solved[state.chapter];
 $('continue').hidden=!solved||!dossiers[state.chapter+1];
 $('scan').hidden=!hasUpgrade(state,'scan');
 const mission=fieldPlans[state.chapter];$('field').hidden=!mission;
 if(mission)$('field').textContent=state.field[mission.id]?'Mission de terrain · faite':'Mission de terrain';
 $('thread').textContent=state.crosses.length?`Tableau des liens · ${state.crosses.length}`:'Tableau des liens';
 $('count').textContent=count;
 $('caseprogress').innerHTML=`<div class="meter-label"><span>${solved?'Dossier résolu':'Pièces au dossier'}</span><span>${count} / ${total.length}</span></div><div class="meter" aria-hidden="true"><div style="width:${count/total.length*100}%"></div></div><div class="chapter-count">${Object.keys(state.solved).length} dossier(s) résolu(s) sur ${dossiers.length}</div>`;
 $('world').innerHTML=renderScene(room,state.chapter,state.found,selected);
 $('world').querySelectorAll('[data-index]').forEach(node=>{
  const focus=()=>select(Number(node.dataset.index));
  node.addEventListener('focus',focus);
  node.addEventListener('click',()=>{focus();examine();});
  node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();focus();examine();}});
 });
 const exit=$('world').querySelector('[data-exit]');
 if(exit){
  const leave=()=>walk({x:813,y:467},travel);
  exit.addEventListener('click',leave);
  exit.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();leave();}});
 }
 updatePosition(false);select(selected);
}
function select(index){
 selected=(room.props.length+index)%room.props.length;
 const target=room.props[selected];
 $('world').querySelectorAll('[data-index]').forEach((el,i)=>el.classList.toggle('selected',i===selected));
 $('spotcaption').innerHTML=`<span>${esc(target.label)}${found(target.id)?'<small>· noté</small>':''}</span>`;
}
const panel=(label,title,html)=>{
 stopMovement();
 body.innerHTML=`<div class="eyebrow">${esc(label)}</div><h2 id="dialog-title">${esc(title)}</h2>${html}`;
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;body.querySelector('button, input, summary')?.focus({preventScroll:true});
};
const choice=(id,text,extra='')=>`<button id="${id}" ${extra}>${esc(text)}</button>`;
function intro(){
 const index=state.chapter;
 state.seen.push(index);updateSave();
 panel(dossier.tone,dossier.title,`<blockquote>${esc(dossier.opening)}</blockquote><p>${esc(dossier.brief)}</p><p class="note">Marche avec les flèches ou touche le sol. Approche-toi d’un point et appuie sur E pour examiner, ou touche directement le point pour t’y rendre.</p>${choice('start','Entrer dans l’affaire','class="accent"')}`);
 $('start').onclick=()=>dlg.close();
}
function inspect(){
 const p=room.props[selected],spec=fieldPlans[state.chapter];
 const fieldReady=!!(spec&&p.id===spec.target&&state.field[spec.id]);
 const ready=p.needs.every(found)||fieldReady||(p.id==='publish4'&&state.flags.includes('protect-noe'));
 if(!ready){
  const missing=p.needs.find(x=>!found(x));const name=dossier.rooms.flatMap(x=>x.props).find(x=>x.id===missing)?.label;
  panel(room.label,p.label,`<p>Tu n’as pas encore de quoi en tirer une information fiable.</p><p class="note">Piste : examine d’abord « ${esc(name||'le reste de la pièce')} ».</p>${choice('later','Revenir à la scène')}`);
  $('later').onclick=()=>dlg.close();return;
 }
 const fresh=!found(p.id);
 if(fresh){state.found.push(p.id);updateSave();ping();updateBoard();}
 let extra=fieldReady?`<p class="note">${esc(spec.confirmation)}</p>`:'';
 if(p.id==='librarian'&&state.flags.includes('trust-lea'))extra='<p class="note">Léa t’avait laissé sa carte : elle a confirmé à Léonie que le badge est un accès. Tu pourras entrer dans la salle dès que tu auras examiné le panneau.</p>';
 if(p.id==='tech4'&&state.flags.includes('protect-noe'))extra='<p class="note">Noé s’est porté garant pour toi quand il a appris que tu revenais ici. Salomé a préparé l’historique avant ton arrivée.</p>';
 panel(room.label,p.label,`<p>${esc(p.text)}</p>${p.quote?`<blockquote>${esc(p.quote)}</blockquote>`:''}${extra}<p class="note">${fresh?'Pièce ajoutée au carnet.':'Déjà dans le carnet.'}</p><div class="rowbuttons">${choice('return','Revenir à la scène','class="accent"')}${choice('gojournal','Voir le carnet')}</div>`);
 $('return').onclick=()=>dlg.close();$('gojournal').onclick=journal;
}
function travel(){
 panel('PLAN DES LIEUX','Changer de lieu',`<p class="note">${esc(room.description)}</p><div class="rowbuttons">${dossier.rooms.map(r=>choice('place-'+r.id,r.label+(r.id===room.id?' · sur place':''),(!areas(state.chapter).includes(r)||r.id===room.id)?'disabled':'')).join('')}</div>${dossier.rooms.some(r=>!areas(state.chapter).includes(r))?'<p class="note">La Salle basse s’ouvre sur justificatif. Examine le panneau et parle au gardien, ou demande une confirmation à l’archiviste si Léa t’a recommandé.</p>':''}`);
 areas(state.chapter).forEach(r=>{const btn=$('place-'+r.id);btn.onclick=()=>{state.rooms[state.chapter]=r.id;selected=0;updateSave();updateBoard();dlg.close();};});
}
function archive(){
 const entries=parts.filter(p=>p.start<dossiers.length).map(p=>{
  const chapters=dossiers.slice(p.start,p.end);
  const completed=chapters.filter((_,j)=>state.solved[p.start+j]).length;
  const open=state.chapter>=p.start&&state.chapter<p.end;
  const reached=available(p.start);
  const presentation=chapters.map((d,j)=>{const i=p.start+j;
   return available(i)?`<div class="archive"><span class="eyebrow">DOSSIER ${seq(i)} · ${state.solved[i]?'RÉSOLU':'DISPONIBLE'}</span>${choice('case-'+i,d.title)}</div>`:
    `<div class="archive locked"><span class="eyebrow">DOSSIER ${seq(i)} · VERROUILLÉ</span></div>`;
  }).join('');
  return `<details class="entry season" ${open?'open':''}><summary>${esc(reached?p.title:p.title.split(' · ')[0]+' · Partie à ouvrir')} <span>${completed}/${chapters.length}</span></summary>${presentation}</details>`;
 }).join('');
 panel('CABINET LENOIR','Les dossiers',`<p class="note">Retourne dans une ancienne affaire sans perdre ta progression.</p>${entries}<div class="archive">${choice('all-field','Missions de terrain disponibles')}${choice('cloud-progress','Reprendre depuis le compte')}</div>`);
 $('cloud-progress').onclick=accountSave;
 const all=$('all-field');if(all)all.onclick=fieldArchive;
 dossiers.forEach((d,i)=>{const btn=$('case-'+i);if(btn)btn.onclick=()=>chapter(i);});
}
function fieldArchive(){
 const reached=Object.entries(fieldPlans).filter(([index])=>available(Number(index)));
 const list=reached.map(([index,spec])=>`<div class="archive"><span class="eyebrow">DOSSIER ${seq(Number(index))} · ${state.field[spec.id]?'OBSERVATION AU CARNET':'FACULTATIF'}</span>${choice('field-case-'+index,spec.title)}</div>`).join('');
 panel('BUREAU DES AFFAIRES','Missions de terrain',`<p class="note">Les activités s’ouvrent au fil des dossiers. Tu peux reprendre les anciennes missions sans gagner deux fois les mêmes crédits. Elles donnent des observations au carnet, et aucune n’est nécessaire pour continuer.</p>${list||'<p class="note">Aucune mission disponible au premier dossier.</p>'}<div class="archive">${choice('back-to-dossiers','Tous les dossiers')}</div>`);
 $('back-to-dossiers').onclick=archive;
 for(const [key] of reached)$('field-case-'+key).onclick=()=>{const index=Number(key);const seen=state.seen.includes(index);chapter(index);if(seen)fieldMenu();};
}
function threadBoard(){
 const traces=[];
 const links=[];
 for(const [i,d] of dossiers.entries()){
  if(!available(i))continue;
  for(const p of d.rooms.flatMap(r=>r.props))if((traceIds.includes(p.id)||p.thread)&&found(p.id))traces.push([i,d,p]);
  for(const cross of linksFor(d,i))if(linkReady(cross))links.push([i,d,cross]);
 }
 const content=links.map(([i,d,c])=>`<div class="entry"><h3>${esc(c.label||'Rapprochement')}</h3><span class="eyebrow">DOSSIER ${seq(i)} · ${esc(d.title)}</span>${state.crosses.includes(c.key)?`<p>${esc(c.text)}</p>`:choice('thread-link-'+c.key,'Vérifier le lien')}</div>`).join('');
 const notes=traces.map(([i,d,p])=>`<details class="entry"><summary>${esc(p.label)}</summary><span class="eyebrow">DOSSIER ${seq(i)} · ${esc(d.title)}</span><p>${esc(p.text)}</p></details>`).join('');
 panel('CARNET TRANSVERSAL','Tableau des liens',`<p class="note">Il n’y a pas forcément un fil derrière chaque affaire. Seuls les rapprochements déjà étayés et les pièces trouvées apparaissent ici.</p>${content||'<p class="note">Aucun rapprochement étayé pour l’instant.</p>'}${notes?`<h3 class="thread-label">Pièces à garder sous la main</h3>${notes}`:''}<div class="rowbuttons">${choice('thread-back','Revenir à la scène')}</div>`);
 $('thread-back').onclick=()=>dlg.close();
 for(const [, ,c] of links){const button=$('thread-link-'+c.key);if(button)button.onclick=()=>{state.crosses.push(c.key);updateSave();updateBoard();ping();threadBoard();};}
}
async function accountSave(){
 panel('SAUVEGARDE DU COMPTE','Reprendre une partie','<p>Recherche de ta sauvegarde en ligne…</p>');
 try{
  const {getProgress}=await import('../shared/backend.js');
  const remote=await getProgress();
  if(!dlg.open||body.querySelector('h2')?.textContent!=='Reprendre une partie')return;
  if(!valid(remote?.save)){
   panel('SAUVEGARDE DU COMPTE','Aucune partie trouvée',`<p>Vérifie que tu es connecté depuis l’espace Jeux. Ta partie locale n’a pas changé.</p><div class="rowbuttons">${choice('archive-back','Revenir aux dossiers')}</div>`);
   $('archive-back').onclick=archive;return;
  }
  const pending=normalized(remote.save);
  panel('SAUVEGARDE DU COMPTE','Remplacer la partie locale ?',`<p>Sauvegarde en ligne : ${Object.keys(pending.solved).length} dossier(s) résolu(s), ${pending.found.length} pièce(s) collectée(s).</p><p class="note">Charger cette sauvegarde remplacera la progression enregistrée sur cet appareil.</p><div class="rowbuttons">${choice('confirm-cloud','Charger la sauvegarde du compte','class="accent"')}${choice('archive-back','Annuler')}</div>`);
  $('archive-back').onclick=archive;
  $('confirm-cloud').onclick=()=>{state=pending;migrateRewards();selected=0;updateSave({sync:false});updateBoard();archive();};
 }catch{
  if(!dlg.open||body.querySelector('h2')?.textContent!=='Reprendre une partie')return;
  panel('SAUVEGARDE DU COMPTE','Sauvegarde inaccessible',`<p>Ta partie locale n’a pas changé.</p>${choice('archive-back','Revenir aux dossiers')}`);
  $('archive-back').onclick=archive;
 }
}
function journal(){
 const index=state.chapter;
 const proof=dossier.rooms.flatMap(r=>r.props.map(p=>({...p,place:r.label}))).filter(p=>found(p.id));
 const solved=state.solved[index];
 const ready=linksFor(dossier,index).filter(linkReady);
 const crossContent=ready.map((c,n)=>`<div class="archive">${state.crosses.includes(c.key)?`<p><b>Rapprochement confirmé.</b> ${esc(c.text)}</p>`:choice(n===0?'cross':'cross-'+n,c.label||'Rapprocher le badge 17 et la vieille photographie')}</div>`).join('');
 const content=proof.map(p=>`<details class="entry"><summary>${esc(p.label)}</summary><p>${esc(p.text)}</p><p class="note">${esc(p.place)}</p></details>`).join('');
 const follow=solved?(dossiers[index+1]?choice('next','Ouvrir le dossier suivant','class="accent"'):`<p class="note">Tu as résolu les ${dossiers.length} affaires de cette édition. Les dossiers restent ouverts à la relecture.</p>`):choice('deduce','Formuler une conclusion',proof.length>=2?'class="accent"':'class="accent" disabled');
 panel(dossier.title,'Carnet d’enquête',`
 ${solved?`<p><b>Affaire résolue.</b> ${esc(dossier.ending)}</p><p>${esc(dossier.choices[solved.choice]?.[1])}</p>`:'<p class="note">Confronte deux pièces pour soutenir la bonne explication. Une erreur de déduction ne bloque pas la partie.</p>'}
 ${toolNotes(proof)}${fieldNote()}${content||'<p class="note">Rien à signaler pour le moment. Explore les lieux.</p>'}
 ${crossContent}
 <div class="rowbuttons">${follow}${choice('backscene','Revenir à la scène')}</div>`);
 $('backscene').onclick=()=>dlg.close();
 if($('next'))$('next').onclick=()=>chapter(index+1);
 if($('deduce'))$('deduce').onclick=()=>deduce(proof);
 ready.forEach((c,n)=>{const button=$(n===0?'cross':'cross-'+n);if(button)button.onclick=()=>{state.crosses.push(c.key);updateSave();updateBoard();ping();journal();};});
}
function deduce(proof){
 const order=[[2,0,1],[1,2,0],[1,0,2]][state.chapter%3];
 const prior=dossier.bridge?.options.filter(found).map(id=>{
  for(const [i,d] of dossiers.entries()){
   const p=d.rooms.flatMap(r=>r.props).find(p=>p.id===id);
   if(p)return {...p,chapter:i};
  }
  return null;
 }).filter(Boolean).reverse()??[];
 const bridge=dossier.bridge?`<fieldset class="fieldset"><legend>Recouper avec les archives</legend><p class="note">${esc(dossier.bridge.prompt)}</p>${prior.map(p=>`<label><input type="radio" name="bridge" value="${p.id}" required> Dossier ${seq(p.chapter)} · ${esc(p.label)}</label><details><summary>Relire cette ancienne pièce</summary><p>${esc(p.text)}</p></details>`).join('')||'<p>Rouvre le dossier 07 et relis ses pièces signées.</p>'}</fieldset>`:'';
 panel(dossier.title,'Quelle est ta conclusion ?',`<form id="deduction"><fieldset class="fieldset"><legend>Choisis une explication</legend>${order.map(i=>`<label><input name="theory" type="radio" value="${i}" required> ${esc(dossier.theory[i])}</label>`).join('')}</fieldset><fieldset class="fieldset"><legend>Choisis deux pièces à l’appui</legend>${proof.map(p=>`<label><input type="checkbox" name="proof" value="${p.id}"> ${esc(p.label)}</label><details><summary>Relire cet indice</summary><p>${esc(p.text)}</p></details>`).join('')}</fieldset>${bridge}${hasUpgrade(state,'recoupement')?choice('tool-recoup','Utiliser le recoupement','type="button"'):''}<p id="feedback" aria-live="polite"></p><div class="rowbuttons"><button type="submit" class="accent">Vérifier mon raisonnement</button>${choice('review','Revenir au carnet','type="button"')}</div></form>`);
 $('review').onclick=journal;
 if($('tool-recoup'))$('tool-recoup').onclick=()=>{
  const supported=dossier.proof.find(pair=>pair.every(found));
  const lead=supported&&proof.find(p=>p.id===supported[0]);
  const msg=$('feedback');msg.className='tool-note';
  msg.textContent=lead?'Pièce solide à mettre en regard d’un autre indice : '+lead.label+'.':'Le recoupement ne trouve pas encore deux pièces compatibles dans le carnet.';
 };
 const form=$('deduction');
 form.addEventListener('change',()=>{
  const boxes=[...form.querySelectorAll('[name=proof]')], n=boxes.filter(b=>b.checked).length;
  boxes.forEach(b=>b.disabled=n>=2&&!b.checked);
 });
 form.onsubmit=e=>{
  e.preventDefault();const data=new FormData(form);const items=data.getAll('proof');
  const msg=$('feedback');
  if(items.length!==2){msg.className='error';msg.textContent='Il faut deux pièces distinctes.';return;}
  if(data.get('theory')!=='0'||!dossier.proof.some(pair=>pair.every(x=>items.includes(x)))){
   ping(false);msg.className='error';msg.textContent='Ces deux éléments ne suffisent pas à établir cette conclusion. Vérifie la chronologie et les traces matérielles.';return;
  }
  if(dossier.bridge&&!dossier.bridge.accepted.includes(data.get('bridge'))){ping(false);msg.className='error';msg.textContent=dossier.bridge.feedback;return;}
  outcome();
 };
}
function outcome(){
 ping();const i=state.chapter;
 panel('CONCLUSION ÉTAYÉE',dossier.title,`<p>${esc(dossier.ending)}</p><p class="note">Tu as résolu l’énigme. Choisis maintenant comment tu transmets la conclusion.</p><div class="rowbuttons">${dossier.choices.map((s,j)=>choice('outcome-'+j,s[0])).join('')}</div>`);
 dossier.choices.forEach((c,j)=>{$('outcome-'+j).onclick=()=>{if(!state.solved[i]){state.solved[i]={choice:j};earnCaseReward(state,i);}
 if(!state.flags.includes(c[2]))state.flags.push(c[2]);updateSave();updateBoard();journal();};});
}
function nextPoint(delta){select(selected+delta);walk(approach(room.props[selected]));}
$('left').onclick=()=>nextPoint(-1);$('right').onclick=()=>nextPoint(1);$('inspect').onclick=examine;
$('world').addEventListener('click',walkableClick);
$('journal').onclick=journal;$('map').onclick=travel;$('cases').onclick=archive;$('thread').onclick=threadBoard;$('cabinet').onclick=cabinetView;$('field').onclick=fieldMenu;
$('scan').onclick=()=>{panel('OUTIL D’ENQUÊTE','Lampe d’examen',toolsForRoom()+choice('scan-back','Revenir à la scène'));$('scan-back').onclick=()=>dlg.close();};$('continue').onclick=()=>chapter(state.chapter+1);$('close').onclick=()=>dlg.close();
$('audio').onclick=()=>{audio=!audio;$('audio').textContent=audio?'Son activé':'Son désactivé';$('audio').setAttribute('aria-pressed',String(audio));ping();};
dlg.addEventListener('click',e=>{if(e.target===dlg){const bounds=dlg.getBoundingClientRect();if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)dlg.close();}});
document.addEventListener('keydown',e=>{
 if(dlg.open||fieldHandle||e.altKey||e.ctrlKey||e.metaKey||['INPUT','TEXTAREA'].includes(e.target?.tagName))return;
 const k=e.key.toLowerCase();
 if(Object.hasOwn(moves,k)){
  e.preventDefault();onArrival=null;keysDown.add(k);
  if(!raf)raf=requestAnimationFrame(step);return;
 }
 if(k==='e'){e.preventDefault();examine();}
 if(k==='c'){e.preventDefault();journal();}
 if(k==='l'){e.preventDefault();travel();}
});
document.addEventListener('keyup',e=>keysDown.delete(e.key.toLowerCase()));
window.addEventListener('blur',stopMovement);
migrateRewards();
updateBoard();
if(!state.seen.includes(state.chapter))intro();
