import {rectangle,circle,ellipse,shape,line,words,gradient,glow,clamp,dust,dustDraw} from './lib.js';
const X=213,Y=55,D=48,N=8;
const sweets=[
 ['#fa5d54','#ae263e','#ffb7a3'],['#74c751','#3a873e','#c7f5a1'],['#ffce48','#d38b27','#fff5a2'],['#9b69e6','#6239a8','#d7b6ff'],['#f275b9','#b33979','#ffd4e9'],['#55b8ff','#2476b9','#c9eeff']
];
const ran=n=>Math.floor(n*Math.random()),key=(r,k)=>r*N+k,coord=i=>[Math.floor(i/N),i%N],idx=(r,k)=>r<0||r>=N||k<0||k>=N?-1:key(r,k);
function candyShape(c,x,y,v,z=1){
 c.save();c.translate(x,y);c.scale(z,z);const [color,dark,hi]=sweets[v.k],light=gradient(c,-18,-21,14,18,[hi,color,dark]);
 if(v.k===0){shape(c,[[0,-19],[19,-5],[16,12],[0,19],[-16,12],[-19,-5]],dark);shape(c,[[0,-16],[16,-5],[13,10],[0,14],[-13,10],[-15,-4]],light);shape(c,[[0,-16],[-13,-5],[0,-1],[12,-5]],hi);}
 if(v.k===1){ellipse(c,0,2,18,14,dark,.53);ellipse(c,0,0,17,13,light,.53);ellipse(c,-5,-5,9,3,hi,.53);}
 if(v.k===2){circle(c,0,1,18,dark);circle(c,0,-1,17,light);for(let i=0;i<5;i++){const a=i*1.25;circle(c,8*Math.cos(a),8*Math.sin(a)-2,2,hi);}ellipse(c,-6,-10,5,2,hi,-.37);}
 if(v.k===3){rectangle(c,-16,-17,32,35,dark,9);rectangle(c,-15,-17,30,31,light,9);rectangle(c,-12,-14,24,7,hi,4);}
 if(v.k===4){shape(c,[[-14,-9],[-27,-13],[-24,9],[-12,5],[12,5],[24,9],[27,-13],[14,-9]],dark);rectangle(c,-16,-11,32,24,light,10);line(c,-7,-4,7,-4,hi,3);}
 if(v.k===5){shape(c,[[0,-19],[17,-3],[8,15],[-9,15],[-17,-3]],dark);shape(c,[[0,-16],[14,-3],[7,10],[-7,11],[-14,-3]],light);shape(c,[[0,-16],[14,-3],[0,-1],[-13,-3]],hi);}
 if(v.s){for(let j=-1;j<=1;j++){if(v.s==='col')line(c,j*5,-12,j*5,12,'#fcf3d9',2);else if(v.s==='row')line(c,-12,j*5,12,j*5,'#fcf3d9',2);else circle(c,j*5,0,3,'#fcf3d9');}}
 c.restore();
}
export const candy={title:'Sucreries en série',tag:'03 / MATCH-3',description:'Échange deux bonbons. Déclenche des cascades.',how:'Aligne au moins trois bonbons identiques en échangeant deux voisins. Quatre ou cinq créent un bonbon spécial. Détruis aussi la gelée dans les niveaux 2 et 3. Clique deux cases ou fais glisser ; au clavier, flèches et Entrée.',
make({ctx:c,tone,end,info,button}){
 let board=[],jelly=new Set(),score=0,base=0,move=22,level=0,focus=0,picked=-1,from=-1,elapsed=0,job=null,combo=0,lastText='',messageTime=0;
 const target=[1300,2050,3000],budget=[22,25,26],particles=[],jellies=[[],[18,21,28,34,37,44],[19,20,26,29,34,37,43,44]];
 function initial(){
  for(let tries=0;tries<100;tries++){
   board=Array.from({length:64},(_,i)=>({k:ran(6),s:null}));
   for(let i=0;i<64;i++){const [r,k]=coord(i);let a=board[i].k;while((k>=2&&board[i-1].k===a&&board[i-2].k===a)||(r>=2&&board[i-N].k===a&&board[i-N*2].k===a))a=ran(6);board[i].k=a;}
   if(hint()>=0)return;
  }
 }
 function scan(){
  const groups=[];
  for(const rows of [true,false])for(let n=0;n<N;n++)for(let m=0;m<N;){
    const i=rows?key(n,m):key(m,n),a=board[i]?.k;let f=m+1;
    while(f<N&&board[rows?key(n,f):key(f,n)]?.k===a)f++;
    if(a!==undefined&&f-m>=3){const q=[];for(let j=m;j<f;j++)q.push(rows?key(n,j):key(j,n));groups.push({indices:q,dir:rows?'row':'col'});}m=f;
  }
  return groups;
 }
 function swap(a,b){[board[a],board[b]]=[board[b],board[a]];}
 function hint(){for(let i=0;i<64;i++){const [r,k]=coord(i);for(const j of [idx(r,k+1),idx(r+1,k)]){if(j<0)continue;swap(i,j);const hit=scan().length;swap(i,j);if(hit)return i;}}return -1;}
 function msg(text){lastText=text;messageTime=1.5;}
 function resolve(groups,preferred){
  combo++;
  const removed=new Set(groups.flatMap(g=>g.indices));
  const created=new Map();
  for(const {indices,dir} of groups){const target=indices.includes(preferred)?preferred:indices[Math.floor(indices.length/2)];
    if(indices.length>=4&&!board[target].s&&!created.has(target))created.set(target,{...board[target],s:indices.length>=5?'burst':dir});}
  const examined=new Set();let expanded=true;
  while(expanded){expanded=false;for(const i of removed){
    if(examined.has(i)||!board[i].s)continue;examined.add(i);const [r,k]=coord(i);
    for(let n=0;n<64;n++){const [u,v]=coord(n),type=board[i].s;
      if((type==='row'&&r===u)||(type==='col'&&k===v)||(type==='burst'&&Math.abs(u-r)<=2&&Math.abs(v-k)<=2)){removed.add(n);expanded=true;}
    }
  }}
  for(const [i] of created)removed.delete(i);
  for(const i of removed){const [r,k]=coord(i);dust(c,X+k*D+D/2,Y+r*D+D/2,4,sweets[board[i].k][0],particles);board[i]=null;jelly.delete(i);}
  for(const [i,v] of created)board[i]=v;
  const earned=removed.size*60*combo+created.size*45;score+=earned;tone(Math.min(880,380+combo*89),.15);
  msg(combo>1?'Cascade ×'+combo+'  ·  +'+earned:'+'+earned);
  job={time:.20,phase:'drop'};
 }
 function drop(){
  for(let col=0;col<N;col++){let bottom=N-1;
    for(let r=N-1;r>=0;r--){const a=board[key(r,col)];if(a){board[key(bottom,col)]={...a,fall:(bottom-r)*D};bottom--;}}
    for(let r=bottom;r>=0;r--)board[key(r,col)]={k:ran(6),s:null,fall:(bottom+1)*D};
  }
  job={time:.27,phase:'check'};
 }
 function after(){
  const g=scan();if(g.length){resolve(g,-1);return;}
  if(score-base>=target[level]&&jelly.size===0){
    if(level===2){end(score+move*120,'Trois vitrines terminées','VICTOIRE');return;}
    level++;base=score;move=budget[level];jelly=new Set(jellies[level]);initial();msg('Niveau '+(level+1)+' · nouveau plateau');return;
  }
  if(move<=0){end(score,'Plus de coups');return;}
  if(hint()<0){initial();msg('Plateau mélangé');}
 }
 function choose(i){
  if(i<0||job)return;focus=i;
  if(picked<0){picked=i;return;}
  if(picked===i){picked=-1;return;}
  const [r,k]=coord(i),[u,v]=coord(picked);
  if(Math.abs(r-u)+Math.abs(k-v)!==1){picked=i;return;}
  const old=picked;picked=-1;combo=0;swap(old,i);
  job={time:.13,phase:'swap',i,old};
 }
 function update(dt){elapsed+=dt;messageTime-=dt;if(job&&(job.time-=dt)<=0){const {phase,i,old}=job;job=null;
  if(phase==='swap'){const g=scan();if(!g.length){swap(old,i);tone(140,.08);msg('Aucun alignement');}else{move--;resolve(g,i);}}
  else if(phase==='drop')drop();else after();
 }
 info('Vitrine '+(level+1)+'/3 · '+move+' coups · '+(score-base)+' / '+target[level]+' pts'+(level?' · '+jelly.size+' gelées restantes':''));}
 function draw(dt){
  c.fillStyle=gradient(c,0,0,800,550,['#ffbad1','#f288c0','#a76bd0']);c.fillRect(0,0,800,500);
  for(let i=0;i<52;i++){const x=(i*93+13)%825,y=(i*37+3)%540;circle(c,x,y,2+(i%5),'#d1a2b031');}
  rectangle(c,194,41,417,419,'#8e518b80',17);rectangle(c,197,38,416,420,'#863d87',15);rectangle(c,202,43,406,410,'#ffb8dd',12);rectangle(c,209,50,391,392,'#53416e',6);
  for(let i=0;i<64;i++){const [r,k]=coord(i),x=X+k*D,y=Y+r*D;rectangle(c,x,y,D-3,D-3,(r+k)%2?'#674b7c':'#73598b',5);if(jelly.has(i)){rectangle(c,x+2,y+2,D-7,D-7,'#a1f2eb9b',7);c.save();c.beginPath();c.rect(x+3,y+3,D-9,D-9);c.clip();for(let n=0;n<6;n++)line(c,x+n*9-8,y+D-5,x+n*9+17,y+2,'#d7ffec9e',2);c.restore();}}
  c.save();c.beginPath();c.rect(X,Y,N*D-3,N*D-3);c.clip();
  for(let i=0;i<64;i++){const [r,k]=coord(i),x=X+k*D,y=Y+r*D;const q=board[i];if(q){
    const drop=job?.phase==='check'?Math.pow(clamp(job.time/.27,0,1),2)*(q.fall||0):0;
    candyShape(c,x+22,y+21-drop,q,.93);}
   if(i===picked||i===focus){c.strokeStyle=i===picked?'#fff5b9':'#dbaac8';c.lineWidth=i===picked?2.8:1.2;c.strokeRect(x+2,y+2,D-7,D-7);}
  }
  c.restore();dustDraw(c,particles,dt);
  words(c,'VITRINE',57,99,15,'#5e3665');words(c,'0'+(level+1),48,145,55,'#532c5b','left','Georgia');words(c,'COUPS',57,219,15,'#5e3665');words(c,String(move),48,260,48,move<6?'#f0a482':'#532c5b','left','Georgia');
  words(c,'SCORE',696,120,15,'#5e3665','center');words(c,score.toLocaleString('fr'),696,162,28,'#532c5b','center');words(c,'OBJECTIF',696,232,15,'#5e3665','center');if(level)words(c,jelly.size+' gelées',696,324,15,'#55254e','center');words(c,String(target[level]),696,272,32,'#532c5b','center');rectangle(c,639,293,114,11,'#3b2b48',6);rectangle(c,641,295,110*clamp((score-base)/target[level],0,1),7,'#e9b18f',5);
  if(messageTime>0)words(c,lastText,400,480,22,'#ffe7aa','center');
 }
 const where=p=>idx(Math.floor((p.y-Y)/D),Math.floor((p.x-X)/D));
 button('Indice',()=>{if(job)return;const h=hint();if(h>=0){focus=h;msg('Un échange est possible ici.');}});
 initial();
 return{update,draw,down(p){from=where(p);},up(p){const to=where(p);if(from<0||to<0){from=-1;return;}if(from!==to){const [a,b]=coord(from),[f,g]=coord(to),vr=f-a,vc=g-b;const adjacent=Math.abs(vr)>Math.abs(vc)?idx(a+Math.sign(vr),b):idx(a,b+Math.sign(vc));picked=from;choose(adjacent);}else choose(to);from=-1;},cancel(){from=-1;},key(k){const [r,u]=coord(focus);if(k==='enter'||k===' ')choose(focus);else if(k==='arrowup')focus=key(Math.max(0,r-1),u);else if(k==='arrowdown')focus=key(Math.min(N-1,r+1),u);else if(k==='arrowleft')focus=key(r,Math.max(0,u-1));else if(k==='arrowright')focus=key(r,Math.min(N-1,u+1));}};
}};
