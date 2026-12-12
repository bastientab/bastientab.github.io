import {rectangle,circle,ellipse,shape,line,words,gradient,glow,clamp,dust,dustDraw} from './lib.js';
const HOME={x:148,y:323},FLOOR=433;
const chapters=[
 {title:'Le premier silo',shots:4,targets:[[595,395]],walls:[[553,391,15,84],[638,391,15,84],[596,344,104,14]]},
 {title:'Deux cachettes',shots:5,targets:[[563,394],[689,394]],walls:[[529,391,15,83],[598,391,15,83],[564,344,90,13],[654,392,15,80],[724,392,15,80],[689,347,87,13]]},
 {title:'Le grand échafaudage',shots:5,targets:[[578,399],[677,315]],walls:[[540,393,14,78],[617,393,14,78],[577,348,104,13],[650,380,14,104],[705,380,14,104],[677,321,76,13],[677,273,98,13]]},
 {title:'La poudrière',shots:4,targets:[[559,406],[667,401],[705,313]],walls:[[519,398,16,70],[598,397,15,72],[561,357,104,13],[638,379,17,108],[737,369,14,128],[690,325,129,14]],barrels:[[608,407]]},
 {title:'Le pont branlant',shots:5,targets:[[528,373],[617,401],[714,367]],walls:[[490,390,14,86],[571,390,14,86],[530,345,106,14],[680,389,14,88],[744,389,14,88],[712,339,98,14],[622,309,212,15]],barrels:[[551,396],[695,402]]},
 {title:'L’ultime cachette',shots:6,targets:[[525,396],[621,340],[706,395]],walls:[[483,394,14,78],[568,394,14,78],[525,348,101,14],[588,386,14,94],[656,386,14,94],[622,333,92,14],[674,392,14,82],[739,392,14,82],[705,343,91,15],[621,281,170,15]],barrels:[[630,404],[719,405]]}
];
function bird(c,x,y,action=false){
 ellipse(c,x,y,17,15,'#963d3a');ellipse(c,x,y-1,15,13,gradient(c,x,y-14,x,y+12,action?['#ffaf58','#ec5549']:['#fb796c','#bd4e4c']));shape(c,[[x-11,y-6],[x-24,y-13],[x-19,y+1],[x-25,y+9],[x-11,y+5]],'#984541');
 ellipse(c,x-2,y+5,9,7,'#f5b27a');shape(c,[[x+9,y-3],[x+22,y+1],[x+10,y+6]],'#f7d47c');circle(c,x+6,y-5,4,'#fcf0c4');circle(c,x+7,y-5,2,'#453d39');line(c,x+1,y-11,x+10,y-9,'#744140',2);
}
function bandit(c,t){
 const {x,y}=t;circle(c,x,y,17,'#4a7842');circle(c,x-11,y-12,7,'#4a7842');circle(c,x+11,y-12,7,'#4a7842');circle(c,x,y,15,'#98c568');ellipse(c,x,y+4,10,7,'#76ab53');circle(c,x-3,y+4,1.8,'#445348');circle(c,x+3,y+4,1.8,'#445348');circle(c,x-6,y-5,4.4,'#f3edc8');circle(c,x+6,y-5,4.4,'#f3edc8');circle(c,x-5,y-5,2,'#384144');circle(c,x+5,y-5,2,'#384144');
}
export const birds={title:'Plumes et fracas',tag:'04 / PRÉCISION',description:'Un lance-pierre, une réserve de plumes, six fortins.',how:'Tire la plume en arrière puis relâche. Détruis les cachettes en six niveaux, sans gaspiller les tirs. Une onde de choc par tir. Au clavier : flèches pour viser, Entrée ou Espace pour lancer puis déclencher l’onde.',
make({ctx:c,tone,end,info,button}){
 let stage=0,score=0,stock=4,age=0,angle=-.67,power=.85,drag=false,shot=null,clear=0,burst=false,bits=[],walls=[],foes=[],barrels=[],used=0;
 function load(){
  const m=chapters[stage];stock=m.shots;shot=null;clear=0;burst=false;used=0;angle=-.66;power=.83;
  walls=m.walls.map(([x,y,w,h],i)=>({x,y,w,h,hp:h>20?2.45:2.6,vy:0,i}));foes=m.targets.map(([x,y])=>({x,y,live:true,vy:0}));barrels=(m.barrels||[]).map(([x,y])=>({x,y,live:true}));
 }
 function launcher(){return {x:HOME.x-Math.cos(angle)*(70*power),y:HOME.y-Math.sin(angle)*(70*power)};}
 function fire(){
  if(shot||!stock||clear>0||power<.13)return;
  stock--;used++;burst=false;const from=launcher(),v=510+260*power;shot={...from,vx:Math.cos(angle)*v,vy:Math.sin(angle)*v,time:0,hits:new Set()};tone(221,.21);
 }
 function touch(p){const dx=HOME.x-p.x,dy=HOME.y-p.y;angle=clamp(Math.atan2(dy,Math.max(14,dx)),-1.23,.20);power=clamp(Math.hypot(dx,dy)/70,.06,1);}
 function explode(x,y,kind){
  const rr=kind==='barrel'?126:75;dust(c,x,y,24,kind==='barrel'?'#ffbf6f':'#e88655',bits);tone(kind==='barrel'?132:180,.28);
  for(const z of foes)if(z.live&&Math.hypot(z.x-x,z.y-y)<rr){z.live=false;score+=550;dust(c,z.x,z.y,13,'#c7cd82',bits);}
  for(const w of walls)if(w.hp>0&&Math.hypot(w.x-x,w.y-y)<rr){w.hp-=Math.hypot(w.x-x,w.y-y)<rr*.66?4:1.75;if(w.hp<=0){score+=95;dust(c,w.x,w.y,10,'#c39061',bits);}}
  for(const a of barrels)if(a.live&&Math.hypot(a.x-x,a.y-y)<rr){a.live=false;explode(a.x,a.y,'barrel');}
 }
 function skill(){if(shot&&!burst&&shot.time>.15){burst=true;explode(shot.x,shot.y,'bird');}}
 function update(dt){
  age+=dt;
  for(const w of walls){
   if(w.hp<=0||w.w<42||w.y+w.h/2>=FLOOR)continue;
   const supports=walls.filter(a=>a!==w&&a.hp>0&&a.y-a.h/2>=w.y+w.h/2-2&&Math.abs(a.x-w.x)<w.w/2+a.w/2-5);
   const surf=supports.reduce((n,a)=>Math.min(n,a.y-a.h/2),FLOOR);
   if(w.y+w.h/2<surf-.6){w.vy+=380*dt;const shift=Math.min(surf-w.y-w.h/2,w.vy*dt);w.y+=shift;
       for(const z of foes)if(z.live&&Math.abs(z.x-w.x)<w.w/2+8&&Math.abs(z.y-w.y)<w.h/2+16&&w.vy>94){z.live=false;score+=550;dust(c,z.x,z.y,12,'#c7cd82',bits);}
   }else w.vy=0;
  }
  for(const z of foes){if(!z.live)continue;
   const supports=walls.filter(w=>w.hp>0&&w.x-w.w/2<z.x&&w.x+w.w/2>z.x&&w.y-w.h/2>=z.y+16);
   const surf=supports.reduce((n,w)=>Math.min(n,w.y-w.h/2),FLOOR);
   if(z.y+16<surf){z.vy+=340*dt;z.y=Math.min(surf-16,z.y+z.vy*dt);}else z.vy=0;
  }
  if(shot){const b=shot;b.time+=dt;b.vy+=455*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
   for(const a of barrels)if(a.live&&Math.hypot(a.x-b.x,a.y-b.y)<27){a.live=false;explode(a.x,a.y,'barrel');}
   for(const z of foes)if(z.live&&Math.hypot(z.x-b.x,z.y-b.y)<27){z.live=false;score+=550;dust(c,z.x,z.y,14,'#c7cd82',bits);b.vx*=.81;tone(530,.12);}
   for(const w of walls){if(w.hp<=0||b.hits.has(w.i)||Math.abs(b.x-w.x)>w.w/2+12||Math.abs(b.y-w.y)>w.h/2+12)continue;
    b.hits.add(w.i);const force=Math.hypot(b.vx,b.vy);w.hp-=force>380?3.5:force>215?2:.9;
    if(w.hp<=0){score+=95;dust(c,w.x,w.y,14,'#c39061',bits);b.vx*=.81;b.vy*=.83;}else{const dx=Math.abs(b.x-w.x)-w.w/2,dy=Math.abs(b.y-w.y)-w.h/2;if(dx>dy){b.vx*=-.33;b.vy*=.58;}else{b.vy*=-.39;b.vx*=.64;}}
    tone(137,.078);
   }
   if(b.y>FLOOR-13){b.y=FLOOR-13;b.vy=-Math.abs(b.vy)*.38;b.vx*=.62;}
   if(b.x>838||b.x<22||b.time>3.1||(b.y>FLOOR-20&&Math.hypot(b.vx,b.vy)<66))shot=null;
  }
  if(foes.every(z=>!z.live)){
    clear+=dt;if(clear>1.8){score+=stock*140+200;if(stage===chapters.length-1){end(score,'Les six fortins sont tombés','VICTOIRE');return;}stage++;load();}
  }else if(!shot&&!stock){end(score,'À court de plumes');return;}
  info('Fortin '+(stage+1)+'/'+chapters.length+' · '+stock+' plumes en réserve · '+score+' pts');
 }
 function draw(dt){
  c.fillStyle=gradient(c,0,0,0,520,['#77bfd7','#a1d9e3','#e8e3b2']);c.fillRect(0,0,800,500);
  glow(c,591,116,143,'#fff0ae86');circle(c,591,116,58,'#faeab5');
  for(let i=0;i<4;i++){const w=120+i*13,x=90+i*194,y=182+(i*32)%56;ellipse(c,x,y,w,8,'#eff8e6ab');}
  shape(c,[[0,328],[143,233],[236,298],[334,210],[441,307],[568,239],[674,281],[800,248],[800,500],[0,500]],'#83b194');
  shape(c,[[0,377],[133,336],[228,374],[340,310],[421,343],[481,320],[605,361],[695,299],[800,347],[800,500],[0,500]],'#73a86f');
  rectangle(c,0,FLOOR,800,500-FLOOR,'#957452');rectangle(c,0,FLOOR,800,9,'#82ab53');
  for(let i=0;i<71;i++){const x=(i*93+31)%803,y=441+(i*29+19)%57;line(c,x,y,x+10+(i%6),y+(i%3),i%2?'#8b654f':'#544b43',1.5);}
  for(const w of walls){if(w.hp<=0)continue;const x=w.x-w.w/2,y=w.y-w.h/2;
   rectangle(c,x,y,w.w,w.h,'#4e4541',2);rectangle(c,x+2,y+1,w.w-4,w.h-4,w.h>20?'#af805e':'#c39264',2);
   if(w.w>25){line(c,x+8,y+w.h*.55,x+w.w-8,y+w.h*.44,'#895f49',2);}else{line(c,x+w.w*.36,y+4,x+w.w*.64,y+w.h-4,'#8b644e',1.6);}
   if(w.hp<2){line(c,x+1,y+4,x+w.w*.5,y+w.h*.59,'#5e4d44',2);line(c,x+w.w*.5,y+w.h*.59,x+w.w-1,y+w.h-1,'#5e4d44',2);}
  }
  for(const z of foes)if(z.live)bandit(c,z);
  for(const a of barrels)if(a.live){rectangle(c,a.x-13,a.y-15,26,29,'#996454',4);line(c,a.x-13,a.y-7,a.x+13,a.y-7,'#714b48',3);line(c,a.x-13,a.y+7,a.x+13,a.y+7,'#714b48',3);words(c,'!',a.x,a.y+6,16,'#f9d79c','center');}
  line(c,148,427,148,340,'#5a3e45',15);line(c,148,360,122,321,'#6f4647',10);line(c,148,360,171,321,'#6f4647',10);
  if(!shot&&stock&&clear===0){const a=launcher(),v=510+260*power;
   for(let i=1;i<15;i++){const dt=i*.073,x=a.x+Math.cos(angle)*v*dt,y=a.y+Math.sin(angle)*v*dt+.5*455*dt*dt;if(y>FLOOR||x>800)break;circle(c,x,y,3.8-i*.11,'#fffae5ba');}
   line(c,122,321,a.x,a.y,'#73504e',3);line(c,a.x,a.y,171,321,'#73504e',3);bird(c,a.x,a.y);
  }
  if(shot)bird(c,shot.x,shot.y,burst);for(let n=0;n<stock;n++){bird(c,26+n*25,451);}
  dustDraw(c,bits,dt);
  words(c,'FORTIN '+(stage+1)+' / '+chapters.length,22,32,14,'#533f42');words(c,chapters[stage].title,22,65,27,'#563e40','left','Georgia');words(c,score.toLocaleString('fr')+' pts',775,39,23,'#573e42','right');
  if(clear>0){rectangle(c,222,107,355,74,'#513e3ce0',6);words(c,'Fortin pris !',400,153,29,'#ffdf95','center','Georgia');}
 }
 load();
 button('Viser plus haut',()=>{angle=clamp(angle-.075,-1.23,.20);});button('Viser plus bas',()=>{angle=clamp(angle+.075,-1.23,.20);});
 button('Moins fort',()=>{power=clamp(power-.085,.15,1);});button('Plus fort',()=>{power=clamp(power+.085,.15,1);});
 button('Lancer',()=>fire());button('Onde de choc',()=>skill());
 return{update,draw,down(p){if(shot){skill();return;}const pos=launcher();if(Math.hypot(pos.x-p.x,pos.y-p.y)<86||Math.hypot(HOME.x-p.x,HOME.y-p.y)<75){drag=true;touch(p);}},move(p){if(drag)touch(p);},up(p){if(drag){touch(p);drag=false;fire();}},cancel(){drag=false;},key(k){if(k===' '||k==='enter'){if(shot)skill();else fire();}else if(k==='arrowup')angle=clamp(angle-.075,-1.23,.20);else if(k==='arrowdown')angle=clamp(angle+.075,-1.23,.20);else if(k==='arrowleft')power=clamp(power-.085,.15,1);else if(k==='arrowright')power=clamp(power+.085,.15,1);}};
}};
