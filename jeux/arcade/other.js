import {W,H,PI,TAU,clamp,mix,pick,rand,color,circle,poly,line,label,glow,gradient,backdrop,coin,person,hit,sparkle,particles,chip,distance} from './lib.js';

export function hill(){
 let x=0,carY=-75,vy=0,speed=0,angle=0,omega=0,fuel=1,dash=0,tick=0,air=0,farthest=0,over=0;
 const stuff=Array.from({length:220},(_,i)=>({x:265+i*119,type:i%7===5?'fuel':'coin',done:false}));
 const road=x=>330+43*Math.sin(x*.007)+28*Math.sin(x*.015)+13*Math.sin(x*.027);
 carY=road(0)-29;
 return{score:0,init(){},
 step(dt,t,a){
  const gas=Number(a.held('right')),brake=Number(a.held('left'));tick=t;
  const ground=road(x)-29, grounded=carY>ground-8&&vy> -160;
  const slope=Math.atan2(road(x+26)-road(x-26),52);
  if(fuel>0)fuel=clamp(fuel-dt*(.014+gas*.022+brake*.005),0,1);
  if(grounded){speed+=(gas*(fuel>0?235:0)-brake*205+Math.sin(slope)*258-speed*.61)*dt;
   const difference=Math.atan2(Math.sin(slope-angle),Math.cos(slope-angle));omega+=(difference*32-omega*6)*dt;air=0;over=Math.abs(Math.atan2(Math.sin(angle),Math.cos(angle)))>1.92?over+dt:0;
  }else{speed*=1-dt*.032;omega+=(brake-gas)*3.3*dt;air+=dt;}
  speed=clamp(speed,-94,330);x=Math.max(0,x+speed*dt);angle+=omega*dt;
  const g=road(x)-29;carY+=vy*dt;vy+=535*dt;
  if(carY>g){if(!grounded&&air>.17&&Math.abs(Math.atan2(Math.sin(angle-slope),Math.cos(angle-slope)))>1.47){a.finish('Réception sur le toit');return;}carY=g;vy=Math.min(0,(road(x+6)-road(x))*speed/6);}
  if(over>.37){a.finish('Véhicule retourné');return;}
  if(fuel===0&&Math.abs(speed)<18&&t>3){a.finish('Panne sèche');return;}
  for(const o of stuff){if(o.done||Math.abs(x-o.x)>27||Math.abs(carY-(road(o.x)-34))>35)continue;o.done=true;if(o.type==='fuel'){fuel=clamp(fuel+.56,0,1);a.play(830,.11,'triangle');}else{dash++;a.play(660+dash%6*55);}}
  farthest=Math.max(farthest,x);this.score=Math.floor(farthest/10)+dash*17;a.setStatus(Math.floor(farthest/10)+' m · essence '+Math.floor(fuel*100)+' % · '+dash+' pièces');
 },
 draw(c,t){backdrop(c,x*.012,'orange');const k=x-180;
  const ground=[[0,H]];for(let i=0;i<=W;i+=5)ground.push([i,road(k+i)]);ground.push([W,H]);poly(c,ground,'#5d414e');
  for(let i=0;i<W;i+=6)line(c,i,road(k+i),i+6,road(k+i+6),'#f1ae72',4);
  for(let j=0;j<20;j++){const v=((j*74-k*.3)%W+W)%W, yy=road(k+v)+36+(j%3)*16;line(c,v,yy,v+13,yy+1,'#b17f7055',2);}
  for(const o of stuff){const X=o.x-k;if(o.done||X<-20||X>W+20)continue;const Y=road(o.x)-35;
   if(o.type==='coin')coin(c,X,Y,9,t+o.x);else{color(c,X-11,Y-13,22,22,'#d66e67',4);color(c,X+3,Y-18,8,7,'#efb879',2);line(c,X-6,Y+4,X+7,Y-8,'#ffb88a',3);}}
  c.save();c.translate(180,carY);c.rotate(angle);
  for(const wx of [-24,24]){circle(c,wx,18,14,'#252239');circle(c,wx,18,9,'#57526b');circle(c,wx,18,5,'#c7a6a0');line(c,wx+Math.cos(x*.06)*7,18+Math.sin(x*.06)*7,wx-Math.cos(x*.06)*7,18-Math.sin(x*.06)*7,'#d1a1a074',2);}
  color(c,-38,-2,75,17,'#d46f5d',5);poly(c,[[-25,0],[-18,-20],[16,-20],[26,0]],'#f6ad75');poly(c,[[-19,-3],[-13,-16],[11,-16],[15,-3]],'#4f5269');color(c,-3,-16,3,14,'#f8c58a');color(c,27,3,7,5,'#ffe79d',2);color(c,-35,1,6,6,'#fa9b7a',2);
  c.restore();color(c,13,16,101,10,'#19152e99',5);color(c,15,18,97*fuel,6,fuel>.27?'#eed09b':'#f18480',4);
 }
 };
}

