import {W,H,TAU,clamp,mix,color,circle,poly,line,label,gradient} from './lib.js';

const R=18, M=10, WB=32, DROP=15;
const seeded=n=>{const f=Math.sin(n*127.1+311.7)*43758.5453;return f-Math.floor(f);};
const falloff=(start,end,x)=>{const a=clamp((x-start)/(end-start),0,1);return a*a*(3-2*a);};
function road(x) {
 const d=Math.max(0,x);
 const intro=falloff(50,280,d), rugged=falloff(1000,5100,d);
 return 332+intro*(Math.sin(d*.0072-.78)*(47+rugged*15)+Math.sin(d*.015+.35)*(11+rugged*12)+Math.sin(d*.0032)*31+Math.sin(d*.026-2.2)*rugged*7);
}
const slope=x=>(road(x+2)-road(x-2))*.25;
const norm=a=>Math.atan2(Math.sin(a),Math.cos(a));
const fmt=x=>Math.round(x).toLocaleString('fr-FR');
function strokePath(c,fn,stroke,w){c.beginPath();fn();c.strokeStyle=stroke;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();}
function cloud(c,x,y,s){
 c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#d3f0f3';c.beginPath();
 c.ellipse(32,14,54,10,0,0,TAU);c.fill();c.fillStyle='#f8ffff';
 c.beginPath();c.arc(-6,4,14,0,TAU);c.arc(12,-5,20,0,TAU);c.arc(35,0,22,0,TAU);c.arc(57,7,15,0,TAU);c.fill();
 color(c,-12,7,80,10,'#f8ffff',5);c.restore();
}
function skyline(c,cam,shift){
 color(c,0,0,W,H,gradient(c,'#55b6da','#d3f6e8'));
 const sun=c.createRadialGradient(627,61,24,627,61,67);sun.addColorStop(0,'#fffae8a2');sun.addColorStop(1,'#fffae800');circle(c,627,61,67,sun);circle(c,627,61,28,'#fff2bc');
 for(let i=0;i<5;i++){const period=1010,x=((i*224-cam*.095+80)%period+period)%period-115;cloud(c,x,53+seeded(i+18)*76,.52+seeded(i)*.57);}
 const layers=[
  [0.14,208,.009,30,'#a1cfb1','#b7dcb6'],
  [.26,253,.0097,40,'#6da576','#9bc285'],
  [.37,290,.014,32,'#699a59','#8fb46b']
 ];
 for(const [k,h,f,amp,col,hi] of layers){
   const pts=[[0,H]], g=c.createLinearGradient(0,h-amp,0,H);g.addColorStop(0,hi);g.addColorStop(1,col);
   for(let x=0;x<=W;x+=6){const n=x+cam*k;pts.push([x,h+Math.sin(n*f+k*17)*amp+Math.sin(n*.023)*amp*.25+shift*k*.35]);}
   pts.push([W,H]);poly(c,pts,g);
 }
 const n=Math.floor(cam*.48/91);
 for(let i=n-1;i<n+10;i++){
  const X=i*91+seeded(i+20)*39-cam*.48,Y=285+Math.sin(i*.62)*15+shift*.16;
  c.fillStyle=i%4===0?'#adc086':'#638e53';c.beginPath();c.ellipse(X,Y+3,23,10,0,0,TAU);c.fill();
  if(i%4!==0){line(c,X,Y+8,X-1,Y-27,'#667047',3);c.fillStyle=i%3?'#5c9258':'#79a15d';c.beginPath();c.ellipse(X,Y-25,13,16,-.33,0,TAU);c.fill();circle(c,X-5,Y-31,7,'#90b27088');}
  else { color(c,X-12,Y-13,26,17,'#eed0a1',2);poly(c,[[X-17,Y-13],[X+1,Y-28],[X+17,Y-13]],'#9e6150');color(c,X-2,Y-5,6,9,'#876557',1);}
 }
}
function terrain(c,cam,shift){
 const y=x=>road(cam+x)+shift;
 const trace=(offset=0)=>{c.moveTo(0,y(0)+offset);for(let sx=4;sx<=W;sx+=4)c.lineTo(sx,y(sx)+offset);};
 c.save();c.beginPath();trace();c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.clip();
 const g=c.createLinearGradient(0,235+shift*.35,0,485);g.addColorStop(0,'#be854f');g.addColorStop(.59,'#a76d43');g.addColorStop(1,'#855838');
 color(c,0,0,W,H,g);
 for(const [off,ink,w] of [[37,'#d7a35f9c',6],[77,'#744a36a8',9],[118,'#bb844c99',5]]){
  strokePath(c,()=>{c.moveTo(-2,y(0)+off);for(let a=0;a<=W;a+=7)c.lineTo(a,y(a)+off+Math.sin((cam+a)*.031+off)*(off/14));},ink,w);
 }
 const start=Math.floor(cam/13);
 for(let i=start-1;i<=start+57;i++){
   const X=i*13+seeded(i+6)*8-cam,Y=y(X)+19+seeded(i+50)*134,w=3+seeded(i+45)*15;
   c.fillStyle=i%4===0?'#68443072':'#f6c37e50';c.beginPath();c.ellipse(X,Y,w,1+seeded(i+73)*3,seeded(i+2)-.5,0,TAU);c.fill();
   if(i%6===0){c.fillStyle='#835e4a';c.beginPath();c.ellipse(X+3,Y+9,7,4,.28,0,TAU);c.fill();line(c,X-1,Y+7,X+3,Y+6,'#a78263',2);}
 }
 c.restore();
 strokePath(c,()=>trace(3),'#416b32',13);strokePath(c,()=>trace(-1),'#80aa4d',7);strokePath(c,()=>trace(-4),'#a6c85d',2);
 for(let i=start-1;i<start+57;i++){
   const X=i*13+seeded(i*4)*6-cam, Y=y(X)-4;
   if(seeded(i+13)>.72){line(c,X,Y,X-3,Y-6,'#638335',1.8);line(c,X,Y,X+2,Y-8,'#9cc251',1.7);line(c,X+2,Y,X+5,Y-5,'#557943',1.6);}
   if(i%31===4){line(c,X,Y-2,X,Y-11,'#4e8d4a',2);circle(c,X,Y-11,4,'#ffdc7f');circle(c,X,Y-11,1.8,'#d78547');}
 }
}
function tire(c,x,y,spin){
 c.save();c.translate(x,y);c.rotate(spin);
 circle(c,0,0,R+1,'#142527');circle(c,0,0,R-1,'#344446');
 for(let i=0;i<13;i++){const a=i/13*TAU;c.save();c.rotate(a);color(c,-2,13,5,4,'#1b2c2d',1);c.restore();}
 circle(c,0,0,R-6,'#213638');circle(c,0,0,R-8,'#a1b7ae');
 for(let i=0;i<5;i++){const a=i/5*TAU;line(c,0,0,7*Math.cos(a),7*Math.sin(a),'#4a686b',2.4);}
 circle(c,0,0,3.8,'#dbe1bf');circle(c,1,-1,1.4,'#f6f1d8');c.restore();
}
function spring(c,wx,y){
 line(c,wx,-4,wx,y+3,'#222c2d',6);line(c,wx,1,wx,y,'#b3c9b9',3);
 const step=(y-1)/5;strokePath(c,()=>{c.moveTo(wx,0);for(let n=1;n<6;n++)c.lineTo(wx+(n%2?3:-3),n*step);c.lineTo(wx,y);},'#dbc16d',2);
}
function buggy(c,X,Y,a,wheels,spin){
 c.save();c.translate(X,Y);c.rotate(a);
 for(let i=0;i<2;i++){const wx=i?WB:-WB;spring(c,wx,wheels[i]);tire(c,wx,wheels[i],spin);}
 const steel='#263632', metal='#64827a';
 line(c,-43,5,46,5,steel,7);line(c,-34,3,33,3,metal,2);
 color(c,-43,-15,14,16,'#a63632',4);
 strokePath(c,()=>{c.moveTo(-28,-11);c.lineTo(-29,-37);c.quadraticCurveTo(-30,-44,-21,-44);c.lineTo(4,-44);c.quadraticCurveTo(9,-44,12,-38);c.lineTo(29,-15);},'#233c3c',5);
 line(c,-26,-42,2,-42,'#93b7a4',1.5);
 poly(c,[[13,-36],[24,-18],[11,-17],[5,-34]],'#d0f0dd79');line(c,5,-36,11,-17,'#799a86',2);
 color(c,-14,-30,7,24,'#514448',3);
 line(c,-12,-12,1,-6,'#4d6e65',8);
 line(c,4,-21,14,-14,'#dc9e72',3);line(c,15,-18,18,-9,'#263b3b',2);
 circle(c,-1,-31,7.6,'#552f2b');circle(c,0,-31,6.1,'#df9f70');
 poly(c,[[-8,-32],[-7,-39],[-2,-41],[4,-39],[5,-33],[10,-32],[8,-30],[-5,-31]],'#bd7141');circle(c,4,-31,1.1,'#34302b');
 poly(c,[[-45,-13],[-32,-17],[-17,-14],[-15,-8],[13,-8],[24,-21],[38,-22],[49,-15],[47,0],[35,8],[-43,7]],'#772c31');
 const paint=c.createLinearGradient(0,-24,0,9);paint.addColorStop(0,'#ff7754');paint.addColorStop(.43,'#e54431');paint.addColorStop(1,'#a62b32');
 poly(c,[[-42,-12],[-32,-15],[-19,-12],[-17,-6],[13,-6],[25,-18],[38,-19],[47,-14],[45,-2],[34,5],[-40,5]],paint);
 line(c,24,-16,39,-17,'#ffb389',2);line(c,-36,-8,-21,-8,'#f78364',1.5);
 color(c,-34,-10,11,8,'#fff0c1',2);label(c,'07',-28.6,-6.1,5.7,'#923c34');
 color(c,36,-10,9,5,'#fde9a6',2);color(c,-44,-12,4,6,'#ffc399',1);color(c,46,-2,8,4,'#2d4d47',1);
 line(c,29,-1,40,-1,'#ffab7966',2);
 c.restore();
}
function coin(c,X,Y,t){
 const w=4+Math.abs(Math.cos(t))*6;
 c.fillStyle='#be7429';c.beginPath();c.ellipse(X,Y,w+1.5,11,0,0,TAU);c.fill();
 c.fillStyle='#ffda65';c.beginPath();c.ellipse(X-1,Y-.5,w,9.3,0,0,TAU);c.fill();
 if(w>6){c.strokeStyle='#c9852c';c.lineWidth=1.6;c.beginPath();c.ellipse(X-1,Y-.4,w-2.5,6.1,0,0,TAU);c.stroke();}
 line(c,X-1,Y-6,X-3,Y-4,'#fff5b4',1.5);
}
function jerry(c,X,Y,s=1){
 c.save();c.translate(X,Y);c.scale(s,s);c.rotate(-.08);
 color(c,-11,-10,22,22,'#752d35',4);color(c,-9,-9,18,19,'#e85a43',3);
 color(c,-7,-15,14,7,'#ea624d',2);color(c,-4,-12,8,3,'#682b38',1);
 color(c,6,-13,5,5,'#5e3d3b',1);line(c,-4,-4,5,5,'#ff9572',1.7);line(c,-4,5,5,-4,'#ff9572',1.7);
 c.restore();
}
function readout(c,fuel,metres,coins,air){
 color(c,13,13,145,54,'#243b35da',10);color(c,16,16,139,48,'#45634ae2',8);jerry(c,31,43,.6);
 label(c,'CARBURANT',46,33,10,'#f0ebce','left',800);color(c,46,44,96,7,'#253933',3);
 color(c,46,44,96*fuel,7,fuel<.24?'#ed7e57':'#cfe17d',3);
 color(c,W-160,13,146,54,'#263e36e9',10);coin(c,W-143,42,0);label(c,fmt(coins),W-128,41,12,'#ffe9a1','left',850);
 label(c,fmt(metres)+' m',W-24,41,16,'#f7f2dd','right',850);
 if(air>.45){color(c,W*.5-48,27,96,25,'#355d4bd9',8);label(c,air>1.3?'GRAND SAUT':'EN VOL',W*.5,40,11,'#ffd680','center',900);}
}

