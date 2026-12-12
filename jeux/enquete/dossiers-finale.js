const c=(id,kind,x,y,label,text,quote='',needs=[])=>({id,kind,x,y,label,text,quote,needs});
const r=(id,label,palette,props,description)=>({id,label,palette,props,description});
export const casesFinal=[
{
 title:'Un pli dans le papier',tone:'AFFAIRE 23 / TABLE DES RETOURS',
 brief:'Les photocopies marquées d’un coin replié servent à justifier plusieurs transferts récents. Une association en a reçu une de trop et demande qui préparait les retours, avant que tout n’apparaisse sous le même tampon.',
 opening:'Le soir, à travers la vitrine d’un atelier de reliure, tu vois quelqu’un soutenir la couverture d’un registre avec deux cales. La personne desserre lentement les sangles. « Si je l’ouvre trop d’un côté, je perds l’autre. C’est pareil avec votre dossier. »',
 rooms:[
 r('f23_liaison','Atelier de reliure','amber',[
  c('f23_rivet','person',515,344,'Solange Rivet, ancienne relieuse','Solange a tenu la Table des retours pendant neuf ans, en marge des registres officiels. Elle repliait le coin des fiches de prêt sur lesquelles le reçu de restitution devait encore être rapproché. Elle ne s’en servait pas comme visa.','« Le pli voulait dire : il manque quelqu’un. Tant que la personne n’a pas repris ce qu’elle avait confié, on ne raye rien. »'),
  c('f23_mat','photo',321,150,'Photographie du plan de travail','Sur le cliché de 2010, une fiche pliée reste ouverte entre deux cahiers : l’un indique le dépôt, l’autre le reçu. Les trois fiches rangées derrière eux, toutes émargées, n’ont aucun coin replié.'),
  c('f23_accord','notebook',655,262,'Protocole manuscrit de la table','Ce carnet explique comment fermer un rapprochement : noter les deux références, relever le numéro de série et joindre le reçu signé du propriétaire. À côté du dessin du coin plié : « EN ATTENTE, ne pas servir de reçu ».','',['f23_rivet'])
 ],'La toile des couvertures est alignée par couleur, sauf une bande de tissu vert qu’on a utilisée pour réparer la dernière page du registre.'),
 r('f23_foyer','Local de l’association','green',[
  c('f23_fold','notebook',302,275,'Copie jointe à un transfert de 2025','Sous le même pli figure « propriété retournée, transfert autorisé ». Aucun reçu du déposant. La fiche de passage présente deux numéros, mais le second est celui d’un bordereau interne, pas celui d’une personne qui a reçu un objet.'),
  c('f23_histoire','person',615,343,'Édith, déposante','Elle a demandé que sa lampe soit confiée quelques mois à l’association. On lui a montré une fiche pliée comme preuve qu’elle l’avait cédée. Elle n’a jamais touché de reçu, ni donné sa lampe.','« Ils me répètent que tout est en ordre. Moi je leur demande juste de lire qui signe à la dernière ligne. »',['f23_fold']),
  c('f23_charte','note',658,243,'Bulletin associatif','Un petit extrait de la charte annonce aux donateurs que la remise définitive doit être acceptée en personne ou attestée par un reçu signé. L’équipe a cru qu’une attestation ancienne faisait déjà l’affaire.')
 ],'Une partie des collections est en vitrine. Le côté droit a été vidé en prévision d’une exposition itinérante.'),
 r('f23_annexe','Annexe de la Salle basse','blue',[
  c('f23_recu','note',290,256,'Reçu complet, dossier sans litige','Un autre prêt, n° 51, a bien été clôturé. Les deux écritures se rejoignent : même propriétaire, même objet, et un reçu extérieur qui confirme la remise. Le coin est plat.'),
  c('f23_marque','photo',655,182,'Tirage d’un bordereau récent','Le coin paraît plié, mais il est imprimé dans l’image du formulaire. Sur le papier réel, la surface est plane. L’empreinte est identique sur quatre dossiers qui n’ont pas le même déposant.'),
  c('f23_annexe_ancien','door',528,214,'Porte de l’ancienne salle','Dans le panneau intérieur, deux patères sont encore étiquetées « prêts » et « retours ». Le badge sert à ouvrir l’annexe, pas à signer pour ses déposants.')
 ],'La lumière passe par le haut des persiennes. Tu reconnais, au-dessus d’une patère, le même découpage de chiffre qu’autrefois.')
 ],
 theory:['Le pli signalait un dossier incomplet ; on l’a transformé en faux signe de clôture.','Toute fiche pliée prouve que le propriétaire a reçu son objet.','Solange a signé les transferts de 2025 en utilisant une ancienne clé.'],
 proof:[['f23_accord','f23_fold'],['f23_accord','f23_marque'],['f23_recu','f23_fold']],
 ending:'La Table des retours était un moyen artisanal de repérer des dossiers incomplets. Son signe a changé de sens dans les copies récentes. L’association retire le document du dossier de la lampe et la met de côté jusqu’à réponse d’Édith. Rien ne te dit encore qui a retourné le signe.',
 choices:[
  ['Demander à Solange de signer une explication publique','Solange accepte d’expliquer ce qu’elle faisait, mais pas de donner les noms de ses anciens déposants. Elle viendra reconnaître les cahiers si l’affaire s’étend.','f23_signe'],
  ['Garder son témoignage confidentiel pour l’instant','Solange te laisse consulter le registre, pas le publier. Elle reconnaît les fiches par écrit et sa déclaration reste jointe à ton dossier privé.','f23_scelle']
 ],
 cross:{from:['photo','hooks'],requires:['f23_accord','f23_rivet'],label:'Reprendre la photo et le badge de la Salle basse',text:'Sur le tirage ancien, les deux cahiers n’ont pas de fonction officielle séparée ; ils se contrôlaient l’un l’autre. La mention « Salle basse » et le badge 17 désignaient l’accès à ce contrôle. Ils ne donnaient à personne le droit de réécrire une fiche.'}
},
{
 title:'Une classe sans vitrine',tone:'AFFAIRE 24 / DOUBLE VISA',
 brief:'Une école ferme son ancienne salle de sciences. Trois objets prêtés par des familles sont sur une liste officielle de cession. Le dépôt qui les a pris affirme présenter un visa ; la directrice n’a validé que leur déplacement pour travaux.',
 opening:'Dans une salle en déménagement, les rectangles de lumière n’ont pas la même couleur que le reste du mur. À hauteur d’enfant, quelqu’un a laissé les silhouettes des objets sur le papier peint : une lampe, une loupe, une balance.',
 rooms:[
 r('f24_classe','Ancienne salle de sciences','amber',[
  c('f24_direct','person',517,343,'Agnès, directrice','Elle a validé trois opérations de stockage, le temps du chantier. Elle avait entouré « RETOUR EN CLASSE APRÈS TRAVAUX » en rouge. L’original n’a jamais quitté le dossier de l’école.','« On a parlé de déménager une armoire. On n’a pas parlé de céder ce qu’il y avait dedans. »'),
  c('f24_proces','notebook',340,265,'Original de la décision','Le visa de la directrice valide un déplacement qui laisse les objets sous la responsabilité de l’école. Le tableau n’a pas de colonne « cession ». Les trois lignes sont les suivantes : S-03, S-16 et S-18.'),
  c('f24_papier','note',652,247,'Plan de travaux','Le chantier impose de libérer la pièce jusqu’au printemps. Les frais de stockage doivent être couverts par le budget des travaux. Rien ne dit à quel lieu une propriété serait transférée.')
 ],'Les chaises sont rangées sur les tables. Des sachets transparents protègent encore les étiquettes des prêts.'),
 r('f24_repro','Service de reprographie','green',[
  c('f24_recoup','map',505,174,'Superposition des deux décisions','Sur la copie, les trois lignes sont reprises et la fenêtre autour du paraphe est décalée de deux millimètres. L’intitulé « déplacement » reste visible sous « cession » lorsque les cadres sont rapprochés.','',['f24_proces']),
  c('f24_op','notebook',656,271,'Registre de corrections','Le registre distingue deux opérations : inventaire normal à 16 h 30 ; reprise des trois documents à 18 h 42 sous la référence de service MV. Une consultation de l’écran ne dit pas, à elle seule, qui était physiquement au clavier.'),
  c('f24_jonas','person',311,344,'Jonas, imprimeur','Le registre de service note les demandes. Il ne faut pas lire le champ « MV » comme une photo de la personne qui a appuyé sur le bouton. Jonas a conservé deux épreuves papier avec leurs écarts, parce que la moitié d’une mention était encore visible.','« Le seul truc que je peux garantir, c’est quelles feuilles j’ai imprimées et dans quel ordre. »',['f24_recoup'])
 ],'Un tapis de massicot dépasse de la table. Les épreuves de l’affaire reposent à part, maintenues à plat.'),
 r('f24_sas','Dépôt des collections','blue',[
  c('f24_reprise','case',324,294,'Les trois objets rassemblés','Les numéros et les inscriptions concordent tous. Les objets ont changé de lieu, pas d’identité. Deux portent encore des étiquettes désignant leur propriétaire.'),
  c('f24_bord','note',661,261,'Nouveau bordereau de cession','Le bordereau porte le même paraphe que l’original, jusque dans un défaut d’encre, alors que le texte autorise désormais un acte différent au profit du dépôt.'),
  c('f24_marin','person',530,349,'Marin Vial, chargé de fonds','Marin a défendu le maintien de cette collection au dépôt après les travaux et préparé un projet d’exposition. Il dit que les familles pourront les voir « mieux qu’avant ». Au moment où tu lui demandes qui a signé, il présente la copie et s’arrête là.','« Si on les rend un par un, la collection n’existera plus. J’essaie de lui garder un endroit. »',['f24_bord'])
 ],'Une petite cour sépare le dépôt de l’école. Les trois objets pourraient presque rentrer dans les bras d’une personne.')
 ],
 theory:['Le visa de déplacement a été recopié comme s’il autorisait une cession.','La directrice a donné les trois objets au dépôt et l’école réclame une nouvelle signature.','Les objets du dépôt ne sont pas ceux de l’école ; la copie décrit un ensemble différent.'],
 proof:[['f24_proces','f24_bord'],['f24_recoup','f24_bord'],['f24_recoup','f24_proces']],
 ending:'La cession est suspendue. La signature n’a pas été apportée pour cette opération ; elle est reproduite depuis une feuille qui ne validait qu’un déplacement. Tu as maintenant un motif et une série de copies, pas encore l’attribution de chaque changement.',
 choices:[
  ['Retourner les trois objets à l’école dès que la salle est sûre','Le dépôt couvre le stockage jusqu’à la fin des travaux sans afficher la collection sous son nom entre-temps.','f24_retour'],
  ['Garder un prêt temporaire avec l’accord de chaque famille','Un délai de six semaines est signé objet par objet. Une famille choisit de récupérer la balance, sans devoir convaincre les deux autres.','f24_contrat']
 ],
 cross:{from:'b20_original',requires:['f24_recoup','f24_bord'],label:'Comparer le paraphe de la classe avec le visa du dossier public',text:'Dans les deux cas, on a repris la marque d’une validation réelle pour la placer sous une autorisation différente. La forme copiée ne suffit pas à désigner l’auteur. Elle explique en revanche pourquoi une vérification qui ne lit que le visa laisse passer les dossiers.'}
},
{
 title:'À charge de rendre',tone:'AFFAIRE 25 / CLÔTURE DU REGISTRE',
 brief:'À l’ancienne passerelle, les arrivages du dépôt correspondent à plusieurs cotes du registre. La ville s’apprête à arrêter définitivement les corrections. Une réunion peut encore sauver des prêts mal classés. Il faut relier les originaux aux destinations réelles, puis décider ce qui doit être restitué ou consigné.',
 opening:'Au premier dossier, Claire t’avait demandé un violon. Aujourd’hui elle te rejoint avec une boîte de programmes anciens. Entre deux cartons, elle pose un document plié en quatre. « Je ne sais pas qui vous cherchez. Mais je sais où mon père venait quand il fallait rapporter quelque chose. »',
 rooms:[
 r('f25_quai','Réception de la passerelle','blue',[
  c('f25_reception','notebook',332,270,'Liste d’arrivages du dépôt','Les destinations sont précises : galerie pour les objets exposés, alvéoles R2 à R4 pour ceux qui restent en réserve. Les numéros de bordereau et de série reproduisent les fiches de prêt originales, y compris les petites erreurs rectifiées au crayon.'),
  c('f25_depot','case',658,283,'Étiquette d’une caisse en attente','Une caisse non contestée porte le numéro de retour d’origine. Une caisse contestée porte à la fois un retour d’origine et un numéro de vente différent, collé au-dessus.'),
  c('f25_mag','person',509,350,'Fadila, réceptionnaire','Fadila a rangé les objets d’après les liasses de Marin. Elle possède un double remis en main propre, signé par celui qui lui a demandé de reclasser les prêts en biens du dépôt.','« Tout n’était pas mélangé. J’ai gardé le lot témoin, celui que personne n’avait demandé de déplacer. »',['f25_reception'])
 ],'Pour la première fois, la poussière des étagères donne un calendrier : les caisses qui n’ont pas bougé ont des bords nets.'),
 r('f25_lecture','Salle de lecture','green',[
  c('f25_orig','note',337,259,'Fiche de restitution originale','Le reçu porte deux références distinctes : le prêt, puis le passage à la table. Le propriétaire n’y a jamais délégué une autorisation de vente ; il a désigné une personne qui pouvait reprendre l’instrument à sa place.'),
  c('f25_double','notebook',651,268,'Double signé de la consigne de reclassement','La consigne adressée à Fadila donne les numéros du prêt, du bordereau et de la caisse. Marin Vial l’a signée et a précisé : « passer au fonds public, désigner restitution accomplie, sans viser la remise ». Une signature sert ici à attribuer un acte précis, recoupé avec les arrivages.','',['f25_mag','f25_orig']),
  c('f25_claire','person',522,342,'Claire, au bout de la table','Les programmes anciens montrent quand les instruments ressortaient et revenaient. Claire reconnaît les notes de son père sur la fiche. Elle accepte de contribuer à identifier les prêts, mais refuse qu’on transforme le dossier en galerie de coupables.','« Dans tout ça, il y a surtout des gens qui n’ont jamais su qu’on ne les rappellerait pas. »',['f25_orig'])
 ],'La photocopieuse est éteinte. Les documents qu’on te laisse sont les originaux et leurs doubles trouvés séparément.'),
 r('f25_audience','Salle des retours','amber',[
  c('f25_controle','map',470,174,'Tableau de rapprochement signé','Chaque ligne met côte à côte le reçu d’origine et la caisse retrouvée. Les lignes contestées sont isolées ; les prêts correctement restitués ne sont pas remis en cause. Trois reçus manquent et restent notés « à vérifier », pas « cédés ».','',['f25_double','f25_depot']),
  c('f25_val','person',668,347,'Marin Vial, devant le registre','Il reconnaît la consigne signée. Il a voulu rendre un ensemble visible au public et a traité des autorisations temporaires comme des cessions. Il reconnaît aussi avoir gardé la trace d’origine, persuadé qu’on ne la relirait pas avec les propriétaires.','« J’ai pris une décision qui n’était pas à moi. Il y avait une chaise libre à cette table ; c’était la leur. »',['f25_controle']),
  c('f25_ordre','note',328,273,'Projet de décision final','Deux options utiles restent possibles : un calendrier des restitutions séparées, ou un prêt d’exposition signé après restitution. Les demandes sans justificatif devront encore être examinées. Personne n’a de droit nouveau du seul fait de figurer au registre.')
 ],'Une chaise a été ajoutée au bout de la table. Près d’elle, Solange a posé un crayon et non un tampon.')
 ],
 theory:['Les prêts ont été reclassés à tort par une consigne signée et peuvent être rétablis grâce aux reçus et aux caisses.','Le badge 17 et les plis suffisent seuls à établir la responsabilité de toutes les personnes présentes.','Les objets n’ont jamais quitté leurs familles ; les listes et les caisses ne correspondent pas aux prêts.'],
 proof:[['f25_double','f25_controle'],['f25_double','f25_reception']],
 bridge:{
  prompt:'Quelle pièce d’un ancien dossier prouve déjà qu’une remise peut être un prêt, pas une cession ?',
  options:['slip7','photo','hooks','b22_spine','a9_mirror'],
  accepted:['slip7'],
  feedback:'Le badge, la photo, la cote ou l’itinéraire orientent la recherche. Un document signé qui indique la nature de la remise permet d’appuyer la conclusion.'
 },
 ending:'La ville conserve la trace des transferts irréguliers et rouvre les restitutions. La consigne signée ne remplace pas les reçus : c’est leur concordance avec les caisses qui permet de distinguer les prêts réels des autorisations mal reclassées. Les fausses cessions ne tiennent plus ; les trois dossiers incomplets gardent leur question ouverte.',
 choices:[
  ['Faire restituer séparément les objets attestés','Claire revient chercher une caisse avec une famille dont elle n’avait jamais entendu le nom. Le soir, elle joue seule au conservatoire. Le rideau est ouvert et rien n’est affiché au mur, sauf les horaires des prochains rendez-vous de restitution.','f25_rendre'],
  ['Restituer et proposer une dernière exposition sur accord individuel','Certains objets repartent définitivement, d’autres reviennent avec un prêt clair et daté. Claire joue avec l’étui ouvert. À la sortie, le panneau propose de consulter les cotes, pas les noms.','f25_exposer']
 ],
 cross:{from:['photo','hooks','slip7'],requires:['f25_orig','f25_double','f25_controle'],label:'Refermer le dossier du violon sans effacer le reste',text:'Le violon de Claire révélait la différence entre un numéro, le chemin d’un objet et le pouvoir de le remettre. La photo, le badge et la fiche C-43 ne permettaient pas de deviner qui réécrirait le registre des années plus tard. Ils permettaient de savoir où regarder, et quelles affirmations ne jamais accepter sans reçu.'},
 links:[
  {from:['a9_mirror','a14_trace'],requires:['f25_double','f25_controle'],label:'Rapprocher le registre miroir et les décisions récentes',text:'Le registre miroir n’était pas en lui-même un stratagème : il rendait service à ceux qui devaient retrouver une fiche. La trace d’édition, puis le double signé, montrent comment une permission écrite pour rendre visible un fonds a été détournée. On comprend pourquoi des retours légitimes et des cessions indues apparaissaient côte à côte.'},
  {from:['b22_spine'],requires:['f25_reception','f25_double'],label:'Vérifier la route non signée au lieu de choisir un coupable',text:'Le trajet annoncé sans signature ne disait pas qui avait décidé. Une fois comparé aux arrivages et au double signé, il sépare la personne qui a reçu les caisses de celle qui a commandé le reclassement. Un itinéraire n’est pas une autorisation.'}
 ]
}
];
