import {W,H,TAU,PI,clamp,mix,pick,rand,color,circle,poly,line,label,glow,gradient,backdrop,coin,person,hit,sparkle,particles,chip,distance} from './lib.js';

function segmentDist(px,py,x,y,X,Y){const a=X-x,b=Y-y,k=clamp(((px-x)*a+(py-y)*b)/(a*a+b*b||1),0,1);return distance(px,py,x+a*k,y+b*k);}
export function slice(){
 const fruit=[
 ['#eb716b','#ffab79','#fff0ad','Pomme'],['#ffad4e','#ffd875','#fff4ba','Orange'],['#73bd70','#a7d85d','#f69f7e','Pastèque'],['#ac85d8','#ce9aed','#f1b1ec','Prune'],['#fad278','#ffe59a','#fff2c4','Citron']
 ];
 let things=[],spark=[],trail=[],halves=[],lost=0,timer=.35,chain=0,streak=0,clock=0,flash=0,good=0;
 function paint(c,o){const {x,y,r,turn,type}=o;c.save();c.translate(x,y);c.rotate(turn);if(type<0){glow(c,0,0,r*1.6,'#fa654e69');circle(c,0,0,r,'#292736');circle(c,-5,-6,r*.78,'#484052');line(c,3,-r+1,13,-r-11,'#cc9f7a',4);for(let i=0;i<5;i++)line(c,13,-r-11,13+Math.cos(i*1.2+clock*3)*9,-r-11+Math.sin(i*1.2+clock*3)*9,'#ffd472',2);line(c,-5,-2,5,-2,'#ffb17a',3);}
 else{
  const [edge,skin,pulp]=fruit[type],whole=c.createRadialGradient(-r*.34,-r*.42,0,r*.18,r*.39,r*1.12);
  whole.addColorStop(0,skin);whole.addColorStop(.64,edge);whole.addColorStop(1,type===2?'#386346':type===3?'#633c7e':'#995147');
  c.beginPath();c.ellipse(0,0,r,type===2?r*.87:r*.94,0,0,TAU);c.fillStyle=whole;c.fill();
  if(type===2){c.save();c.clip();for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(j*r*.42,-r);c.bezierCurveTo((j*.44-.38)*r,-r*.42,(j*.42+.26)*r,r*.49,j*r*.40,r);c.lineWidth=r*.11;c.strokeStyle='#4b8755';c.stroke();}c.restore();}
  if(type===1||type===4){for(let j=0;j<21;j++){const a=j*2.39,d=(.15+(j%8)*.09)*r;circle(c,Math.cos(a)*d,Math.sin(a)*d,r*.022,'#fcedbb96');} }
  c.beginPath();c.ellipse(-r*.32,-r*.33,r*.24,r*.1,-.38,0,TAU);c.fillStyle=pulp+'ad';c.fill();
  line(c,0,-r*.76,3,-r-3,'#76503d',3);
  if(type!==3)poly(c,[[2,-r+1],[16,-r-9],[8,-r-7]],'#86a95a');
 }
 c.restore();}
 return{score:0,init(){},
 step(dt,t,a){
  clock=t;flash=Math.max(0,flash-dt);timer-=dt;streak=Math.max(0,streak-dt);
  if(streak===0)chain=0;
  if(timer<0){let n=1+(Math.random()<.54?1:0)+(Math.random()<clamp(.12+t*.006,.12,.59)?1:0);for(let i=0;i<n;i++)things.push({x:rand(100,620),y:H+40+i*18,vx:rand(-115,115),vy:-rand(420,535),r:rand(23,36),turn:rand(-.8,.8),omega:rand(-3,3),type:t>4&&Math.random()<.12?-1:Math.floor(rand(0,fruit.length))});timer=clamp(1.05-t*.011,.35,1.05);}
  for(let i=things.length-1;i>=0;i--){const o=things[i];o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=370*dt;o.turn+=o.omega*dt;if(o.x<22||o.x>W-22)o.vx*=-1;if(o.y>H+73&&o.vy>0){things.splice(i,1);if(o.type>=0){lost++;flash=.26;a.play(174,.11);if(lost>=4){a.finish('Quatre fruits ratés');break;}}}}
  a.setStatus((4-lost)+' vies · '+good+' fruits'+(chain>1?' · combo ×'+chain:''));
 },
 drawPointer(p,a){
  if(distance(p.px,p.py,p.x,p.y)<1)return;
  trail.push({x:p.x,y:p.y,life:.17});if(trail.length>15)trail.shift();
  const cut=things.filter(o=>segmentDist(o.x,o.y,p.px,p.py,p.x,p.y)<o.r*.83);
  for(const o of cut){
   if(o.type<0){sparkle(spark,o.x,o.y,'#ffab69',25);a.finish('Bombe tranchée');return;}
   things.splice(things.indexOf(o),1);chain=streak>0?chain+1:1;streak=.33;good++;
   this.score+=10+Math.min(5,chain-1)*3;sparkle(spark,o.x,o.y,fruit[o.type][1],13);
   for(const side of [-1,1])halves.push({...o,side,vx:o.vx+side*110,vy:o.vy*.5-34,life:.52});
   a.play(560+Math.min(chain,7)*62,.085,'triangle');
  }
 },
 draw(c,t,dt){
  color(c,0,0,W,H,gradient(c,'#664031','#351c26',H));
  for(let i=0;i<8;i++){
   const Y=i*61-8,g=c.createLinearGradient(0,Y,0,Y+60);
   g.addColorStop(0,i%3===0?'#97603e':'#865037');g.addColorStop(.21,i%3===0?'#b17849':'#a26440');g.addColorStop(1,'#693b2c');color(c,0,Y,W,59,g);
   line(c,0,Y+58,W,Y+58,'#482b27',2);
   for(let j=0;j<10;j++){const yy=Y+7+j*4.4;c.beginPath();c.moveTo(-2,yy);c.bezierCurveTo(203,yy+Math.sin(j*4+i)*7,515,yy+Math.cos(j*2.4+i)*9,W+4,yy-3);c.lineWidth=j%3===0?1.5:.65;c.strokeStyle=j%3===0?'#75432c72':'#e3ac6f54';c.stroke();}
   const knot=149+(i*179%432);for(let j=0;j<3;j++){c.beginPath();c.ellipse(knot,Y+29,31+j*6,5+j*3,-.08,0,TAU);c.strokeStyle='#70442d52';c.lineWidth=1.3;c.stroke();}
  }
  glow(c,W/2,135,270,'#ffb56b38');c.strokeStyle='#fae0ac48';c.lineWidth=2;c.strokeRect(12,12,W-24,H-24);
  for(const [x,y] of [[22,22],[22,H-22],[W-22,22],[W-22,H-22]]){line(c,x-7,y,x+7,y,'#efc989a6',2);line(c,x,y-7,x,y+7,'#efc989a6',2);}
  label(c,'COUPE-FRUITS',W/2,222,72,'#eed0a824');for(const o of things)paint(c,o);
  for(let i=halves.length-1;i>=0;i--){
   const o=halves[i];o.life-=dt;if(o.life<=0){halves.splice(i,1);continue;}
   o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=330*dt;o.turn+=o.side*7*dt;c.globalAlpha=clamp(o.life*4,0,1);
   c.save();c.translate(o.x,o.y);c.rotate(o.turn);const [rim,shade,core]=fruit[o.type];
   c.beginPath();c.arc(0,0,o.r,o.side===1?-PI/2:PI/2,o.side===1?PI/2:3*PI/2);c.fillStyle=rim;c.fill();
   c.beginPath();c.arc(0,0,o.r*.87,o.side===1?-PI/2:PI/2,o.side===1?PI/2:3*PI/2);c.fillStyle=core;c.fill();
   for(let k=0;k<5;k++){const a=((-PI*.39)+k*.62)+(o.side<0?PI:0), xx=o.r*.58*Math.cos(a), yy=o.r*.58*Math.sin(a);
    if(o.type===2||o.type===0){c.beginPath();c.ellipse(xx,yy,o.r*.085,o.r*.031,a,0,TAU);c.fillStyle=o.type===2?'#60454d':'#996c48';c.fill();}
    else if(o.type===1||o.type===4)line(c,0,0,xx*1.45,yy*1.45,'#ffd57d',Math.max(1,o.r*.025));
   }
   line(c,0,-o.r,0,o.r,shade,2);c.restore();c.globalAlpha=1;
  }
  for(const e of trail)e.life-=dt;while(trail.length&&trail[0].life<=0)trail.shift();for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i];c.globalAlpha=Math.min(1,b.life*5);line(c,a.x,a.y,b.x,b.y,'#ffe7ba',2+i*.45);}
  for(let i=trail.length-5;i<trail.length;i++){if(i<1)continue;const a=trail[i-1],b=trail[i];c.globalAlpha=Math.min(.85,b.life*5);line(c,a.x,a.y,b.x,b.y,'#fff7dd',1.8);}
  c.globalAlpha=1;particles(c,spark,dt);if(flash>0){c.globalAlpha=flash*.9;color(c,0,0,W,H,'#f03f6c');c.globalAlpha=1;}
  if(chain>1)chip(c,'COMBO ×'+chain,W/2,45);
 }
 };
}

