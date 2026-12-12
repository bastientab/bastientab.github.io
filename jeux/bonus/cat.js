import {rectangle,circle,ellipse,shape,line,words,gradient,glow,clamp,random} from './lib.js';
const STORE='bt-arcade-noisette-v1', fields=[['sat','Faim','#edb77b'],['fun','Humeur','#dba5a8'],['rest','Repos','#a1b29d']];
function load(){try{const v=JSON.parse(localStorage.getItem(STORE)),mins=Math.min(300,Math.max(0,(Date.now()-v.saved)/60000));return{sat:clamp((Number(v.sat)||0)-mins*.09,12,100),fun:clamp((Number(v.fun)||0)-mins*.055,18,100),rest:clamp((Number(v.rest)||0)+(v.sleep?mins*.26:-mins*.045),15,100),visits:Math.max(0,Number(v.visits)||0)+1};}catch{return{sat:66,fun:75,rest:75,visits:1};}}
function face(c,x,y,mode,eyes,time){
 const bob=mode==='plaid'?Math.sin(time*2)*3:Math.sin(time*3)*1.8;c.save();c.translate(x,y+bob);
 ellipse(c,4,91,130,19,'#55465765');
 c.beginPath();c.moveTo(57,66);c.bezierCurveTo(150,101,175,29,150,13);c.bezierCurveTo(136,6,127,11,132,27);
 c.strokeStyle='#596068';c.lineWidth=20;c.lineCap='round';c.stroke();c.lineCap='butt';
 ellipse(c,2,47,78,67,gradient(c,-60,-5,90,90,['#a0a5aa','#7e858c','#555e68']));ellipse(c,-1,53,43,45,gradient(c,-31,17,45,98,['#f2e7dd','#c2bebf','#938e99']));
 ellipse(c,-56,58,21,49,'#777e86',.16);ellipse(c,55,59,23,48,'#68747b',-.14);
 for(const d of [-1,1]){ellipse(c,31*d,96,32,19,'#68727a');ellipse(c,30*d,94,29,17,gradient(c,-56,82,73,109,['#e2d4d0','#ada7aa','#6a7480']));for(let n=0;n<3;n++)line(c,30*d-5+n*7,100,30*d-3+n*7,107,'#848182',1.8);}
 const a=mode==='pelote'?Math.sin(time*13)*11:mode==='caresse'?Math.sin(time*7)*4:0;
 c.rotate(a/120);
 shape(c,[[-70,-10],[-78,-109],[-28,-74],[29,-77],[74,-111],[74,-10]],'#626c76');
 shape(c,[[-65,-49],[-71,-94],[-40,-73],[0,-75]],gradient(c,-70,-97,-38,-51,['#d5a5a9','#965e76','#53394c']));shape(c,[[62,-51],[68,-96],[39,-72],[7,-76]],gradient(c,37,-95,70,-58,['#d5a5a9','#8c667d','#524052']));
 ellipse(c,0,-34,79,63,'#59636b');ellipse(c,0,-36,77,59,gradient(c,-56,-85,63,26,['#ced0d1','#939ba1','#c4bfc0','#717b85']));
 ellipse(c,-53,-20,18,8,'#a8a6ac',.16);ellipse(c,53,-20,18,8,'#a5a6ad',-.16);
 for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*15,-90+Math.abs(i)*2);c.quadraticCurveTo(i*13,-83+Math.abs(i)*2,i*11,-73+Math.abs(i)*2);c.strokeStyle='#6b757d';c.lineWidth=5;c.stroke();}
 ellipse(c,-16,-7,22,17,gradient(c,-31,-16,-7,7,['#f2e8de','#b5b0b0']));ellipse(c,16,-7,22,17,gradient(c,2,-16,33,7,['#f2e8de','#b5b0b0']));
 const closed=mode==='plaid'||mode==='caresse'||Math.sin(time*.66)>.992, raised=mode==='répète'||mode==='écoute';
 for(const d of [-1,1]){
  const X=d*28;
  if(closed){c.beginPath();c.moveTo(X-11,-34);c.quadraticCurveTo(X,-27,X+11,-34);c.lineWidth=3.2;c.strokeStyle='#44434b';c.stroke();}
  else{ellipse(c,X,-39,18,raised?22:20,'#57595e');ellipse(c,X,-39,16.3,raised?20:18,gradient(c,X,-57,X,-20,['#fff7e2','#f1e9d8','#c0bab9']));
   const ex=X+clamp(eyes.x/65,-6,6),ey=-39+clamp(eyes.y/85,-4,4);
   ellipse(c,ex,ey,9.5,12,gradient(c,ex,-50,ex,-28,['#cddc7b','#8bac53','#384d3d']));ellipse(c,ex,ey,4.6,8,'#343c3a');circle(c,ex-2,ey-5,2.4,'#fffbea');}
  for(let i=0;i<3;i++){circle(c,d*27,-11+i*5,1.1,'#716a72');line(c,d*46,-13+i*5,d*89,-20+i*10,'#656370b0',1.2);}
 }
 shape(c,[[-9,-17],[9,-17],[0,-7]],'#a76b7d');ellipse(c,-1,-15,3.8,1.5,'#d7a4aa');
 if(mode==='répète'||mode==='croquettes'){ellipse(c,0,3,mode==='répète'?9+Math.sin(time*26)*3:13,mode==='répète'?5+Math.abs(Math.sin(time*23))*10:10,'#684858');if(mode==='répète')ellipse(c,0,8,5.5,3.1,'#d37b8c');}
 else{c.beginPath();c.moveTo(0,-9);c.lineTo(0,0);c.quadraticCurveTo(-8,8,-17,2);c.moveTo(0,0);c.quadraticCurveTo(8,8,17,2);c.strokeStyle='#70616d';c.lineWidth=2;c.stroke();}
 c.restore();
}
export const cat={title:'Noisette & toi',tag:'05 / COMPAGNON',description:'Un chat d’intérieur avec beaucoup d’avis.',how:'Caresse Noisette, nourris-le, lance sa pelote ou laisse-le dormir. Tu peux aussi lui faire répéter une petite phrase déjà écrite. Tu peux activer le micro le temps d’un écho (3 secondes maximum), ou écrire la phrase. La voix reste sur cet appareil, et sa fiche dans ce navigateur.',
make({ctx:c,tone,button,info,isSoundOn}){
 const pet=load(),bits=[];let age=0,mode='repos',delay=0,sleep=false,eye={x:0,y:0},pos=400,ball=null,say='',speakingUntil=0,elapsed=0,recordState='',disposed=false,rec=null,stream=null,stopClock=0,ac=null,playing=null;
 const listen=button('Parler au chat (micro local)',async()=>{if(rec?.state==='recording'){rec.stop();return;}if(recordState==='permission')return;
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder||!window.AudioContext){listen.textContent='Micro indisponible · utilise le texte';return;}
  recordState='permission';listen.textContent='Autorisation du micro…';
  let inputStream;
  try{
   ac??=new AudioContext();await ac.resume();
   inputStream=await navigator.mediaDevices.getUserMedia({audio:true});
   if(disposed){inputStream.getTracks().forEach(t=>t.stop());return;}
   stream=inputStream;rec=new MediaRecorder(stream);const clips=[];
   rec.ondataavailable=ev=>{if(ev.data.size)clips.push(ev.data);};
   rec.onstop=async()=>{
    clearTimeout(stopClock);inputStream.getTracks().forEach(t=>t.stop());stream=null;recordState='';rec=null;
    if(disposed)return;listen.textContent='Parler au chat (micro local)';
    if(!clips.length){mode='repos';return;}
    try{
     const bytes=await new Blob(clips).arrayBuffer();clips.length=0;const audio=await ac.decodeAudioData(bytes);if(disposed)return;
     playing?.stop();playing=ac.createBufferSource();playing.buffer=audio;playing.playbackRate.value=1.36;playing.connect(ac.destination);playing.start();
     playing.onended=()=>{playing=null;};sleep=false;mode='répète';delay=2.6;say='';speakingUntil=age+Math.max(.7,audio.duration/1.36);
    }catch{listen.textContent='Écho impossible · utilise le texte';mode='repos';}
   };
   rec.start();recordState='record';sleep=false;say='';mode='écoute';listen.textContent='● En écoute · arrêter';
   stopClock=setTimeout(()=>{if(rec?.state==='recording')rec.stop();},3000);
  }catch{inputStream?.getTracks().forEach(t=>t.stop());stream=null;rec=null;recordState='';if(!disposed)listen.textContent='Micro refusé · utilise le texte';}
 });
 const talk=document.createElement('form');talk.className='sayform';const label=document.createElement('label'),input=document.createElement('input'),submit=document.createElement('button');input.type='text';input.maxLength=60; input.placeholder='Écris une courte phrase…';label.textContent='Faire répéter Noisette';label.append(input);submit.type='submit';submit.textContent='Répéter';talk.append(label,submit);
 function save(){try{localStorage.setItem(STORE,JSON.stringify({...pet,sleep,saved:Date.now()}));}catch{}}
 function action(raw){
  if(delay>.22&&mode===raw)return;
  sleep=false;say='';speakingUntil=0;mode=raw;delay=1.6;
  if(raw==='croquettes'){pet.sat=Math.min(100,pet.sat+17);pet.fun=Math.min(100,pet.fun+3);tone(296,.16);}
  if(raw==='caresse'){pet.fun=Math.min(100,pet.fun+8);tone(121,.28);for(let i=0;i<5;i++)bits.push({x:pos+random(-65,65),y:random(197,235),time:random(.6,.95)});}
  if(raw==='pelote'){
   pet.fun=Math.min(100,pet.fun+12);pet.rest=Math.max(0,pet.rest-5);ball={x:212,y:260,vx:295,vy:-180,life:5};tone(585,.16);
  }
  if(raw==='plaid'){delay=2;sleep=true;tone(175,.28);}
  save();
 }
 button('Caresser',()=>action('caresse'));button('Croquettes',()=>action('croquettes'));button('Pelote',()=>action('pelote'));button('Repos',()=>action(sleep?'repos':'plaid'));
 document.getElementById('actions').append(talk);
 talk.addEventListener('submit',e=>{e.preventDefault();const val=input.value.trim().slice(0,60);if(!val)return;sleep=false;mode='répète';delay=2.6;say=val;speakingUntil=age+Math.max(2.6,say.length*.11);tone(696,.17);tone(568,.24);
  if(isSoundOn?.()&&'speechSynthesis' in window){
   const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith('fr'));
   if(voice){const phrase=new SpeechSynthesisUtterance(say);phrase.voice=voice;phrase.lang=voice.lang;phrase.pitch=1.55;phrase.rate=1.07;speechSynthesis.cancel();speechSynthesis.speak(phrase);}
  }
  save();});
 function update(dt){
  elapsed+=dt;age+=dt;delay-=dt;
  if(delay<=0&&mode!=='repos'&&mode!=='plaid'&&mode!=='répète'&&mode!=='écoute'&&!ball)mode='repos';
  if(mode==='répète'&&age>speakingUntil){mode='repos';say='';}
  if(sleep){pet.rest=Math.min(100,pet.rest+2.25*dt);}
  else{pet.sat=Math.max(0,pet.sat-dt*.17);pet.fun=Math.max(0,pet.fun-dt*.10);pet.rest=Math.max(0,pet.rest-dt*.13);}
  if(ball){ball.vy+=dt*590;ball.y+=ball.vy*dt;ball.x+=ball.vx*dt;ball.life-=dt;if(ball.y>410){ball.y=410;ball.vy*=-.52;ball.vx*=.85;}if(ball.x>730||ball.x<73)ball.vx*=-.75;pos+=(clamp(ball.x-48,190,610)-pos)*Math.min(1,dt*4);if(ball.life<=0)ball=null;}
  else pos+=(400-pos)*Math.min(1,dt*3);
  for(let i=bits.length-1;i>=0;i--){bits[i].y-=dt*50;if((bits[i].time-=dt)<=0)bits.splice(i,1);}
  if(elapsed>5){elapsed=0;save();}
  info('Noisette · Faim '+Math.round(pet.sat)+' % · Humeur '+Math.round(pet.fun)+' % · Repos '+Math.round(pet.rest)+' %');
 }
 function draw(){
  c.fillStyle=gradient(c,0,0,800,412,sleep?['#4a4b65','#655774','#6e5668']:['#8581a1','#967e9a','#a47f94']);c.fillRect(0,0,800,500);
  rectangle(c,0,365,800,135,'#a67f7e');rectangle(c,0,355,800,10,'#bda4a0');
  for(let i=0;i<19;i++){const x=i*45;line(c,x,365,x+(x-400)*.27,500,'#8e6e72',2);line(c,x+3,366,x+(x-400)*.27+4,500,'#b18d86',1);}
  rectangle(c,70,61,187,190,'#574d66',12);rectangle(c,79,70,169,170,sleep?'#484c72':'#7186a4',5);
  circle(c,192,109,23,sleep?'#e1cbb0':'#eed0a6');if(sleep)circle(c,202,101,21,'#484c72');else{ellipse(c,132,142,35,10,'#c5c6cf');ellipse(c,197,174,42,12,'#c5c6cf');}
  if(sleep)for(let i=0;i<12;i++)circle(c,91+(i*75)%143,83+(i*37)%140,1.3,'#ccc6da');
  line(c,164,72,164,237,'#66566c',6);line(c,81,155,244,155,'#66566c',6);rectangle(c,58,234,213,15,'#654f65',3);
  rectangle(c,650,138,121,160,'#654d67',4);rectangle(c,660,148,101,139,'#d1a996',1);shape(c,[[667,245],[693,185],[722,229],[744,199],[754,246],[754,272],[667,272]],'#82768c');
  ellipse(c,400,434,217,46,'#724d6e84');ellipse(c,400,423,202,39,'#9b6681');ellipse(c,400,424,175,26,'#ba8198');
  if(sleep)rectangle(c,258,358,290,64,'#775f86',20);
  face(c,pos,318,mode,eye,age);
  if(sleep){rectangle(c,288,394,238,30,'#8e7492',12);for(let i=0;i<11;i++)line(c,295+i*21,402,310+i*21,419,'#a589a0',2);words(c,'z z z',556,226,24,'#f0d7b8','left','Georgia');}
  if(ball){const a=ball;circle(c,a.x,a.y,17,'#788dad');c.save();c.translate(a.x,a.y);c.rotate(age*5);for(let i=-2;i<=2;i++)line(c,-11,i*4,11,i*4,'#a5aac0',2);c.restore();}
  if(mode==='croquettes'){ellipse(c,543,415,31,9,'#715565');rectangle(c,517,401,53,14,'#5e728b',6);for(let i=0;i<7;i++)circle(c,524+i*6,398+(i%3)*2,4,'#c88560');}
  for(const a of bits){c.globalAlpha=a.time;words(c,'♥',a.x,a.y,20,'#ffc1b1','center');}c.globalAlpha=1;
  for(let i=0;i<fields.length;i++){const [key,label,color]=fields[i],x=22+i*150;words(c,label,x,28,13,'#fff0c4');rectangle(c,x,35,126,9,'#51495f',5);rectangle(c,x+1,36,124*pet[key]/100,7,color,3);}
  words(c,'VISITE '+pet.visits,775,29,14,'#f3dfca','right');
  if(recordState==='record'){rectangle(c,286,95,228,45,'#634555',12);dotText();}
  function dotText(){circle(c,312,117,6,'#fd7973');words(c,'MICRO ACTIF',407,123,17,'#ffe9d0','center');}
  if(say){const shown=(say.length>32?say.slice(0,32)+'…':say);const second=say.length>32?say.slice(32):'';rectangle(c,260,104,355,second?74:58,'#fcdfb2',13);shape(c,[[382,150],[404,150],[389,185]],'#fcdfb2');words(c,shown,438,139,17,'#653d50','center');if(second)words(c,second,438,161,17,'#653d50','center');}
 }
 save();
 return{update,draw,down(p){if(p.x>pos-118&&p.x<pos+120&&p.y>205&&p.y<423)action('caresse');else if(p.y>380)action('pelote');},move(p){eye={x:p.x-pos,y:p.y-300};},key(k){if(k===' '||k==='enter')action('caresse');if(k==='n')action('croquettes');if(k==='j')action('pelote');if(k==='r')action(sleep?'repos':'plaid');},dispose(){disposed=true;clearTimeout(stopClock);if(rec?.state==='recording')rec.stop();stream?.getTracks().forEach(t=>t.stop());try{playing?.stop();ac?.close();}catch{}save();if('speechSynthesis' in window)speechSynthesis.cancel();}};
}};
