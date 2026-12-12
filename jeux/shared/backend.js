const url = 'https://otkzkuijbkdcedwjqmhi.supabase.co';
const publicKey = 'sb_publishable_JM6XlCdwztJt8qNp03WOzw_ApuFEx73';
let clientPromise;
async function client() {
  clientPromise ??= import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.90.1/+esm')
    .then(({createClient}) => createClient(url, publicKey,{auth:{storageKey:'bt-jeux-auth-v1'}}))
    .catch(error => {clientPromise = undefined; throw error;});
  return clientPromise;
}
export async function session() {
  const {data,error} = await (await client()).auth.getSession();
  if (error) throw error;
  return data.session;
}
export async function signIn(email,password) {
  const {data,error} = await (await client()).auth.signInWithPassword({email,password});
  if (error) throw error;
  return data.session;
}
export async function signUp(email,password) {
  const redirect = new URL('./', location.href);
  const {data,error} = await (await client()).auth.signUp({email,password,options:{emailRedirectTo:redirect.href}});
  if (error) throw error;
  return data.session;
}
export async function signOut() {
  const {error} = await (await client()).auth.signOut({scope:'local'});
  if (error) throw error;
}
async function rpc(name,args={},privateCall=false){
  if (privateCall && !(await session())) throw new Error('Connecte-toi depuis l’accueil Jeux pour utiliser cette fonction.');
  const {data,error} = await (await client()).rpc('bt_games_'+name,args);
  if (error) {
    if (error.code === 'PGRST202' || error.code === '42501') throw new Error('Classements et sauvegarde en ligne indisponibles pour le moment. Le mode local reste jouable.');
    throw new Error(error.message);
  }
  return data;
}
export const getProfile = () => rpc('get_profile',{},true);
export const setProfile = (name,shared) => rpc('set_profile',{p_name:name,p_share:shared},true);
export const getLeaderboard = (game,period='all') => rpc('leaderboard',{p_game:game,p_period:period});
export const getProgress = () => rpc('get_progress',{},true);
export const startDaily = () => rpc('start_daily',{},true);
export const answerDaily = ({id,choice}) => rpc('answer_daily',{p_id:id,p_choice:choice},true);
export function saveProgress({chapter,completed,save}) {
  if (!navigator.onLine || (!clientPromise && !localStorage.getItem('bt-jeux-auth-v1'))) return Promise.resolve(null);
  return rpc('save_progress',{p_chapter:Number(chapter)||1,p_completed:Number(completed)||0,p_save:save},true);
}
export function submitScore(gameId, score, durationMs) {
  if (!navigator.onLine || (!clientPromise && !localStorage.getItem('bt-jeux-auth-v1'))) return Promise.resolve(null);
  return rpc('submit_score',{p_game:gameId,p_score:Math.floor(score),p_duration:Math.round(durationMs)},true);
}