const stages=[
 {x:360,y:137,anchor:[360,50],goal:[360,395],stars:[[360,225],[360,291],[360,346]],msg:'Coupe la corde au-dessus de la goutte.'},
 {x:205,y:126,anchor:[205,48],goal:[205,395],stars:[[205,214],[205,291],[205,346]],obstacles:[[298,170,178,20],[45,244,106,20]],msg:'Une seule trajectoire tombe dans le panier.'},
 {x:250,y:145,anchor:[358,70],guide:[245,45],goal:[485,395],stars:[[308,198],[374,209],[474,299]],msg:'Coupe d’abord la corde de gauche, puis lâche au bon moment.'},
 {x:463,y:134,anchor:[382,63],guide:[465,39],goal:[267,398],stars:[[408,169],[327,163],[269,289]],msg:'Laisse la goutte prendre de l’élan vers la gauche.'},
 {x:182,y:132,anchor:[334,45],guide:[182,37],goal:[534,398],stars:[[310,232],[424,193],[500,311]],obstacles:[[118,262,156,20]],msg:'La goutte doit franchir l’étagère.'},
 {x:526,y:131,anchor:[392,51],guide:[526,36],goal:[207,396],stars:[[462,168],[360,205],[233,282]],obstacles:[[446,272,153,16]],msg:'Le dernier panier est loin. Attends assez d’élan.'},
];
function segHit(px,py,x,y,X,Y){const a=X-x,b=Y-y,k=clamp(((px-x)*a+(py-y)*b)/(a*a+b*b||1),0,1);return distance(px,py,x+a*k,y+b*k);}
function crosses(x,y,X,Y,a,b,A,B){const dir=(x1,y1,x2,y2,x3,y3)=>(x2-x1)*(y3-y1)-(y2-y1)*(x3-x1);return dir(x,y,X,Y,a,b)*dir(x,y,X,Y,A,B)<0&&dir(a,b,A,B,x,y)*dir(a,b,A,B,X,Y)<0;}
export function rope(){
 let lv=0,cleared=0,level=stages[0],x,y,vx,vy,tethers,stars,won=-1,fail=-1,bits=[],snips=[],spin=0;
 function reset(){level=stages[lv];x=level.x;y=level.y;vx=0;vy=0;tethers=[level.anchor,...(level.guide?[level.guide]:[])].map(([X,Y])=>({X,Y,L:distance(x,y,X,Y),on:true}));stars=level.stars.map(([X,Y])=>({X,Y,on:true}));won=-1;fail=-1;snips=[];spin=0;}
 return{score:0,init(){reset();},
 step(dt,t,a){
  if(a.tap('restart')){reset();return;}
  if(won>=0){won+=dt;if(won>1){if(lv===stages.length-1){a.finish('Tous les paniers remplis !',true);return;}lv++;reset();}return;}
  if(fail>=0){fail+=dt;if(fail>1.13)reset();return;}
  const oldX=x,oldY=y;vy+=575*dt;x+=vx*dt;y+=vy*dt;
  for(let i=0;i<5;i++)for(const g of tethers){if(!g.on)continue;const dx=x-g.X,dy=y-g.Y,v=Math.hypot(dx,dy);if(v>g.L||tethers.filter(z=>z.on).length===1){const correction=1-g.L/(v||1);x-=dx*correction;y-=dy*correction;}}
  vx=(x-oldX)/dt*.999;vy=(y-oldY)/dt*.999;spin+=(vx*.008+vy*.002)*dt;
  for(const s of snips){s.life-=dt;s.dx*=1-dt*3;s.vy+=522*dt;s.y+=s.vy*dt;s.x+=s.dx*dt;}snips=snips.filter(s=>s.life>0);
  for(const s of stars){if(s.on&&distance(x,y,s.X,s.Y)<28){s.on=false;sparkle(bits,s.X,s.Y,'#ffdd8f',10);a.play(710,.1,'triangle');}}
  for(const [xx,yy,w,h] of level.obstacles||[]){if(x+13>xx&&x-13<xx+w&&y+13>yy&&y-13<yy+h){if(oldY+12<yy&&vy>0){y=yy-13;vy*=-.42;vx*=.75;}else if(oldY-12>yy+h&&vy<0){y=yy+h+13;vy*=-.45;}else if(oldX<xx){x=xx-14;vx*= -.38;}else{x=xx+w+14;vx*= -.38;}}}
  if(distance(x,y,level.goal[0],level.goal[1])<28&&vy>=0){won=0;cleared++;const collected=stars.filter(o=>!o.on).length;this.score+=100+collected*35;sparkle(bits,x,y,'#ffe0a2',24);a.play(955,.2,'triangle');}
  if(x<-36||x>W+36||y>H+30){fail=0;a.play(164,.14);}
  a.setStatus('Panier '+(lv+1)+' / '+stages.length+' · '+stars.filter(o=>!o.on).length+' / 3 étoiles');
 },
 drawPointer(p,a){if(won!==-1||fail!==-1)return;for(const g of tethers){if(!g.on)continue;if(crosses(p.px,p.py,p.x,p.y,g.X,g.Y,x,y)||segHit(p.x,p.y,g.X,g.Y,x,y)<9){g.on=false;snips.push({x:p.x,y:p.y,dx:Math.sign(vx||1)*90,vy:-42,life:.45,angle:Math.atan2(y-g.Y,x-g.X)});sparkle(bits,p.x,p.y,'#f4b389',8);a.play(455,.09,'triangle');}}},
 draw(c,t,dt){
  color(c,0,0,W,H,gradient(c,'#e7be85','#b98258'));color(c,27,17,666,414,'#7d50445f',16);
  color(c,36,19,648,404,'#efca91',14);color(c,43,24,634,391,gradient(c,'#f6da9d','#d5a871'),10);
  for(let i=0;i<33;i++){const X=54+i*19;line(c,X,39,X-6,402,'#674b4434',.8);line(c,X+3,39,X-3,402,'#fff5b845',.8);}
  glow(c,335,163,228,'#fff7bd70');
  for(const [xx,yy] of [[48,31],[664,31],[48,406],[664,406]]){circle(c,xx,yy,5,'#8e624c');circle(c,xx-1,yy-1,4,'#e7ba77');line(c,xx-2,yy-1,xx+2,yy+1,'#856454',1);}
  chip(c,level.msg,360,29,'#69473cf2');
  label(c,String(lv+1).padStart(2,'0')+' / '+stages.length,62,47,11,'#664c3d','left',800);
  for(const [xx,yy,w,h] of level.obstacles||[]){
   color(c,xx+4,yy+5,w,h,'#8155514f',4);color(c,xx,yy,w,h,'#8a5d46',4);color(c,xx+2,yy+2,w-4,5,'#dc9f6b',3);
   for(let j=12;j<w-10;j+=20)line(c,xx+j,yy+5,xx+j+7,yy+h-4,'#6c4a404d',2);
  }
  for(const s of stars){if(!s.on)continue;const shape=[];for(let j=0;j<10;j++){const r=j%2?7.5:15,jj=j*PI/5-PI/2;shape.push([s.X+Math.cos(jj)*r,s.Y+Math.sin(jj)*r]);}glow(c,s.X,s.Y,31,'#fff293a1');poly(c,shape.map(([x,y])=>[x,y+2]),'#a96742');poly(c,shape,'#ffd44d');poly(c,shape.map(([x,y])=>[s.X+(x-s.X)*.68,s.Y+(y-s.Y)*.68]),'#fce98e');}
  const [X,Y]=level.goal, want=distance(x,y,X,Y)<125||won>=0;
  circle(c,X-26,Y-27,14,'#483d48');circle(c,X+26,Y-27,14,'#483d48');circle(c,X-27,Y-28,8,'#be8d83');circle(c,X+27,Y-28,8,'#be8d83');
  color(c,X-37,Y-36,74,66,'#45414a',20);color(c,X-33,Y-34,66,61,'#eacda7',19);
  c.save();
  for(const z of [-1,1]){
   c.save();c.translate(X+z*16,Y-15);c.rotate(z*.24);color(c,-7,-13,13,27,'#4e4650',6);circle(c,0,-1,5.1,'#f8f2d2');circle(c,clamp((x-X)*.032,-2.4,2.4),clamp((y-Y)*.036,-3,2)-.7,2.8,'#282630');c.restore();
   color(c,X+z*20-5,Y+15,13,9,'#876661',5);
  }
  color(c,X-15,Y-5,30,want?24:12,'#482b35',10);color(c,X-6,Y+7,12,want?7:2,'#d58b7e',3);circle(c,X,Y-5,4,'#54414a');c.restore();
  for(const g of tethers){circle(c,g.X,g.Y,8,'#8a614f');circle(c,g.X,g.Y-1,6,'#e4ad70');line(c,g.X-3,g.Y,g.X+3,g.Y,'#986d55',1.5);if(!g.on)continue;
   line(c,g.X+1,g.Y+1,x+1,y+1,'#8d5b4590',6.5);line(c,g.X,g.Y,x,y,'#754a3f',4);line(c,g.X,g.Y,x,y,'#efc694',2.2);
   const length=distance(g.X,g.Y,x,y);
   for(let j=6;j<length;j+=8){const k=j/length,z=(j+2)/length;line(c,mix(g.X,x,k)-1,mix(g.Y,y,k)+1,mix(g.X,x,z)+1,mix(g.Y,y,z)-1,'#9b7156',1.15);}
  }
  for(const s of snips){const r=Math.max(1,s.life*33);line(c,s.x-r*Math.cos(s.angle),s.y-r*Math.sin(s.angle),s.x+r*Math.cos(s.angle),s.y+r*Math.sin(s.angle),'#95654b',2.7);}
  if(won<0){
   c.save();c.translate(x,y);c.rotate(spin);glow(c,0,0,24,'#feab4a66');circle(c,0,1.4,14,'#ad5934');circle(c,0,0,13,'#dd8039');circle(c,0,-1,11.5,'#ffb545');
   c.beginPath();c.arc(-1,-1,3.8,.4,TAU-.4);c.arc(0,0,8.2,0,PI*1.72,true);c.strokeStyle='#ffe48c';c.lineWidth=2.8;c.stroke();circle(c,-4,-7,2.1,'#fff1c4');c.restore();
  }
  particles(c,bits,dt);
  if(fail>=0)chip(c,'RÉESSAIE…',360,229);
  if(won>=0)chip(c,'BIEN JOUÉ !',360,229);
 }
 };
}

