import {W,H,clamp,mix,pick,rand,color,circle,poly,line,label,glow,gradient,person,coin,sparkle,particles,chip} from './lib.js';

export function runner(ruin){
 const horizon=142, bottom=425, zmax=1180;
 const scene=ruin?{sky:'#102f39',light:'#e6ab74',floor:'#846251',edge:'#e0bd88',base:'#523b44',accent:'#98dabb'}:{sky:'#152147',light:'#fdba91',floor:'#46334c',edge:'#c68c75',base:'#272537',accent:'#ffd389'};
 let lane=0,display=0,altitude=0,vy=0,slide=0,coins=0,streak=0,pace=0,walk=0,space=0,week=0,time=0,things=[],dust=[],turn=null,tilt=0,bonus=0;
 function project(x,z){const p=1-clamp(z/zmax,0,1), k=p*p;return [W/2+x*(.08+k*.92)+tilt*155*(1-k),horizon+(bottom-horizon)*k,.1+.9*k];}
 function quad(c,x,z,w,d,fill){poly(c,[project(x-w/2,z+d),project(x+w/2,z+d),project(x+w/2,z),project(x-w/2,z)],fill);}
 function slab(c,x,z,w,high,depth,style){const [A,B,C]=style, p=[project(x-w/2,z),project(x+w/2,z),project(x+w/2,z+depth),project(x-w/2,z+depth)];
  const raised=p.map(([x,y,s])=>[x,y-high*s]);
  poly(c,[p[0],p[1],raised[1],raised[0]],A);
  const i=x<0?1:0,j=x<0?2:3;poly(c,[p[i],p[j],raised[j],raised[i]],B);poly(c,raised,C);
 }
 function scenery(c){
  color(c,0,0,W,H,gradient(c,scene.sky,scene.light,250));glow(c,524,105,126,scene.light+'aa');circle(c,524,105,28,ruin?'#ffd4a2':'#ffce99');
  for(let i=0;i<5;i++){const x=((i*161-time*(6+i))%850+850)%850-70;line(c,x,64+i%3*22,x+57,64+i%3*22,'#fff0c51e',3);}
  const range=[[-40,H]];for(let i=-1;i<20;i++)range.push([i*42,126+Math.sin(i*1.86)*15+Math.cos(i*.91)*14]);range.push([W+40,H]);poly(c,range,ruin?'#415052':'#655072');
  if(!ruin)for(let i=0;i<23;i++){const x=i*33-10,w=12+(i*7%25),h=19+(i*41%62),y=horizon+10-h;color(c,x,y,w,h,'#4c3b64');for(let j=y+8;j<horizon+3;j+=13)color(c,x+3,j,3,4,i%2?'#e4ad798a':'#ee9268a0');}
  color(c,0,horizon,W,H-horizon,scene.base);
  quad(c,0,0,445,zmax,scene.floor);quad(c,-224,0,27,zmax,scene.edge);quad(c,224,0,27,zmax,scene.edge);
  for(let z=-(walk%85);z<zmax;z+=85){
   if(z<-8)continue;
   if(ruin){quad(c,0,z,418,4,'#291e2b55');for(let i=-1;i<=1;i++)quad(c,i*130+((Math.floor((z+walk)/85)%2)*33)-14,z,2,80,'#3f2a3758');}
   else for(let i=-1;i<=1;i++){quad(c,i*130,z,88,9,'#17192699');}
  }
  if(!ruin)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j+=2)quad(c,i*130+j*29,0,5,zmax,'#d7ad9a9c');
  for(let j=12;j>=0;j--){const z=125+j*94-walk%94;for(const s of [-1,1]){
   const [x,y,k]=project(s*259,z);
   if(ruin){
    slab(c,s*270,z,37,96,44,['#836354','#594851','#b38b70']);
    slab(c,s*270,z,42,16,50,['#775b55','#51404b','#b78e71']);
    if(j%2===0){glow(c,x,y-46*k,26*k,'#ec9b5470');circle(c,x,y-48*k,4*k,'#ffb875');}
    if(j%3===0)poly(c,[[x,y-100*k],[x-s*14*k,y-130*k],[x+s*7*k,y-100*k]],'#4f6960');
   }else{
    line(c,x,y,x,y-98*k,'#39405d',Math.max(1,5*k));line(c,x,y-98*k,x-s*21*k,y-100*k,'#514961',Math.max(1,4*k));glow(c,x-s*21*k,y-99*k,30*k,'#ffc39960');line(c,x-s*19*k,y-99*k,x-s*25*k,y-99*k,'#ffdbab',Math.max(1,4*k));
    const [X,Y]=project(s*318,z);color(c,X-31*k,Y-(75+(j%4)*19)*k,62*k,(75+(j%4)*19)*k,'#3f3456');for(let b=0;b<3;b++)color(c,X-21*k+b*16*k,Y-49*k,8*k,10*k,b===1?'#eed09b9a':'#a75e758d');
   }
  }}
  if(turn){const isLeft=turn.dir<0,p=project(0,turn.z);quad(c,0,turn.z,414,21,'#c7ab7c');const xx=W/2+(isLeft?-43:43);chip(c,isLeft?'← VIRE À GAUCHE':'VIRE À DROITE →',xx,Math.max(22,p[1]-30),'#342846df');}
 }
 function spawn(){
  week++;const z=zmax-30;
  if(ruin&&week%13===0&&time>11&&!turn){turn={dir:Math.random()<.5?-1:1,z,ok:false};return;}
  if(week%5===1||time<3){const k=pick([-1,0,1]);for(let i=0;i<6;i++)things.push({lane:k,z:z+i*38,type:'coin'});return;}
  let k=pick([-1,0,1]);const type=pick(['jump','slide','wall','jump','wall']);things.push({lane:k,z,type});
  const free=[-1,0,1].filter(o=>o!==k);if(time>18&&Math.random()<.65){const blocked=free.splice(Math.floor(Math.random()*free.length),1)[0];things.push({lane:blocked,z,type:pick(['jump','slide','wall'])});}
  const target=pick(free);for(let i=0;i<4;i++)things.push({lane:target,z:z+i*38,type:'coin'});
  if(week%12===0)things.push({lane:target,z:z+170,type:'double'});
 }
 return{
  score:0,init(){},
  step(dt,t,a){
   time=t;pace=clamp(332+t*7.5,332,780);walk+=pace*dt;space-=pace*dt;bonus=Math.max(0,bonus-dt);
   if(space<=0){spawn();space=clamp(320-t*.22,257,320);}
   const dx=Number(a.tap('right'))-Number(a.tap('left'));
   if(dx&&turn&&turn.z<400&&turn.z>-28&&dx===turn.dir){turn.ok=true;tilt=.9*dx;a.play(589,.11);}
   else lane=clamp(lane+dx,-1,1);
   display=mix(display,lane,Math.min(1,dt*13));tilt*=1-dt*3.1;
   if(a.tap('jump')&&altitude<=.01&&slide===0){vy=335;a.play(490,.08,'triangle');}
   if(a.tap('down')){if(altitude>0)vy=Math.min(vy,-420);slide=.72;}
   slide=Math.max(0,slide-dt);if(vy||altitude){altitude+=vy*dt;vy-=785*dt;if(altitude<0){altitude=0;vy=0;}}
   if(turn){turn.z-=pace*dt;if(turn.z<-26){if(!turn.ok){a.finish('Virage manqué');return;}things=things.filter(o=>o.z<400);turn=null;walk+=42;}}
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
   for(const o of [...things].sort((a,b)=>b.z-a.z)){
    const x=o.lane*130,z=o.z,w=ruin?76:80,[X,Y,k]=project(x,z);
    if(z>zmax||z<-44)continue;
    if(o.type==='coin'||o.type==='double'){if(o.type==='double')glow(c,X,Y-(34+Math.sin(t*7)*4)*k,30*k,'#f8bb5aa4');coin(c,X,Y-(34+Math.sin(t*7)*4)*k,(o.type==='double'?15:11)*k,t+z*.01);continue;}
    if(o.type==='wall'){
     if(ruin){slab(c,x,z,w,105,55,['#776452','#514953','#b39973']);line(c,X-20*k,Y-66*k,X+20*k,Y-43*k,'#d08f65',3*k);line(c,X-18*k,Y-39*k,X+13*k,Y-47*k,'#594751',3*k);}
     else{slab(c,x,z,w,123,128,['#b85c73','#763e63','#dfa194']);color(c,X-30*k,Y-107*k,60*k,41*k,'#353953',6*k);color(c,X-26*k,Y-99*k,23*k,26*k,'#7292a1',3*k);color(c,X+3*k,Y-99*k,23*k,26*k,'#7292a1',3*k);circle(c,X-22*k,Y-40*k,5*k,'#ffe9a8');circle(c,X+22*k,Y-40*k,5*k,'#ffe9a8');line(c,X-34*k,Y-25*k,X+34*k,Y-25*k,'#f0a179',4*k);}
    }else if(o.type==='jump'){slab(c,x,z,w,45,21,ruin?['#73866d','#496858','#a9a277']:['#de795f','#a33f5f','#ffc278']);for(let j=-2;j<=2;j++)line(c,X+(j*13-4)*k,Y-12*k,X+(j*13+2)*k,Y-32*k,ruin?'#cad28b':'#ffd093',Math.max(1,5*k));}
    else{for(const n of [-1,1])slab(c,x+n*42,z,8,105,15,['#56425a','#392a47','#9b6b70']);slab(c,x,z,w+18,100,21,ruin?['#8d794f','#65534c','#cdbb78']:['#8a6c9d','#593b70','#bf97bd']);line(c,X-36*k,Y-72*k,X+36*k,Y-72*k,'#faca82',Math.max(1,4*k));}
   }
   const [x,y]=project(display*130,0);c.save();c.fillStyle='#100d255e';c.beginPath();c.ellipse(x,y-2,19-altitude*.04,6-altitude*.019,0,0,Math.PI*2);c.fill();c.restore();person(c,x,y-altitude,1.08,t,scene.accent,1,slide>0&&altitude<15);
   particles(c,dust,dt);
  }
 };
}