export function jetpack(){
 let y=220,vy=0,d=0,coins=0,acc=0,objects=[],embers=[],shield=0,phase=0,shots=0;
 return{score:0,init(){},
 step(dt,t,a){
  const on=a.held('jump');const speed=clamp(238+t*4.8,238,473);vy=clamp(vy+(on?-770:565)*dt,-245,329);y=clamp(y+vy*dt,32,H-27);if(y===32||y===H-27)vy=0;
  phase+=dt*13;d+=speed*dt;acc-=speed*dt;shield=Math.max(0,shield-dt);
  if(on&&Math.random()<.63)sparkle(embers,128,y+19,'#ffb36c',1);
  if(acc<=0){shots++;const h=rand(110,333),gap=clamp(149-t*.47,92,149);const x=W+45;for(const [yy,hh] of [[22,h-gap/2-22],[h+gap/2,H-19-(h+gap/2)]])if(hh>8)objects.push({x,y:yy,w:19,h:hh,type:'laser'});for(let i=0;i<6;i++)objects.push({x:x-34+i*22,y:h+Math.sin(i)*10,w:14,h:14,type:'coin'});if(shots%8===0)objects.push({x:x+76,y:h-15,w:24,h:24,type:'shield'});acc=rand(217,285);}
  const p={x:133,y:y-12,w:25,h:24};
  for(const o of objects){o.x-=speed*dt;if(o.dead||!hit(p,o,2))continue;if(o.type==='laser'){if(shield>0){shield=0;o.dead=true;a.play(338,.13);}else{a.finish('Laser touché');return;}}else{o.dead=true;if(o.type==='coin'){coins++;a.play(690+coins%6*44);}else{shield=9;a.play(863,.13,'triangle');}sparkle(embers,o.x,o.y,'#ffd07b',6);}}
  objects=objects.filter(o=>o.x>-25&&!o.dead);this.score=Math.floor(d/14)+coins*16;a.setStatus(coins+' pièces'+(shield?' · bouclier '+Math.ceil(shield)+' s':''));
 },
 draw(c,t,dt,a){
  color(c,0,0,W,H,gradient(c,'#284967','#182437',H));
  color(c,0,16,W,57,'#49647c');color(c,0,70,W,12,'#233c55');
  color(c,0,H-87,W,69,'#385976');color(c,0,H-86,W,8,'#5d8195');
  for(let i=0;i<7;i++){
   const x=((i*152-d*.68)%1064+1064)%1064-130;
   color(c,x,93,135,233,'#597b91',7);color(c,x+6,99,122,218,'#223b57',5);
   color(c,x+10,104,114,80,'#3b7184',5);color(c,x+13,107,108,74,'#65adb1',4);
   poly(c,[[x+27,109],[x+36,109],[x+96,179],[x+87,179]],'#abdccfa4');
   poly(c,[[x+49,109],[x+55,109],[x+117,179],[x+111,179]],'#c0e0cb86');
   for(let j=0;j<5;j++)line(c,x+31+j*15,207,x+31+j*15,260,'#6291a4',5);
   color(c,x+22,278,92,19,'#4b647e',3);for(let q=0;q<5;q++)circle(c,x+31+q*18,287,3,i%2?'#8fdfba':'#f9be70');
   const [tubeA,tubeB]=[x+20,x+111];line(c,tubeA,69,tubeA,88,'#9babb0',4);line(c,tubeB,69,tubeB,88,'#9babb0',4);
   color(c,x+25,56,86,8,'#caf4d9',3);glow(c,x+68,60,55,'#8bdac952');
   if(i%3===1&&x>0&&x+130<W)label(c,'LAB / '+((i+12)%17),x+67,308,12,'#a9c5c7','center',900);
  }
  color(c,0,0,W,21,'#1c2a40');color(c,0,H-23,W,23,'#1c2a40');
  line(c,0,22,W,22,'#95cfcc',2);line(c,0,H-24,W,H-24,'#a7bdc7',2);
  for(let i=-1;i<25;i++){const x=((i*34-d*.93)%850+850)%850-32;poly(c,[[x,H-18],[x+12,H-18],[x+23,H-4],[x+11,H-4]],'#d79a52a4');}
  chip(c,Math.floor(d/14)+' m',53,36,'#213d59df');
  chip(c,coins+' PIÈCES',137,36,'#213d59df');
  for(const o of objects){if(o.type==='coin'){coin(c,o.x+7,o.y+7,7,t+o.x*.003);continue;}if(o.type==='shield'){circle(c,o.x+12,o.y+12,12,'#9adbe888');label(c,'+',o.x+12,o.y+12,20,'#eafcff');continue;}for(const yy of [o.y,o.y+o.h-12]){color(c,o.x-6,yy,31,12,'#47415a',4);color(c,o.x+5,yy+1,8,10,'#ed8491',3);}const x=o.x+9;line(c,x,o.y+10,x,o.y+o.h-10,'#ff689c65',14);line(c,x,o.y+10,x,o.y+o.h-10,'#ff759e',5);line(c,x,o.y+10,x,o.y+o.h-10,'#ffd8d4',2);}
  particles(c,embers,dt);if(shield){glow(c,146,y,38,'#9de2ed8c');c.strokeStyle='#c2fbfa89';c.beginPath();c.arc(146,y,25,0,TAU);c.stroke();}
  if(a.held('jump'))poly(c,[[124,y+9],[130,y+27+Math.sin(phase)*5],[136,y+11]],'#ffd072');
  color(c,121,y-9,15,23,'#b29baf',5);color(c,123,y-6,7,17,'#e6b98c',3);person(c,146,y+17,.72,0,'#ffb076',1,true);circle(c,163,y-10,9,'#e2ab8f');color(c,158,y-13,13,6,'#503654',3);
 }
 };
}

