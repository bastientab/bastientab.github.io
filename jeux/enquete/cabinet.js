const CASE_REWARD = 180, FIELD_REWARD = 30, SHOWCASE_LIMIT = 4;
const glyphs = ['evidence','lens','file','pin','clock','key'];
export const UPGRADES = Object.freeze([
  Object.freeze({id:'notes',name:'Carnet à onglets',price:180,glyph:'file',effect:'Dans le carnet, regroupe les indices déjà trouvés par lieu. Tu vois ce que tu as appris sans tout relire.'}),
  Object.freeze({id:'scan',name:'Lampe d’examen',price:340,glyph:'lens',effect:'Depuis la scène, demande une piste concrète : la lampe t’indique le lieu et l’objet d’un indice accessible encore manquant.'}),
  Object.freeze({id:'recoupement',name:'Table de recoupement',price:540,glyph:'pin',effect:'Au moment de conclure, la table peut signaler une pièce qui soutient ton raisonnement. À toi de trouver la deuxième.'})
]);
const idOf = value => String(value);
const caseId = id => typeof id === 'string' && /^\d{1,5}$/.test(id) && String(Number(id)) === id;
const fieldId = id => typeof id === 'string' && /^[a-zA-Z0-9._:-]{1,120}$/.test(id);
const uniq = (input, keep) => [...new Set((Array.isArray(input)?input:[]).filter(keep))];
export function normalizeRewards(state,{backfill=true}={}) {
  const prior = state.cabinet ?? state.rewards ?? {};
  const earned = uniq(prior.earned,caseId);
  const oldSpotlight = uniq(prior.spotlight,caseId);
  const spotlight = oldSpotlight.filter(id=>earned.includes(id)).slice(0,SHOWCASE_LIMIT);
  if(backfill) for(const [id,resolved] of Object.entries(state.solved ?? {})){
    if(!resolved || !caseId(id) || earned.includes(id)) continue;
    earned.push(id);
    if(spotlight.length<SHOWCASE_LIMIT) spotlight.push(id);
  }
  const field = uniq(prior.field,fieldId);
  let balance = earned.length*CASE_REWARD + field.length*FIELD_REWARD;
  const purchased = uniq(prior.purchased,id=>UPGRADES.some(u=>u.id===id)).filter(id=>{
    const cost=UPGRADES.find(u=>u.id===id).price;
    if(cost>balance)return false;
    balance-=cost;
    return true;
  });
  const result={version:1,earned,purchased,spotlight,field};
  state.cabinet=result;
  if(Object.hasOwn(state,'rewards'))delete state.rewards;
  return result;
}
export function earnCaseReward(state,caseKey) {
  const id = idOf(caseKey);
  if(!caseId(id))return false;
  const rewards = normalizeRewards(state,{backfill:false});
  if(rewards.earned.includes(id))return false;
  rewards.earned.push(id);
  if(rewards.spotlight.length<SHOWCASE_LIMIT)rewards.spotlight.push(id);
  return true;
}
export function earnFieldReward(state,fieldKey) {
  const id = idOf(fieldKey);
  if(!fieldId(id))return false;
  const rewards=normalizeRewards(state,{backfill:false});
  if(rewards.field.includes(id))return false;
  rewards.field.push(id);
  return true;
}
function balanceOf(r){return r.earned.length*CASE_REWARD + r.field.length*FIELD_REWARD - UPGRADES.reduce((sum,u)=>sum+(r.purchased.includes(u.id)?u.price:0),0);}
export function cabinetBalance(state){return balanceOf(normalizeRewards(state,{backfill:false}));}
export function hasUpgrade(state,id){return normalizeRewards(state,{backfill:false}).purchased.includes(id);}
export function buyUpgrade(state,id){
  const r=normalizeRewards(state,{backfill:false}), item=UPGRADES.find(u=>u.id===id);
  if(!item||r.purchased.includes(id)||balanceOf(r)<item.price)return false;
  r.purchased.push(id);
  return true;
}

