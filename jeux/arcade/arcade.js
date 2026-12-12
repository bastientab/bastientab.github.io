import {W,H,clamp,color,circle,poly,line,gradient} from './lib.js';
import {runner} from './runner.js';
import {slice,jetpack} from './reflex.js';
import {rope,rhythm,crossing,jump} from './other.js';
import {hill} from './hill.js';
const refs={
 runner:['Subway Surfers','Course'],temple:['Temple Run','Course'],slice:['Fruit Ninja','Action'],
 jetpack:['Jetpack Joyride','Action'],jump:['Doodle Jump','Adresse'],hill:['Hill Climb Racing','Course'],
 rope:['Cut the Rope','Réflexion'],rhythm:['Geometry Dash','Adresse'],crossing:['Crossy Road','Adresse'],
 plants:['Plants vs. Zombies','Réflexion','Pelouse de minuit'],shark:['Hungry Shark','Action','Faim d’abysse'],
 candy:['Candy Crush Saga','Réflexion','Sucreries en série'],birds:['Angry Birds','Adresse','Plumes et fracas'],cat:['Talking Tom','Détente','Noisette & toi']
};
const palette={
 runner:['#5945a3','#feab79'],temple:['#384e47','#edb675'],slice:['#41224b','#e58879'],jetpack:['#251650','#c97192'],
 jump:['#c9b991','#fff1ce'],hill:['#8b4e59','#fbce93'],rope:['#945b43','#eeb77b'],rhythm:['#332874','#9b6bf0'],crossing:['#76a279','#c9dda5'],
 plants:['#275e51','#8cb86d'],shark:['#1b4085','#35aab1'],candy:['#7451a2','#f6a8ca'],birds:['#7badba','#e3e3a8'],cat:['#9989bb','#ecccac']
};
function drawCover(c,id){
 const p=palette[id],rect=(x,y,w,h,fill,r=0)=>color(c,x,y,w,h,fill,r),dot=(x,y,r,fill)=>circle(c,x,y,r,fill),shape=(a,fill)=>poly(c,a,fill),stroke=(x,y,X,Y,fill,w=1)=>line(c,x,y,X,Y,fill,w);
 rect(0,0,320,208,gradient(c,p[0],p[1],208));
 for(let k=0;k<8;k++){const x=(k*87+21)%320,y=(k*43+37)%155;dot(x,y,1+(k%3===0),'#ffffff55');}
 function coin(x,y,r){dot(x,y,r+1,'#b7834e');dot(x,y,r,'#ffd56a');dot(x,y,r*.71,'#f5a651');stroke(x,y-r*.35,x,y+r*.3,'#ffec99',2);}
 function car(cx,cy,s=1){
  c.save();c.translate(cx,cy);c.scale(s,s);
  rect(-31,-8,62,18,'#c7534f',5);shape([[-22,-8],[-14,-24],[13,-24],[25,-8]],'#f38c63');
  shape([[-15,-10],[-10,-21],[10,-21],[18,-10]],'#96bed3');stroke(1,-21,1,-9,'#74445b',2);
  dot(-19,10,9,'#282735');dot(20,10,9,'#282735');dot(-19,10,5,'#827891');dot(20,10,5,'#827891');rect(24,-4,8,6,'#ffeaa0',2);c.restore();
 }
 function player(x,y,s,skin='#e3b58a',cloth='#f9b359',jet=false){
  c.save();c.translate(x,y);c.scale(s,s);
  stroke(-3,6,-12,28,'#363456',6);stroke(4,6,18,18,'#292a45',6);stroke(-13,28,-19,28,'#eedfc4',4);stroke(18,18,23,14,'#eedfc4',4);
  if(jet){rect(-25,-20,12,25,'#abb0bb',3);shape([[-25,3],[-37,9],[-30,20],[-13,3]],'#ffcf7e');}
  stroke(-4,-12,-15,2,'#aa785c',5);stroke(5,-12,15,-18,'#cc9872',5);rect(-9,-17,18,24,cloth,4);rect(-5,-16,11,15,'#654865',3);dot(0,-25,9,skin);rect(-9,-33,17,6,'#3b304a',3);rect(6,-32,7,3,cloth,1);c.restore();
 }
 if(id==='runner'){
  dot(244,61,36,'#ffcd91');shape([[0,99],[49,85],[86,109],[151,78],[193,109],[259,80],[320,103],[320,208],[0,208]],'#56446d');
  for(let i=0;i<15;i++){const x=i*27-11,h=28+(i*19%57);rect(x,116-h,21,h,i%2?'#734772':'#5f4671');rect(x+4,110-h,3,12,'#ffc586ad');rect(x+11,102-h,4,10,'#ffc5868c');}
  shape([[0,208],[111,98],[205,98],[320,208]],'#493952');for(const off of [-59,-30,18,47,83,104])stroke(150+off*.18,99,150+off*1.72,208,'#c99087',2);
  for(const z of [8,20,36,57,79,106])stroke(151-z*1.1,100+z,170+z*1.1,100+z,'#e1a58f70',2);
  shape([[195,103],[224,107],[233,153],[190,158]],'#ab556f');rect(193,114,34,21,'#e48387',5);rect(195,117,13,9,'#99bfd1',2);rect(211,117,12,9,'#99bfd1',2);dot(198,144,3,'#ffe1a0');dot(224,144,3,'#ffe1a0');
  player(151,158,1.52);for(const [x,y,r] of [[169,122,5],[179,115,4],[119,147,7],[92,165,10]])coin(x,y,r);
 }else if(id==='temple'){
  dot(169,67,48,'#ffcd96');shape([[0,116],[58,52],[108,105],[178,62],[218,105],[281,63],[320,112],[320,208],[0,208]],'#477568');
  rect(0,100,320,108,'#44483e');shape([[56,208],[130,97],[199,97],[264,208]],'#b88962');
  for(let n=0;n<6;n++){const q=n*n*4;stroke(130-q*.71,100+q,198+q*.66,100+q,'#725b4f',3);}
  for(const x of [68,224]){rect(x,45,24,112,'#8e7660');rect(x-5,41,34,14,'#b39071');rect(x-4,143,32,14,'#b69772');stroke(x+3,64,x+4,130,'#bd986f',2);}
  rect(70,31,179,15,'#a58064');for(let i=0;i<10;i++)stroke(79+i*17,34,79+i*17,40,'#d4aa79',1.5);
  player(173,160,1.31,'#c8936e','#9bd4ac');coin(219,142,8);coin(207,123,6);coin(199,109,4);
 }else if(id==='slice'){
  for(let i=0;i<13;i++)stroke(i*31,0,i*31-15,200,i%2?'#dca68024':'#64475b5a',1.5);
  for(const [x,y,r,col,hi] of [[70,109,39,'#ea6478','#f8998d'],[238,59,32,'#df9f4f','#ffc767'],[242,137,24,'#78479f','#be90d2']]){
   dot(x+3,y+5,r,'#58364f');dot(x,y,r,col);dot(x-7,y-8,r*.63,hi);
   shape([[x-1,y-r+4],[x-8,y-r-15],[x+10,y-r-8]],'#a6c984');
  }
  c.save();c.translate(154,99);c.rotate(-.63);for(const side of [-1,1]){c.beginPath();c.arc(side*7,0,38,side>0?-Math.PI/2:Math.PI/2,side>0?Math.PI/2:Math.PI*1.5);c.fillStyle='#78bd78';c.fill();c.beginPath();c.arc(side*7,0,33,side>0?-Math.PI/2:Math.PI/2,side>0?Math.PI/2:Math.PI*1.5);c.fillStyle='#f48287';c.fill();for(let i=0;i<5;i++)dot(side*(14+i*2),-16+i*9,2,'#663458');}c.restore();
  stroke(67,156,244,45,'#ffd69b',4);stroke(83,166,235,65,'#fff0c8',1.4);
 }else if(id==='jetpack'){
  for(let i=0;i<7;i++){const x=i*52;rect(x,37,44,124,'#35284980',5);stroke(x+9,48,x+9,152,'#c497bf70',2);rect(x+16,107,14,18,'#595474',3);}
  for(const [x,a,b] of [[227,0,69],[227,147,208],[105,153,220]]){stroke(x,a,x,b,'#f42f8160',19);stroke(x,a,x,b,'#ff6599',7);stroke(x,a,x,b,'#ffe1db',2);rect(x-13,a+2,26,10,'#625071',3);}
  for(let i=0;i<5;i++)coin(163+i*19,110-Math.sin(i*.65)*16,7);
  c.save();c.translate(116,113);c.rotate(.41);player(0,0,1.4,'#e0ad8e','#f2a479',true);c.restore();for(let i=0;i<11;i++)dot(93-i*4,135+i*4+(i%3)*3,1+i%3,'#ffc08c');
 }else if(id==='jump'){
  rect(33,0,254,208,'#fff4d8');for(let i=0;i<17;i++){stroke(34+i*15,0,34+i*15,208,'#95ada875',.8);stroke(33,i*15,288,i*15,'#95ada875',.8);}stroke(61,0,61,208,'#d99a907c',1.5);
  for(let i=0;i<5;i++){dot(32,28+i*38,4,'#a08a6b');stroke(23,26+i*38,38,26+i*38,'#8e7962',3);stroke(23,25+i*38,38,25+i*38,'#c9b38d',1.6);}
  for(const [x,y,w,col] of [[58,147,82,'#95bd82'],[162,121,84,'#89b9c9'],[224,83,60,'#97bd80'],[103,46,74,'#9cc17d'],[104,181,70,'#99bd7d']]){rect(x,y+3,w,11,'#62766991',6);rect(x,y,w,11,'#4e625b',5);rect(x+2,y+2,w-4,7,col,4);stroke(x+4,y+3,x+w-5,y+3,'#ecf1ac',1.8);}
  rect(126,81,35,28,'#4a494e',14);rect(128,82,32,25,'#ffc66c',13);rect(147,88,26,12,'#ffc66c',6);stroke(126,91,117,99,'#4c454b',2.4);stroke(134,105,129,114,'#574d58',2.6);stroke(149,106,155,113,'#574d58',2.5);
  dot(149,90,4,'#fff4cc');dot(150,90,2,'#483f48');dot(168,94,2,'#90534d');shape([[124,88],[138,76],[155,80],[148,85]],'#d87962');stroke(121,89,149,83,'#6a4b51',2);
  for(const [x,y] of [[83,64],[179,57],[203,175],[265,140]]){stroke(x-6,y,x+6,y,'#b3a17f80',1);stroke(x,y-6,x,y+6,'#ccb78e80',1);}
 }else if(id==='hill'){
  dot(260,61,36,'#ffce99');
  shape([[0,100],[43,86],[78,112],[113,67],[162,108],[225,81],[265,110],[320,90],[320,208],[0,208]],'#b47d78');
  const turf=[[0,150],[29,132],[66,133],[107,154],[140,145],[174,111],[201,99],[236,108],[266,136],[320,130],[320,208],[0,208]];shape(turf,'#75564e');c.beginPath();c.moveTo(...turf[0]);turf.slice(1,10).forEach(x=>c.lineTo(...x));c.strokeStyle='#e49a70';c.lineWidth=4;c.stroke();
  c.save();c.translate(165,106);c.rotate(-.47);car(0,0,1.27);c.restore();coin(220,84,8);coin(242,88,7);coin(264,100,6);
 }else if(id==='rope'){
  for(let i=0;i<8;i++){const x=i*53-12;stroke(x,0,x-16,208,'#583f4a8f',3);stroke(x+5,10,x-10,206,'#f5c99c5a',1);}
  stroke(93,20,145,78,'#efca8f',3);stroke(183,22,145,78,'#efca8f',3);dot(93,20,6,'#90654a');dot(183,22,6,'#90654a');
  dot(145,84,23,'#dc875b');dot(142,80,20,'#ffc675');c.beginPath();c.arc(144,80,11,.3,5.3);c.strokeStyle='#e48a59';c.lineWidth=4;c.stroke();dot(139,74,3,'#ffe3a2');
  rect(168,132,90,54,'#5b976b',15);dot(189,133,18,'#97cb7d');dot(230,133,18,'#97cb7d');dot(187,136,9,'#ebecbf');dot(228,136,9,'#ebecbf');dot(186,134,3,'#2d5a50');dot(225,134,3,'#2d5a50');rect(190,153,45,15,'#3e5b54',6);
  for(const [x,y] of [[107,112],[184,90],[213,110]]){const pts=[];for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?5:12;pts.push([x+r*Math.cos(a),y+r*Math.sin(a)]);}shape(pts,'#ffe1a5');}
 }else if(id==='rhythm'){
  for(let i=0;i<12;i++){stroke(i*33,0,i*33-40,208,'#dfbafa3f',1);stroke(0,i*22,320,i*22,'#dfbafa3f',1);}
  rect(0,158,320,50,'#2b1f57');stroke(0,158,320,158,'#ffd0ed',4);
  for(let i=0;i<5;i++){const x=142+i*30;shape([[x,158],[x+15,126],[x+30,158]],'#ffbbe7');shape([[x+5,158],[x+15,134],[x+25,158]],'#7c4cba');}
  for(let i=0;i<12;i++)rect(76-i*4,109+i*3,3+i%2,3+i%2,'#ffe7c888');
  c.save();c.translate(107,107);c.rotate(-.55);
  rect(-23,-23,46,46,'#ffcfad',5);rect(-18,-18,36,36,'#8553ba',3);rect(-10,-8,6,9,'#ffe0f4',2);rect(4,-8,6,9,'#ffe0f4',2);stroke(-9,8,9,8,'#ffe0f4',3);c.restore();
 }else if(id==='crossing'){
  for(let i=0;i<8;i++){rect(0,i*28,320,28,['#6f9c73','#3b6086','#435064','#4a576b','#6d9670','#435064','#6ead8a','#334b5b'][i]);if(i===2||i===3||i===5)for(let k=0;k<9;k++)stroke(3+k*36,i*28+14,21+k*36,i*28+14,'#eacfa272',2);}
  for(const [x,y,col] of [[37,67,'#e88d67'],[233,63,'#e5b878'],[164,94,'#9ccfcd'],[243,151,'#afabd0']]){rect(x,y,53,15,'#263448',4);rect(x,y-4,53,14,col,4);rect(x+13,y-3,24,10,'#658099',2);dot(x+47,y+1,2,'#fff6b8');}
  rect(43,32,72,15,'#af8367',6);rect(171,32,82,15,'#a58166',6);
  shape([[137,136],[168,136],[186,121],[155,121]],'#ffefcf');shape([[137,136],[137,161],[168,161],[168,136]],'#ead9c5');shape([[168,136],[186,121],[186,147],[168,161]],'#b9aba4');rect(153,116,21,24,'#fff0c8',3);rect(164,117,6,8,'#d55468',1);rect(170,134,13,6,'#ff9b56',1);rect(164,128,4,4,'#503a51');rect(144,160,4,7,'#e99757');rect(158,160,4,7,'#e99757');
 }else if(id==='plants'){
  for(let r=0;r<6;r++)for(let q=0;q<9;q++){rect(q*42-25,r*29+42,42,29,((r+q)%2?'#6a9c5b':'#527d58'));stroke(q*42-25,r*29+42,q*42+17,r*29+42,'#bed88063',1);}
  for(const [x,y] of [[69,119],[127,145],[99,81]]){stroke(x,y,x,y+30,'#346957',7);shape([[x,y+20],[x-18,y+13],[x-7,y+35],[x,y+25]],'#70ad68');dot(x,y,20,'#467957');dot(x-3,y-4,19,'#9ac66c');rect(x+3,y-8,20,13,'#a4ce71',5);dot(x+17,y-2,4,'#3e7654');dot(x-7,y-5,3,'#243b4d');}
  for(const [x,y] of [[242,101],[272,145],[251,57]]){rect(x-12,y+15,24,22,'#654e5f',3);rect(x-10,y-9,24,26,'#aaa97c',4);rect(x-12,y-11,28,8,'#393b4e',3);dot(x-5,y+2,4,'#ead2a4');dot(x+7,y+1,4,'#eedeb7');dot(x-5,y+2,1.4,'#322c43');dot(x+7,y+1,1.4,'#322c43');stroke(x-6,y+11,x+7,y+12,'#503f49',2);}
  for(let i=0;i<4;i++)dot(154+i*17,144-i*3,4,'#dfed87');
 }else if(id==='shark'){
  for(let i=0;i<11;i++)stroke(i*33-65,0,i*33-23,157,'#aaebdd38',9);shape([[0,163],[46,149],[84,176],[139,157],[173,193],[224,168],[272,189],[320,156],[320,208],[0,208]],'#204262');
  for(let i=0;i<20;i++){const x=(15+i*29)%320,y=(21+i*37)%175;dot(x,y,2+i%4,'#afe0e96a');}
  shape([[59,99],[23,68],[35,103],[24,140],[64,117],[107,124],[163,143],[216,137],[250,125],[277,107],[250,85],[201,71],[156,69],[125,39],[105,72],[76,77]],'#97bbd7');
  shape([[66,111],[111,121],[161,140],[216,135],[252,122],[273,108],[254,102],[218,101],[189,107],[142,103],[94,109]],'#cee5e8');
  shape([[135,118],[111,146],[165,129]],'#688ead');shape([[223,105],[257,102],[275,109],[253,118]],'#335475');dot(244,89,6,'#f0eadc');dot(246,90,3,'#213d66');
  for(const [x,y] of [[291,72],[279,56],[304,137]]){dot(x,y,5,'#edd3a1');shape([[x-4,y],[x-11,y-5],[x-11,y+5]],'#efbd8e');}
 }else if(id==='candy'){
  for(const [x,y,r,r2,col] of [[39,68,31,7,'#d990d8'],[90,128,33,13,'#f0a563'],[151,73,35,16,'#fc7887'],[211,123,38,13,'#8db6de'],[265,67,31,10,'#a3c77a'],[281,132,17,6,'#f2cd88']]){
   c.save();c.translate(x,y);c.rotate((x%73-36)/91);rect(-r,-r,r*2,r*2,'#5b4477',r2+3);rect(-r,-r,r*2,r*1.93,col,r2);rect(-r*.76,-r*.76,r*1.43,r*.41,'#fff0cd99',r2);for(let n=0;n<3;n++)stroke(-r*.75+n*r*.53,r*.35,-r*.46+n*r*.53,r*.69,'#ffffff51',3);c.restore();
  }
 }else if(id==='birds'){
  for(const [x,y] of [[45,52],[211,37],[267,79]])for(let j=0;j<4;j++)dot(x+j*11,y+Math.sin(j)*4,12,'#eff5d98c');
  shape([[0,153],[76,128],[115,153],[190,113],[287,149],[320,117],[320,208],[0,208]],'#87ad82');rect(0,170,320,38,'#57866b');stroke(68,173,63,103,'#7b5548',11);stroke(62,115,43,89,'#a07149',8);stroke(63,115,81,91,'#a07149',8);stroke(43,93,82,93,'#695665',2);
  for(const [x,y] of [[238,139],[237,108],[275,138]]){rect(x,y,35,32,'#9d764e',3);rect(x+2,y+2,31,28,'#bc955f',3);stroke(x+4,y+4,x+31,y+28,'#e0b87d',2);stroke(x+31,y+4,x+4,y+28,'#e0b87d',2);}
  for(let i=0;i<8;i++)dot(83+i*14,94-13*Math.sin(i/3.2),2,'#fcf1cf');
  dot(146,69,25,'#9d5260');dot(144,65,23,'#e07975');dot(137,61,7,'#f5d6b7');dot(151,61,7,'#f5d6b7');dot(140,61,2,'#362f45');dot(154,61,2,'#362f45');shape([[147,68],[173,72],[149,78]],'#f4bd6b');stroke(119,65,111,59,'#a65563',4);
 }else if(id==='cat'){
  stroke(0,146,320,146,'#d7b29c',7);rect(0,151,320,57,'#ad866f');for(let i=0;i<6;i++)stroke(i*64,153,i*54-20,208,'#775f68a0',2);
  shape([[102,89],[106,29],[149,63],[185,61],[222,29],[223,96]],'#615c77');shape([[113,70],[114,43],[139,66]],'#dda9a3');shape([[189,65],[215,44],[214,73]],'#dda9a3');dot(163,115,66,'#494c67');dot(162,110,62,'#8d839b');dot(144,126,31,'#c2afaa');dot(181,126,31,'#c2afaa');
  for(const x of [137,189]){dot(x,106,17,'#e8dbc1');dot(x+2,106,9,'#7cac79');dot(x+3,106,5,'#34445c');dot(x+5,103,2,'#fcf0d7');}
  shape([[153,120],[172,120],[163,130]],'#a66379');stroke(163,130,162,136,'#604759',2);stroke(162,136,151,141,'#604759',2);stroke(162,136,174,141,'#604759',2);
  for(let k=0;k<3;k++){stroke(140,123+k*6,96,116+k*9,'#e5d5c9',1.8);stroke(188,123+k*6,227,115+k*9,'#e5d5c9',1.8);}
  rect(65,118,20,30,'#d3a9aa',5);rect(68,117,5,13,'#f0c7b9',3);dot(252,144,13,'#f3bf85');
 }
}