export function jump(){
 let x=360,y=328,vy=-77,vx=0,eye=0,platforms=[],high=322,lastY=330,nextY=283,spark=[];
 function add(){const n=platforms.length;const moving=n>16&&Math.random()<.24,fragile=n>10&&!moving&&Math.random()<.27;const width=clamp(107-n*.61,48,107);platforms.push({x:rand(44,W-50-width),y:nextY,w:width,move:moving,fragile,broken:false,seed:rand(0,6)});nextY-=rand(41,68);}
 return{score:0,init(){platforms.push({x:309,y:350,w:102});for(let i=0;i<13;i++)add();},
 step(dt,t,a){
  const u=Number(a.held('right'))-Number(a.held('left'));vx=mix(vx,u*295,Math.min(1,dt*11));x+=vx*dt;if(x>W+12)x=-12;if(x< -12)x=W+12;
  lastY=y;vy+=790*dt;y+=vy*dt;
  for(const o of platforms){if(o.move)o.x=clamp(o.x+Math.sin(t*1.9+o.seed)*76*dt,30,W-30-o.w);
   if(!o.broken&&vy>0&&lastY<=o.y&&y>=o.y&&x+13>=o.x&&x-13<=o.x+o.w){y=o.y;vy=-435;a.play(o.fragile?322:535,.08,'triangle');if(o.fragile)o.broken=true;sparkle(spark,x,y,o.move?'#c5a9ef':'#b2e5b7',5);break;}
  }
  high=Math.min(high,y);eye=Math.min(eye,y-170);while(nextY>eye-125)add();this.score=Math.max(0,Math.floor((328-high)*.75));
  if(y-eye>H+28){a.finish('Chute dans les nuages');return;}a.setStatus('Altitude '+Math.floor((328-high)/7)+' m');
 },
 draw(c,t,dt){backdrop(c,t,'blue');for(let i=0;i<13;i++){const y=((i*69-eye*.28)%H+H)%H,x=(i*224)%W;for(let j=0;j<4;j++)circle(c,x+j*16,y+Math.sin(j)*5,16+j*1.3,'#e6ddfa28');}
  for(const p of platforms){const yy=p.y-eye;if(yy<-20||yy>H+15)continue;const col=p.broken?'#68718d88':p.move?'#bdb3ee':p.fragile?'#f4b77a':'#a7d5b9';color(c,p.x,yy,p.w,10,col,5);color(c,p.x+4,yy+7,p.w-8,6,p.broken?'#4a4b64':'#567d84',3);if(p.fragile)for(let k=9;k<p.w-10;k+=15)line(c,p.x+k,yy+1,p.x+k+4,yy+7,'#965e62',1.3);}
  c.save();c.translate(0,-eye);particles(c,spark,dt);person(c,x,y,1,t,'#c7e9ab',vx<0?-1:1);c.restore();
 }
 };
}