const icons = {
 evidence:'<path d="M17 37h30v5H17zM19 11h20l6 7v17H19z"/><path d="M39 11v9h7M24 24h15M24 28h10"/>',
 lens:'<circle cx="27" cy="24" r="13"/><circle cx="27" cy="24" r="8"/><path d="m36 34 11 11 5-5-12-11M23 20l5-3"/>',
 file:'<path d="M11 16h15l4 4h23v26H11zM15 16v-6h14l4 5h16v5M16 28h32M16 34h27M16 40h20"/>',
 pin:'<path d="m26 13 13 3 4 15-6 7-14-2-5-9zM22 35l-8 12M26 14l-2 12 17 5"/><circle cx="43" cy="13" r="4"/>',
 clock:'<circle cx="32" cy="30" r="17"/><path d="M32 17v14l9 5M23 8h18M32 8v5M21 45l-4 5m26-5 4 5"/>',
 key:'<circle cx="21" cy="25" r="9"/><path d="m29 29 21 9 2 7-7 1-3-7-6 2-3-6-6 1M17 24h8"/>',
 empty:'<path d="M15 40h34M24 38l4-16h8l4 16M19 46h26" stroke-dasharray="3 4"/>'
};
function icon(name){return '<svg class="cab-icon" viewBox="0 0 64 54" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+(icons[name]||icons.evidence)+'</g></svg>';}
function el(tag,css,text){const n=document.createElement(tag);if(css)n.className=css;if(text!=null)n.textContent=text;return n;}
function act(text,key,callback,{disabled=false,pressed}={}){
 const b=el('button','cab-btn',text);b.type='button';b.dataset.cabFocus=key;
 b.disabled=disabled;
 if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed));
 if(callback)b.addEventListener('click',callback);
 return b;
}
const number = value => new Intl.NumberFormat('fr-FR').format(value);
const caseNumber=id=>String(Number(id)+1).padStart(2,'0');
function addIcon(host,name){host.insertAdjacentHTML('beforeend',icon(name));}
// host is typically the content of the main game dialog. Uses that dialog's close button.
export function renderCabinet(host,{state,save=()=>{},onBack,caseTitle=id=>'Dossier '+caseNumber(id)}){
  let notice='', focusKey='';
  function render(){
    const r=normalizeRewards(state), cap=balanceOf(r), selected=new Set(r.spotlight), trophies=[...r.earned].sort((a,b)=>Number(a)-Number(b));
    const root=el('section','cabinet-root'), top=el('div','cab-top');
    const heading=el('div','cab-heading');
    const over=el('div','eyebrow','CABINET LENOIR · PROGRESSION');
    const h=el('h2','cab-title','Retour au cabinet');h.id='dialog-title';
    heading.append(over,h,el('p','cab-deck','Chaque dossier résolu te rapporte '+CASE_REWARD+' crédits et un trophée.'));
    const wallet=el('div','cab-wallet');wallet.append(el('span','cab-coin','¤'),el('strong',null,number(cap)),el('small',null,'crédits à dépenser'));
    top.append(heading,wallet);root.append(top);
    const message=el('p','cab-message',notice);message.setAttribute('role','status');message.setAttribute('aria-live','polite');root.append(message);
    const shelfArea=el('section','cab-shelf-area');const shelfHeading=el('div','cab-section-head');
    shelfHeading.append(el('h3',null,'La vitrine'),el('span',null,r.spotlight.length+' / '+SHOWCASE_LIMIT+' exposés'));shelfArea.append(shelfHeading);
    const shelf=el('div','cab-shelf');
    for(let i=0;i<SHOWCASE_LIMIT;i++){
      const id=r.spotlight[i], tile=el('div',id?'cab-slot':'cab-slot is-empty');
      addIcon(tile,id?glyphs[Number(id)%glyphs.length]:'empty');
      tile.append(el('b',null,id?'Dossier '+caseNumber(id):'Place libre'));
      if(id)tile.append(el('span',null,caseTitle(id)));
      shelf.append(tile);
    }
    shelfArea.append(shelf);
    if(!trophies.length)shelfArea.append(el('p','cab-empty','Ta première affaire résolue trouvera sa place ici.'));
    else{
      const collection=el('details','cab-collection');collection.open=focusKey.startsWith('pin-');
      const summary=el('summary',null,'Gérer la collection · '+number(trophies.length)+' trophée'+(trophies.length===1?'':'s'));summary.dataset.cabFocus='collection';collection.append(summary);
      const list=el('ul','cab-trophies');
      for(const id of trophies){
        const row=el('li','cab-trophy-row'), text=el('div','cab-trophy-name');text.append(el('span',null,'DOSSIER '+caseNumber(id)),el('b',null,caseTitle(id)));
        const pinned=selected.has(id);const allowed=pinned||selected.size<SHOWCASE_LIMIT;
        const b=act(pinned?'Retirer':allowed?'Exposer':'Vitrine pleine','pin-'+id,()=>{
          const next=normalizeRewards(state);
          if(next.spotlight.includes(id)){next.spotlight=next.spotlight.filter(x=>x!==id);notice='Trophée rangé dans la collection.';}
          else if(next.spotlight.length<SHOWCASE_LIMIT){next.spotlight.push(id);notice='Trophée placé dans la vitrine.';}
          else return;
          focusKey='pin-'+id;save();render();
        },{disabled:!allowed,pressed:pinned});
        b.setAttribute('aria-label',(pinned?'Retirer ':allowed?'Exposer ':'Vitrine pleine pour ')+'le trophée du dossier '+caseNumber(id));
        row.append(text,b);list.append(row);
      }
      collection.append(list);shelfArea.append(collection);
    }
    root.append(shelfArea);
    const shop=el('section','cab-shop'), shopHead=el('div','cab-section-head');shopHead.append(el('h3',null,'Outils d’enquête'),el('span',null,'Facultatifs'));shop.append(shopHead);
    for(const item of UPGRADES){
      const owned=r.purchased.includes(item.id), enough=cap>=item.price;
      const row=el('article','cab-upgrade'), mark=el('div','cab-upgrade-mark');addIcon(mark,item.glyph);
      const content=el('div','cab-upgrade-copy');content.append(el('strong',null,item.name),el('p',null,item.effect));
      const key='buy-'+item.id;
      const buy=act(owned?'Installé':number(item.price)+' crédits',key,()=>{
        if(!buyUpgrade(state,item.id))return;
        notice=item.name+' installé.';focusKey='next-'+item.id;save();render();
      },{disabled:owned||!enough});
      buy.setAttribute('aria-label',owned?item.name+' installé':enough?'Acheter '+item.name+' pour '+item.price+' crédits':item.name+' : '+item.price+' crédits nécessaires');
      if(!owned&&enough)buy.classList.add('cab-afford');
      row.append(mark,content,buy);shop.append(row);
    }
    root.append(shop);
    const foot=el('div','cab-foot');foot.append(el('p',null,'Rejouer un dossier déjà résolu ne rapporte pas une deuxième fois.'));
    if(typeof onBack==='function')foot.append(act('← Retour à l’enquête','back',onBack));
    root.append(foot);
    host.replaceChildren(root);
    if(focusKey){
      const byKey=id=>root.querySelector('[data-cab-focus="'+id+'"]:not(:disabled)');
      let target=focusKey.startsWith('next-')?root.querySelector('.cab-afford')||byKey('back')||byKey('collection'):byKey(focusKey)||byKey('collection');
      (target||h).focus({preventScroll:true});
    }
  }
  render();
}
