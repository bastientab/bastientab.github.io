import {W,H,clamp,mix,pick,color,circle,poly,line,label,glow,gradient,coin,sparkle,particles,chip} from './lib.js';

const CITY_TRAINS=[['#ea644b','#af3d58','#fff0b0'],['#26b9b0','#227b95','#edffff'],['#ffd063','#ed9051','#fff5a9']];
const CITY_BLDG=[['#e58e6b','#ad667e','#fee4a0'],['#7798c9','#5679ac','#c3edf1'],['#e9b46b','#c77874','#fff3b1'],['#ba78ae','#8c5795','#dfc8e3']];
const CITY_TAG=['ATELIER','RIVE EST','DEPOT','SORTIE'];
const PALM=['#206348','#318259','#429663','#57ab67'];
const STONE=['#a58656','#b59660','#958455','#b29b6e','#aa8859'];

export function runner(ruin){
 const horizon=137,bottom=429,zmax=1180;
 const scene=ruin?{sky:'#78a79b',light:'#f1cf88',floor:'#a99464',edge:'#cec092',base:'#385d51',accent:'#f1d184'}
 :{sky:'#59c7ec',light:'#fae3c2',floor:'#b58178',edge:'#f5d6b0',base:'#d79983',accent:'#ffe075'};
 let lane=0,display=0,altitude=0,vy=0,slide=0,coins=0,streak=0,pace=0,walk=0,space=600,week=1,time=0,things=[],dust=[],turn=null,tilt=0,bonus=0,district=0;
 function project(x,z){const p=1-clamp(z/zmax,0,1),k=p*p;return [W/2+x*(.08+k*.92)+tilt*155*(1-k),horizon+(bottom-horizon)*k,.1+.9*k];}
 function quad(c,x,z,w,d,fill){poly(c,[project(x-w/2,z+d),project(x+w/2,z+d),project(x+w/2,z),project(x-w/2,z)],fill);}
 function slab(c,x,z,w,high,depth,style){const [A,B,C]=style,p=[project(x-w/2,z),project(x+w/2,z),project(x+w/2,z+depth),project(x-w/2,z+depth)];
  const raised=p.map(([x,y,s])=>[x,y-high*s]);
  poly(c,[p[0],p[1],raised[1],raised[0]],A);
  const i=x<0?1:0,j=x<0?2:3;
  poly(c,[p[i],p[j],raised[j],raised[i]],B);poly(c,raised,C);
 }
 function cityFacade(c,s,z,block){
   const [x,y,k]=project(s*357,z), [main,side,lit]=CITY_BLDG[((block*7+(s>0?district+1:0))%4+4)%4],h=150+(Math.abs(block*29)%4)*28;
   slab(c,s*376,z,174,h,116,[main,side,lit]);
   for(let floor=1;floor<h/35;floor++){
    for(let i=0;i<4;i++){const X=x+(-49+i*26)*k,Y=y-(floor*32+22)*k;
     color(c,X,Y,15*k,18*k,'#594e77');color(c,X+2*k,Y+2*k,11*k,11*k,lit);line(c,X+7*k,Y+3*k,X+7*k,Y+15*k,'#6e6081',Math.max(.7,k));
    }
   }
   color(c,x-71*k,y-37*k,141*k,31*k,side);
   if(block%3===0){color(c,x-51*k,y-34*k,102*k,10*k,lit);for(let i=0;i<8;i+=2)color(c,x+(-51+i*13)*k,y-34*k,13*k,10*k,main);
    if(k>.3)label(c,CITY_TAG[Math.abs(block)%4],x,y-43*k,11*k,'#fdf6cf','center',900);
   } else {for(let i=0;i<5;i++)color(c,x+(-60+i*26)*k,y-28*k,20*k,19*k,'#656b88');}
   const [X,Y]=project(s*247,z);
   line(c,X,Y,X,Y-104*k,'#3c5573',Math.max(1,5*k));line(c,X,Y-102*k,X-s*27*k,Y-104*k,'#3c5573',Math.max(1,4*k));color(c,X-s*25*k-6*k,Y-104*k,12*k,5*k,'#fff0b4',2*k);
   if(block%3===0){color(c,X-s*10*k-11*k,Y-18*k,23*k,17*k,'#467d78',3*k);poly(c,[[X-s*10*k-16*k,Y-18*k],[X-s*10*k,Y-33*k],[X-s*10*k+16*k,Y-15*k]],'#60a66f');}
 }
 function ruinPillar(c,s,z,block){
   const [x,y,k]=project(s*246,z),turning=block%3===0;
   slab(c,s*247,z,44,turning?106:48,42,['#a88e60','#6a714d','#cbb985']);
   slab(c,s*247,z+5,53,15,51,['#ac9564','#737448','#d1b785']);
   slab(c,s*247,z+(turning?9:0),51,turning?108:53,27,['#947d4d','#656742','#d9be86']);
   for(let i=0;i<(turning?3:1);i++)line(c,x-13*k,y-(23+i*22)*k,x+13*k,y-(26+i*22)*k,'#736448',Math.max(.6,k*2));
   if(turning){glow(c,x,y-80*k,24*k,'#f49b5b88');poly(c,[[x-5*k,y-73*k],[x-3*k,y-(88+Math.sin(time*10+block)*4)*k],[x+2*k,y-92*k],[x+5*k,y-75*k]],'#ffc068');}
   const s2=s*312,[X,Y,K]=project(s2,z+14);
   line(c,X,Y,X+s*18*K,Y-104*K,'#566844',Math.max(1,7*K));
   for(let leaf=0;leaf<5;leaf++){
    const angle=Math.PI*(.1+leaf*.22),DX=Math.cos(angle)*73*K,DY=Math.sin(angle)*46*K;
    poly(c,[[X+s*16*K,Y-106*K],[X+s*16*K+DX*.55,Y-110*K-DY],[X+s*16*K+DX,Y-101*K-DY*.2],[X+s*16*K+DX*.58,Y-100*K-DY*.46]],PALM[Math.abs(block+leaf)%PALM.length]);
   }
 }
 function gantry(c,z,n){
   const [L,Y,k]=project(-214,z),[R]=project(214,z);
   line(c,L,Y,L,Y-150*k,'#42657f',Math.max(1,6*k));line(c,R,Y,R,Y-150*k,'#42657f',Math.max(1,6*k));
   line(c,L,Y-148*k,R,Y-148*k,'#49647e',Math.max(1,6*k));
   const [X]=project(n%2?70:-65,z);
   color(c,X-74*k,Y-157*k,148*k,38*k,'#34738e',5*k);color(c,X-70*k,Y-153*k,140*k,30*k,'#44a39f',4*k);
   line(c,X-61*k,Y-145*k,X-56*k,Y-139*k,'#e3f7de',Math.max(1,3*k));if(k>.3)label(c,n%2?'RIVE EST':'VOIES 01–03',X,Y-137*k,13*k,'#f4fcdd','center',900);
 }
 function scenery(c){
  color(c,0,0,W,H,gradient(c,scene.sky,scene.light,225));
  glow(c,524,70,126,scene.light+'aa');circle(c,524,70,31,ruin?'#fff0ac':'#fff4c0');
  if(ruin){
   for(let j=0;j<2;j++){const points=[[-40,H]];for(let i=-1;i<20;i++)points.push([i*42,104+j*42+Math.sin(i*(1.16+j*.2)+j)*25+Math.cos(i*.91)*14]);points.push([W+40,H]);poly(c,points,j?'#467964':'#78a18b');}
   color(c,0,horizon+15,W,H-horizon-15,'#527c66');
   const [a,b]=[project(-221,0),project(221,0)];poly(c,[[0,H],a,project(-199,zmax),[0,horizon+54]],'#38624f');
   poly(c,[[W,H],b,project(200,zmax),[W,horizon+67]],'#3b715c');
   for(let i=0;i<15;i++){const z=i*82-(walk%82),[x,y,k]=project((i%2===0?-1:1)*(380+i%4*32),z);line(c,x-40*k,y,x+12*k,y-5*k,'#acbe8a6e',Math.max(.5,2*k));}
  }else{
   for(let j=0;j<7;j++){
    const x=(j*109+24+time*2.7)%850-65,y=28+j%3*17;
    circle(c,x,y,10,'#eef5e5bb');circle(c,x+12,y-4,14,'#eef5e5bb');line(c,x-10,y+6,x+31,y+6,'#eff8e9ba',8);
   }
   for(let i=0;i<20;i++){const x=i*38-15,w=19+(i*7%25),h=29+(i*31%71),y=horizon+10-h;
    color(c,x,y,w,h,i%2?'#7e94ad':'#91a7bd');
    for(let j=y+8;j<horizon+3;j+=13)color(c,x+4,j,4,5,i%2?'#cdcfba':'#afc7c0');
   }
   color(c,0,horizon+16,W,H-horizon-16,'#d7a592');
  }
  quad(c,0,0,445,zmax,scene.floor);quad(c,-227,0,36,zmax,scene.edge);quad(c,227,0,36,zmax,scene.edge);
  for(let z=-(walk%77);z<zmax;z+=77){
   if(z<-8)continue;
   if(ruin){
    const row=Math.floor((z+walk)/77);
    for(let l=-1;l<=1;l++)quad(c,l*147,z,145,73,STONE[Math.abs(row+l*9)%STONE.length]);
    quad(c,0,z,440,4,'#625849');for(let i=-1;i<=1;i++)quad(c,i*145+((row%2)*37)-18,z,3,77,'#7c7151');
   }else{
    for(let i=-1;i<=1;i++)quad(c,i*130,z,88,10,'#885664');
    const ink=Math.floor((z+walk)/77)%2===0?'#fff0c7':'#efa651';for(const s of [-1,1])quad(c,s*222,z,13,56,ink);
   }
  }
  if(!ruin)for(let i=-1;i<=1;i++)for(const j of [-1,1]){
    quad(c,i*130+j*31,0,8,zmax,'#795b67');quad(c,i*130+j*31-2,0,3,zmax,'#fbe2d2');
  }
  const stride=ruin?113:178,first=Math.floor(walk/stride);
  for(let j=9;j>=0;j--){
   const z=110+j*stride-walk%stride;if(z>zmax+20)continue;const n=first+j;
   for(const s of [-1,1])ruin?ruinPillar(c,s,z,n):cityFacade(c,s,z,n);
   if(!ruin&&n%4===2)gantry(c,z,n);
  }
  if(turn){
   const p=project(0,turn.z),isLeft=turn.dir<0,[X,Y,S]=p;
   if(ruin&&turn.z<900){
    const pos=project(turn.dir*210,turn.z),meet=project(turn.dir*345,turn.z+140);
    poly(c,[project(-215,turn.z),project(215,turn.z),project(215,turn.z+81),project(-215,turn.z+81)],'#bea572');
    line(c,pos[0],pos[1],meet[0],meet[1],'#d2b97c',Math.max(3,60*S));line(c,X,Y,X+turn.dir*100*S,Y-14*S,'#fff2a1',Math.max(2,4*S));
   }
   quad(c,0,turn.z,414,21,'#c7ab7c');chip(c,isLeft?'← VIRE À GAUCHE':'VIRE À DROITE →',W/2+(isLeft?-43:43),Math.max(25,p[1]-30),'#294941e9');
  }
 }
 function obstacle(c,o,t){
  const x=o.lane*130,z=o.z,w=ruin?83:92,[X,Y,k]=project(x,z);
  if(z>zmax||z<-44)return;
  if(o.type==='coin'||o.type==='double'){
   const dy=(34+Math.sin(t*7)*4)*k;if(o.type==='double')glow(c,X,Y-dy,30*k,'#f8bb5aa4');
   coin(c,X,Y-dy,(o.type==='double'?15:11)*k,t+z*.01);return;
  }
  if(o.type==='wall'){
   if(ruin){
    slab(c,x,z,w,105,63,['#a08b60','#6c7152','#c9b181']);
    for(let i=0;i<4;i++){const y=Y-(i+1)*20*k;line(c,X-35*k,y,X+36*k,y,'#675d46',Math.max(.6,2*k));line(c,X+(i%2?9:-16)*k,y,X+(i%2?9:-16)*k,y-20*k,'#75664b',Math.max(.6,2*k));}
    color(c,X-23*k,Y-89*k,46*k,26*k,'#6f8867',3*k);poly(c,[[X-16*k,Y-63*k],[X-3*k,Y-83*k],[X+8*k,Y-66*k],[X+20*k,Y-81*k],[X+20*k,Y-63*k]],'#99a970');
   }else{
    const [main,side,lit]=CITY_TRAINS[o.paint??0];
    slab(c,x,z,w,123,238,[main,side,lit]);
    const edge=x<0?x+w/2:x-w/2;
    for(let d=38;d<228;d+=50){
     const u=project(edge,z+d),v=project(edge,z+d+31);
     poly(c,[[u[0],u[1]-59*u[2]],[v[0],v[1]-59*v[2]],[v[0],v[1]-95*v[2]],[u[0],u[1]-95*u[2]]],'#a0d4de');
     line(c,u[0],u[1]-38*u[2],v[0],v[1]-38*v[2],lit,Math.max(1,3*u[2]));
    }
    color(c,X-37*k,Y-119*k,74*k,16*k,lit,3*k);color(c,X-23*k,Y-116*k,46*k,10*k,'#4e4b75',2*k);
    if(k>.39)label(c,CITY_TAG[o.paint??0],X,Y-111*k,k*10,'#e9f4b9','center',900);
    color(c,X-34*k,Y-99*k,68*k,46*k,'#3e5b7c',6*k);
    for(const s of [-1,1]){color(c,X+(s<0?-30:3)*k,Y-96*k,27*k,35*k,'#86cce0',4*k);line(c,X+s*13*k,Y-93*k,X+s*21*k,Y-77*k,'#d9ece2',Math.max(1,3*k));glow(c,X+s*28*k,Y-39*k,10*k,'#ffec93ab');circle(c,X+s*28*k,Y-39*k,5*k,'#fff5b0');}
    line(c,X-35*k,Y-25*k,X+35*k,Y-25*k,lit,4*k);color(c,X-27*k,Y-16*k,54*k,8*k,'#5b5576',3*k);
   }
  }else if(o.type==='jump'){
   slab(c,x,z,w,45,24,ruin?['#8a9470','#59785e','#b3ac7f']:['#ee7946','#ab485f','#ffca69']);
   for(let j=-2;j<=2;j++)line(c,X+(j*13-4)*k,Y-12*k,X+(j*13+2)*k,Y-32*k,ruin?'#dbdd97':'#fff4bb',Math.max(1,5*k));
  }else{
   for(const n of [-1,1])slab(c,x+n*43,z,8,105,15,ruin?['#72664b','#4a634f','#ad9463']:['#725a80','#4d527e','#a887af']);
   slab(c,x,z,w+18,100,21,ruin?['#998a5a','#665c49','#cfb77b']:['#58a7a5','#3a6891','#9ee1be']);
   color(c,X-43*k,Y-100*k,86*k,28*k,ruin?'#746146':'#327c96',4*k);
   for(let j=-2;j<=2;j++)line(c,X+(j*14-4)*k,Y-80*k,X+(j*14+2)*k,Y-92*k,'#ffd991',Math.max(.9,4*k));
  }
 }
 function avatar(c,x,y,t){
  const phase=Math.sin(t*23), phase2=Math.cos(t*23), crouch=slide>0&&altitude<15;
  c.save();c.translate(x,y-altitude);
  if(crouch)c.rotate(-Math.PI*.22);
  if(crouch)c.translate(2,-4);
  const foot=(x0,side)=>{const flex=phase*side,fy=(altitude>9?-8:Math.min(0,flex*7));
   line(c,x0,-20,x0+side*flex*9,fy-3,ruin?'#88624d':'#435c9d',8);
   line(c,x0+side*flex*9-4,fy-1,x0+side*flex*9+5,fy-1,'#faf1d5',5);
  };
  foot(-7,-1);foot(7,1);
  line(c,-11,-39,-15-phase*5,-22+phase*6,ruin?'#e4aa78':'#ebb08e',6);
  line(c,11,-39,15+phase*5,-22-phase*6,ruin?'#e4aa78':'#ebb08e',6);
  color(c,-13,-43,26,26,ruin?'#dbc08b':'#f18056',6);
  color(c,-10,-40,20,20,ruin?'#5c7757':'#4c94a3',5);color(c,-7,-37,14,13,ruin?'#80936a':'#77c1b2',4);line(c,-6,-26,6,-26,'#d9dfb0',2);
  circle(c,phase2*.75,-49,10,'#d9996d');if(ruin){color(c,-13,-59,26,11,'#8b654f',5);color(c,-16,-51,32,5,'#aa845e',4);}
  else{color(c,-11,-59,22,12,'#f4bd5e',5);color(c,-12,-53,24,6,'#ea7956',4);line(c,-8,-53,7,-53,'#ffde87',2);}
  c.restore();
 }
 function spawn(){
  week++;const z=zmax-30;
  if(ruin&&week%13===0&&time>11&&!turn){turn={dir:Math.random()<.5?-1:1,z,ok:false};return;}
  if(week%5===1||time<3){const k=pick([-1,0,1]);for(let i=0;i<6;i++)things.push({lane:k,z:z+i*38,type:'coin'});return;}
  const k=pick([-1,0,1]),type=pick(['jump','slide','wall','jump','wall']);things.push({lane:k,z,type,paint:week%3});
  const free=[-1,0,1].filter(o=>o!==k);
  if(time>18&&Math.random()<.65){const blocked=free.splice(Math.floor(Math.random()*free.length),1)[0];things.push({lane:blocked,z,type:pick(['jump','slide','wall']),paint:(week+1)%3});}
  const target=pick(free);for(let i=0;i<4;i++)things.push({lane:target,z:z+i*38,type:'coin'});
  if(week%12===0)things.push({lane:target,z:z+170,type:'double'});
 }
 return{
  score:0,init(){
    things=[{lane:-1,z:590,type:'wall',paint:0},{lane:1,z:660,type:'wall',paint:1},{lane:0,z:1000,type:ruin?'slide':'jump',paint:2}];
    for(let i=0;i<7;i++)things.push({lane:0,z:310+i*60,type:'coin'});
  },
  step(dt,t,a){
   time=t;pace=clamp(332+t*7.5,332,780);walk+=pace*dt;space-=pace*dt;bonus=Math.max(0,bonus-dt);
   if(space<=0){spawn();space=clamp(320-t*.22,257,320);}
   const dx=Number(a.tap('right'))-Number(a.tap('left'));
   if(dx&&turn&&turn.z<400&&turn.z>-28&&dx===turn.dir&&!turn.ok){turn.ok=true;tilt=.96*dx;a.play(589,.11);}
   else lane=clamp(lane+dx,-1,1);
   display=mix(display,lane,Math.min(1,dt*16));tilt*=1-dt*3.1;
   if(a.tap('jump')&&altitude<=.01&&slide===0){vy=335;a.play(490,.08,'triangle');}
   if(a.tap('down')){if(altitude>0)vy=Math.min(vy,-420);slide=.72;}
   slide=Math.max(0,slide-dt);if(vy||altitude){altitude+=vy*dt;vy-=785*dt;if(altitude<0){altitude=0;vy=0;}}
   if(turn){turn.z-=pace*dt;if(turn.z<-26){if(!turn.ok){a.finish('Virage manqué');return;}things=things.filter(o=>o.z<400);turn=null;walk+=42;district++;}}
   for(const o of things){o.z-=pace*dt;if(o.done||o.z>21||o.z<-63||Math.abs(display-o.lane)>.41)continue;
    if(o.type==='coin'){o.done=true;coins+=bonus>0?2:1;streak++;a.play(710+(streak%6)*49);sparkle(dust,project(o.lane*130,0)[0],bottom-37,'#ffd16a',4);}
    else if(o.type==='double'){o.done=true;bonus=8;a.play(925,.22,'triangle');}
    else if(o.type==='wall'||(o.type==='jump'&&altitude<37)||(o.type==='slide'&&(slide<=0||altitude>16))){sparkle(dust,project(display*130,0)[0],bottom-28,'#ff957d',18);a.finish(o.type==='slide'?'Un obstacle en hauteur':o.type==='jump'?'Saut trop tardif':'Voie barrée');return;}
    else o.done=true;
   }
   things=things.filter(o=>o.z>-145&&!o.done);
   this.score=Math.floor(walk/19)+coins*16;
   a.setStatus((ruin?'RUINES':'DISTRICT')+' · '+coins+' pièces'+(bonus>0?' · ×2 '+Math.ceil(bonus)+' s':''));
  },
  draw(c,t,dt){
   scenery(c);
   for(const o of [...things].sort((a,b)=>b.z-a.z))obstacle(c,o,t);
   const [x,y]=project(display*130,0);c.save();c.fillStyle='#35304a78';c.beginPath();c.ellipse(x,y-2,20-altitude*.04,6-altitude*.019,0,0,Math.PI*2);c.fill();c.restore();avatar(c,x,y,t);
   if(!ruin&&pace>500){const alpha=clamp((pace-500)/220,0,1);c.globalAlpha=.5*alpha;
    for(let i=0;i<8;i++){const s=i%2===0?-1:1, k=(i*779+walk*7)%180;line(c,W/2+s*(245+k*.55),H-8-k,W/2+s*(270+k*.66),H-2-k,'#fff2d6',1+i%3);}
    c.globalAlpha=1;
   }
   particles(c,dust,dt);
  }
 };
}
