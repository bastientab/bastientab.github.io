export const W=720,H=450, PI=Math.PI, TAU=PI*2;
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), mix=(a,b,t)=>a+(b-a)*t, rand=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.floor(Math.random()*a.length)], distance=(x,y,X,Y)=>Math.hypot(x-X,y-Y);
export function color(c, x,y,w,h, fill, r=0){if(w<=0||h<=0)return;c.fillStyle=fill;if(!r){c.fillRect(x,y,w,h);return;}c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));c.fill();}
export function circle(c,x,y,r,fill){if(r<=0)return;c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}
export function poly(c,points,fill){c.fillStyle=fill;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
export function line(c,x,y,X,Y,stroke,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=stroke;c.lineWidth=width;c.lineCap='round';c.stroke();}
export function label(c,txt,x,y,size,fill='#fff',align='center',weight=700){c.font=weight+' '+size+'px system-ui, sans-serif';c.fillStyle=fill;c.textAlign=align;c.textBaseline='middle';c.fillText(txt,x,y);}
export function glow(c,x,y,r,fill){if(r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,fill);g.addColorStop(1,'#0000');circle(c,x,y,r,g);}
export function gradient(c,a,b,y=H){const g=c.createLinearGradient(0,0,0,y);g.addColorStop(0,a);g.addColorStop(1,b);return g;}
export function sparkle(arr,x,y,c,n=8){while(n--)arr.push({x,y,vx:rand(-120,120),vy:rand(-180,70),life:rand(.22,.58),c});}
export function particles(c,p,dt){for(let i=p.length-1;i>=0;i--){const a=p[i];a.life-=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=210*dt;if(a.life<=0){p.splice(i,1);continue;}c.globalAlpha=Math.min(1,3*a.life);circle(c,a.x,a.y,2.4,a.c);}c.globalAlpha=1;}
export function hit(a,b,pad=0){return a.x+pad<b.x+b.w&&a.x+a.w-pad>b.x&&a.y+pad<b.y+b.h&&a.y+a.h-pad>b.y;}
export function chip(c,t,x,y,fill='#171926b8'){const w=Math.max(40,t.length*7+18);color(c,x-w/2,y-12,w,24,fill,10);label(c,t,x,y,11,'#f1e7fa');}
export function backdrop(c,t,theme='blue'){
 const palettes={blue:['#162040','#54456b','#a7b3ff'],orange:['#3b1832','#a35858','#ffcd80'],mint:['#0d2437','#326164','#96dbc2'],purple:['#211342','#6e3c66','#f8acde']};const [a,b,accent]=palettes[theme];
 color(c,0,0,W,H,gradient(c,a,b)); glow(c,555,91,112,accent+'46');circle(c,555,91,37,accent+'7b');
 for(let i=0;i<35;i++){const x=((i*163.1-t*(9+(i%3)*3))%W+W)%W;circle(c,x,20+i*53%200,1+(i%5===0),accent+'77');}
 for(let k=0;k<2;k++){const shift=(t*(k?24:12))%100;const pts=[[-110,H]];for(let i=-1;i<10;i++)pts.push([i*100-shift,235+k*49+((i*i+17*i+51)%10)*6]);pts.push([W+100,H]);poly(c,pts,k?'#161c36aa':'#21223c77');}
}
export function person(c,x,y,s,t,body='#ffc565',direction=1,slide=false){
 c.save();c.translate(x,y);c.scale(s*direction,s);
 if(slide){color(c,-23,-10,38,12,'#233047',5);color(c,-2,-18,28,12,body,5);circle(c,22,-14,8,'#d58f6e');color(c,18,-23,14,7,'#303a5a',4);}
 else{const a=Math.sin(t*21)*8;line(c,-5,-19,-6+a,-4,'#293249',7);line(c,5,-19,7-a,-4,'#4e5473',7);line(c,-7+a,-3,-12+a,-3,'#f7efe0',4);line(c,6-a,-3,11-a,-3,'#f7efe0',4);line(c,-8,-30,-12-a/2,-19,'#cb987a',5);line(c,8,-30,12+a/2,-19,'#e1a882',5);color(c,-10,-37,20,20,body,5);color(c,-5,-36,10,14,'#5d385a',3);circle(c,0,-45,10,'#dc9d79');color(c,-10,-53,20,9,'#29223b',5);color(c,-6,-54,16,6,body,3);}
 c.restore();
}
export function coin(c,x,y,r,t){if(r<1)return;c.save();c.translate(x,y);c.scale(.28+.72*Math.abs(Math.cos(t*7)),1);circle(c,0,0,r,'#a45537');circle(c,0,-1,r*.91,'#ffc554');circle(c,0,-1,r*.66,'#ffb04e');line(c,0,-r*.4,0,r*.31,'#ffdd8d',Math.max(1,r*.2));c.restore();}
