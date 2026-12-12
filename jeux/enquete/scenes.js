const palette={
 amber:['#454736','#2c3229','#704d32','#2b1c15','#ffc379','#233030'],
 blue:['#284151','#162c36','#3e5150','#19282d','#b2d8d8','#20292e'],
 green:['#374943','#222c2d','#535742','#262c24','#ccda9b','#23332e']
};
const rect=(x,y,w,h,fill,rest='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${rest}/>`;
const poly=(points,fill,rest='')=>`<polygon points="${points}" fill="${fill}" ${rest}/>`;
const path=(d,stroke='#152024',width=1,rest='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="none" ${rest}/>`;
const nums=['1','2','3','4','5','6'];
const safe=s=>s.replace(/[&"<>]/g,c=>({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]));
function windowArt(x,y,w,h,accent,scene){
 let lights='';
 for(let i=0;i<13;i++){const dx=(i*19+5)%w,dy=(i*13+3)%h;
 lights+=rect(x+dx,y+h*.32+(dy%(h*.62)),4,3,i%4===0?'#d18c56':'#a0bfb4','opacity=".46"');}
 const winW=w/2;
 return `<g>${rect(x-9,y-9,w+18,h+18,'#232723','stroke="#87806a" stroke-width="2"')}${rect(x,y,w,h,'url(#glass)')}
 <g opacity=".65">${poly(`${x},${y+h} ${x},${y+h*.64} ${x+w*.15},${y+h*.64} ${x+w*.15},${y+h*.46} ${x+w*.32},${y+h*.46} ${x+w*.32},${y+h*.75} ${x+w*.48},${y+h*.75} ${x+w*.48},${y+h*.55} ${x+w*.75},${y+h*.55} ${x+w*.75},${y+h*.34} ${x+w*.9},${y+h*.34} ${x+w*.9},${y+h*.64} ${x+w},${y+h*.64} ${x+w},${y+h}`,'#1c2a30')}</g>
 ${lights}${path(`M${x+winW},${y}v${h}M${x},${y+h*.5}h${w}`,'#253033',6)}
 ${path(`M${x+12},${y+15}l16 30m12 -29 25 46m42 -36 14 26`,accent,2,'opacity=".2"')}
 ${rect(x-13,y+h+3,w+26,7,'#52514a')}${rect(x-13,y+h+10,w+26,2,'#262826')}
 </g>`;
}
function shelf(x,y,w,h,p){
 let books='';
 for(let j=0;j<3;j++){
  const sy=y+(h/3)*(j+1)-9;
  for(let i=0;i<11;i++){const ht=17+(i*19+j*11)%22;books+=rect(x+10+i*((w-20)/11),sy-ht,(w-27)/11,ht,[p[2],'#525f56','#866951','#46535a','#6c574e'][((i+2*j)*3)%5],'stroke="#252b28" stroke-width=".6"');}
  books+=rect(x+5,sy,w-10,5,'#78614a');
 }
 return `<g>${rect(x,y,w,h,'#252923','stroke="#927b59" stroke-width="2"')}${books}${rect(x-3,y-3,w+6,5,'#776047')}${rect(x+3,y,4,h,'#564c3e')}${rect(x+w-7,y,4,h,'#564c3e')}</g>`;
}
function desk(x,y,w,h,f){
 const d=19;
 return `<g>
 ${poly(`${x-13},${y+h+d+2} ${x+w-5},${y+h+d+2} ${x+w+67},${y+h+5} ${x+80},${y+h+5}`,'#101715','opacity=".45"')}
 ${rect(x+4,y+h-14,11,30,'#211d1a')}${rect(x+w-16,y+h-14,11,30,'#211d1a')}
 ${poly(`${x+w},${y} ${x+w+34},${y-d} ${x+w+34},${y+h-d} ${x+w},${y+h}`,'#312e28')}
 ${rect(x,y,w,h,f)}${rect(x+6,y+9,w-12,h-20,'none','stroke="#332c25" stroke-width="2"')}
 ${poly(`${x},${y} ${x+34},${y-d} ${x+w+34},${y-d} ${x+w},${y}`,'#817056','stroke="#ad936b" stroke-width="1.5"')}
 ${path(`M${x+10},${y-4}H${x+w-3}`,'#a78d65',1,'opacity=".65"')}
 ${rect(x+w*.58,y+15,w*.34,14,'none','stroke="#342e25" stroke-width="1"')}${rect(x+w*.72,y+20,w*.052,4,'#a38c64')}
 </g>`;
}
function lamp(x,y,accent){
 return `<g>${path(`M${x},${y}h35m-16 0v-43q0-18 17-22`,'#261e18',4)}${poly(`${x+28},${y-67} ${x+44},${y-68} ${x+54},${y-51} ${x+20},${y-51}`,'#705a43','stroke="#8c7358" stroke-width="1.5"')}${path(`M${x+23},${y-50}h28`,accent,3)}</g>`;
}
function prop(s,p,i){
 const {x,y,kind}=s;const ac=p[4];
 if(kind==='door')return `<g>${rect(x-44,y-126,90,137,'#252b2b','stroke="#83765b" stroke-width="3"')}${rect(x-36,y-118,74,128,'#423d32','stroke="#282923" stroke-width="3"')}${rect(x-28,y-107,57,51,'#343c37','stroke="#8a7961"')}${rect(x-28,y-48,57,45,'none','stroke="#665443" stroke-width="2"')}${rect(x+17,y-47,5,13,'#c7a978')}${path(`M${x-40},${y+11}h88`,'#151c1d',4)}</g>`;
 if(kind==='person'){
 const coat=['#a17760','#678c82','#786a8d','#506f85'][i%4];
 return `<g>${person(x,y-8,coat,false)}</g>`;
 }
 if(kind==='case')return `<g transform="translate(${x-23} ${y-12}) rotate(-8)">
 ${rect(0,0,45,20,'#332b22','rx="6" stroke="#a58863" stroke-width="1.7"')}${rect(1,13,44,7,'#231d18','rx="5"')}
 <path d="M17 0 V-3 H29 V0 M12 7V14M33 7V14" fill="none" stroke="#d7b87b" stroke-width="1.5"/></g>`;
 if(kind==='map')return `<g transform="translate(${x-25} ${y-25}) rotate(-3)">${rect(0,0,53,35,'#c5b88b','stroke="#403e31" stroke-width="1.7"')}<path d="M5 8h13l5 8 8-7 12 3 3 11-11 5-10-4-11 5-8-7z" fill="#849784" stroke="#475f59"/><path d="M7 18h16l6 7 11 1" fill="none" stroke="#96584a" stroke-dasharray="2 2"/></g>`;
 if(kind==='photo')return `<g transform="translate(${x-22} ${y-26}) rotate(-5)">${rect(-4,-4,52,43,'#5d482f','stroke="#b59566" stroke-width="1.7"')}${rect(0,0,44,34,'#d0bb92')}${rect(3,3,38,25,'#83785e')}<path d="M3 28 14 12 21 21 29 10 41 28Z" fill="#464f43"/><circle cx="31" cy="8" r="3" fill="${ac}"/></g>`;
 return `<g transform="translate(${x-24} ${y-15}) rotate(-7)">${rect(3,4,43,23,'#302b23','rx="2"')}${rect(0,0,43,23,kind==='notebook'?'#ad936b':'#dbccaa','rx="2" stroke="#654c32"')}${path('M6 4v14m6 -14h24m-23 5h23m-23 4h18m-18 4h22','#71624b',1)}</g>`;
}
function person(x,y,coat='#758b93',player=false){
 return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="26" ry="7" fill="#111715" opacity=".66"/>
 <path d="M-11 -29l-4 26h8l6-20 5 20h8l-1-26" fill="#292b28" stroke="#171c1a" stroke-width="1.7"/><path d="M-18 -48q3-13 18-13 17 0 18 13l-6 28-24 0z" fill="${coat}" stroke="#273035" stroke-width="1.8"/>
 <path d="M-16 -46l-6 15 6 3m33 -17 5 16-6 2 M0 -54l1 32" stroke="#283334" stroke-width="2" fill="none"/><path d="M-17 -5h11v5h-13zM6 -5h11l1 5H6z" fill="#1e1e1c"/>
 <path d="M-10 -66q-1-11 10-12 11 0 11 12l-2 6-7 5-9-5z" fill="#ba916e" stroke="#654b39" stroke-width="1.3"/><path d="M-12 -69q0-11 12-11 11 0 12 11l-9-1-7-3-7 4" fill="#352c26"/>
 ${player?`<path d="M-16 -72h31m-24-1 3-10h13l4 10" stroke="#bfa583" fill="#4a514f" stroke-width="2"/><path d="M-4 -87h8l-4 5z" fill="#f3bd71"/>`:''}</g>`;
}
function themeFor(r){
 if(r.theme)return r.theme;
 const names=r.label.toLowerCase();
 for(const [code,re] of [
  ['greenhouse',/serre|jardin|pépinière|verger/],['gallery',/galerie|exposition|vitrine/],
  ['stage',/scène|théâtre|danse|loges|concert/],['studio',/studio|radio|montage|ondes/],
  ['workshop',/atelier|restauration|reprographie|imprim|reliure|moulin/],['archives',/archive|regist|lecture|inventaire/],
  ['warehouse',/réserve|dépôt|stock|passerelle|accès|quai/],['lounge',/foyer|café|salon|association/]
 ])if(re.test(names))return code;
 return 'office';
}
function themed(r,p){
 const [wall,shade,floor,deep,acc,middle]=p;
 switch(themeFor(r)){
  case 'greenhouse':
   return `<g opacity=".86"><path d="M56 42L650 29v241L56 362Z" fill="#435952" stroke="#799386" stroke-width="2"/><path d="M76 45v309m102-311v297m111-300v284m108-286v272m120-275v256m114-256v238M61 133 652 83M60 221 652 165" stroke="#273d37" stroke-width="5"/><path d="M65 328q89-57 143-2m-71 21q31-82 56-94m373 35q38-55 79-43m-22 38q3-56 34-82" fill="none" stroke="#52684a" stroke-width="13"/><path d="M67 328q51-37 63-28m445-33q35-40 70-35" stroke="#80975c" fill="none" stroke-width="8"/></g>`;
  case 'gallery':
   return `<g opacity=".9"><path d="M106 68h654" stroke="#aa9a81" stroke-width="3"/>${[177,282,710].map((x,i)=>`<g transform="translate(${x} 108)"><path d="M0-38v27" stroke="#999782"/><rect x="-32" y="-11" width="64" height="73" fill="#292827" stroke="#af9270" stroke-width="4"/><path d="M-25 55 5 1 24 55" stroke="${i===1?'#8f5c53':'#728e8b'}" fill="none" stroke-width="10"/><rect x="34" y="46" width="15" height="7" fill="#bbbaaa"/></g>`).join('')}</g>`;
  case 'stage':
   return `<g opacity=".92"><path d="M0 26h211q-25 91-120 128L0 294Z M900 41 730 28q25 133 110 142l60 102Z" fill="#58343c" stroke="#824f57" stroke-width="2"/><path d="M43 40q-6 129-42 183m79-185q-5 91-65 149m100-145q-17 73-43 104m805-89q1 146 23 164m-52-172q19 83 56 119m-110-117q16 67 34 85" fill="none" stroke="#b37b7d" stroke-width="2" opacity=".55"/></g>`;
  case 'studio':
   return `<g transform="translate(742 139)" opacity=".92"><rect width="99" height="162" fill="#222b2e" stroke="#596466" stroke-width="2"/>${[0,1,2,3].map(i=>`<path d="M7 ${22+i*38}h85" stroke="#101c22" stroke-width="27"/><circle cx="21" cy="${22+i*38}" r="3" fill="${i===2?'#da865f':'#a0c09c'}"/><path d="M43 ${22+i*38}h32" stroke="#627075" stroke-width="4"/>`).join('')}</g>`;
  case 'workshop':
   return `<g transform="translate(100 128)" opacity=".88"><rect width="119" height="133" fill="#434a3c" stroke="#928667" stroke-width="2"/><path d="M11 30h97m-97 28h97m-97 28h97" stroke="#686b59" stroke-width="2" stroke-dasharray="2 7"/><path d="M24 28h25m-13-7v47m41-32 31 16-9 12-29-16m-18 17 20 24-10 9-21-26" fill="none" stroke="#a39873" stroke-width="5"/><rect x="8" y="105" width="103" height="7" fill="#74614b"/></g>`;
  case 'archives':
   return shelf(754,124,104,161,p)+`<path d="M35 116h40m-20 1v95" stroke="#bbc2a2" stroke-width="1" opacity=".4"/><text x="35" y="111" fill="#b9bca5" opacity=".6" font-family="monospace" font-size="9">COTES</text>`;
  case 'warehouse':
   return `<g transform="translate(756 310)" opacity=".91"><path d="M0 13 40 0l44 12-47 15zm7-24 35-13 37 10-37 14z" fill="#9d8162"/><path d="M0 13v44l39 14V27Zm39 14 45-15v42L39 71z" fill="#695e4c" stroke="#574837" stroke-width="2"/><path d="M7-11v20l33 12V1zm33 12 39-15V5L40 21z" fill="#7a6a55"/><path d="M40 43h15m-14 3h7" stroke="#c1aa84" stroke-width="2"/></g>`;
  case 'lounge':
   return `<g transform="translate(80 310)"><path d="M5-30q20-10 63-2 9 2 10 12v41H5z" fill="#5b4145" stroke="#8f6360" stroke-width="2"/><path d="M2 5h76v14H2zm11 14v18m50-18v18" stroke="#332b2b" stroke-width="5"/><path d="M29-28V5m25-34v34" stroke="#99716e" stroke-width="2" opacity=".66"/></g>`;
  default:return '';
 }
}
function dress(r,p){
 const [wall,shade,floor,deep,acc,middle]=p;
 const map={cabinet:'LENOIR / ENQUÊTES',reserve:'STOCK INSTRUMENTS',atelier:'LUTHERIE BESSON',scene:'MARCHÉ DU QUAI',service:'DÉPART ÉLECTRIQUE B',cafe:'CAFÉ DU QUAI',archives:'ARCHIVES MUNICIPALES',back:'ACCÈS ANNEXE',vault:'COTES S-B — 01 À 41',hall:'SALLE DU THÉÂTRE',print:'BON À TIRER',regie:'RÉGIE · CANAL 04',quai:'GARE · QUAI B',bagages:'OBJETS TROUVÉS',guichet:'CORRESPONDANCES',studio:'RADIO TRAVERSE',bande:'ARCHIVE SONORE',montage:'SALLE DE MONTAGE',inventaire:'INVENTAIRE · FONDS 43',restauration:'RÉSERVE DE RESTAURATION',loges:'LE CONSERVATOIRE'};
 const name=map[r.id]||r.label.toLocaleUpperCase('fr-FR').slice(0,31);
 const sign=`<g transform="translate(437 87)"><rect width="194" height="28" fill="${deep}" stroke="${floor}" stroke-width="1.5"/><text x="97" y="18" fill="${acc}" opacity=".72" font-size="10" font-family="monospace" text-anchor="middle" letter-spacing="2">${safe(name)}</text></g>`;
 let detail='';
 if(['quai','guichet'].includes(r.id)){
  detail=`<path d="M0 56h900v80H0z" fill="#122629" opacity=".8"/><path d="M0 78h900M0 109h900" stroke="#526765" stroke-width="2"/><rect x="70" y="72" width="167" height="38" fill="#304451" stroke="#5f7c85" stroke-width="2"/><text x="153" y="96" text-anchor="middle" fill="#e5e2bd" font-family="monospace" font-size="13">B · 06:08</text>`;
 }else if(r.id==='scene'){
  detail=`<path d="M0 37H900V123L0 110Z" fill="#192739"/><path d="M9 96Q425 154 901 85" fill="none" stroke="#53696b" stroke-width="2"/>${Array.from({length:20},(_,i)=>`<circle cx="${12+i*45}" cy="${104+Math.sin(i/19*Math.PI)*29-i*.6}" r="2.7" fill="#ffd1a0" opacity="${i%4?.64:.2}"/>`).join('')}<path d="M0 35H245L273 86H0Z" fill="#6a424e" opacity=".95"/><path d="M0 45h251M0 63h262" stroke="#b17473" opacity=".5"/>`;
 }else if(['atelier','reserve','restauration','loges'].includes(r.id)){
  detail=`<g transform="translate(544 145)" opacity=".78"><path d="M0-15v26m-3 0c-13 3-10 14-5 17-11 5-11 15-1 19 5 2 14 2 19-1 8-4 9-13-1-18 5-6 4-14-6-17" stroke="#b78953" stroke-width="2" fill="#493225"/><path d="M58-21v31m-4 0c-14 3-12 15-5 19-13 6-10 17 2 20 7 2 14 0 17-5 3-5-1-11-6-15 6-6 7-16-2-19" stroke="#b78953" stroke-width="2" fill="#493225"/></g>`;
 }else if(['regie','service','studio','montage'].includes(r.id)){
  detail=`<g transform="translate(708 275)"><rect width="75" height="99" rx="3" fill="#222e30" stroke="#6b7972" stroke-width="2"/>${Array.from({length:5},(_,i)=>`<rect x="7" y="${8+i*17}" width="61" height="12" rx="2" fill="#343938"/><circle cx="16" cy="${14+i*17}" r="2" fill="${i===1?'#dea363':'#96bd9d'}"/><path d="M24 ${14+i*17}h33" stroke="#565e57"/></g>`).join('')}</g>`;
 }else if(['vault','archives','print','bande','inventaire','bagages'].includes(r.id)){
  detail=`<g transform="translate(676 352)"><path d="M0 0l44-9 58 16-47 10z" fill="#a38b67"/><path d="M0 0l55 17v34L0 31z" fill="#665541"/><path d="M55 17l47-10v34l-47 10z" fill="#815f46"/><rect x="64" y="21" width="27" height="8" fill="#c6ad7d" opacity=".76"/></g>`;
 }else if(['hall','cafe'].includes(r.id)){
  detail=`<g transform="translate(712 350)"><path d="M0-25q18-20 36-9 20-9 25 5v38H0z" fill="#64424a" stroke="#9d6665" stroke-width="2"/><path d="M0 0h62v19H0z" fill="#50383d"/><path d="M5 18v12m48-12v12" stroke="#2b2323" stroke-width="5"/><path d="M1 9h60" stroke="#956363"/></g>`;
 }
 return detail+sign;
}
function backdrop(r,p){
 const [wall,shade,floor,deep,acc,middle]=p;
 const doors=r.props.some(s=>s.kind==='door');
 const hasMap=['scene','service','regie','back','archives'].includes(r.id);
 const desk1=r.id==='reserve'?390:290;
 const rug=['cabinet','cafe','vault','hall'].includes(r.id);
 let lines='';
 for(let y=337;y<550;y+=15){ const t=(y-337)/220;lines+=path(`M${(1-t)*93},${y}H${900-(1-t)*100}`,'#1f2723',.9,'opacity=".52"');}
 for(let i=-650;i<1550;i+=73)lines+=path(`M${450+(i-450)*.41},320L${i},560`,'#19221f',1.25,'opacity=".48"');
 return `
 <g>
 ${rect(0,0,900,536,'#183035')}
 ${poly('0,12 678,12 678,319 0,423','url(#wall)')}
 ${poly('678,12 900,60 900,423 678,319','url(#side)')}
 ${poly('0,423 678,319 900,423 900,536 0,536','url(#floor)')}
 <clipPath id="floorClip">${poly('0,423 678,319 900,423 900,536 0,536','#fff')}</clipPath><g clip-path="url(#floorClip)">${lines}</g>
 ${path('M0 421L678 317 900 421','#192824',12)}${path('M0 413L678 309 900 413',floor,2)}
 ${path('M0 97L678 39 900 88','#a79c76',1,'opacity=".21"')}
 ${path('M29 30V412M155 30V392M424 22V348M680 21V310M807 47V378','#101b1a',2,'opacity=".24"')}
 <path d="M0 50L678 20 904 64V0H0Z" fill="#172223" opacity=".8"/>
 ${hasMap ? shelf(89,131,136,157,p):windowArt(85,104,144,157,acc,r.id)}
 ${doors ? shelf(747,116,104,196,p):windowArt(739,116,109,137,acc,r.id)}
 ${rug?poly('192,413 534,351 728,426 357,506','#6b4c42','opacity=".62" stroke="#947660" stroke-width="3"'):''}
 ${rug?poly('220,415 536,360 699,426 359,491','none','opacity=".54" stroke="#c1a579" stroke-width="2" stroke-dasharray="7 5"'):''}
 ${desk(desk1,302,231,53,deep)}${desk(600,288,115,41,middle)}${lamp(desk1+158,288,acc)}
 ${path('M418 0v58','#172322',3)}${poly('385,70 398,56 439,56 453,70',deep,'stroke="#8c8065"')}${path('M387 72h65',acc,2,'opacity=".83"')}<ellipse cx="420" cy="255" rx="225" ry="230" fill="url(#halo)" opacity=".67"/>
 </g>`;
}
export function renderScene(room,chapter,found,selected){
 const p=palette[room.palette]||palette.amber;
 const [wall,shade,floor,deep,accent]=p;
 const props=room.props;
 return `<svg viewBox="0 0 900 536" aria-label="Décor interactif : ${safe(room.label)}" preserveAspectRatio="xMidYMid meet">
 <defs>
 <linearGradient id="wall" x1="0%" y1="0%" x2="95%" y2="100%"><stop stop-color="${wall}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
 <linearGradient id="side" x1="100%" y1="100%" x2="0%" y2="0%"><stop stop-color="${wall}"/><stop offset="1" stop-color="${deep}"/></linearGradient>
 <linearGradient id="floor" x1="0%" y1="100%" x2="0%" y2="0%"><stop stop-color="${deep}"/><stop offset="1" stop-color="${floor}"/></linearGradient>
 <linearGradient id="glass" x2="0%" y2="100%"><stop stop-color="#1b3444"/><stop offset="1" stop-color="#5a7375"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="${accent}" stop-opacity=".24"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig"><stop offset=".45" stop-color="#020709" stop-opacity="0"/><stop offset="1" stop-color="#020709" stop-opacity=".65"/></radialGradient>
 <pattern id="grain" width="13" height="9" patternUnits="userSpaceOnUse"><path d="M1 2h1m8 4h1m-6 2h1m5 -8h1m-7 1h1" fill="none" stroke="#f2d394" opacity=".8" stroke-width="1"/></pattern>
 </defs>
 ${backdrop(room,p)}${themed(room,p)}${dress(room,p)}
 ${props.map((s,i)=>prop(s,p,i+chapter)).join('')}
 <rect width="900" height="536" fill="url(#grain)" opacity=".065" style="pointer-events:none"/>
 <rect width="900" height="536" fill="url(#vig)" style="pointer-events:none"/>
 <path id="walkpath" d="" fill="none" stroke="#ffe0a6" stroke-width="1.5" stroke-dasharray="3 7" opacity=".42" pointer-events="none"/>
 <g class="exit" tabindex="0" role="button" aria-label="Sortie : changer de lieu" data-exit="" transform="translate(814 467)">
 <title>Sortie : changer de lieu</title><rect class="exit-hit" x="-54" y="-35" width="108" height="70" rx="8"/><rect class="exit-ring" x="-32" y="-15" width="64" height="30" rx="4"/><text y="4" text-anchor="middle" fill="#dfebe1" font-size="10" font-family="monospace" letter-spacing="1.6" pointer-events="none">SORTIE</text></g>
 <g class="marker" id="marker"><g class="walk-bob">${person(0,0,undefined,true)}</g></g>
 ${props.map((s,i)=>`<g tabindex="0" role="button" aria-label="${safe(s.label)}" class="hotspot ${found.includes(s.id)?'seen':''} ${i===selected?'selected':''}" data-index="${i}" transform="translate(${s.x+23} ${s.y-26})"><title>${safe(s.label)}</title><circle class="hit" r="55"/><path class="beam" d="M-10 15l-15 17"/><circle r="16" class="hotring"/><text class="hotnum" y="5" text-anchor="middle">${nums[i]}</text></g>`).join('')}
 <path d="M29 484v22h22m820-22v22h-22" fill="none" stroke="#eecc90" stroke-width="1.4" opacity=".64"/>
 <text x="44" y="480" fill="#f7d8a4" opacity=".8" font-family="monospace" font-size="12" letter-spacing="3">PLAN ${String(chapter+1).padStart(2,'0')}</text>
 </svg>`;
}
