import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {randomFrom,shuffled} from './rounds.js';
const at=filename=>new URL(filename,import.meta.url);
const args=Object.fromEntries(process.argv.slice(2).map(s=>s.split('=')));
const parse=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const stableId=(kind,prompt)=>kind+'-'+createHash('sha256').update(prompt,'utf8').digest('hex').slice(0,16);
const canonical=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}+/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const seen=new Set(), own=[], geo=[], open=[];
function add(set,kind,category,prompt,right,distractors,explanation,source,sourceLabel){
  const k=canonical(prompt);
  if(seen.has(k)||!k||!right||!explanation)return;
  const occupied=new Set([canonical(right)]),wrong=[];
  for(const opt of distractors){if(!opt)continue;const key=canonical(opt);if(!key||occupied.has(key))continue;wrong.push(opt);occupied.add(key);if(wrong.length===3)break;}
  if(wrong.length!==3)return;
  const id=stableId(kind,prompt),opts=shuffled([right,...wrong],randomFrom(id));seen.add(k);
  set.push({id,category,prompt,options:opts,answer:opts.indexOf(right),explanation,kind,...(source?{source,sourceLabel}: {})});
}
let cat;
for(const line of fs.readFileSync(at('facts.txt'),'utf8').split(/\r?\n/)){
 if(line.startsWith('[')){cat=line.slice(1,-1);continue;}
 if(!line||line.startsWith('#'))continue;
 const [prompt,right,...rest]=line.split('|');
 const [a,b,c,explanation,source]=rest;
 if(!cat||!explanation)throw Error('Malformed fact: '+line);
 add(own,'authored',cat,prompt,right,[a,b,c],explanation,source);
}
function factSet(data){
 let cat,template,reversals,source;
 for(const raw of data.split(/\r?\n/)){
  const line=raw.trim();if(!line||line.startsWith('#'))continue;
  if(line.startsWith('[')){[cat,template,reversals,source]=line.slice(1,-1).split('|');continue;}
  const [subject,answer,detail]=line.split('|');
  facts.push({cat,template,reversals,source,subject,answer,detail});
 }
}
const facts=[];
factSet(fs.readFileSync(at('associations.txt'),'utf8'));
for(const f of facts){
 const group=facts.filter(x=>x.cat===f.cat&&x.template===f.template&&x.subject!==f.subject);
 const rng=randomFrom(f.subject+f.answer);
 const reverseAnswers=group.filter(x=>x.answer===f.answer).length;
 add(own,'authored',f.cat,f.template.replace('%',f.subject),f.answer,shuffled(group.map(x=>x.answer),rng),f.detail,f.source);
 if(f.reversals&&reverseAnswers===0)add(own,'authored',f.cat,f.reversals.replace('%',f.answer),f.subject,shuffled(group.map(x=>x.subject),rng),f.detail,f.source);
}
// Chemical symbols and proton counts are intrinsic, stable facts. The list
// is independently transcribed in atomic-number order; this is not copied prose.
const elements='Hydrogène H;Hélium He;Lithium Li;Béryllium Be;Bore B;Carbone C;Azote N;Oxygène O;Fluor F;Néon Ne;Sodium Na;Magnésium Mg;Aluminium Al;Silicium Si;Phosphore P;Soufre S;Chlore Cl;Argon Ar;Potassium K;Calcium Ca;Scandium Sc;Titane Ti;Vanadium V;Chrome Cr;Manganèse Mn;Fer Fe;Cobalt Co;Nickel Ni;Cuivre Cu;Zinc Zn;Gallium Ga;Germanium Ge;Arsenic As;Sélénium Se;Brome Br;Krypton Kr;Rubidium Rb;Strontium Sr;Yttrium Y;Zirconium Zr;Niobium Nb;Molybdène Mo;Technétium Tc;Ruthénium Ru;Rhodium Rh;Palladium Pd;Argent Ag;Cadmium Cd;Indium In;Étain Sn;Antimoine Sb;Tellure Te;Iode I;Xénon Xe;Césium Cs;Baryum Ba;Lanthane La;Cérium Ce;Praséodyme Pr;Néodyme Nd;Prométhium Pm;Samarium Sm;Europium Eu;Gadolinium Gd;Terbium Tb;Dysprosium Dy;Holmium Ho;Erbium Er;Thulium Tm;Ytterbium Yb;Lutécium Lu;Hafnium Hf;Tantale Ta;Tungstène W;Rhénium Re;Osmium Os;Iridium Ir;Platine Pt;Or Au;Mercure Hg;Thallium Tl;Plomb Pb;Bismuth Bi;Polonium Po;Astate At;Radon Rn;Francium Fr;Radium Ra;Actinium Ac;Thorium Th;Protactinium Pa;Uranium U;Neptunium Np;Plutonium Pu;Américium Am;Curium Cm;Berkélium Bk;Californium Cf;Einsteinium Es;Fermium Fm;Mendélévium Md;Nobélium No;Lawrencium Lr;Rutherfordium Rf;Dubnium Db;Seaborgium Sg;Bohrium Bh;Hassium Hs;Meitnérium Mt;Darmstadtium Ds;Roentgenium Rg;Copernicium Cn;Nihonium Nh;Flérovium Fl;Moscovium Mc;Livermorium Lv;Tennesse Ts;Oganesson Og'.split(';').map((x,i)=>[...x.split(' '),i+1]);
const periodic='https://iupac.org/what-we-do/periodic-table-of-elements/';
for(const [el,sym,z] of elements){
 const rng=randomFrom(el),contrast=shuffled(elements.filter(([other,s])=>other!==el&&s[0]===sym[0]),rng).concat(shuffled(elements.filter(([other,s])=>other!==el&&s[0]!==sym[0]),rng));
 const exp=el+' a pour symbole '+sym+' et son numéro atomique est '+z+' : c’est le nombre de protons de son noyau.';
 add(own,'periodic','sciences','Quel est le symbole de cet élément chimique : '+el+' ?',sym,contrast.map(t=>t[1]),exp,periodic,'Tableau périodique IUPAC');
 add(own,'periodic','sciences','Dans le tableau périodique, quel élément correspond au symbole '+sym+' ?',el,contrast.map(t=>t[0]),exp,periodic,'Tableau périodique IUPAC');
 add(own,'periodic','sciences','Quel élément possède '+z+' proton'+(z>1?'s':'')+' dans le noyau ?',el,shuffled(elements.filter(([_,__,k])=>k!==z&&Math.abs(z-k)<=6),rng).map(t=>t[0]),exp,periodic,'Tableau périodique IUPAC');
}
const fr=x=>String(x).replace('.',',');
function math(prompt,answer,wrongs,explanation){add(own,'exercise','maths',prompt,fr(answer),wrongs.map(fr),explanation);}
for(let i=0;i<34;i++){
 const a=i+7,b=i%9+3,c=i%6+2,d=i%7+4, x=i+15,k=i%5+2;
 math('Combien font '+a+' × '+b+' + '+c+' ?',a*b+c,[(a+c)*b,a*(b+c),a*b-c,a+b+c],'On multiplie d’abord '+a+' × '+b+' = '+(a*b)+', puis on ajoute '+c+'.');
 math('Quel est le PPCM de '+(a*k)+' et '+(b*k)+' ?',lcm(a*k,b*k),[a*b*k,gcd(a*k,b*k),(a+b)*k,lcm(a*k,b*k)+k,lcm(a*k,b*k)*2],'Le PPCM est le plus petit multiple positif commun. Ici, ('+(a*k)+' × '+(b*k)+') ÷ '+gcd(a*k,b*k)+' = '+lcm(a*k,b*k)+'.');
 math('Quel est le PGCD de '+(a*k)+' et '+(b*k)+' ?',gcd(a*k,b*k),[k,a*k,b*k,gcd(a*k,b*k)+1,gcd(a*k,b*k)*2,gcd(a*k,b*k)+k],'Avec l’algorithme d’Euclide, le dernier reste non nul vaut '+gcd(a*k,b*k)+'.');
 const r=a*b+c,sol=(r-c)/b;
 math('Quelle valeur vérifie '+b+'x + '+c+' = '+r+' ?',sol,[sol-1,sol+1,r-b,r-c],'On retranche '+c+' de chaque côté, puis on divise par '+b+' : x = '+sol+'.');
 const price=(a+10)*20,pct=5*k,total=price-price*pct/100;
 math('Un prix de '+price+' € baisse de '+pct+' %. Quel est le nouveau prix en euros ?',total,[price-price*pct/1000,price+pct,price-pct,price*pct/100,price],'La réduction est '+price+' × '+pct+' ÷ 100 = '+fr(price*pct/100)+' €. Le prix final est '+fr(total)+' €.');
 const length=a+13,speed=length*60/(b+2), duration=b+2;
 math('Tu marches à '+fr(length/10)+' km/h pendant '+(duration*6)+' min. Combien de mètres parcours-tu ?',length*duration*10,[length*duration,Math.round(speed),length*duration*100,(length+duration)*10],'Le temps vaut '+fr(duration/10)+' h. On multiplie vitesse et durée, puis on convertit le résultat en mètres.');
 math('Un rectangle mesure '+a+' cm sur '+b+' cm. Quel est son périmètre en cm ?',2*(a+b),[a*b,a+b,2*a+b,2*(a-b),2*(a+b)+2],'Le rectangle a deux longueurs et deux largeurs : 2 × ('+a+' + '+b+') = '+(2*(a+b))+'.');
 math('Un parallélépipède rectangle mesure '+a+' cm, '+b+' cm et '+c+' cm. Quel est son volume en cm³ ?',a*b*c,[a*b,c*(a+b),2*(a+b+c),a*b*c+a],'Le volume se calcule en multipliant longueur, largeur et hauteur : '+a+' × '+b+' × '+c+'.');
 math('Quelle est l’aire, en cm², d’un triangle de base '+(2*a)+' cm et de hauteur '+b+' cm ?',a*b,[2*a*b,(2*a+b)/2,2*(a+b),a*b+b],'L’aire d’un triangle vaut base × hauteur ÷ 2 : '+(2*a)+' × '+b+' ÷ 2.');
 const [l,h,p]=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]][i%5];
 math('Un triangle rectangle a pour petits côtés '+l*k+' cm et '+h*k+' cm. Quelle est la longueur de l’hypoténuse ?',p*k+' cm',[(l+h)*k+' cm',p*k+1+' cm',p*k-1+' cm',(h-l)*k+' cm'],'Par Pythagore, √(('+l*k+')² + ('+h*k+')²) = '+p*k+' cm.');
 math('Combien de secondes y a-t-il dans '+a+' minutes et '+(c+d)+' secondes ?',60*a+c+d,[a+c+d,60*(a+c+d),100*a+c+d,60*a],'Chaque minute compte 60 secondes : 60 × '+a+' + '+(c+d)+'.');
 const aa=2*d+1;
 math('Quelle est la moyenne des nombres '+a+', '+(a+aa)+' et '+(a+2*aa)+' ?',a+aa,[a,a+2*aa,a+3*aa,aa],'Les trois valeurs sont également espacées. Leur moyenne vaut la valeur du milieu : '+(a+aa)+'.');
 const seq=[a,a+1,a+b,a+b+1,a+b+d];
 math('Quelle est la médiane de cette série : '+shuffled(seq,randomFrom('med'+a)).join(', ')+' ?',seq[2],[seq[0],seq[1],seq[3],seq[4]],'Une fois les valeurs triées, la médiane est la troisième valeur sur cinq : '+seq[2]+'.');
 math('Quel nombre est écrit '+x.toString(2)+' en binaire ?',x,[x+1,x-1,2*x,x+3],'De droite à gauche, les chiffres ont pour poids 1, 2, 4, 8, etc. La somme des poids associés aux 1 donne '+x+'.');
 const next=a+4*d;
 math('Quel est le prochain terme de la suite '+[a,a+d,a+2*d,a+3*d].join(', ')+'… si on ajoute toujours le même nombre ?',next,[next+1,next-1,next+d,2*next],'L’écart entre deux termes successifs vaut '+d+'. On ajoute donc '+d+' à '+(a+3*d)+'.');
 math('Quel est le reste de la division euclidienne de '+(x*b+c)+' par '+b+' ?',c%b,[(c+1)%b,(c+2)%b,(c+3)%b,(c+4)%b,b,b+1],'On retire le plus grand multiple de '+b+' inférieur ou égal au dividende : le reste est '+(c%b)+'.');
 const s=(a+1)*b;
 math('Un stock contient '+s+' objets. On en prélève exactement 1/'+b+'. Combien en prend-on ?',a+1,[s-b,a+2,a,s/(b+1)],'Prendre 1/'+b+' revient à diviser le total par '+b+' : '+s+' ÷ '+b+'.');
 const z=a+d;
 math('Tu gagnes si une boule parmi '+z+' est rouge. Il y en a '+d+' rouges et les autres sont bleues. Quelle est la probabilité de gagner ?',d+'/'+z,[a+'/'+z,d+'/'+a,z+'/'+d,(d+1)+'/'+z],'Tous les tirages sont équiprobables : '+d+' cas favorables pour '+z+' possibilités.');
 math('Quel résultat donne ('+a+' − '+b+') × '+d+' ?', (a-b)*d,[a-b*d,(a+b)*d,a*d+b,a-b+d],'On calcule d’abord la soustraction dans les parenthèses, puis on multiplie par '+d+'.');
 const cm=a*100+b;
 math('Combien de mètres représentent '+cm+' cm ?',cm/100,[cm/10,cm*100,cm/1000],'Un mètre vaut 100 centimètres. On divise '+cm+' par 100.');
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function lcm(a,b){return a*b/gcd(a,b);}
if(args.countries){
 const source='https://github.com/mledoze/countries',label='Données mledoze/countries · ODbL 1.0';
 const regionNames={'Northern Europe':'Europe du Nord','Western Europe':'Europe de l’Ouest','Southern Europe':'Europe du Sud','Eastern Europe':'Europe de l’Est','Central Europe':'Europe centrale','Northern America':'Amérique du Nord','Central America':'Amérique centrale','South America':'Amérique du Sud','Caribbean':'Caraïbes','Western Africa':'Afrique de l’Ouest','Eastern Africa':'Afrique de l’Est','Middle Africa':'Afrique centrale','Northern Africa':'Afrique du Nord','Southern Africa':'Afrique australe','Central Asia':'Asie centrale','Eastern Asia':'Asie de l’Est','Southern Asia':'Asie du Sud','South-Eastern Asia':'Asie du Sud-Est','Western Asia':'Asie occidentale','Australia and New Zealand':'Australie et Nouvelle-Zélande','Melanesia':'Mélanésie','Micronesia':'Micronésie','Polynesia':'Polynésie'};
 const ordinary=Object.keys(regionNames);
 const dNames=new Intl.DisplayNames('fr',{type:'region'});
 const block=new Set(['ISR','PSE','KOS','ESH','TWN','RUS','TUR','KAZ','CYP','GEO','AZE','ARM']);
 const data=parse(args.countries).filter(r=>r.independent===true&&!block.has(r.cca3)); const byCode=new Map(data.map(r=>[r.cca3,r]));
 const name=r=>r.translations?.fra?.common||dNames.of(r.cca2);
 const renames={Rome:'Rome','Vienna':'Vienne','Athens':'Athènes','Copenhagen':'Copenhague','Lisbon':'Lisbonne','Prague':'Prague','Warsaw':'Varsovie','Cairo':'Le Caire','Beijing':'Pékin','New Delhi':'New Delhi','Havana':'La Havane','Mexico City':'Mexico','Brasília':'Brasília','Brussels':'Bruxelles','Luxembourg':'Luxembourg','Tokyo':'Tokyo','Algiers':'Alger','Tunis':'Tunis','Seoul':'Séoul','Tirana':'Tirana','Mogadishu':'Mogadiscio','Damascus':'Damas','Amman':'Amman','Jerusalem':'Jérusalem','Nicosia':'Nicosie','Moscow':'Moscou','Kyiv':'Kyiv','Dublin':'Dublin','Helsinki':'Helsinki','London':'Londres','The Valley':'The Valley','Honiara':'Honiara','Saint John’s':'Saint John’s','Yamoussoukro':'Yamoussoukro','Bucharest':'Bucarest','Canberra':'Canberra','Riyadh':'Riyad','Abu Dhabi':'Abou Dabi','Kuwait City':'Koweït','Phnom Penh':'Phnom Penh','Sofia':'Sofia','Belgrade':'Belgrade','Andorra la Vella':'Andorre-la-Vieille','Czechia':'Tchéquie','Stockholm':'Stockholm','Dushanbe':'Douchanbé','Tashkent':'Tachkent','Ashgabat':'Achgabat','Beirut':'Beyrouth','Baghdad':'Bagdad','Tehran':'Téhéran','Pristina':'Pristina','Manila':'Manille','Cotonou':'Cotonou','San José':'San José','Santo Domingo':'Saint-Domingue','Port-au-Prince':'Port-au-Prince','Praia':'Praia','São Tomé':'São Tomé','Addis Ababa':'Addis-Abeba','Khartoum':'Khartoum','Djibouti':'Djibouti','Cape Town':'Le Cap','Buenos Aires':'Buenos Aires','Bern':'Berne','Port Louis':'Port-Louis','Nouakchott':'Nouakchott','Porto-Novo':'Porto-Novo','Ulan Bator':'Oulan-Bator','Ulaanbaatar':'Oulan-Bator','Kathmandu':'Katmandou','Colombo':'Colombo','Vatican City':'Cité du Vatican'};
 const capital=r=>r.capital?.length===1?(renames[r.capital[0]]??r.capital[0]):null;
 const region=r=>regionNames[r.subregion];
 const noCapital=new Set(['IDN','BOL','ZAF','LKA','SWZ','NLD','GUY','NRU','SMR','SGP','VAT','MCO','BTN','GNQ']);
 const noBorders=new Set(['SDN','SSD','SOM','ETH','ERI','MAR','DZA','MRT','MLI','NER','TCD','LBR','SLE','GIN','GNB','SEN','ESP','FRA','GBR','NOR','DNK','USA','CAN','IND','PAK','CHN','NPL','BTN','AFG','IRN','UKR','BLR','POL','ROU','MDA','FIN','EST','LVA','LTU','MNG','PRK','KOR']);
 const regionPeers=r=>data.filter(x=>x!==r&&x.region===r.region).concat(data.filter(x=>x!==r&&x.region!==r.region));
 function addGeo(p,r,wrong,exp){add(geo,'geo','geographie',p,r,wrong,exp,source,label);}
 for(const r of data){
  const n=name(r),c=capital(r),reg=region(r),rng=randomFrom(r.cca3),same=shuffled(regionPeers(r).filter(x=>x.region===r.region),rng),others=shuffled(regionPeers(r).filter(x=>x.region!==r.region),rng),pool=same.concat(others);
  if(c&&!noCapital.has(r.cca3)&&canonical(c)!==canonical(n)){
    addGeo('Quelle est la capitale de ce pays : '+n+' ?',c,pool.filter(x=>!noCapital.has(x.cca3)).map(capital),c+' est la capitale de ce pays : '+n+'.'+(reg?' Cette capitale se trouve dans cette région : '+reg+'.':''));
    if(!data.some(x=>x!==r&&capital(x)===c))addGeo('De quel pays '+c+' est-elle la capitale ?',n,pool.map(name),c+' est la capitale de ce pays : '+n+'.'+(reg?' La région est '+reg+'.':''));
  }
  const flag=String.fromCodePoint(...[...r.cca2].map(ch=>0x1F1E6+ch.charCodeAt(0)-65));
  addGeo('Quel pays correspond à ce drapeau : '+flag+' ?',n,pool.map(name),'Ce drapeau est celui de ce pays : '+n+'.'+(c&&!noCapital.has(r.cca3)?' Sa capitale est '+c+'.':''));
  const tld=r.tld?.find(x=>/^\.[a-z]{2}$/.test(x));
  if(tld&&!['.uk','.su'].includes(tld)&&!data.some(x=>x!==r&&x.tld?.includes(tld)))
    addGeo('Quel pays est associé au domaine Internet national '+tld+' ?',n,pool.map(name),tld+' est un domaine national associé à ce pays : '+n+'. Cela ne garantit pas la langue d’un site.');
  if(reg&&ordinary.includes(r.subregion)&&r.region!=='Antarctic'){
    const wrong=shuffled(Object.values(regionNames).filter(x=>x!==reg),rng);
    addGeo('Dans quelle sous-région classe-t-on ce pays : '+n+' ?',reg,wrong,'La classification géographique utilisée ici place ce pays dans cette sous-région : '+reg+'.');
  }
  const borders=(r.borders||[]).filter(code=>byCode.has(code)&&!noBorders.has(code));
  if(borders.length&&!noBorders.has(r.cca3)){
    const linked=byCode.get(shuffled(borders,rng)[0]),wrong=pool.filter(x=>!(r.borders||[]).includes(x.cca3)).map(name);
    addGeo('Quel pays partage une frontière terrestre avec ce pays : '+n+' ?',name(linked),wrong,n+' et '+name(linked)+' sont voisins par voie terrestre.');
  }
 }
}
if(args.open){
 const mapping=parse(args.catalog);
 const dates=/\b(?:actuellement|aujourd'hui|à ce jour|cette année|maintenant|a décroché récemment|en vigueur|plus récemment|récent(?:e|es|s)?|est l'actuel(?:le)?)\b/i;
 const copyright=/^(?:compl[eé]tez|termin[eé]z|quelle suite|quelle phrase)|(?:paroles|prochain mot|vers suivant|cette citation)/i;
 for(const [category,ids] of Object.entries(mapping))for(const id of ids){
  const file=String(args.open).replace(/\/$/,'')+'/'+id+'.json';if(!fs.existsSync(file))continue;
  const pack=parse(file),author=pack.rédacteur??'Équipe OpenQuizzDB';
  if(!Array.isArray(pack.quizz))continue;
  for(const q of pack.quizz){
   let p=q.question?.trim(),correct=q.réponse?.trim(),explanation=q.anecdote?.trim(),link='https://www.openquizzdb.org/download.php?id='+id;
   if(!p||!correct||!explanation||explanation.length<30||dates.test(p)||copyright.test(p)||/attaque|attentat|tueur en série|meurtrier en série|massacre/i.test(p))continue;
   if(!q.propositions?.includes(correct))continue;
   if(category==='maths'&&!/(nombre|chiffre|triangle|fraction|multipli|division|racine|angle)/i.test(p))continue;
   add(open,'openquizz',category,p,correct,q.propositions.filter(x=>x!==correct),explanation,link,'OpenQuizzDB · '+author);
  }
 }
}
const emit=(name,a)=>fs.writeFileSync(at(name),JSON.stringify(a)+'\n');
emit('original-bank.json',own);if(args.countries)emit('geo-bank.json',geo);if(args.open)emit('openquizz-bank.json',open);
console.log({original:own.length,geographique:geo.length,openquizz:open.length,total:own.length+geo.length+open.length});