const motifs=[
 '....x...x.......x...xx......x...x...x.......xx......x...',
 '...x...xx......x.x......x...xx......x....x..x.....xx....',
 '..x...xx.....x..x......xx.....x.x.....xx....x...x...',
 '....xx.....x..x.....xxx.......x..xx.....x.x.....xxx....',
 '...x.xx......xx.......xxx......xx.xx.........x..x.xx....',
 '..xx....xxx......xx.xx.......x.xx......xxx......xx.xx....'
];
export function rhythm(){
 const g=363, pX=164;
 let stage=0,x=0,y=g-27,vy=0,rotation=0,attempt=0,delay=0,done=0,stepTime=0,landed=true,begin=0,boom=[],chart=[],trace=[],lastTrail=0;
 const palettes=[['#1b2f6d','#5483d8','#aaf1ff'],['#35265e','#965acf','#f5b5ff'],['#5b225a','#d65e8c','#ffc3b1'],['#164553','#57aaa6','#bdf7bc'],['#3c286b','#854eb6','#f8c5ff'],['#452a5c','#d58073','#ffe09a']];
 function setup(){chart=[...motifs[stage]].map((s,i)=>s==='x'?i:null).filter(o=>o!==null);x=0;y=g-27;vy=0;rotation=0;landed=true;stepTime=0;delay=0;begin=0;trace=[];lastTrail=0;}
 return{score:0,init(){setup();},
 step(dt,t,a){
  if(delay>0){delay-=dt;if(delay<=0)setup();return;}
  if(a.tap('restart')){setup();return;}
  const speed=240+stage*19,space=68+stage*3;begin+=dt;x+=speed*dt;
  if(Math.floor(x/space)!==stepTime){stepTime=Math.floor(x/space);const notes=[196,293.66,261.63,392,220,329.63,293.66,440];a.play(notes[(stepTime+stage*2)%notes.length],.097,'triangle');if(stepTime%4===0)a.play([65.41,73.42,82.41][stage%3],.15,'sine');}
  if(landed&&(a.tap('jump')||a.held('jump'))){vy=-430;landed=false;a.play(540,.07,'triangle');}
  y+=vy*dt;vy+=1370*dt;
  if(y>=g-27){y=g-27;vy=0;if(!landed)rotation=Math.round(rotation/(PI/2))*(PI/2);landed=true;}else{rotation+=dt*7;}
  if(t-lastTrail>.028){lastTrail=t;trace.push({x,y,rotation});if(trace.length>13)trace.shift();}
  for(const i of chart){const left=pX+i*space+272-x;
   if(left>pX+32||left<pX-29)continue;
   if(y+24>g-24&&pX+22>left+8&&pX+4<left+22){attempt++;delay=.55;sparkle(boom,pX+13,y+15,'#ffd6a9',24);a.play(138,.12);return;}
  }
  const cap=motifs[stage].length*space+340;
  this.score=Math.max(this.score,done*1000+clamp(Math.floor(x/cap*990),0,990));
  if(x>cap){done++;this.score=done*1000;a.play(940,.19,'triangle');if(done===motifs.length){a.finish('Toutes les pistes terminées !',true);return;}stage++;setup();}
  a.setStatus('Piste '+(stage+1)+' / '+motifs.length+' · '+attempt+' échecs · '+Math.min(100,Math.floor(x/cap*100))+' %');
 },
 draw(c,t,dt){
  const [a,b,light]=palettes[stage],space=68+stage*3;const pulse=Math.max(0,1-(x/space%1)*2);
  color(c,0,0,W,H,gradient(c,a,b));glow(c,W*.65,161,205+pulse*45,light+'54');
  for(let k=0;k<2;k++){
   const shift=(x*(k?.54:.27))%152;const shape=[[-160,g]];
   for(let i=-1;i<8;i++){const X=i*152-shift,Y=(k?245:198)+(i*i*31+173)%74;shape.push([X,Y+32],[X+42,Y+32],[X+42,Y],[X+81,Y],[X+81,Y+62],[X+126,Y+62]);}
   shape.push([W+170,g]);poly(c,shape,k?b+'bf':a+'a5');
  }
  const jumpGrid=42;
  for(let i=-1;i<Math.ceil(W/jumpGrid)+2;i++){const X=i*jumpGrid-x*.36%jumpGrid;line(c,X,0,X,g,light+'26',1);}
  for(let j=42;j<g;j+=42)line(c,0,j,W,j,light+'26',1);
  for(let j=0;j<18;j++){const X=((j*77-x*.39)%W+W)%W,Y=45+j*47%195,r=1.2+(j%4===0)*2.1+pulse;circle(c,X,Y,r,light+'aa');}
  color(c,0,g,W,H-g,a);line(c,0,g,W,g,light,4);line(c,0,g+4,W,g+4,b,3);
  for(let i=0;i<Math.ceil(W/space)+2;i++){const X=((i*space-x%space)+W+space)%(W+space)-space;
   poly(c,[[X,g+5],[X+space,g+5],[X+space-12,H],[X-12,H]],i%2?b+'65':a+'81');line(c,X,g+5,X-12,H,light+'68',1.4);}
  line(c,0,g+41,W,g+41,light+'66',1.5);
  for(const i of chart){const X=pX+i*space+272-x;if(X<-40||X>W+40)continue;
   const tr=[[X-1,g],[X+15,g-31],[X+31,g]];poly(c,tr,'#faf5fb');poly(c,[[X+3,g-1],[X+15,g-24],[X+27,g-1]],a);
   poly(c,[[X+6,g-1],[X+15,g-16],[X+24,g-1]],light+'77');line(c,X-2,g-1,X+33,g-1,light,2);
  }
  const cap=motifs[stage].length*space+340, gateX=pX+cap-x;
  if(gateX<W+27){glow(c,gateX,g-45,49,light+'88');c.beginPath();c.ellipse(gateX,g-48,14,39,0,0,TAU);c.strokeStyle=light;c.lineWidth=4;c.stroke();}
  if(!delay){
   for(const [i,p] of trace.entries()){
    if(p.y>=g-27&&i%2===0)continue;
    const alpha=(i+1)/(trace.length+1),X=pX+13+p.x-x,Y=p.y+13;c.save();c.translate(X,Y);c.rotate(p.rotation);
    c.globalAlpha=alpha*.48;color(c,-5,-5,10,10,light,1);c.restore();
   }
   c.save();c.translate(pX+13,y+13);c.rotate(rotation);
   color(c,-15,-15,30,30,'#131d3d',2);color(c,-12,-12,24,24,light,2);
   poly(c,[[0,-10],[10,0],[0,10],[-10,0]],a);poly(c,[[0,-6],[6,0],[0,6],[-6,0]],b);
   line(c,-10,-10,-5,-10,'#fff5e0',2);line(c,6,10,10,10,'#fff5e0',2);c.restore();
  }
  color(c,246,18,228,7,'#141a3e',4);color(c,248,20,224*clamp(x/cap,0,1),3,light,2);
  label(c,Math.min(100,Math.floor(x/cap*100))+' %',480,22,10,light,'left',800);
  particles(c,boom,dt);
  if(delay)chip(c,'ON REPART !',W/2,125);
  if(begin<1.6&&!delay)chip(c,'PISTE '+(stage+1),W/2,125);
 }
 };
}

