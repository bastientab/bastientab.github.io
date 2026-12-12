export const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const random=(lo,hi)=>lo+(hi-lo)*Math.random();
export function rectangle(c,x,y,w,h,fill,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();}
export function circle(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();}
export function ellipse(c,x,y,rx,ry,fill,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);c.fillStyle=fill;c.fill();}
export function shape(c,pts,fill,stroke,width=2){ c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke();}}
export function line(c,x,y,X,Y,stroke,width=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
export function words(c,t,x,y,size,color='#fffae5',align='left',face='system-ui'){c.font='700 '+size+'px '+face;c.fillStyle=color;c.textAlign=align;c.fillText(t,x,y);}
export function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
export function gradient(c,x,y,X,Y,colors){const g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
export function dust(c,x,y,n,color,p){for(let i=0;i<n;i++)p.push({x,y,vx:random(-90,90),vy:random(-120,25),life:random(.28,.65),color,r:random(1.6,4.5)});}
export function dustDraw(c,p,dt){for(let i=p.length-1;i>=0;i--){const a=p[i];a.life-=dt;if(a.life<=0){p.splice(i,1);continue;}a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=95*dt;c.globalAlpha=clamp(a.life*3,0,1);circle(c,a.x,a.y,a.r,a.color);}c.globalAlpha=1;}
