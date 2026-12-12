import {makeTimeline, roundQuestions, categoryLabels, kinds} from './rounds.js';
const $=id=>document.getElementById(id);
const ui=Object.fromEntries(['home','home-title','practice','practice-title','practice-back','training','play','end','ranked','daily','daily-caption','timeline','ranked-msg','bank-status','round-size','mixed','categories','exit','play-mode','progress-label','meter','q-category','prompt','visual','options','feedback','verdict','explanation','question-source','play-error','keyboard','next','end-label','end-title','end-score','end-text','retry','finish','review','review-list','credits','credits-dialog','close-credits','bank-credits'].map(id=>[id,$(id)]));
const storeKey='bastien-jeux-culture-v1';
function readLocal(){try{const p=JSON.parse(localStorage.getItem(storeKey)||'{}');return {seen:Array.isArray(p?.seen)?p.seen.slice(-1500):[],daily:p?.daily||null,answered:Number.isFinite(p?.answered)?p.answered:0,right:Number.isFinite(p?.right)?p.right:0};}catch{return {seen:[],daily:null,answered:0,right:0};}}
let local=readLocal(); const writeLocal=()=>{try{localStorage.setItem(storeKey,JSON.stringify(local));}catch{/* private mode */}};
let bank=[],current=null,inflight=false,fetchingRanked=false, runCount=0;
const date=()=>{const parts=new Intl.DateTimeFormat('fr-FR',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Europe/Paris'}).formatToParts(new Date());const find=k=>parts.find(p=>p.type===k).value;return find('year')+'-'+find('month')+'-'+find('day');};
const keyText=['1','2','3','4'];
const numeric=n=>typeof n==='number'&&Number.isFinite(n);
function node(tag,text){const n=document.createElement(tag);if(text)n.textContent=text;return n;}
function show(region){for(const id of ['home','practice','play','end'])ui[id].hidden=id!==region;window.scrollTo(0,0);}
function message(text){ui['ranked-msg'].textContent=text||'';}
function showHome(){if(inflight)return;show('home');current=null;ui['home-title'].focus({preventScroll:true});setRetryDaily();}
function showPractice(){if(inflight)return;show('practice');current=null;message('');ui['practice-title'].focus({preventScroll:true});}
function exitMode(){if(current?.mode==='practice')showPractice();else showHome();}
function setRetryDaily(){ui['daily-caption'].textContent=(local.daily?.date===date()?'Reprendre ou revoir, sans compte.':'Sans compte, hors classement.');}
function addSource(target,title,url){const a=node('a',title);a.href=url;a.target='_blank';a.rel='noreferrer noopener';target.append(a);}
function describeSource(q, target, lead=''){target.replaceChildren();if(!q.source&&!q.kind)return;if(lead)target.append(lead);if(q.kind)target.append((kinds[q.kind]??q.kind)+(q.source?' · ':''));if(q.source)addSource(target,q.sourceLabel||'Source',q.source);}
function renderCategories(){const grouped=new Set(bank.map(q=>q.category));ui.categories.replaceChildren();for(const [id,[label]] of Object.entries(categoryLabels)){if(!grouped.has(id))continue;const b=node('button',label);b.type='button';b.addEventListener('click',()=>practice(id));ui.categories.append(b);}}
function start(mode, qs, extra={}){
  if(!qs.length){message('Aucune question disponible pour le moment.');return;}
  current={mode,qs,results:[],index:0,score:0,activeResult:null,...extra};
  if(current.index>=qs.length){finish();return;}
  show('play');renderQuestion();
}
function practice(category=null){
  if(!bank.length)return;
  message('');const num=Number(ui['round-size'].value)||10;
  start('practice',roundQuestions(bank,{seed:'practice-'+Date.now()+'-'+(++runCount),size:num,category,seen:local.seen}),{category});
}
function daily(){
  if(!bank.length)return;
  message('');
  const d=date(), calculated=roundQuestions(bank,{seed:'local-daily-v1-'+d,size:10});
  const old=local.daily?.date===d?local.daily:null;
  const byId=new Map(bank.map(q=>[q.id,q]));
  const saved=Array.isArray(old?.questions)&&old.questions.length===calculated.length?
    old.questions.map(p=>{const q=byId.get(p.id);if(!q||!p.options||p.options.length!==q.options.length)return null;const correct=p.options.indexOf(q.options[q.answer]);return correct<0?null:{...q,options:p.options,answer:correct};}):[];
  const qs=saved.length&&saved.every(Boolean)?saved:calculated;
  const cached=[]; for(const r of old?.results??[]){const q=qs[cached.length];if(!q||r.id!==q.id)break;const shown=old.questions?.[cached.length];if(!shown||shown.options.join('␟')!==q.options.join('␟'))break;cached.push({...r,q,answer:q.answer,correct:r.choice===q.answer,explanation:q.explanation});}
  const results=cached;
  start('daily',qs,{date:d,index:results.length,results,score:results.filter(x=>x.correct).length});
}
async function ranked(){
  if(fetchingRanked)return;
  fetchingRanked=true;ui.ranked.disabled=true;message('Préparation de ta manche classée…');
  try{
    const backend=await import('../shared/backend.js');const payload=await backend.startDaily();
    if(!Array.isArray(payload?.questions)||!payload.questions.length)throw Error('Le défi classé n’est pas encore disponible.');
    const past=Array.isArray(payload.results)?payload.results:[];
    const byId=new Map(payload.questions.map(q=>[String(q.id),q]));
    const results=past.map(r=>({...r,q:byId.get(String(r.id))})).filter(r=>r.q);
    const count=Math.min(payload.questions.length,payload.answered??0);
    if (ui.home.hidden) return;
    message('');
    start('ranked',payload.questions,{date:payload.date,index:count,score:payload.score??0,results});
  }catch(e){message(e?.message||'Le défi classé n’est pas disponible. Essaie la manche sans compte.');}
  finally{fetchingRanked=false;ui.ranked.disabled=false;}
}
function timeline(){message('');start('timeline',makeTimeline('timeline-v1-'+Date.now()+'-'+(++runCount),Number(ui['round-size'].value)||10));}
const modeLabel={practice:'Entraînement',daily:'Défi du jour · hors classement',ranked:'Défi du jour · classé',timeline:'Frise chronologique'};
function renderQuestion(){
  const q=current.qs[current.index],total=current.qs.length;
  current.activeResult=null;
  ui['play-mode'].textContent=modeLabel[current.mode];
  ui['progress-label'].textContent=(current.index+1)+' / '+total;
  const percent=Math.round(100*current.index/total);ui.meter.firstElementChild.style.width=percent+'%';ui.meter.setAttribute('aria-valuenow',percent);
  ui['q-category'].textContent=categoryLabels[q.category]?.[0]??q.category;
  ui.prompt.textContent=q.prompt;ui.visual.replaceChildren();ui.options.replaceChildren();
  if(q.anchors){const line=node('div');line.className='yearline';for(const a of q.anchors){const cell=node('span');cell.append(node('b',a.when),node('small',a.label));line.append(cell);}ui.visual.append(line);}
  document.querySelectorAll('.yearline').forEach(el=>el.setAttribute('aria-label','Dates repères'));
  q.options.forEach((value,i)=>{const b=node('button');b.type='button';b.className='choice';const n=node('span',keyText[i]);n.className='num';n.setAttribute('aria-hidden','true');b.append(n,node('span',value));b.addEventListener('click',()=>choose(i));ui.options.append(b);});
  ui.keyboard.textContent='Raccourcis : 1 à '+q.options.length+' · Entrée pour continuer';
  ui.next.hidden=true;ui.feedback.hidden=true;ui['play-error'].textContent='';ui.prompt.focus({preventScroll:true});
}
async function choose(i){
  if(!current||current.activeResult||inflight)return;
  const run=current,q=run.qs[run.index];if(!q.options[i])return;
  let result, chosen=i;
  const controls=[...ui.options.children];
  controls.forEach(b=>b.disabled=true);
  if(run.mode==='ranked'){
    inflight=true;ui.exit.disabled=true;ui['play-error'].textContent='';
    try{
      const backend=await import('../shared/backend.js');
      const raw=await backend.answerDaily({id:q.id,choice:i});
      if(!raw||typeof raw.correct!=='boolean'||!numeric(raw.answer))throw Error('Réponse non confirmée. Réessaie ou rouvre la manche.');
      result={...raw};chosen=numeric(raw.choice)?raw.choice:i;if(numeric(raw.score))run.score=raw.score;else if(raw.correct)run.score++;
    }catch(e){ui['play-error'].textContent=e?.message||'Impossible de vérifier la réponse. Réessaie.';controls.forEach(b=>b.disabled=false);controls[i]?.focus();return;}
    finally{inflight=false;ui.exit.disabled=false;}
  }else{
    result={answer:q.answer,correct:i===q.answer,explanation:q.explanation};if(result.correct)run.score++;
    local.answered++;if(result.correct)local.right++;
    if(run.mode==='practice'){local.seen=local.seen.filter(id=>id!==q.id);local.seen.push(q.id);local.seen=local.seen.slice(-1500);}
  }
  result={...result,id:q.id,choice:chosen,q};run.results.push(result);run.activeResult=result;
  if(run.mode==='daily')local.daily={date:run.date,questions:run.qs.map(({id,options})=>({id,options})),results:run.results.map(({id,answer,correct,choice,explanation})=>({id,answer,correct,choice,explanation}))};
  writeLocal();
  controls[result.answer]?.classList.add('is-right');
  controls[result.answer]?.setAttribute('aria-label',q.options[result.answer]+', bonne réponse');
  if(!result.correct){controls[chosen]?.classList.add('is-wrong');controls[chosen]?.setAttribute('aria-label',q.options[chosen]+', votre réponse incorrecte');}
  ui.feedback.hidden=false;ui.feedback.className=result.correct?'good':'bad';ui.verdict.textContent=result.correct?'Bien vu.':'La bonne réponse : '+(q.options[result.answer]??'');
  ui.explanation.textContent=result.explanation??'';describeSource(q,ui['question-source']);
  ui.next.textContent=run.index+1===run.qs.length?'Voir le résultat →':'Question suivante →';ui.next.hidden=false;
  ui.next.focus({preventScroll:true});
}
function next(){if(!current?.activeResult||inflight)return;current.index++;if(current.index>=current.qs.length){finish();return;}renderQuestion();}
function finish(){
  const run=current,total=run.qs.length;show('end');
  ui['end-label'].textContent=modeLabel[run.mode];ui['end-title'].textContent=run.score===total?'Sans faute.':run.score/total>=.7?'Bien joué.':'Des choses à retenir.';
  ui['end-score'].textContent=run.score+' / '+total;
  ui['end-text'].textContent=run.mode==='ranked'?'Ton résultat est enregistré pour le défi du jour.':run.mode==='daily'?'Le défi se renouvelle tous les jours à minuit, heure de Paris.':'Tu peux relire chaque réponse ci-dessous.';
  ui.retry.hidden=run.mode==='ranked'||run.mode==='daily';
  ui.review.open=false;ui.review.hidden=!run.results.length;ui['review-list'].replaceChildren();
  for(const entry of run.results){if(!entry.q)continue;const li=node('li',entry.q.prompt),ans=entry.q.options[entry.answer];const response=node('span',(entry.correct?'✓ ':'✗ ')+(ans??''));const exp=node('span',entry.explanation??'');li.append(response,exp);ui['review-list'].append(li);}
  ui.finish.textContent=run.mode==='practice'?'Retour aux thèmes':'Modes de jeu';
  ui['end-title'].focus({preventScroll:true});
}
ui.training.onclick=showPractice;ui['practice-back'].onclick=showHome;ui.mixed.onclick=()=>practice();ui.daily.onclick=daily;ui.ranked.onclick=ranked;ui.timeline.onclick=timeline;
ui.exit.onclick=exitMode;ui.finish.onclick=exitMode;ui.next.onclick=next;ui.retry.onclick=()=>{if(current?.mode==='timeline')timeline();else practice(current?.category);};
ui.credits.onclick=()=>ui['credits-dialog'].showModal();ui['close-credits'].onclick=()=>ui['credits-dialog'].close();
window.addEventListener('keydown',e=>{if(ui.play.hidden||inflight||ui['credits-dialog'].open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;if(/^[1-4]$/.test(e.key)){e.preventDefault();choose(Number(e.key)-1);}else if(e.key==='Enter'&&current?.activeResult&&!['BUTTON','A','SUMMARY'].includes(document.activeElement?.tagName)){e.preventDefault();next();}});
ui.mixed.disabled=true;ui.daily.disabled=true;ui['bank-status'].textContent='Chargement des questions…';setRetryDaily();
ui['bank-credits'].append('Les fiches en provenance d’');addSource(ui['bank-credits'],'OpenQuizzDB','https://www.openquizzdb.org/');ui['bank-credits'].append(' sont attribuées à leurs auteurs et distribuées sous licence ');addSource(ui['bank-credits'],'CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/deed.fr');ui['bank-credits'].append('. Les données géographiques adaptées de ');addSource(ui['bank-credits'],'mledoze/countries','https://github.com/mledoze/countries');ui['bank-credits'].append(' relèvent de l’ODbL 1.0 ; voir les détails dans les fichiers de données.');
Promise.all(['original-bank.json','geo-bank.json','openquizz-bank.json'].map(file=>fetch(new URL(file,import.meta.url)).then(r=>{if(!r.ok)throw Error(r.status);return r.json();}))).then(data=>{bank=data.flat();renderCategories();ui['bank-status'].textContent='';ui.mixed.disabled=false;ui.daily.disabled=false;}).catch(()=>{ui['bank-status'].textContent='Questions indisponibles. Recharge la page pour réessayer.';ui['daily-caption'].textContent='Indisponible pour le moment.';});