export function crossing(){
 const cell=48,colCount=12,start=5,origin=66;
 let px=start*cell+cell/2,row=0,actualRow=0,actualX=px,cam=0,time=0,bonus=0,maxRow=0,water=0,roll=0,gap=0,idle=0,floor=0,facing=1;
 const lanes=new Map([[0,{type:'grass'}],[-1,{type:'grass'}],[-2,{type:'grass'}]]);
 function get(n){if(lanes.has(n))return lanes.get(n);
  const type=n<=0||n%7===0?'grass':n>=4&&n%13===4?'rail':n%9>=6?'water':'road';
  const o={type,dir:n%2?1:-1,speed:Math.min(149,48+2*n)+n%5*12,offset:rand(0,135),stride:type==='water'?150+n%3*20:150+n%3*27,car:n%3===0?104:74,n};
  if(type==='grass'&&n>0){o.prize=1+n*7%10;o.block=[1+n*3%4,8+n*7%3].filter(v=>v!==o.prize);}lanes.set(n,o);if(lanes.size>150)lanes.delete(n-120);return o;
 }
 function moved(o){return ((o.offset+time*o.dir*o.speed)%o.stride+o.stride)%o.stride;}
 const phase=o=>(time+(o.n*1.31)%5.1)%6.1;
 const train=o=> (phase(o)-4.5)*(o.dir>0?1090:-1090)+(o.dir>0?-340:595);
 function vehicleAt(o,px,extend){const len=o.type==='water'?112:o.car;for(let i=-1;i<=5;i++){const x=i*o.stride+moved(o);if(px+extend>x&&px-extend<x+len)return true;}return false;}
 function proj(x,y,z=0){return [origin+x+(y-245)*.21,39+y*.845-z];}
 function surface(c,x,y,w,d,z,col){poly(c,[proj(x,y,z),proj(x+w,y,z),proj(x+w,y+d,z),proj(x,y+d,z)],col);}
 function object(c,x,y,w,d,z,top,front,side,base=0){
  const A=proj(x,y+d,z),B=proj(x+w,y+d,z),C=proj(x+w,y,z);
  poly(c,[A,B,proj(x+w,y+d,base),proj(x,y+d,base)],front);
  poly(c,[C,B,proj(x+w,y+d,base),proj(x+w,y,base)],side);
  surface(c,x,y,w,d,z,top);
 }
 function mark(c,x,y,X,Y,col,width=1,z=0){line(c,...proj(x,y,z),...proj(X,Y,z),col,width);}
 function van(c,x,y,L,p,dir){
  surface(c,x+3,y+1,L,32,1,'#2130446b');
  object(c,x+1,y+7,16,24,7,'#313346','#202536','#222933');
  object(c,x+L-18,y+7,16,24,7,'#313346','#202536','#222933');
  object(c,x,y+1,L,27,17,p[0],p[1],p[2],4);
  const cab=x+(dir>0?L*.51:L*.15);
  object(c,cab,y+4,L*.32,21,30,'#394d59','#273847','#2b3c4b',17);
  surface(c,cab+3,y+6,L*.32-6,17,31,'#9cc0bf');mark(c,cab+L*.13,y+6,cab+L*.13,y+23,p[0],2,32);
  for(const yy of [y+8,y+22]){const [cx,cy]=proj(x+(dir>0?L-3:3),yy,15);circle(c,cx,cy,2.4,'#fff2b0');}
 }
 function creature(c,x,y,z,dir){
  const [shx,shy]=proj(x,y,0);c.fillStyle='#15362973';c.beginPath();c.ellipse(shx,shy+4,15,7,0,0,TAU);c.fill();
  object(c,x-11,y-8,20,19,17+z,'#fcf1c8','#f2d89f','#c6a575',z);
  object(c,x-6+3*dir,y-6,15,13,30+z,'#fee6a9','#f4be76','#cc914e',13+z);
  object(c,x+(dir>0?10:-12),y,8,7,21+z,'#f8a558','#e88648','#b7633b',17+z);
  object(c,x-3+3*dir,y-7,13,11,33+z,'#83bcaa','#5e9c8b','#487f75',29+z);
  const [a,b]=proj(x+4*dir,y+4,24+z);circle(c,a,b,2,'#262a33');mark(c,x-9,y+8,x-4,y+11,'#eb8754',2,z+1);
 }
 const cp=[['#f5ae75','#b96758','#a35755'],['#8dbdc7','#62949e','#4c7b92'],['#d39da2','#956271','#895567'],['#f8cd7c','#db9c58','#c38753']];
 return{score:0,init(){for(let i=-3;i<15;i++)get(i);},
 step(dt,t,a){
  time=t;gap=Math.max(0,gap-dt);const dir=Number(a.tap('right'))-Number(a.tap('left')), advance=Number(a.tap('jump'))-Number(a.tap('down'));
  if(gap===0&&(dir||advance)){
   const nx=clamp(px+dir*cell,13,colCount*cell-13),nr=Math.max(0,row+advance),next=get(nr);
   if(!next.block?.includes(Math.floor(nx/cell))){px=nx;row=nr;facing=dir||facing;roll=.19;water=0;a.play(380+row%5*49,.055,'triangle');gap=.085;idle=0;}
  }
  roll=Math.max(0,roll-dt);maxRow=Math.max(row,maxRow);const o=get(row);
  if(o.type==='road'&&roll<.12&&vehicleAt(o,px,11)){a.finish('Pris dans le trafic');return;}
  if(o.type==='rail'&&phase(o)>4.5&&roll<.12&&px>train(o)-8&&px<train(o)+260){a.finish('Le train est arrivé !');return;}
  if(o.type==='water'){
   if(vehicleAt(o,px,-4)&&roll<.13){px+=o.dir*o.speed*dt;water=0;}else if((water+=dt)>.22){a.finish('À l’eau !');return;}
   if(px<-5||px>colCount*cell+5){a.finish('Le courant t’a emporté');return;}
  }
  if(o.prize!=null&&Math.abs(px-(o.prize*cell+cell/2))<19){bonus++;o.prize=null;a.play(710,.08,'triangle');}
  idle+=dt;floor=Math.max(floor,maxRow-4);if(idle>8&&maxRow>2)floor+=dt*.85;
  if(row<floor){a.finish('L’écran t’a rattrapé');return;}
  cam=mix(cam,Math.max(0,maxRow-1,floor),dt*6.4);actualRow=mix(actualRow,row,dt*19);actualX=mix(actualX,px,dt*19);
  this.score=maxRow*12+bonus*30;a.setStatus(maxRow+' rangées traversées · '+bonus+' pièces'+(o.type==='rail'&&phase(o)>3.4?' · train annoncé':''));
 },
 draw(c,t){
  color(c,0,0,W,H,'#aacb8f');const laneStart=Math.floor(cam)-4,laneEnd=Math.floor(cam)+10;
  for(let k=laneEnd;k>=laneStart;k--){
   const Y=331-(k-cam)*cell,o=get(k);if(Y>H+70||Y<-105)continue;
   const cols=o.type==='grass'?['#91c274','#83b36d']:o.type==='water'?['#65a7c0','#71abc2']:o.type==='rail'?['#b2a38d','#aa9b85']:['#737d80','#798486'];
   surface(c,-120,Y,colCount*cell+240,cell,0,cols[k&1]);mark(c,-125,Y,695,Y,cols[0],1.2);
   if(o.type==='grass'){
    for(let i=0;i<15;i++){const X=-43+(i*49+k*17)%725;for(let j=0;j<3;j++)mark(c,X+j*3,Y+29,X+j*3-2,Y+23,'#d0e7a062',1.8);}
    if(o.prize!=null)coin(c,...proj(o.prize*cell+cell/2,Y+24,8),8,t);
    for(const n of o.block||[]){const x=n*cell+6;object(c,x+3,Y+12,26,23,11,'#795d48','#6c533f','#583d37');object(c,x,Y+7,35,29,34,'#5b9763','#4d8256','#3e744d',10);object(c,x+4,Y+10,24,20,41,'#8eb46a','#79a25f','#649452',32);}
   }else if(o.type==='road'){
    for(let i=-1;i<13;i++)mark(c,i*58,Y+25,i*58+23,Y+25,'#e5e3b784',2);
    for(let i=-1;i<=5;i++){const x=i*o.stride+moved(o);if(x>-102&&x<650)van(c,x,Y+11,o.car,cp[Math.abs(k)%4],o.dir);}
   }else if(o.type==='rail'){
    for(let i=-2;i<21;i++)mark(c,i*36,Y+5,i*36-2,Y+43,'#655c53',4);
    for(const b of [14,33]){mark(c,-100,Y+b,693,Y+b,'#4e5556',4);mark(c,-100,Y+b,693,Y+b,'#dad3b2',1);}
    const warning=phase(o)>3.4;
    for(const X of [12,556]){object(c,X,Y+8,11,12,24,'#434b4c','#363d3e','#515b58');const [l,m]=proj(X+5,Y+16,27);circle(c,l,m,4,warning&&Math.sin(t*23)>-.25?'#ef705f':'#593b40');}
    if(phase(o)>4.5){const x=train(o);for(let z=0;z<3;z++)van(c,x+z*85,Y+9,81,['#dca18e','#ad716e','#8d665f'],o.dir);}
   }else{
    for(let i=-2;i<13;i++){const X=((i*60+t*19)%730+730)%730-75;mark(c,X,Y+13,X+21,Y+13,'#c7e9e585',2);}
    for(let i=-1;i<=5;i++){const X=i*o.stride+moved(o);if(X<-120||X>643)continue;object(c,X,Y+9,112,30,7,'#9f7753','#7c5c45','#654b40');mark(c,X+6,Y+17,X+105,Y+17,'#d5a77c',2,8);mark(c,X+9,Y+30,X+103,Y+30,'#745647',2,8);}
   }
  }
  const Y=331-(actualRow-cam)*cell+25,bounce=Math.sin(roll/.19*PI)*17;
  creature(c,actualX,Y,bounce,facing);
  color(c,0,0,W,28,'#395447');label(c,'QUARTIER TRAVERSANT',17,15,12,'#e2edc4','left');label(c,(maxRow+'').padStart(3,'0')+' RANGÉES',W-17,15,12,'#e2edc4','right');
 }
 };
}

