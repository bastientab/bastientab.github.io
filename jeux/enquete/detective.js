import {dossiers} from './dossiers.js';
import {renderScene} from './scenes.js';
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const KEY='bastien-jeux-dormants-v1';
const playId=()=>globalThis.crypto?.randomUUID?.()||`partie-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const initial=()=>({version:1,playId:playId(),revision:0,chapter:0,rooms:{},seen:[],found:[],solved:{},flags:[],crosses:[]});
const valid=x=>x?.version===1&&Number.isInteger(x.chapter)&&dossiers[x.chapter]&&x.rooms&&x.solved&&Array.isArray(x.found)&&Array.isArray(x.seen)&&Array.isArray(x.flags);
const normalized=x=>({...x,playId:x.playId||playId(),revision:x.revision||0,crosses:Array.isArray(x.crosses)?x.crosses:x.cross?[2]:[]});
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
let dossier,room;
const seq=index=>String(index+1).padStart(2,'0');
const found=id=>state.found.includes(id);
const areas=i=>dossiers[i].rooms.filter(r=>r.id!=='vault'||found('janitor')||state.flags.includes('trust-lea')&&found('hooks'));
const available=i=>i===0||!!state.solved[i-1];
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
 selected=Math.max(0,Math.min(selected,room.props.length-1));
 $('current').textContent='DOSSIER '+seq(state.chapter);
 $('place').textContent=room.label;
 $('casename').textContent=dossier.title;
 $('brief').textContent=dossier.brief;
 const total=dossier.rooms.flatMap(r=>r.props);
 const count=total.filter(p=>found(p.id)).length;
 const solved=!!state.solved[state.chapter];
 $('count').textContent=count;
 $('caseprogress').innerHTML=`<div class="meter-label"><span>${solved?'Dossier résolu':'Pièces au dossier'}</span><span>${count} / ${total.length}</span></div><div class="meter" aria-hidden="true"><div style="width:${count/total.length*100}%"></div></div><div class="chapter-count">${Object.keys(state.solved).length} dossier(s) résolu(s) sur ${dossiers.length}</div>`;
 $('world').innerHTML=renderScene(room,state.chapter,state.found,selected);
 $('world').querySelectorAll('[data-index]').forEach(node=>{
  const focus=()=>select(Number(node.dataset.index));
  node.addEventListener('focus',focus);
  node.addEventListener('click',()=>{focus();inspect();});
  node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();focus();inspect();}});
 });
 select(selected);
}
function select(index){
 selected=(room.props.length+index)%room.props.length;
 const target=room.props[selected];
 const marker=$('marker');
 if(marker)marker.style.transform=`translate(${Math.min(781,Math.max(130,target.x-65))}px,${Math.max(402,Math.min(466,target.y+94))}px)`;
 $('world').querySelectorAll('[data-index]').forEach((el,i)=>el.classList.toggle('selected',i===selected));
 $('spotcaption').innerHTML=`<span>${esc(target.label)}${found(target.id)?'<small>· noté</small>':''}</span>`;
}
const panel=(label,title,html)=>{
 body.innerHTML=`<div class="eyebrow">${esc(label)}</div><h2 id="dialog-title">${esc(title)}</h2>${html}`;
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;body.querySelector('button, input, summary')?.focus({preventScroll:true});
};
const choice=(id,text,extra='')=>`<button id="${id}" ${extra}>${esc(text)}</button>`;
function intro(){
 const index=state.chapter;
 state.seen.push(index);updateSave();
 panel(dossier.tone,dossier.title,`<blockquote>${esc(dossier.opening)}</blockquote><p>${esc(dossier.brief)}</p><p class="note">Déplace-toi entre les points indiqués, examine les objets et note les témoignages. Le carnet ne te demandera aucune décision avant d’avoir des éléments.</p>${choice('start','Entrer dans l’affaire','class="accent"')}`);
 $('start').onclick=()=>dlg.close();
}
function inspect(){
 const p=room.props[selected], ready=p.needs.every(found)||(p.id==='publish4'&&state.flags.includes('protect-noe'));
 if(!ready){
  const missing=p.needs.find(x=>!found(x));const name=dossier.rooms.flatMap(x=>x.props).find(x=>x.id===missing)?.label;
  panel(room.label,p.label,`<p>Tu n’as pas encore de quoi en tirer une information fiable.</p><p class="note">Piste : examine d’abord « ${esc(name||'le reste de la pièce')} ».</p>${choice('later','Revenir à la scène')}`);
  $('later').onclick=()=>dlg.close();return;
 }
 const fresh=!found(p.id);
 if(fresh){state.found.push(p.id);updateSave();ping();updateBoard();}
 let extra='';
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
 panel('CABINET LENOIR','Les dossiers',`<p class="note">Tu peux retourner dans une ancienne affaire sans perdre ta progression.</p>${dossiers.map((d,i)=>available(i)?`<div class="archive"><span class="eyebrow">DOSSIER ${seq(i)} · ${state.solved[i]?'RÉSOLU':'DISPONIBLE'}</span>${choice('case-'+i,d.title)}</div>`:`<div class="archive"><span class="eyebrow">DOSSIER ${seq(i)} · À VENIR</span><span>Résous le dossier précédent pour l’ouvrir.</span></div>`).join('')}<div class="archive">${choice('cloud-progress','Reprendre depuis le compte')}</div>`);
 $('cloud-progress').onclick=accountSave;
 dossiers.forEach((d,i)=>{const btn=$('case-'+i);if(btn)btn.onclick=()=>{state.chapter=i;selected=0;updateSave();updateBoard();if(!state.seen.includes(i))intro();else dlg.close();};});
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
  $('confirm-cloud').onclick=()=>{state=pending;selected=0;updateSave({sync:false});updateBoard();archive();};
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
 const crossReady=!!dossier.cross&&found(dossier.cross.from)&&dossier.cross.requires.every(found);
 const linked=state.crosses.includes(index);
 const content=proof.map(p=>`<details class="entry"><summary>${esc(p.label)}</summary><p>${esc(p.text)}</p><p class="note">${esc(p.place)}</p></details>`).join('');
 const follow=solved?(dossiers[index+1]?choice('next','Ouvrir le dossier suivant','class="accent"'):`<p class="note">Tu as résolu les ${dossiers.length} affaires de cette édition. Les dossiers restent ouverts à la relecture.</p>`):choice('deduce','Formuler une conclusion',proof.length>=2?'class="accent"':'class="accent" disabled');
 panel(dossier.title,'Carnet d’enquête',`
 ${solved?`<p><b>Affaire résolue.</b> ${esc(dossier.ending)}</p><p>${esc(dossier.choices[solved.choice]?.[1])}</p>`:'<p class="note">Confronte deux pièces pour soutenir la bonne explication. Une erreur de déduction ne bloque pas la partie.</p>'}
 ${content||'<p class="note">Rien à signaler pour le moment. Explore les lieux.</p>'}
 ${crossReady?`<div class="archive">${linked?`<p><b>Rapprochement confirmé.</b> ${esc(dossier.cross.text)}</p>`:choice('cross','Rapprocher le badge 17 et la vieille photographie')}</div>`:''}
 <div class="rowbuttons">${follow}${choice('backscene','Revenir à la scène')}</div>`);
 $('backscene').onclick=()=>dlg.close();
 if($('next'))$('next').onclick=()=>{state.chapter=index+1;selected=0;updateSave();updateBoard();if(!state.seen.includes(index+1))intro();else dlg.close();};
 if($('deduce'))$('deduce').onclick=()=>deduce(proof);
 if($('cross'))$('cross').onclick=()=>{if(!state.crosses.includes(index))state.crosses.push(index);updateSave();ping();journal();};
}
function deduce(proof){
 const order=[[2,0,1],[1,2,0],[1,0,2]][state.chapter%3];
 panel(dossier.title,'Quelle est ta conclusion ?',`<form id="deduction"><fieldset class="fieldset"><legend>Choisis une explication</legend>${order.map(i=>`<label><input name="theory" type="radio" value="${i}" required> ${esc(dossier.theory[i])}</label>`).join('')}</fieldset><fieldset class="fieldset"><legend>Choisis deux pièces à l’appui</legend>${proof.map(p=>`<label><input type="checkbox" name="proof" value="${p.id}"> ${esc(p.label)}</label><details><summary>Relire cet indice</summary><p>${esc(p.text)}</p></details>`).join('')}</fieldset><p id="feedback" aria-live="polite"></p><div class="rowbuttons"><button type="submit" class="accent">Vérifier mon raisonnement</button>${choice('review','Revenir au carnet','type="button"')}</div></form>`);
 $('review').onclick=journal;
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
  outcome();
 };
}
function outcome(){
 ping();const i=state.chapter;
 panel('CONCLUSION ÉTAYÉE',dossier.title,`<p>${esc(dossier.ending)}</p><p class="note">Tu as résolu l’énigme. Choisis maintenant comment tu transmets la conclusion.</p><div class="rowbuttons">${dossier.choices.map((s,j)=>choice('outcome-'+j,s[0])).join('')}</div>`);
 dossier.choices.forEach((c,j)=>{$('outcome-'+j).onclick=()=>{state.solved[i]={choice:j};if(!state.flags.includes(c[2]))state.flags.push(c[2]);updateSave();updateBoard();journal();};});
}
$('left').onclick=()=>select(selected-1);$('right').onclick=()=>select(selected+1);$('inspect').onclick=inspect;
$('journal').onclick=journal;$('map').onclick=travel;$('cases').onclick=archive;$('close').onclick=()=>dlg.close();
$('audio').onclick=()=>{audio=!audio;$('audio').textContent=audio?'Son activé':'Son désactivé';$('audio').setAttribute('aria-pressed',String(audio));ping();};
dlg.addEventListener('click',e=>{if(e.target===dlg){const bounds=dlg.getBoundingClientRect();if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)dlg.close();}});
document.addEventListener('keydown',e=>{
 if(dlg.open||e.altKey||e.ctrlKey||e.metaKey||['INPUT','TEXTAREA'].includes(e.target?.tagName))return;
 const k=e.key.toLowerCase();
 if(['arrowleft','arrowup','q','a'].includes(k)){e.preventDefault();select(selected-1);}
 if(['arrowright','arrowdown','d'].includes(k)){e.preventDefault();select(selected+1);}
 if(k==='e'){e.preventDefault();inspect();}
 if(k==='c'){e.preventDefault();journal();}
 if(k==='l'){e.preventDefault();travel();}
});
updateBoard();
if(!state.seen.includes(state.chapter))intro();
