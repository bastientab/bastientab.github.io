export const categoryLabels={
  histoire:['Histoire','⌛'],geographie:['Géographie','⌖'],sciences:['Sciences','✷'],maths:['Maths','∑'],
  sport:['Sport','◎'],films:['Cinéma','◈'],series:['Séries','▣'],musique:['Musique','♫'],
  internet:['Numérique & Internet','⌘'],pop:['Culture pop & jeux','◇'],arts:['Arts & littérature','✎'],
  nature:['Nature','❋'],vie:['Culture générale','✦']
};
export const kinds={authored:'Question originale',exercise:'Exercice calculé',geo:'Données géographiques',periodic:'Tableau périodique',openquizz:'OpenQuizzDB adapté',timeline:'Frise chronologique'};
export const utcDate=d=>d.toISOString().slice(0,10);
export const formatInt=n=>new Intl.NumberFormat('fr-FR').format(n);
export function randomFrom(seed){
  let a=2166136261;
  for(const c of seed){a^=c.codePointAt(0);a=Math.imul(a,16777619);}
  return ()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};
}
export function shuffled(items,rng){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function reorder(q,rng){const idx=shuffled(q.options.map((_,i)=>i),rng);return {...q,options:idx.map(i=>q.options[i]),answer:idx.indexOf(q.answer)};}
export function roundQuestions(bank,{seed,size=10,category=null,seen=[]}){
  const rng=randomFrom(seed),used=new Set(seen),eligible=bank.filter(q=>!category||q.category===category),picks=[];
  if(category){
    const fresh=shuffled(eligible.filter(q=>!used.has(q.id)),rng);
    const old=fresh.length<size?shuffled(eligible.filter(q=>used.has(q.id)),rng):[];
    return [...fresh,...old].slice(0,size).map(q=>reorder(q,rng));
  }
  const themes=shuffled(Object.keys(categoryLabels),rng),groups=new Map();
  for(const theme of themes){
    const pool=eligible.filter(q=>q.category===theme);
    const types=[...new Set(pool.map(q=>q.kind))];
    function interleave(list){
      const bag=new Map(types.map(kind=>[kind,shuffled(list.filter(q=>q.kind===kind),rng)]));const output=[];
      while(output.length<list.length){for(const k of shuffled(types,rng)){const item=bag.get(k).pop();if(item)output.push(item);}}
      return output;
    }
    groups.set(theme,[...interleave(pool.filter(q=>!used.has(q.id))),...interleave(pool.filter(q=>used.has(q.id)))]);
  }
  while(picks.length<Math.min(size,eligible.length)){for(const k of shuffled(themes,rng)){const row=groups.get(k).shift();if(row)picks.push(row);if(picks.length===size)break;}}
  return picks.map(q=>reorder(q,rng));
}
const eventsRaw=`
-776|Premiers Jeux olympiques antiques traditionnellement datés|sport|La date de 776 av. J.-C. correspond à la première Olympiade consignée dans la tradition grecque.|https://www.olympics.com/ioc/ancient-olympic-games
-490|Bataille de Marathon|histoire|La bataille de Marathon oppose les Athéniens et leurs alliés aux Perses, en 490 av. J.-C.
-44|Assassinat de Jules César|histoire|César est assassiné le 15 mars 44 av. J.-C., aux ides de mars.
79|Éruption du Vésuve qui ensevelit Pompéi|histoire|L’éruption a lieu en 79, sous le règne de Titus. Le jour exact reste discuté.
476|Déposition de Romulus Augustule|histoire|L’année 476 sert souvent de repère pour la fin de l’Empire romain d’Occident.
800|Couronnement impérial de Charlemagne|histoire|Le pape Léon III couronne Charlemagne à Rome, à Noël 800.
1066|Bataille de Hastings|histoire|Guillaume le Conquérant l’emporte sur Harold à Hastings, en 1066.
1215|Signature de la Magna Carta|histoire|Le roi Jean d’Angleterre accepte la Magna Carta en 1215.
1431|Mort de Jeanne d’Arc à Rouen|histoire|Jeanne d’Arc est brûlée à Rouen le 30 mai 1431.
1453|Prise de Constantinople par les Ottomans|histoire|Mehmed II prend la ville en 1453, mettant fin à l’Empire byzantin.
1492|Première traversée de Christophe Colomb vers les Antilles|histoire|Colomb atteint une île des Bahamas en octobre 1492.
1519|Départ de l’expédition de Magellan|histoire|L’expédition part d’Espagne en 1519 ; Juan Sebastián Elcano termine le tour du monde en 1522.
1543|Publication de « Des révolutions des sphères célestes »|sciences|L’ouvrage héliocentrique de Nicolas Copernic paraît en 1543.
1609|Premières observations du ciel de Galilée à la lunette|sciences|Galilée pointe sa lunette vers le ciel en 1609. Il observe les satellites de Jupiter début 1610.
1637|Publication du « Discours de la méthode »|arts|Le texte de René Descartes paraît en français en 1637.
1661|Début du règne personnel de Louis XIV|histoire|Louis XIV gouverne personnellement après la mort de Mazarin en 1661. Il était roi depuis 1643.
1687|Parution des « Principia » de Newton|sciences|Les Principia paraissent en 1687 et exposent notamment la gravitation universelle.
1751|Parution du premier volume de l’Encyclopédie|arts|Le premier tome de l’Encyclopédie de Diderot et d’Alembert paraît en 1751.
1776|Déclaration d’indépendance des États-Unis|histoire|La déclaration est adoptée le 4 juillet 1776.
1789|Prise de la Bastille|histoire|La Bastille est prise le 14 juillet 1789.
1804|Proclamation de l’indépendance d’Haïti|histoire|L’indépendance d’Haïti est proclamée le 1er janvier 1804.
1815|Bataille de Waterloo|histoire|Napoléon est battu à Waterloo le 18 juin 1815.
1824|Création de la Neuvième Symphonie de Beethoven|musique|La première a lieu à Vienne en mai 1824.
1859|Publication de « L’Origine des espèces »|sciences|Le livre de Charles Darwin paraît en 1859.
1863|Ouverture du premier métro de Londres|histoire|Le Metropolitan Railway ouvre en 1863.
1869|Présentation du tableau de Mendeleïev|sciences|Mendeleïev propose sa classification périodique en 1869.
1889|Inauguration de la tour Eiffel|histoire|La tour Eiffel est inaugurée en mars 1889 pour l’Exposition universelle.
1895|Projection publique payante du Cinématographe Lumière à Paris|films|La séance a lieu le 28 décembre 1895 au Salon indien du Grand Café.
1896|Premiers Jeux olympiques modernes|sport|Les Jeux modernes commencent à Athènes en 1896.
1903|Premier Tour de France cycliste|sport|Maurice Garin remporte la première édition en 1903.
1905|Premiers articles d’Einstein sur la relativité restreinte|sciences|L’article fondateur paraît en 1905 dans les Annalen der Physik.
1912|Naufrage du Titanic|histoire|Le Titanic heurte un iceberg et sombre en avril 1912.
1918|Armistice du 11 novembre|histoire|L’armistice de 1918 met fin aux combats sur le front occidental.
1927|Sortie du « Chanteur de jazz »|films|Le film de 1927 marque l’histoire du cinéma avec ses séquences chantées et parlées synchronisées.
1930|Première Coupe du monde masculine de football|sport|L’Uruguay organise et remporte l’édition de 1930.
1937|Sortie américaine de « Blanche-Neige et les Sept Nains »|films|La première a lieu à Los Angeles en décembre 1937.
1945|Création de l’ONU|histoire|La Charte des Nations unies entre en vigueur le 24 octobre 1945.|https://www.un.org/fr/about-us/history-of-the-un
1948|Adoption de la Déclaration universelle des droits de l’homme|histoire|Le texte est adopté à Paris par l’Assemblée générale en 1948.|https://www.un.org/fr/about-us/universal-declaration-of-human-rights
1957|Lancement de Spoutnik 1|sciences|L’URSS met en orbite le premier satellite artificiel en octobre 1957.
1961|Vol spatial de Youri Gagarine|sciences|Gagarine devient le premier humain en orbite terrestre, en avril 1961.
1963|Discours « I Have a Dream »|histoire|Martin Luther King Jr. prononce ce discours pendant la marche sur Washington, en août 1963.
1969|Premiers pas humains sur la Lune|sciences|Neil Armstrong et Buzz Aldrin marchent sur la Lune lors d’Apollo 11 en juillet 1969.|https://www.nasa.gov/mission/apollo-11/
1972|Lancement commercial de la Magnavox Odyssey|pop|L’Odyssey sort aux États-Unis en 1972.
1977|Sortie du premier « Star Wars » aux États-Unis|films|Le film de George Lucas sort en 1977, avant d’être renommé « Un nouvel espoir ».
1981|Annonce du premier IBM PC|internet|L’IBM 5150 est annoncé en août 1981.|https://www.ibm.com/history/personal-computer
1983|Sortie de la Famicom au Japon|pop|Nintendo lance la Famicom en 1983 ; la NES arrive ensuite sur les marchés occidentaux.
1985|Première sortie de « Retour vers le futur »|films|Le film de Robert Zemeckis sort en 1985.
1989|Chute du mur de Berlin|histoire|Les postes-frontières du mur s’ouvrent le 9 novembre 1989.
1991|Première diffusion publique du Web|internet|Le projet World Wide Web est annoncé à un public plus large en août 1991, après le prototype de 1990 au CERN.|https://home.cern/fr/science/computing/birth-web
1994|Première diffusion de « Friends » aux États-Unis|series|Le premier épisode est diffusé en septembre 1994 sur NBC.
1995|Sortie de « Toy Story » aux États-Unis|films|Le premier long métrage de Pixar sort en 1995.
1997|Sortie de « Titanic » de James Cameron|films|Le film sort à la fin de 1997 aux États-Unis et en janvier 1998 en France.
1998|Première Coupe du monde masculine remportée par la France|sport|La France bat le Brésil 3–0 au Stade de France en juillet 1998.
2001|Lancement de Wikipédia|internet|Wikipédia démarre en janvier 2001.|https://www.wikipedia.org/about/
2002|Arrivée des billets et pièces en euros|histoire|Les espèces en euros sont mises en circulation le 1er janvier 2002. L’euro existe déjà comme monnaie de compte depuis 1999.|https://www.ecb.europa.eu/euro/intro/html/index.fr.html
2004|Lancement de Facebook|internet|Le service ouvre en 2004, d’abord aux étudiants de Harvard.
2005|Mise en ligne de la première vidéo YouTube|internet|« Me at the zoo » est publiée en avril 2005.
2007|Présentation du premier iPhone|internet|Steve Jobs présente l’iPhone en janvier 2007.|https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/
2008|Premier épisode de « Breaking Bad »|series|AMC diffuse le début de la série en janvier 2008.
2011|Sortie officielle de Minecraft en version 1.0|pop|La version 1.0 paraît en novembre 2011. Des versions publiques existaient depuis 2009.
2012|Premier titre olympique individuel d’Andy Murray|sport|Il remporte le simple messieurs à Londres en 2012.
2013|Sortie de « Get Lucky » de Daft Punk|musique|Le single de Random Access Memories paraît en 2013, avec Pharrell Williams et Nile Rodgers.
2015|Adoption de l’Accord de Paris|histoire|L’accord est adopté à la COP21 en décembre 2015.|https://unfccc.int/fr/a-propos-des-ndcs/l-accord-de-paris
2017|Sortie de la Nintendo Switch|pop|La Nintendo Switch sort en mars 2017.
2018|Deuxième Coupe du monde masculine remportée par la France|sport|La France bat la Croatie 4–2 en finale, à Moscou.
2021|Lancement du télescope James-Webb|sciences|Le télescope est lancé le 25 décembre 2021 par Ariane 5.|https://science.nasa.gov/mission/webb/
2024|Jeux olympiques d’été à Paris pour la troisième fois|sport|Après 1900 et 1924, Paris accueille de nouveau les Jeux en 2024.
`;
const events=eventsRaw.trim().split('\n').map(line=>{const [yr,label,category,explanation,source]=line.split('|');return {year:Number(yr),label,category,explanation,source};});
const when=y=>y<0?(-y)+' av. J.-C.':String(y);
export function makeTimeline(seed,size=10){
  const rng=randomFrom(seed);
  return shuffled(events.slice(2,-2),rng).slice(0,size).map((event)=>{
    const idx=events.indexOf(event);
    const r=()=>Math.floor(rng()*5)+1;
    const pattern=Math.floor(rng()*3);
    const low=Math.max(0,idx-r()),high=Math.min(events.length-1,idx+r());
    let a,b;
    if(pattern===0){a=events[Math.min(idx+1,events.length-2)];b=events[Math.max(events.indexOf(a)+1,high)];}
    else if(pattern===2){b=events[Math.max(idx-1,1)];a=events[Math.min(events.indexOf(b)-1,low)];}
    else {a=events[low];b=events[high];}
    return {id:'frise-'+event.year+'-'+a.year+'-'+b.year,category:event.category,prompt:event.label,anchors:[a,b].map(x=>({when:when(x.year),label:x.label})),options:['Avant '+when(a.year),'Entre '+when(a.year)+' et '+when(b.year),'Après '+when(b.year)],answer:pattern,explanation:event.explanation,kind:'timeline',source:event.source};
  });
}
