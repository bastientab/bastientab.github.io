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
 let lv=0,cleared=0,level=stages[0],x,y,vx,vy,tethers,stars,won=-1,fail=-1,bits=[];
 function reset(){level=stages[lv];x=level.x;y=level.y;vx=0;vy=0;tethers=[level.anchor,...(level.guide?[level.guide]:[])].map(([X,Y])=>({X,Y,L:distance(x,y,X,Y),on:true}));stars=level.stars.map(([X,Y])=>({X,Y,on:true}));won=-1;fail=-1;}
 return{score:0,init(){reset();},
 step(dt,t,a){
  if(a.tap('restart')){reset();return;}
  if(won>=0){won+=dt;if(won>1){if(lv===stages.length-1){a.finish('Tous les paniers remplis !',true);return;}lv++;reset();}return;}
  if(fail>=0){fail+=dt;if(fail>1.13)reset();return;}
  const oldX=x,oldY=y;vy+=575*dt;x+=vx*dt;y+=vy*dt;
  for(let i=0;i<5;i++)for(const g of tethers){if(!g.on)continue;const dx=x-g.X,dy=y-g.Y,v=Math.hypot(dx,dy);if(v>g.L||tethers.filter(z=>z.on).length===1){const correction=1-g.L/(v||1);x-=dx*correction;y-=dy*correction;}}
  vx=(x-oldX)/dt*.999;vy=(y-oldY)/dt*.999;
  for(const s of stars){if(s.on&&distance(x,y,s.X,s.Y)<28){s.on=false;sparkle(bits,s.X,s.Y,'#ffdd8f',10);a.play(710,.1,'triangle');}}
  for(const [xx,yy,w,h] of level.obstacles||[]){if(x+13>xx&&x-13<xx+w&&y+13>yy&&y-13<yy+h){if(oldY+12<yy&&vy>0){y=yy-13;vy*=-.42;vx*=.75;}else if(oldY-12>yy+h&&vy<0){y=yy+h+13;vy*=-.45;}else if(oldX<xx){x=xx-14;vx*= -.38;}else{x=xx+w+14;vx*= -.38;}}}
  if(distance(x,y,level.goal[0],level.goal[1])<28&&vy>=0){won=0;cleared++;const collected=stars.filter(o=>!o.on).length;this.score+=100+collected*35;sparkle(bits,x,y,'#ffe0a2',24);a.play(955,.2,'triangle');}
  if(x<-36||x>W+36||y>H+30){fail=0;a.play(164,.14);}
  a.setStatus('Panier '+(lv+1)+' / '+stages.length+' · '+stars.filter(o=>!o.on).length+' / 3 étoiles');
 },
 drawPointer(p,a){if(won!==-1||fail!==-1)return;for(const g of tethers){if(!g.on)continue;if(crosses(p.px,p.py,p.x,p.y,g.X,g.Y,x,y)||segHit(p.x,p.y,g.X,g.Y,x,y)<9){g.on=false;sparkle(bits,p.x,p.y,'#f4b389',8);a.play(455,.09,'triangle');}}},
 draw(c,t,dt){
  color(c,0,0,W,H,gradient(c,'#472d3d','#ab7559'));for(let i=0;i<12;i++){const X=i*69-24;line(c,X,0,X-18,H,'#49253c44',2);for(let j=0;j<3;j++)line(c,X+j*12,32+i%3*35,X+j*12-18,410-i%4*11,'#ebad801c',1);}glow(c,355,210,310,'#ffc17738');
  chip(c,level.msg,360,29,'#3b2b3bcc');
  for(const [xx,yy,w,h] of level.obstacles||[]){color(c,xx,yy,w,h,'#4e3241',4);color(c,xx+4,yy+2,w-8,5,'#bf855e',3);}
  for(const s of stars){if(!s.on)continue;const shape=[];for(let j=0;j<10;j++){const r=j%2?7.5:15,jj=j*PI/5-PI/2;shape.push([s.X+Math.cos(jj)*r,s.Y+Math.sin(jj)*r]);}glow(c,s.X,s.Y,31,'#ffdfaa61');poly(c,shape,'#ffe4a1');}
  const [X,Y]=level.goal;for(const z of [-1,1])circle(c,X+z*28,Y-14,12,'#553c4a');color(c,X-36,Y-12,72,49,'#5a3d45',17);
  poly(c,[[X-28,Y-9],[X-16,Y-15],[X-3,Y+9],[X-10,Y+15]],'#f3c59a');poly(c,[[X+28,Y-9],[X+16,Y-15],[X+3,Y+9],[X+10,Y+15]],'#f3c59a');circle(c,X-19,Y+1,3,'#211d31');circle(c,X+19,Y+1,3,'#211d31');circle(c,X,Y+13,5,'#201e2e');color(c,X-36,Y+22,72,17,'#b47a56',5);line(c,X-35,Y+24,X+35,Y+24,'#e1ab76',3);
  for(const g of tethers){circle(c,g.X,g.Y,7,'#5f3d48');circle(c,g.X,g.Y,4,'#e2af7d');if(!g.on)continue;line(c,g.X,g.Y,x,y,'#5f3b4e',5);line(c,g.X,g.Y,x,y,'#f4cf97',2.4);}
  if(won<0){glow(c,x,y,28,'#ffb5654a');circle(c,x,y,13,'#c27b4f');circle(c,x,y-2,11,'#ffd080');circle(c,x-4,y-6,3,'#ffe9b7');}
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
 let stage=0,x=0,y=g-27,vy=0,rotation=0,attempt=0,delay=0,done=0,stepTime=0,landed=true,begin=0,boom=[],chart=[];
 const palettes=[['#241c48','#9e5e9f','#e8a4db'],['#182948','#5c85a8','#a6def6'],['#2a2441','#ae6d76','#ffba9b'],['#132d42','#53888e','#bbf0d7'],['#34213e','#8d5c9e','#f4acff'],['#392741','#b97369','#ffe3aa']];
 function setup(){chart=[...motifs[stage]].map((s,i)=>s==='x'?i:null).filter(o=>o!==null);x=0;y=g-27;vy=0;rotation=0;landed=true;stepTime=0;delay=0;begin=0;}
 return{score:0,init(){setup();},
 step(dt,t,a){
  if(delay>0){delay-=dt;if(delay<=0)setup();return;}
  if(a.tap('restart')){setup();return;}
  const speed=240+stage*19,space=68+stage*3;begin+=dt;x+=speed*dt;
  if(Math.floor(x/space)!==stepTime){stepTime=Math.floor(x/space);a.play([196,220,246,294][stepTime%4],.064,'triangle');}
  if(landed&&(a.tap('jump')||a.held('jump'))){vy=-430;landed=false;a.play(540,.07,'triangle');}
  y+=vy*dt;vy+=1370*dt;
  if(y>=g-27){y=g-27;vy=0;if(!landed)rotation=Math.round(rotation/(PI/2))*(PI/2);landed=true;}else{rotation+=dt*7;}
  for(const i of chart){const left=pX+i*space+272-x;
   if(left>pX+32||left<pX-29)continue;
   if(y+24>g-24&&pX+22>left+8&&pX+4<left+22){attempt++;delay=.55;sparkle(boom,pX+13,y+15,'#ffd6a9',24);a.play(138,.12);return;}
  }
  const cap=motifs[stage].length*space+340;
  this.score=done*1000+clamp(Math.floor(x/cap*990),0,990);
  if(x>cap){done++;this.score=done*1000;a.play(940,.19,'triangle');if(done===motifs.length){a.finish('Toutes les pistes terminées !',true);return;}stage++;setup();}
  a.setStatus('Piste '+(stage+1)+' / '+motifs.length+' · '+attempt+' échecs · '+Math.min(100,Math.floor(x/cap*100))+' %');
 },
 draw(c,t,dt){
  const [a,b,light]=palettes[stage],space=68+stage*3;const pulse=Math.max(0,1-(x/space%1)*2);
  color(c,0,0,W,H,gradient(c,a,b));glow(c,W*.58,178,163+pulse*37,light+'51');for(let i=0;i<13;i++){const pos=((i*70-x*.33)%W+W)%W;
   line(c,pos,0,pos-65,g,'#fdf1ff17',1.2);line(c,0,i*35,W,i*35,'#fdf1ff15',1.2);}
  color(c,0,g,W,H-g,a);line(c,0,g,W,g,light,4);for(let i=0;i<Math.ceil(W/space)+2;i++){const p=((i*space-x%space)+W+space)%(W+space)-space;line(c,p,g+5,p-12,H,light+'57',1.2);}
  for(const i of chart){const vx=pX+i*space+272-x;if(vx<-40||vx>W+40)continue;poly(c,[[vx,g],[vx+15,g-29],[vx+30,g]],light);poly(c,[[vx+5,g],[vx+15,g-21],[vx+25,g]],a);}
  if(!delay){c.save();c.translate(pX+13,y+13);c.rotate(rotation);color(c,-13,-13,26,26,light,4);color(c,-10,-10,20,20,a,3);color(c,-6,-5,4,7,light,2);color(c,2,-5,4,7,light,2);line(c,-5,6,5,6,light,2);c.restore();}
  particles(c,boom,dt);
  if(delay)chip(c,'ON REPART !',W/2,125);
  if(begin<1.6&&!delay)chip(c,'PISTE '+(stage+1),W/2,125);
 }
 };
}

export function crossing(){
 const cell=48,colCount=12,start=5,origin=66;
 let px=start*cell+cell/2,row=0,actualRow=0,actualX=px,safe=0,cam=0,time=0,bonus=0,maxRow=0,water=0,roll=0,gap=0;
 const lanes=new Map([[0,{type:'grass'}],[-1,{type:'grass'}],[-2,{type:'grass'}]]);
 function get(n){if(lanes.has(n))return lanes.get(n);const type=n<=0||n%7===0?'grass':n%9>=6?'water':'road';const o={type,dir:n%2?1:-1,speed:Math.min(152,49+2*n)+n%5*11,offset:rand(0,135),stride:type==='water'?172+n%3*18:150+n%3*27,car:n%3===0?104:74,n};if(type==='grass'&&n>0)o.prize=1+n*7%10;lanes.set(n,o);return o;}
 function moved(o){return (o.offset+time*o.dir*o.speed)%o.stride;}
 function vehicleAt(o,px,extend){const len=o.type==='water'?108:o.car;for(let i=-1;i<=5;i++){const x=i*o.stride+moved(o);if(px+extend>x&&px-extend<x+len)return true;}return false;}
 return{score:0,init(){for(let i=-3;i<15;i++)get(i);},
 step(dt,t,a){
  time=t;gap=Math.max(0,gap-dt);const dir=Number(a.tap('right'))-Number(a.tap('left')), advance=Number(a.tap('jump'))-Number(a.tap('down'));
  if(gap===0&&(dir||advance)){px=clamp(px+dir*cell,13,colCount*cell-13);row=Math.max(0,row+advance);a.play(380+row%5*49,.055,'triangle');gap=.085;roll=.19;water=0;}
  roll=Math.max(0,roll-dt);maxRow=Math.max(row,maxRow);const o=get(row);
  if(o.type==='road'&&roll<.12&&vehicleAt(o,px,11)){a.finish('Pris dans le trafic');return;}
  if(o.type==='water'){if(vehicleAt(o,px,-5)&&roll<.13){px+=o.dir*o.speed*dt;water=0;}else if((water+=dt)>.22){a.finish('À l’eau !');return;}
   if(px<-5||px>colCount*cell+5){a.finish('Le courant t’a emporté');return;}}
  if(o.prize!=null&&Math.abs(px-(o.prize*cell+cell/2))<19){bonus++;o.prize=null;a.play(710,.08,'triangle');}
  if(row<maxRow-4){a.finish('Trop loin derrière');return;}
  cam=mix(cam,Math.max(0,maxRow-1),dt*6.4);actualRow=mix(actualRow,row,dt*17);actualX=mix(actualX,px,dt*17);
  this.score=maxRow*12+bonus*30;a.setStatus(maxRow+' rangées traversées · '+bonus+' pièces');
 },
 draw(c,t){color(c,0,0,W,H,'#172a46');
  for(let k=Math.floor(cam)-3;k<=Math.floor(cam)+9;k++){
   const Y=324-(k-cam)*cell,o=get(k);if(Y>H+50||Y<-50)continue;
   const cols=o.type==='grass'?['#5d8067','#709473']:o.type==='water'?['#4c7f93','#508a9b']:['#363b52','#40465f'];
   color(c,origin,Y,colCount*cell,cell,cols[k+3&1]);line(c,origin,Y,origin+colCount*cell,Y,cols[0],2);
   if(o.type==='grass'){
    for(let i=0;i<12;i++){const X=origin+14+i*49;for(let j=0;j<3;j++)line(c,X+j*3,Y+28,X+j*3-2,Y+23,'#bad29a50',1.3);}
    if(o.prize!=null)coin(c,origin+o.prize*cell+cell/2,Y+24,10,t);
   }else if(o.type==='road'){
    for(let i=0;i<11;i++)line(c,origin+9+i*53,Y+25,origin+33+i*53,Y+25,'#d9b7955a',2);
   }else{
    for(let i=0;i<10;i++){const X=origin+((i*57+t*26)%560);line(c,X,Y+16,X+19,Y+16,'#a1c8cc77',2);}
   }
   if(o.type!=='grass'){
    c.save();c.beginPath();c.rect(origin,Y,colCount*cell,cell);c.clip();const length=o.type==='water'?108:o.car;
    for(let i=-1;i<=5;i++){const X=origin+i*o.stride+moved(o);
     if(o.type==='water'){
      color(c,X,Y+11,length,27,'#5f4853',7);color(c,X+3,Y+11,length-6,22,'#b98c67',8);line(c,X+10,Y+19,X+length-11,Y+19,'#ebc48a',2);line(c,X+10,Y+28,X+length-9,Y+28,'#7f5e54',2);
     }else{
      const yy=Y+12, carCol=['#f2a375','#96b6c1','#c396b7','#e8c179'][k%4];color(c,X,yy+6,length,22,'#242b40',5);color(c,X,yy,length,22,carCol,6);
      color(c,X+17,yy+2,length-34,18,'#5a5974',4);color(c,X+27,yy+3,4,16,carCol);circle(c,X+(o.dir>0?length-7:7),yy+6,3,'#fff0bf');circle(c,X+(o.dir>0?length-7:7),yy+17,3,'#fff0bf');
     }
    }
    c.restore();
   }
  }
  const Y=324-(actualRow-cam)*cell+25,bounce=Math.sin(roll/.19*PI)*12;
  circle(c,origin+actualX,Y+6,11,'#1c263874');person(c,origin+actualX,Y+6-bounce,.53,roll*3,'#ffd180');color(c,0,0,origin,H,'#18273f');color(c,origin+colCount*cell,0,W-origin-colCount*cell,H,'#18273f');
 }
 };
}
