import {rectangle,circle,ellipse,shape,line,words,gradient,glow,clamp} from './lib.js';
const specs=[
 {name:'Tournesol',cost:50,hp:3,color:'#ffca63'},
 {name:'Pois',cost:100,hp:4,color:'#79ce79'},
 {name:'Mur',cost:50,hp:12,color:'#d39359'},
 {name:'Glace',cost:150,hp:4,color:'#82d7e8'},
 {name:'Pelle',cost:0,hp:0,color:'#d0cfbf'}];
const X=92,Y=94,D=78,H=72,L=8,R=5;
const rows=Array.from({length:R},(_,r)=>r);
const phases=[{wait:5.7,n:12,pace:4.2},{wait:3,n:18,pace:2.7},{wait:2,n:26,pace:1.55}];
function plant(c,x,y,k,hp,max){
 const s=specs[k];ellipse(c,x,y+21,22,6,'#24443755');
 if(k===2){rectangle(c,x-18,y-25,35,48,'#995b44',12);rectangle(c,x-17,y-24,29,43,'#d39259',11);line(c,x-8,y-18,x-4,y+12,'#b67349',2);line(c,x+3,y-17,x+5,y+7,'#b67349',2);circle(c,x+5,y-7,2.7,'#492d35');circle(c,x+12,y-7,2.7,'#492d35');}
 else{line(c,x,y+23,x,y-6,'#357e48',5);ellipse(c,x-10,y+11,12,4,'#388752',.44);ellipse(c,x+9,y+8,12,4,'#458d49',-.45);if(k===0){for(let i=0;i<9;i++)circle(c,x+14*Math.cos(i*.7),y-13+14*Math.sin(i*.7),5,'#ffb74c');circle(c,x,y-13,13,'#ae743e');circle(c,x,y-14,10,'#c98b37');circle(c,x-3,y-15,1.3,'#493531');circle(c,x+3,y-15,1.3,'#493531');}else{circle(c,x+1,y-10,15,s.color);rectangle(c,x+10,y-17,16,13,k===3?'#5ea5ac':'#509a62',5);ellipse(c,x+26,y-11,4,7,'#274c50');circle(c,x+5,y-14,3,'#263f3b');circle(c,x+6,y-15,1,'#e5eaca');}}
 if(hp<max){rectangle(c,x-16,y-34,32,4,'#32473c',2);rectangle(c,x-16,y-34,32*hp/max,4,'#dce374',2);}
}
function zombie(c,z,y){
 const x=z.x,step=Math.sin(z.phase*10)*(z.biting?1:5),ice=z.frozen>0;c.save();c.translate(x,y);c.rotate(Math.sin(z.phase*6)*(z.biting?.065:.038));c.translate(-x,-y);
 ellipse(c,x,y+24,18,6,'#283d335e');line(c,x-6,y+11,x-7+step,y+23,'#373847',6);line(c,x+6,y+11,x+7-step,y+23,'#313b45',6);line(c,x-4,y+3,x-19,y+1,ice?'#acf3ff':'#a9a68c',6);rectangle(c,x-11,y-1,24,20,'#514650',5);rectangle(c,x-13,y-25,24,26,ice?'#a1c7d1':'#9fae82',7);circle(c,x-9,y-14,3,'#e8eada');circle(c,x-1,y-14,3,'#e8eada');circle(c,x-10,y-14,1.5,'#243b3a');circle(c,x-2,y-14,1.5,'#243b3a');line(c,x-12,y-5,x,y-6,'#515444',2);if(z.armour){shape(c,[[x-15,y-21],[x-8,y-42],[x+4,y-42],[x+15,y-21]],'#f48941','#6a4e39');line(c,x-16,y-20,x+16,y-20,'#a04d34',4);}c.restore();
}
export const plants={title:'Pelouse de minuit',tag:'01 / DÉFENSE',description:'Des tournesols, des pois et des visiteurs pas très frais.',how:'Récolte les soleils puis plante sur la grille. Résiste à trois vagues. Toucher ou clic ; au clavier, 1–5, flèches et Entrée. S récolte le soleil le plus ancien.',
make({ctx:c,tone,button,end,info}){
 let sun=175,age=0,sky=3,selected=1,rr=2,cc=1,kills=0,w=0,next=phases[0].wait,left=phases[0].n,intermission=0;
 const cells=rows.map(()=>Array(L).fill(null)),shots=[],suns=[],enemies=[],lifelines=rows.map(()=>true),cool=Array(4).fill(0),mowers=[];
 const picks=specs.map((s,i)=>button((i+1)+' · '+s.name+(s.cost?' '+s.cost:''),()=>choose(i)));
 function choose(i){selected=i;picks.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));tone(335+i*70,.065);}
 choose(1);
 function place(){
  const p=cells[rr][cc];if(selected===4){if(p){cells[rr][cc]=null;tone(208);}return;}
  if(p||sun<specs[selected].cost||cool[selected]>0){tone(110,.065);return;}
  const s=specs[selected];sun-=s.cost;cool[selected]=selected===2?9:selected===3?6:selected===1?4:3.1;cells[rr][cc]={id:selected,hp:s.hp,counter:selected===0?6:.42};tone(370,.09);
 }
 function collect(i){if(i<0||i>=suns.length)return;suns.splice(i,1);sun+=25;tone(695,.12);}
 button('Ramasser un soleil',()=>collect(0));
 function enemy(){const r=Math.random()*R|0,armour=Math.random()<w*.20,speed=10+w*2.7+Math.random()*5;enemies.push({x:775,r,hp:5+w*1.1+(armour?6:0),speed,armour,frozen:0,phase:0,hit:.5});}
 function advance(t){
  age+=t;sky-=t;next-=t;for(let i=0;i<cool.length;i++)cool[i]=Math.max(0,cool[i]-t);for(const l of mowers)l.x+=t*780;if(sky<0){sky+=5.5;suns.push({x:119+Math.random()*580,y:83+Math.random()*290,life:11});}
  for(let i=suns.length-1;i>=0;i--)if((suns[i].life-=t)<0)suns.splice(i,1);
  if(left&&next<0){enemy();left--;next=phases[w].pace*(.73+Math.random()*.54);if(left>1&&w===2&&Math.random()<.30){left--;enemy();}}
  if(!left&&!enemies.length){intermission+=t;if(intermission>=2.6){if(w===2){end(500+kills*100+sun,'Le jardin est sauvé','VICTOIRE');return;}w++;next=phases[w].wait;left=phases[w].n;intermission=0;}}
  for(const r of rows)for(let k=0;k<L;k++){const p=cells[r][k];if(!p)continue;p.counter-=t;const x=X+k*D+D/2,y=Y+r*H+H/2;
   if(p.id===0&&p.counter<0){p.counter=8;suns.push({x,y:y-24,life:13});}
   if((p.id===1||p.id===3)&&p.counter<0&&enemies.some(z=>z.r===r&&z.x>x)){p.counter=p.id===1?1.13:1.64;shots.push({x:x+23,r,ice:p.id===3});}
  }
  for(let i=shots.length-1;i>=0;i--){const a=shots[i];a.x+=224*t;const z=enemies.find(z=>z.r===a.r&&Math.abs(z.x-a.x)<13);
   if(z){z.hp-=1;if(a.ice)z.frozen=2.3;shots.splice(i,1);}else if(a.x>814)shots.splice(i,1);}
  for(let i=enemies.length-1;i>=0;i--){const z=enemies[i];if(z.hp<=0){enemies.splice(i,1);kills++;continue;}z.frozen-=t;z.phase+=t;
   const cell=Math.floor((z.x-X-7)/D),p=cells[z.r][cell];z.biting=Boolean(p);
   if(p){z.hit-=t;if(z.hit<0){p.hp--;z.hit=z.frozen>0?1.45:.83;if(p.hp<=0)cells[z.r][cell]=null;}}else z.x-=t*z.speed*(z.frozen>0?.49:1);
   if(z.x<77&&lifelines[z.r]){lifelines[z.r]=false;mowers.push({r:z.r,x:44});for(let j=enemies.length-1;j>=0;j--)if(enemies[j].r===z.r){enemies.splice(j,1);if(j<i)i--;kills++;}tone(201,.3);}
   else if(z.x<34){end(kills*100+sun,'La pelouse a cédé');return;}
  }
  info('Soleils : '+sun+' · Vague '+(w+1)+'/3 · '+kills+' visiteurs repoussés');
 }
 function draw(){
  c.fillStyle=gradient(c,0,0,0,500,['#a7dce2','#d5edab','#83ad42']);c.fillRect(0,0,800,500);
  for(let i=0;i<7;i++){const x=i*149-23,y=48+Math.sin(i*3)*11;ellipse(c,x,y,45,13,'#fff6dccb');ellipse(c,x-6,y-9,25,11,'#fff6dcd0');}
  rectangle(c,0,79,800,421,'#87b253');rectangle(c,0,89,79,379,'#e6d5aa');
  for(let i=0;i<19;i++){const y=95+i*19;line(c,0,y,80,y+8,'#beae876c',2);}
  rectangle(c,75,82,657,384,'#564c36',8);rectangle(c,86,88,636,372,'#638849',5);
  rectangle(c,724,82,76,382,'#d7c6a0');for(let i=0;i<10;i++)line(c,726,89+i*36,800,89+i*36,'#aa9c7d',2);
  for(const r of rows)for(let k=0;k<L;k++){const x=X+k*D,y=Y+r*H;
    rectangle(c,x,y,D-2,H-2,(r+k)%2?'#8eb847':'#aad352',2);
    for(let i=0;i<8;i++){const dx=(r*9+k*13+i*29)%76,dy=12+((i*15+r*5)%48);line(c,x+dx,y+dy,x+dx+2,y+dy-5,(r+k)%2?'#97c754':'#9bc24d',1.8);}
    if(rr===r&&cc===k){c.strokeStyle='#ffec9c';c.lineWidth=2;c.strokeRect(x+2,y+2,D-6,H-6);}
    const p=cells[r][k];if(p)plant(c,x+D/2,y+H/2,p.id,p.hp,specs[p.id].hp);
  }
  for(const r of rows){
   const y=Y+r*H+H/2, active=mowers.find(o=>o.r===r&&o.x<800);
   if(lifelines[r]||active){const x=active?active.x:51;rectangle(c,x,y-10,25,20,'#ba5143',4);circle(c,x+5,y+10,5,'#2e3438');circle(c,x+20,y+10,5,'#2e3438');line(c,x+1,y-5,x-6,y-12,'#694f46',3);}
  }
  for(const z of enemies)zombie(c,z,Y+z.r*H+H/2);
  for(const a of shots){const y=Y+a.r*H+H/2-9;ellipse(c,a.x,y,7,5,a.ice?'#baeaf3':'#badc78');}
  for(const s of suns){const y=s.y+Math.sin(age*3+s.x)*3;glow(c,s.x,y,20,'#f8de8fb0');for(let i=0;i<8;i++){const b=i*Math.PI/4+age*.3;line(c,s.x+Math.cos(b)*11,y+Math.sin(b)*11,s.x+Math.cos(b)*15,y+Math.sin(b)*15,'#f3d37e',2);}circle(c,s.x,y,9,'#ffda78');}
  rectangle(c,12,8,105,66,'#956f46',6);rectangle(c,17,13,95,55,'#eed18c',5);circle(c,34,41,12,'#f4af42');circle(c,34,41,7,'#ffd373');words(c,String(sun),52,49,22,'#674b31');
  for(let k=0;k<specs.length;k++){
   const x=126+k*81,y=9,good=sun>=specs[k].cost&&!(cool[k]>0),s=specs[k];rectangle(c,x,y,75,64,selected===k?'#f7d96c':'#725a4b',5);
   rectangle(c,x+3,y+3,69,57,k===4?'#b8b2a0':good?'#d9dfa9':'#a6a57d',4);
   if(k===4){line(c,x+45,y+10,x+26,y+43,'#a4765b',5);shape(c,[[x+22,y+34],[x+35,y+40],[x+29,y+55],[x+18,y+47]],'#727777');}else{
    c.save();c.translate(x+28,y+28);c.scale(.65,.65);plant(c,0,0,k,s.hp,s.hp);c.restore();
   }
   if(cool[k]>0)rectangle(c,x+3,y+3,69,Math.min(57,cool[k]/(k===2?9:k===3?6:k===1?4:3.1)*57),'#26393076',4);
   words(c,String(s.cost||'·'),x+64,y+53,14,'#48382e','right');
  }
  words(c,'VAGUE '+(w+1)+' / 3',747,43,17,'#445348','right');
  if(intermission){rectangle(c,254,214,290,58,'#273b32',5);words(c,w===2?'Dernière vague repoussée !':'La prochaine vague arrive…',399,250,20,'#faedc8','center');}
 }
 return{update:advance,draw,down(a){if(a.y>8&&a.y<74&&a.x>126&&a.x<531){choose(Math.min(4,Math.floor((a.x-126)/81)));return;}for(let i=suns.length-1;i>=0;i--)if(Math.hypot(suns[i].x-a.x,suns[i].y-a.y)<22){collect(i);return;}const r=Math.floor((a.y-Y)/H),k=Math.floor((a.x-X)/D);if(r>=0&&r<R&&k>=0&&k<L){rr=r;cc=k;place();}},key(k){if('12345'.includes(k)&&k)choose(Number(k)-1);else if(k==='enter'||k===' ')place();else if(k==='s')collect(0);else if(k==='arrowleft')cc=clamp(cc-1,0,L-1);else if(k==='arrowright')cc=clamp(cc+1,0,L-1);else if(k==='arrowup')rr=clamp(rr-1,0,R-1);else if(k==='arrowdown')rr=clamp(rr+1,0,R-1);}};
}};
