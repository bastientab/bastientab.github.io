import {session,signIn,signUp,signOut,getProfile,setProfile,getLeaderboard} from './shared/backend.js';
const $=s=>document.querySelector(s), dialog=$('#account'), auth=$('#account-form'), profile=$('#profile-form'), state=$('#account-state');
const game=$('#board-game'), period=$('#board-period'), list=$('#board-list'), status=$('#board-status'), note=$('#board-note');
let generation=0, busy=false;
const fmt=new Intl.NumberFormat('fr');
function noteOf(g){return g==='detective'?'Seuls le pseudo et le nombre de dossiers terminés sont partagés, sur option.':g==='quiz'?'Les points du défi classé sont calculés par le serveur.':'Records déclarés par le jeu, pour jouer entre amis. Ce tableau n’est pas un système anti-triche de compétition.';}
async function board(){
  const req=++generation, g=game.value;
  period.options[2].hidden=g!=='quiz'; period.disabled=g==='detective';
  if(g!=='quiz'&&period.value==='today')period.value='week';
  status.textContent='Chargement du classement…'; list.replaceChildren(); note.textContent=noteOf(g);
  try{
    const rows=await getLeaderboard(g,period.value);
    if(req!==generation)return;
    status.textContent=rows.length?'': 'Pas encore de résultats sur cette période.';
    for(const row of rows){
      const li=document.createElement('li'), rank=document.createElement('span'), name=document.createElement('span'), value=document.createElement('b');
      rank.textContent=String(row.position).padStart(2,'0'); name.textContent=row.name; value.textContent=fmt.format(row.score);
      if(g==='detective')value.append(' dossiers');
      if(row.badge){const label=document.createElement('small');label.textContent=row.badge;name.append(label);}
      li.append(rank,name,value);list.append(li);
    }
  }catch{if(req===generation)status.textContent='Classement en ligne indisponible. Tu peux toujours jouer en local.';}
}
let boardObserved=false;
game.addEventListener('change',board);period.addEventListener('change',board);
new IntersectionObserver((entries,observer)=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();boardObserved=true;board();}}).observe($('#classements'));
async function viewAccount(){
  const user=await session();
  auth.hidden=Boolean(user);profile.hidden=!user;
  if(!user){state.textContent='Ton e-mail reste privé. Seul ton pseudo apparaît dans les classements.';return;}
  auth.reset();
  const saved=await getProfile();
  profile.elements.name.value=saved?.name??''; profile.elements.share.checked=Boolean(saved?.shareProgress);
  state.textContent=saved?'Ton profil est actif.':'Choisis ton pseudo pour participer aux classements.';
}
async function accountAction(fn){
  if(busy)return;busy=true;
  const buttons=dialog.querySelectorAll('button:not(#account-close)');buttons.forEach(b=>b.disabled=true);
  try{await fn();}catch(e){state.textContent=e?.message||'Connexion indisponible. Tu peux toujours jouer en local.';}
  finally{busy=false;buttons.forEach(b=>b.disabled=false);}
}
$('#account-open').onclick=()=>{dialog.showModal();accountAction(viewAccount);};
$('#account-close').onclick=()=>dialog.close();
$('#account-logout').onclick=()=>accountAction(async()=>{await signOut();await viewAccount();});
auth.addEventListener('submit',e=>{e.preventDefault();const mode=e.submitter?.value;accountAction(async()=>{
  const email=auth.elements.email.value.trim(),password=auth.elements.password.value;
  if(mode==='join'){const active=await signUp(email,password);if(!active){auth.elements.password.value='';state.textContent='Vérifie tes e-mails pour confirmer ton compte.';return;}}
  else await signIn(email,password);
  await viewAccount();
});});
profile.addEventListener('submit',e=>{e.preventDefault();accountAction(async()=>{
  await setProfile(profile.elements.name.value.trim(),profile.elements.share.checked);state.textContent='Profil enregistré.';if(boardObserved)board();
});});