const $=s=>document.querySelector(s), canvas=$('#canvas'), c=canvas.getContext('2d');
const games={
runner:{name:'Dernière Ligne',icon:'▰',tag:'Runner sur trois voies',blurb:'Quais, trains et barrières. Slalome, saute et glisse.',keys:'← → changer de voie · ↑ sauter · ↓ glisser',buttons:[['left','←'],['jump','↑ Saut'],['down','↓ Glisse'],['right','→']],color:'#ffd389',factory:()=>runner(false)},
temple:{name:'Ruines du Zénith',icon:'◭',tag:'Course dans les ruines',blurb:'Survis aux pièges, puis prends le bon virage.',keys:'← → changer de voie et tourner · ↑ saut · ↓ glissade',buttons:[['left','←'],['jump','↑ Saut'],['down','↓ Glisse'],['right','→']],color:'#98dabb',factory:()=>runner(true)},
slice:{name:'Le Coupe-Fruits',icon:'✦',tag:'Précision et combos',blurb:'Tranche plusieurs fruits du même geste. Évite les bombes.',keys:'Maintiens et glisse le doigt ou la souris',buttons:[],color:'#ffa9ae',factory:slice},
jetpack:{name:'Vol à Contretemps',icon:'≈',tag:'Jetpack à poussée',blurb:'Maintiens pour monter, relâche pour descendre.',keys:'Maintiens Espace ou la zone de jeu pour la poussée',buttons:[['jump','↑ Maintenir pour monter']],color:'#a7c3ff',factory:jetpack},
jump:{name:'Sauts sur les Nuages',icon:'⤒',tag:'Plateformes verticales',blurb:'Rebondis de plateforme en plateforme, sans retomber.',keys:'← → pour te déplacer · les sauts sont automatiques',buttons:[['left','← Gauche'],['right','Droite →']],color:'#abe5f0',factory:jump},
hill:{name:'Pistes des Hauts',icon:'∿',tag:'Trial sur les collines',blurb:'Dose le gaz, garde tes roues au sol et trouve de l’essence.',keys:'→ accélérer · ← freiner/reculer · en l’air : inclinaison',buttons:[['left','← Frein'],['right','Accélère →']],color:'#f9a77d',factory:hill},
rope:{name:'Une Goutte de Miel',icon:'⬡',tag:'Énigmes à cordes',blurb:'Coupe les cordes et laisse tomber le miel jusqu’au blaireau.',keys:'Glisse sur une corde pour la couper · R : recommencer le niveau',buttons:[['restart','↻ Refaire le niveau']],color:'#ffd16a',factory:rope},
rhythm:{name:'Onde Carrée',icon:'◇',tag:'Plateforme rythmique',blurb:'Saute au rythme des obstacles sur six pistes.',keys:'Espace / ↑ / toucher : sauter · maintenir pour rebondir',buttons:[['jump','↑ Saut']],color:'#e4abff',factory:rhythm},
crossing:{name:'Quartier Traversant',icon:'▦',tag:'Traversée infinie',blurb:'Bondis entre les voitures et emprunte les troncs.',keys:'↑ avancer · ← / → décaler · ↓ revenir en arrière',buttons:[['left','←'],['jump','↑ Avancer'],['down','↓ Reculer'],['right','→']],color:'#afe28c',factory:crossing}
};
function read(key,fallback=0){try {return JSON.parse(localStorage.getItem('coin-arcade/'+key))??fallback;}catch{return fallback;}}
function save(key,value){try{localStorage.setItem('coin-arcade/'+key,JSON.stringify(value));}catch{}}
let id,game,mode='menu',last=performance.now(),acc=0,elapsed=0,soundOn=read('son',false),audio,liveScore=-1;
const progressLimits={
 runner:[180,650,1600,3200],temple:[180,660,1640,3300],slice:[100,300,700,1400],jetpack:[125,420,980,1900],
 jump:[140,470,1000,1900],hill:[240,700,1800,3900],rope:[100,420,760,1100],rhythm:[1000,2000,4000,6000],crossing:[120,275,640,1250]
};
const ranks=['Recrue','Bronze','Argent','Or','Légende'];
function rankFor(key){const record=read(key), n=progressLimits[key].filter(x=>record>=x).length;return {rank:ranks[n],next:progressLimits[key][n]};}
function updateRank(key){const {rank,next}=rankFor(key), rf=$('#rank'), label='Rang '+rank+(next?' · prochain à '+next.toLocaleString('fr-FR')+' points':' · rang maximum'); if(rf)rf.textContent=label; const m=$('#badge-'+key);if(m)m.textContent='Rang '+rank;}
const keys=new Set(),pressed=new Set(),ptr={active:false,x:0,y:0,px:0,py:0};
const actions={ArrowLeft:'left',a:'left',q:'left',ArrowRight:'right',d:'right',ArrowUp:'jump',' ':'jump',w:'jump',z:'jump',ArrowDown:'down',s:'down',r:'restart'};
const api={held:k=>keys.has(k),tap:k=>pressed.has(k),pointer:ptr,play:playTone,finish,setStatus:s=>{if($('#status').textContent!==s)$('#status').textContent=s;}};
function playTone(hz=430,duration=.08,type='sine'){
 if(!soundOn)return;
 try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume();const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime;o.type=type;o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(hz*.75,t+duration);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.07,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(v);v.connect(audio.destination);o.start();o.stop(t+duration+.01);}catch{}
}
function updateSound(){const b=$('#sound');b.textContent=soundOn?'Son activé':'Son coupé';b.setAttribute('aria-pressed',String(soundOn));}
updateSound();$('#sound').onclick=()=>{soundOn=!soundOn;save('son',soundOn);updateSound();playTone(480);};
function menu(){mode='menu';game=null;keys.clear();pressed.clear();ptr.active=false;$('#lobby').hidden=false;$('#play').hidden=true;$('#sound').hidden=true;if(location.hash)history.replaceState(null,'',location.pathname+location.search);}
function choose(key){
 if(!Object.hasOwn(games,key))return;
 id=key;const g=games[id];$('#lobby').hidden=true;$('#play').hidden=false;$('#sound').hidden=false;$('#game-title').textContent=refs[key][0];$('#controls').textContent='Version maison · '+g.keys;document.documentElement.style.setProperty('--color',g.color);$('#best').textContent=read(id);$('#score').textContent='0';updateRank(id);$('#touch').replaceChildren();g.buttons.forEach(([key,name])=>{const b=document.createElement('button');b.textContent=name;b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);press(key);});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>keys.delete(key));$('#touch').append(b);});
 history.replaceState(null,'','#'+key);game=g.factory();game.init(api);mode='ready';elapsed=0;liveScore=-1;$('#status').textContent='';overlay('Version maison',refs[key][0],g.blurb,'Jouer',start);
}
function start(){if(!game)return;game=games[id].factory();game.init(api);mode='play';elapsed=0;liveScore=-1;acc=0;keys.clear();pressed.clear();ptr.active=false;$('#overlay').hidden=true;$('#status').textContent='';$('#pause').textContent='Ⅱ';playTone(520);}
function overlay(kicker,title,text,button,handler){$('#over-kicker').textContent=kicker;$('#over-title').textContent=title;$('#over-text').textContent=text;$('#resume').textContent=button;$('#resume').onclick=handler;$('#sync').textContent='';$('#overlay').hidden=false;$('#resume').focus({preventScroll:true});}
function pause(){
 if(mode==='play'){mode='pause';keys.clear();pressed.clear();ptr.active=false;$('#pause').textContent='▶';overlay('PAUSE',refs[id][0],'Ta partie est suspendue.','Continuer',pause);}
 else if(mode==='pause'){mode='play';$('#pause').textContent='Ⅱ';$('#overlay').hidden=true;$('#pause').blur();}
}
function finish(message='Partie terminée',win=false){
 if(mode!=='play')return;mode='over';const finishedId=id, score=Math.max(0,Math.floor(game.score||0)), durationMs=Math.round(elapsed*1000), record=read(id);if(score>record){save(id,score);$('#best').textContent=score;}
 updateRank(id);$('#score').textContent=score;playTone(win?720:150,.22,'triangle');overlay(score>record?'NOUVEAU RECORD':win?'VICTOIRE':'RÉSULTAT',message,score.toLocaleString('fr-FR')+' points','Rejouer',start);
 if(score>0)import('../shared/backend.js').then(m=>m.submitScore(finishedId,score,durationMs)).then(result=>{if(mode==='over'&&id===finishedId&&result?.saved)$('#sync').textContent='Score synchronisé.';}).catch(()=>{});
}
function press(k){if(mode!=='play')return;if(!keys.has(k))pressed.add(k);keys.add(k);}
function keyboard(e){const k=actions[e.key];if(e.key==='Escape'){if(mode==='play'||mode==='pause'){e.preventDefault();pause();}return;}if(!k||mode!=='play')return;e.preventDefault();press(k);}
document.addEventListener('keydown',keyboard);document.addEventListener('keyup',e=>{keys.delete(actions[e.key]);});document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause();});window.addEventListener('blur',()=>{if(mode==='play')pause();});
function point(e){const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height];}
let touchStart=null;
canvas.addEventListener('pointerdown',e=>{if(mode!=='play'||ptr.active)return;canvas.setPointerCapture(e.pointerId);[ptr.x,ptr.y]=point(e);ptr.px=ptr.x;ptr.py=ptr.y;ptr.active=true;touchStart=[ptr.x,ptr.y];if(id==='jetpack'||id==='rhythm')press('jump');game?.drawPointer?.(ptr,api);});
canvas.addEventListener('pointermove',e=>{if(!ptr.active)return;ptr.px=ptr.x;ptr.py=ptr.y;[ptr.x,ptr.y]=point(e);game?.drawPointer?.(ptr,api);if(!touchStart||!['runner','temple','crossing','jump'].includes(id))return;const dx=ptr.x-touchStart[0],dy=ptr.y-touchStart[1];if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;const k=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'jump':'down');press(k);if(id!=='jump')keys.delete(k);touchStart=[ptr.x,ptr.y];});
function up(){ptr.active=false;touchStart=null;keys.clear();}
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,up);
function frame(t){let dt=clamp((t-last)/1000,0,.048);last=t;
 if(game){if(mode==='play'){acc+=dt;while(acc>=1/120&&mode==='play'){acc-=1/120;elapsed+=1/120;game.step(1/120,elapsed,api);pressed.clear();}}
 if(mode!=='menu'){game.draw(c,elapsed,mode==='play'?dt:0,api);const v=Math.floor(game.score||0);if(v!==liveScore){liveScore=v;$('#score').textContent=v.toLocaleString('fr-FR');}}}
 requestAnimationFrame(frame);
}
$('#pause').onclick=pause;$('#leave').onclick=menu;
const names=['Tout','Course','Action','Adresse','Réflexion','Détente'];
const tiles=new Map();let filter='Tout';
for(const [id,[reference,genre,alternate]] of Object.entries(refs)){
 const g=games[id], b=document.createElement('a');b.href=g?'#'+id:'../bonus/#'+id;b.className='tile';b.style.setProperty('--tile',palette[id][0]);b.setAttribute('aria-label','Jouer · '+reference);
 b.title='Jouer à notre version de '+reference;
 const thumb=document.createElement('canvas');thumb.className='cover';thumb.width=384;thumb.height=249;thumb.setAttribute('aria-hidden','true');
 const thumbnail=thumb.getContext('2d');thumbnail.scale(1.2,249/208);drawCover(thumbnail,id);
 const title=document.createElement('b');title.textContent=reference;
 const arrow=document.createElement('span');arrow.className='play-arrow';arrow.textContent='›';arrow.setAttribute('aria-hidden','true');
 b.append(thumb,title,arrow);if(g)b.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();choose(id);});
 $('#catalog').append(b);tiles.set(id,{b,genre,reference,alternate:g?.name||alternate});
}
const normalize=s=>s.toLocaleLowerCase('fr-FR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function filterTiles(){
 const terms=normalize($('#find-game').value).split(/\s+/).filter(Boolean);
 let count=0;for(const {b,genre,reference,alternate} of tiles.values()){
  const hay=normalize([genre,reference,alternate].join(' '));
  const ok=(filter==='Tout'||genre===filter)&&terms.every(t=>hay.includes(t));
  b.hidden=!ok;if(ok)count++;
 }
 $('#no-games').hidden=!!count;
}
for(const label of names){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(filter===label));
 b.addEventListener('click',()=>{filter=label;$('#genre-filters').querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));filterTiles();});
 $('#genre-filters').append(b);
}
$('#find-game').addEventListener('input',filterTiles);
window.addEventListener('hashchange',()=>{if(location.hash&&Object.hasOwn(games,location.hash.slice(1)))choose(location.hash.slice(1));else if(!location.hash&&mode!=='menu')menu();});
if(location.hash)choose(location.hash.slice(1));requestAnimationFrame(frame);