export function hill(){
 let x=0,y=road(0)-R-DROP+4,vx=0,vy=0,angle=0,spin=0,omega=0,fuel=1,money=0,dist=0,cam=-176,shift=0,air=0,upside=0,ranDry=0,dead=false,lastDust=0,engine=0,flash=0;
 const travel=24000,dust=[],items=[],springs=[DROP,DROP];
 for(let i=0;i<200;i++){
  const group=i*320+254,num=3+i%4;
  for(let j=0;j<num;j++){const X=group+j*22;items.push({x:X,lift:(Math.sin(j/Math.max(1,num-1)*Math.PI))*14,type:'coin',done:false});}
 }
 for(let i=0;i<=11;i++)items.push({x:1140+1730*i+420*Math.max(0,i-2),type:'fuel',lift:0,done:false});
 items.sort((a,b)=>a.x-b.x);
 let first=0;
 const pickup=(o)=>road(o.x)-(o.type==='coin'?46:34)-o.lift;
 const testWheel=(i)=>{const a=i?WB:-WB,cos=Math.cos(angle),sin=Math.sin(angle),xx=x+a*cos-DROP*sin,yy=y+a*sin+DROP*cos,rate=vy+(a*cos-DROP*sin)*omega;
 const penetration=yy+R-road(xx),derivative=slope(xx),normal=clamp(penetration*124+(rate-vx*derivative)*9,0,1240)*(penetration>-4?1:0);
 return{xx,yy,normal,derivative,penetration};};
 const dustAt=(wx,wy,intensity,backwards=-1)=>{for(let i=0;i<intensity;i++){const life=.29+Math.random()*.37;dust.push({x:wx,y:wy,vx:backwards*(12+Math.random()*54),vy:-8-Math.random()*32,r:1+Math.random()*3,life,max:life});}};
 return {score:0, init(){},
 step(dt,t,a){
  if(dead)return;
  const gas=Number(a.held('right')),brake=Number(a.held('left'));
  const [rear,front]=[testWheel(0),testWheel(1)],sum=rear.normal+front.normal,grip=clamp(sum/490,0,1.14),onGround=sum>120;
  const tilted=norm(angle),inAir=air;
  if(onGround)air=0;else air+=dt;
  if(onGround&&inAir>.20){dustAt(x,y+21,7);if(inAir>.55)a.play(205,.10,'triangle');}
  const traction=(gas&&fuel>0?360:0)-(brake?(vx>14?518:210):0);
  vx+=dt*(grip*traction+.49*(rear.normal*rear.derivative+front.normal*front.derivative)-(onGround?.54:.06)*vx);
  vx=clamp(vx,-143,412);
  if(x<=-28&&vx<0)vx=0;
  x=Math.max(-28,x+vx*dt);vy+=dt*(535-sum);y+=vy*dt;
  const groundTorque=(rear.normal-front.normal)*.0185;
  omega+=dt*(groundTorque-(onGround?4.7:1.04)*omega+(brake-gas)*(onGround?1.06:4.7));
  omega=clamp(omega,-6,6);angle+=omega*dt;
  for(let i=0;i<2;i++){const w=i?front:rear;const desired=DROP-clamp(w.penetration,0,10);springs[i]=mix(springs[i],desired,1-Math.exp(-14*dt));}
  spin+=vx*dt/R;
  const headX=x+32*Math.sin(angle),headY=y-35*Math.cos(angle);
  if(Math.abs(tilted)>1.65&&(headY>road(headX)-4||y>road(x)-R/2))upside+=dt;else upside=Math.max(0,upside-3*dt);
  if(upside>.12||y>road(x)+40){dead=true;a.finish('Sur le toit ! Dose l’accélérateur et le frein en l’air.');return;}
  if(x>travel){dead=true;a.finish('Le belvédère est à toi !',true);return;}
  fuel=clamp(fuel-dt*((gas&&fuel>0?.033:.008)+(brake?.001:0)),0,1);
  if(fuel===0&&Math.abs(vx)<44)ranDry+=dt;else ranDry=0;
  if(ranDry>1.35){dead=true;a.finish('Panne sèche. Attrape les bidons sur ta route.');return;}
  if(t>lastDust+.093&&onGround&&Math.abs(vx)>65){lastDust=t;dustAt(rear.xx,road(rear.xx)-8,3,vx>0?-1:1);}
  if(gas&&onGround&&fuel>0&&t>engine+.31){engine=t;a.play(68+Math.abs(vx)*.21,.055,'triangle');}
  for(let i=dust.length-1;i>=0;i--){const p=dust[i];p.life-=dt;if(p.life<=0){dust.splice(i,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=39*dt;p.r+=4*dt;}
  flash=Math.max(0,flash-dt);
  while(first<items.length&&items[first].x<x-850)first++;
  for(let i=Math.max(0,first-5);i<items.length;i++){
    const o=items[i];if(o.x>x+55)break;
    if(o.done||Math.abs(x-o.x)>43||Math.abs(y-13-pickup(o))>(o.type==='coin'?32:41))continue;
    o.done=true;dustAt(o.x,pickup(o),5,1);
    if(o.type==='fuel'){fuel=clamp(fuel+.57,0,1);a.play(830,.16,'triangle');flash=.95;}
    else{money++;a.play(650+(money%6)*49,.059,'sine');}
  }
  dist=Math.max(dist,x);
  this.score=Math.floor(dist/M)+money*12;
  a.setStatus(fmt(Math.floor(dist/M))+' m · '+fmt(money)+' pièces · carburant '+Math.ceil(fuel*100)+' %');
  cam=mix(cam,x-176+Math.max(0,vx-180)*.20,1-Math.exp(-4.4*dt));
  shift=mix(shift,clamp(315-(road(x+58)*.76+road(x)*.24),-105,74),1-Math.exp(-2.8*dt));
 },
 draw(c,t){
  skyline(c,cam,shift);terrain(c,cam,shift);
  if(cam<110){const X=35-cam,Y=road(35)+shift;line(c,X,Y-64,X,Y-4,'#544737',5);color(c,X-26,Y-68,66,21,'#375c49',3);label(c,'DÉPART',X+7,Y-57,10,'#eee4c0','center',900);}
  const sample=Math.floor(cam/700);
  for(let i=Math.max(1,sample);i<=sample+2;i++){const w=i*700,X=w-cam,Y=road(w)+shift;line(c,X,Y-47,X,Y,'#72563f',4);color(c,X-19,Y-45,38,19,'#e1c387',3);label(c,w/M+' m',X,Y-35,8,'#68553d','center',800);}
  for(let i=Math.max(0,first-5);i<items.length;i++){const o=items[i],X=o.x-cam;if(X>W+27)break;if(o.done||X<-25)continue;const Y=pickup(o)+shift+Math.sin(t*5+o.x)*2.8;
   if(o.type==='coin')coin(c,X,Y,t*5.5+o.x*.019);else jerry(c,X,Y,1.16);
  }
  const X=x-cam,Y=y+shift,shadowY=road(x)+shift-4;
  c.fillStyle='#394c3666';c.beginPath();c.ellipse(X,shadowY,42/(1+Math.max(0,shadowY-Y-32)*.009),5,0,0,TAU);c.fill();
  for(const p of dust){c.globalAlpha=.7*p.life/p.max;circle(c,p.x-cam,p.y+shift,p.r,'#b9935c');}c.globalAlpha=1;
  buggy(c,X,Y,angle,springs,spin);
  readout(c,fuel,Math.floor(dist/M),money,air);if(flash>0){color(c,24,76,108,22,'#365c47dc',7);label(c,'PLEIN RÉCUPÉRÉ',78,87,9,'#f3ecc6','center',900);}
 }
 };
}
