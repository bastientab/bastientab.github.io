import {rectangle,circle,ellipse,shape,line,words,gradient,glow,clamp,random,dist,dust,dustDraw} from './lib.js';
const W=3050, palette=['#f5ab57','#7ce8c0','#f4e580','#ef8e95','#7ad1f3'];
function fishShape(c,x,y,sz,dir,color,jelly=false){
 c.save();c.translate(x,y);c.scale(dir,1);
 if(jelly){ellipse(c,0,-3,sz,sz*.79,color);for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*sz*.32,0);c.quadraticCurveTo(i*sz*.54-3,sz*.72,i*sz*.39,sz*1.35);c.strokeStyle='#e683b1';c.stroke();}circle(c,-3,-5,2,'#633b67');circle(c,4,-5,2,'#633b67');}
 else{shape(c,[[-sz*.35,0],[-sz*1.18,-sz*.57],[-sz*1.18,sz*.57]],color);ellipse(c,0,0,sz*.92,sz*.49,color);shape(c,[[-sz*.05,-sz*.3],[-sz*.41,-sz*.85],[sz*.29,-sz*.34]],color);line(c,-sz*.2,sz*.23,sz*.3,sz*.08,'#fff3d07a',2);circle(c,sz*.46,-sz*.14,Math.max(1.3,sz*.12),'#203d49');}c.restore();
}
function sharkShape(c,x,y,r,d,tilt,time){
 c.save();c.translate(x,y);c.rotate(tilt);c.scale(d,1);
 const tail=Math.sin(time*13)*r*.23;
 shape(c,[[-r*.67,-r*.08],[-r*1.62,-r*.52+tail],[-r*1.42,tail],[-r*1.57,r*.48+tail],[-r*.62,r*.16]],'#467d91');
 c.beginPath();c.moveTo(-r*.96,0);c.bezierCurveTo(-r*.47,-r*.62,r*.78,-r*.67,r*1.12,-r*.19);c.bezierCurveTo(r*1.32,r*.08,r*.55,r*.54,-r*.1,r*.42);c.quadraticCurveTo(-r*.67,r*.23,-r*.96,0);c.fillStyle=gradient(c,0,-r*.6,0,r*.5,['#567f9f','#447bab','#abc5bf']);c.fill();
 c.beginPath();c.moveTo(-r*.69,r*.10);c.quadraticCurveTo(r*.07,r*.47,r*1.11,-r*.06);c.quadraticCurveTo(r*.89,r*.52,-r*.14,r*.43);c.quadraticCurveTo(-r*.46,r*.36,-r*.69,r*.10);c.fillStyle='#bee2d8';c.fill();
 shape(c,[[-r*.42,-r*.29],[-r*.32,-r*.96],[r*.14,-r*.39]],'#518397');shape(c,[[-r*.3,r*.26],[-r*.66,r*.65],[r*.3,r*.33]],'#487f94');
 line(c,r*.8,r*.16,r*1.07,r*.055,'#3f5b5c',2.4);circle(c,r*.77,-r*.185,r*.12,'#ffc075');circle(c,r*.8,-r*.19,r*.055,'#263941');
 for(let i=0;i<3;i++)line(c,r*.02+i*r*.12,-r*.01,r*.005+i*r*.12,r*.1,'#426e7e',1.8);
 c.restore();
}
export const shark={title:'Faim d’abysse',tag:'02 / SURVIE',description:'Chasse, grandis, plonge un peu trop loin.',how:'Flèches, WASD ou ZQSD ; sur mobile, maintiens le doigt là où tu veux nager. Espace ou bouton pour accélérer. Mange les proies plus petites et agrandis ton requin. Après douze prises, la frénésie d’or double le score et te laisse manger toutes les proies quelques secondes.',
make({ctx:c,tone,keys,button,end,info}){
 let x=325,y=250,vx=0,vy=0,cam=0,energy=100,boost=100,score=0,age=0,face=1,aim=null,buttonBoost=false,timer=0,damage=0,combo=0,chain=0,replenish=0,wasBoost=false;
 let size=25,rush=0,meal=0,started=false,ready=1.6;const fishes=[],bits=[],bubbles=[];
 function makeFish(n){const j=n>=13&&(n%7===0||n%11===0),r=j?random(14,25):n<12?random(9,17):random(8,39);const xx=n<12?random(195,790):random(90,W-90);let yy=random(j?212:95,434);if(Math.hypot(xx-325,yy-250)<77)yy=yy<250?157:343;fishes.push({x:xx,y:yy,dir:Math.random()<.5?-1:1,r,j,speed:random(17,69)*(j?.4:1),color:j?'#cc88ae':palette[n%palette.length],off:random(0,7)});}
 for(let i=0;i<111;i++)makeFish(i);
 for(let i=0;i<58;i++)bubbles.push({x:random(0,W),y:random(92,495),r:random(1.8,5),a:random(.21,.56)});
 const b=button('Boost (Espace)',()=>{timer=.7;});b.addEventListener('pointerdown',()=>{buttonBoost=true;});for(const ev of ['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>{buttonBoost=false;});
 const moveActions=[['←',-1,0],['↑',0,-1],['↓',0,1],['→',1,0]];let impulse=null;
 for(const [txt,dx,dy] of moveActions){const e=button(txt,()=>{impulse={dx,dy};timer=Math.max(.31,timer);});e.setAttribute('aria-label',{'←':'Nager à gauche','↑':'Nager vers la surface','↓':'Plonger','→':'Nager à droite'}[txt]);}
 function update(dt){
  age+=dt;rush=Math.max(0,rush-dt);if(started){ready=Math.max(0,ready-dt);if(!rush)energy-=dt*(2.5+size*.018);}timer-=dt;damage-=dt;chain-=dt;if(chain<=0)combo=0;
  let dx=+([...['arrowright','d']].some(k=>keys.has(k)))-+(['arrowleft','a','q'].some(k=>keys.has(k))),dy=+(['arrowdown','s'].some(k=>keys.has(k)))-+(['arrowup','w','z'].some(k=>keys.has(k)));
  if(aim){dx=aim.x-(x-cam);dy=aim.y-y;if(Math.hypot(dx,dy)<10)dx=dy=0;}
  if(impulse&&timer>0){dx=impulse.dx;dy=impulse.dy;}else impulse=null;
  const mag=Math.hypot(dx,dy);if(mag>0)started=true;const fast=boost>3&&(keys.has(' ')||buttonBoost||timer>0&&!impulse)&&(mag>0);
  if(fast){boost-=dt*37;energy-=dt*.85;}else boost=Math.min(100,boost+dt*13);
  if(fast&&!wasBoost)tone(276,.17);wasBoost=fast;
  const sp=rush?465:fast?409:240;
  vx+=(sp*dx/(mag||1)-vx)*Math.min(1,dt*6.2);vy+=(sp*dy/(mag||1)-vy)*Math.min(1,dt*6.2);
  if(Math.abs(vx)>7)face=Math.sign(vx);x=clamp(x+vx*dt,38,W-38);y=clamp(y+vy*dt,67,449);
  cam+=(clamp(x-365,0,W-800)-cam)*Math.min(1,dt*5);
  for(const a of bubbles){a.y-=dt*(5+a.r*3);if(a.y<58)a.y=496;}
  for(let i=fishes.length-1;i>=0;i--){
   const f=fishes[i];f.x+=dt*f.speed*f.dir;f.y+=Math.sin(age*1.8+f.off)*dt*7;if(f.x<38||f.x>W-38){f.x=clamp(f.x,38,W-38);f.dir*=-1;}
   const near=Math.hypot(f.x-x-(size*.56*face),f.y-y);
   if(!started||near>f.r*.65+size*.5)continue;
   if(!rush&&(f.j||f.r>size*.88)){if(damage<=0&&!ready){energy-=f.j?13:15;damage=.95;vx=-face*190;vy=-90;tone(123,.19);}continue;}
   fishes.splice(i,1);const xp=Math.round(f.r*11);combo++;chain=2;
   score+=Math.round(xp*(1+Math.min(5,combo-1)*.15)*(rush?2:1));meal++;if(meal%12===0&&!rush){rush=6.5;energy=100;tone(880,.35);}energy=Math.min(100,energy+8+f.r*.45);size=Math.min(60,25+Math.sqrt(score)*.31);boost=Math.min(100,boost+4);
   dust(c,x-cam,y,9,f.color,bits);tone(410+combo*38,.105);
  }
  replenish+=dt;if(replenish>1.3&&fishes.length<110){replenish=0;makeFish(13+(Math.random()*113|0));}
  if(energy<=0)end(score,'Le récif a gagné');
  info('Score : '+score+' · Énergie '+Math.max(0,Math.floor(energy))+' % · Boost '+Math.floor(boost)+' %');
 }
 function draw(dt){
  c.fillStyle=gradient(c,0,0,0,500,['#44d6d5','#187eb4','#172758']);c.fillRect(0,0,800,500);
  c.save();c.globalAlpha=.13;for(let i=0;i<9;i++){const t=((i*191-cam*.14+age*7)%1250+1250)%1250;shape(c,[[t,31],[t+36,31],[t+155,420],[t+88,455]],'#c8ede1');}c.restore();
  c.beginPath();c.moveTo(0,0);for(let j=0;j<=800;j+=10)c.lineTo(j,43+6*Math.sin(j/48+age*1.9)+3*Math.sin(j/19+age));c.lineTo(800,0);c.closePath();c.fillStyle='#b5e5e0';c.fill();for(let i=0;i<45;i++){const xx=i*29+(cam*.17)%19;line(c,xx,48+6*Math.sin(xx/48+age*1.9),xx+16,49+6*Math.sin(xx/48+age*1.9),'#fffae5a0',1.8);}
  for(let i=0;i<47;i++){const xx=i*73-cam;if(xx<-60||xx>855)continue;const y=475+Math.cos(i*2.7)*12;
   ellipse(c,xx,y,40+(i%5)*7,18+(i%3)*8,i%2?'#1e5369':'#2e5e74');for(let j=0;j<4;j++){c.beginPath();c.moveTo(xx+j*7,y-1);c.quadraticCurveTo(xx+j*4+Math.sin(age+i+j)*13,y-29,xx+j*11-10,y-44+(i*j%17));c.strokeStyle=i%2?'#9a697f':'#3aa38e';c.lineWidth=3;c.stroke();}}
  for(const a of bubbles){const xx=a.x-cam;if(xx<0||xx>800)continue;c.globalAlpha=a.a;c.lineWidth=1.3;c.strokeStyle='#b6f1dc';c.beginPath();c.arc(xx,a.y,a.r,0,6.29);c.stroke();}c.globalAlpha=1;
  if(rush)glow(c,x-cam,y,125,'#ffd0739c');for(const f of fishes){const xx=f.x-cam;if(xx<-65||xx>864)continue;fishShape(c,xx,f.y,f.r,f.dir,f.color,f.j);}
  if(ready||damage<=0||Math.floor(damage*19)%2===0)sharkShape(c,x-cam,y,size,face,Math.atan2(vy,Math.max(114,Math.abs(vx)))*face*.75,age);
  if(wasBoost){for(let j=0;j<5;j++)circle(c,x-cam-face*(size*1.25+j*9),y+Math.sin(j*2.8+age*27)*8,4-j*.57,'#b0e8d1a0');}
  dustDraw(c,bits,dt);
  rectangle(c,17,14,205,20,'#153e4a',6);rectangle(c,19,16,201*clamp(energy/100,0,1),16,energy>30?'#cfdea0':'#e1816d',5);
  words(c,'ÉNERGIE',25,29,11,energy>30?'#2a4949':'#f6ecb6');
  rectangle(c,17,40,152,13,'#153e4a',5);rectangle(c,19,42,148*clamp(boost/100,0,1),9,'#73cdc2',4);
  words(c,score.toLocaleString('fr')+' pts',779,37,23,'#263f46','right');
  if(!started){rectangle(c,202,455,397,32,'#274565b0',6);words(c,'Nage pour lancer la partie',400,477,16,'#e3f5e1','center');}if(rush)words(c,'FRÉNÉSIE D’OR  ·  ×2',400,97,28,'#ffec99','center','Georgia');else if(chain>0&&combo>=2)words(c,'SÉRIE ×'+combo,x-cam,y-size-17,17,'#ffeaa2','center');
 }
 return{update,draw,down(a){aim=a;},move(a){if(aim)aim=a;},up(){aim=null;},cancel(){aim=null;}};
}};