export function jump(){
 const left=104,right=616,bottom=379;
 let x=350,y=bottom,oldY=y,vx=0,vy=-484,cam=0,peak=y,top=bottom-53,last=350,index=0,bounce=0,ps=[],bits=[];
 const ink='#344047';
 function add(){
  const n=++index,w=Math.max(50,97-Math.min(45,n*.45)),center=clamp(last+rand(-131,131),left+w/2+13,right-w/2-13);
  const type=n%12===7?'spring':n>5&&n%7===4?'moving':'normal';
  ps.push({x:center-w/2,b:center-w/2,y:top,w,type,n,phase:rand(0,6)});
  if(n%4===0){
   const b=center<360?rand(427,541):rand(128,235);
   ps.push({x:b,b,y:top-rand(0,22),w:58,type:n%8===0?'fragile':'normal',n,phase:0});
  }
  top-=rand(45,76);last=center;
 }
 function sketch(c,x,y,flip,t){
  c.save();c.translate(x,y);c.scale(flip,1);
  c.fillStyle='#ffbe50';c.strokeStyle=ink;c.lineWidth=2.2;
  c.beginPath();c.roundRect(-15,-35,31,28,12);c.fill();c.stroke();
  c.beginPath();c.roundRect(5,-32,23,12,6);c.fill();c.stroke();
  line(c,-7,-13,1,-11,'#aa6540',2);line(c,-15,-24,-23,-17,ink,2.1);
  for(const [xx,yy] of [[-7,-3],[6,-4]]){line(c,xx,-9,xx+(t>0?4:0),yy,ink,2);line(c,xx-2,yy,xx+7,yy,ink,3);}
  circle(c,8,-27,3.8,'#fff5cd');circle(c,8.5,-27,1.8,ink);circle(c,23,-25,2.1,'#aa6540');
  poly(c,[[-14,-28],[-2,-38],[12,-37],[10,-32],[-14,-25]],'#ed6c58');
  line(c,-13,-31,10,-35,ink,2);line(c,-20,-24,-10,-27,ink,2);c.restore();
 }
 return{score:0,init(){ps.push({x:303,b:303,y:bottom,w:96,type:'normal',n:0});for(let i=0;i<12;i++)add();},
 step(dt,t,a){
  const u=Number(a.held('right'))-Number(a.held('left'));vx=mix(vx,u*315,Math.min(1,dt*15));x+=vx*dt;
  if(x>right+18)x=left-18;if(x<left-18)x=right+18;
  oldY=y;vy+=895*dt;y+=vy*dt;bounce=Math.max(0,bounce-dt);
  for(const p of ps){
   if(p.type==='moving')p.x=clamp(p.b+Math.sin(t*1.6+p.phase)*48,left+6,right-p.w-6);
   if(p.broken||vy<=0||oldY>p.y||y<p.y||x+12<p.x||x-12>p.x+p.w)continue;
   if(p.type==='fragile'){p.broken=t;sparkle(bits,x,p.y,'#b67c50',11);a.play(195,.1,'triangle');continue;}
   y=p.y;vy=p.type==='spring'?-715:-480;bounce=.17;sparkle(bits,x,p.y,p.type==='spring'?'#f4af46':'#479a76',5);a.play(p.type==='spring'?830:497,.08,'triangle');break;
  }
  peak=Math.min(peak,y);cam=Math.min(cam,y-169);while(top>cam-150)add();
  if(ps.length>130)ps=ps.filter(p=>p.y<cam+H+85);
  this.score=Math.max(0,Math.floor((bottom-peak)*.82));
  if(y-cam>H+30){a.finish('Chute hors de la page');return;}
  a.setStatus('Altitude '+Math.floor((bottom-peak)/7)+' m'+(vy<-560?' · ressort !':''));
 },
 draw(c,t,dt){
  color(c,0,0,W,H,'#d7c6a9');color(c,left-7,-7,right-left+14,H+13,'#b9a480',5);color(c,left,0,right-left,H,'#fff4d9');
  c.save();c.beginPath();c.rect(left,0,right-left,H);c.clip();
  const spacing=23;
  for(let n=Math.floor(cam/spacing)-1;n<(cam+H)/spacing;n++){const Y=n*spacing-cam;line(c,left,Y,right,Y,n%5===0?'#99afab81':'#b0c1b86d',n%5===0?1.25:.7);}
  for(let X=left+13;X<right;X+=spacing)line(c,X,0,X,H,'#aabdb76b',.7);
  line(c,left+38,0,left+38,H,'#f3a5a07a',1.2);
  for(let i=0;i<14;i++){
   const Y=(i*67-cam*.52%H+2*H)%H, X=left+20+(i*113)%458;
   if(i%4===0){c.beginPath();c.ellipse(X,Y+1,19,6,-.17,0,TAU);c.strokeStyle='#9ca99750';c.stroke();circle(c,X,Y,9,'#a8b89435');}
   else{line(c,X-5,Y,X+6,Y-1,'#af9f836a',.9);line(c,X,Y-4,X,Y+4,'#af9f835b',.9);}
  }
  for(const p of ps){
   const fall=p.broken?(t-p.broken)**2*400:0,Y=p.y-cam+fall;if(Y<-18||Y>H+13)continue;
   const cols=p.type==='moving'?['#79b9dc','#3f768d']:p.type==='fragile'?['#c99362','#8b593b']:['#91c677','#44734e'];
   const grad=c.createLinearGradient(0,Y,0,Y+12);grad.addColorStop(0,cols[0]);grad.addColorStop(1,cols[1]);
   c.beginPath();c.roundRect(p.x,Y,p.w,12,5);c.fillStyle=grad;c.fill();c.strokeStyle=ink;c.lineWidth=1.6;c.stroke();
   line(c,p.x+7,Y+3,p.x+p.w-9,Y+3,'#fff6d580',1.5);
   if(p.type==='fragile')for(let j=12;j<p.w-10;j+=16)line(c,p.x+j,Y+2,p.x+j+5,Y+10,'#69473d',1.4);
   if(p.type==='spring')for(let j=0;j<7;j++)line(c,p.x+p.w/2+(j%2?7:-7),Y-2-j*2,p.x+p.w/2+(j%2?-7:7),Y-4-j*2,'#aa6551',2);
  }
  c.save();c.translate(0,-cam);particles(c,bits,dt);c.restore();
  sketch(c,x,y-cam,Math.sign(vx)||1,bounce);c.restore();
  for(let n=0;n<6;n++){const Y=53+n*66;circle(c,left-13,Y+2,5,'#97816c');line(c,left-22,Y-1,left+7,Y-1,'#887663',4);line(c,left-22,Y-3,left+5,Y-3,'#c7ae8d',2);}
  label(c,'CARNET',right+46,31,12,'#665a49');label(c,'DES HAUTS',right+46,48,11,'#665a49');
 }
 };
}
