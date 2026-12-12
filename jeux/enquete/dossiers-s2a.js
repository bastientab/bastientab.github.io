const c=(id,kind,x,y,label,text,quote='',needs=[])=>({id,kind,x,y,label,text,quote,needs});
const room=(id,label,palette,props,description)=>({id,label,palette,props,description});

export const casesA=[
{
 title:'Un jardin sous verre', tone:'AFFAIRE 08 / SERRE MUNICIPALE',
 brief:'Le matin de sa première ouverture au public, la grande serre ne contient plus l’iris bleu qu’attendaient les visiteurs. Aucune vitre n’est brisée. L’équipe se divise entre une fugue du pot lors du déménagement et un vol par un ancien jardinier dont le nom a disparu de la plaque du jardin.',
 opening:'Au bout d’un sentier trempé, une clochette est accrochée à la poignée de la serre. Tu la fais sonner une fois. À l’intérieur, une personne passe devant toi sans même enlever ses bottes : « Vous cherchez la plante ou vous cherchez un voleur ? »',
 rooms:[
 room('a8_gallery','Galerie de la serre','green',[
  c('a8_pot','case',272,316,'Soucoupe vide','Le cercle sans poussière mesure 24 cm. Un fil bleu est coincé sous la soucoupe, à côté de la petite plaquette I-24. Le pot exposé aurait donc été bleu et non en terre cuite comme l’indique la fiche des plantes à déplacer.'),
  c('a8_photo','photo',631,139,'Photo de la veille','Au premier plan, on voit un iris ouvert dans un bac bleu. Plus loin, sur une caisse, l’étiquette « I-24 bis » est bien lisible. Les deux contenants étaient présents en même temps à 19 h 07.'),
  c('a8_eva','person',484,345,'Éva, médiatrice','Éva a entendu « J’amène le 24 à la table » en sortant. Elle n’a vu ni le pot ni la destination. Elle pensait que la personne parlait de la table d’exposition.','« J’ai surtout cru que quelqu’un d’autre avait bien compris. »',['a8_pot'])
 ],'La condensation efface une partie du jardin derrière le verre. Par endroits, les feuilles des plantes ont conservé l’empreinte des gouttes.'),
 room('a8_bench','Table de rempotage','amber',[
  c('a8_tray','case',319,318,'Bac de transit','Un bac bleu de 24 cm porte la plaquette I-24 ; une tige encore ouverte y dépasse. Les pétales ont trois fines stries blanches comme sur la photo. Une pochette la protège plutôt que de la masquer.', '', ['a8_photo']),
  c('a8_protocol','notebook',628,252,'Cahier de soins','À 19 h 15, « I-24 à la table pour isolement : taches suspectes. Ne pas déplacer I-24 bis. » Le cahier indique une inspection demain après ouverture. La ligne ne prescrit ni échange ni destruction.'),
  c('a8_karim','person',481,350,'Karim, jardinier','Karim montre la table et l’ancien panneau. Il reconnaît avoir mis l’iris de côté pour ne pas exposer une plante potentiellement malade, mais pensait que le service d’accueil lirait son cahier.','« Le plus important, c’était de garder les deux pots distincts. Ça, je l’ai écrit. »',['a8_protocol'])
 ],'Des bâches font un bruit de voile. Le coin réservé aux plantes fragiles est séparé du reste par un rideau transparent.'),
 room('a8_signs','Atelier des panneaux','blue',[
  c('a8_old','note',284,249,'Ancien panneau pédagogique','Le panneau nomme bien l’ancien jardinier et présente l’iris comme une bouture qu’il a confiée au jardin. Le nouveau panneau a raccourci tous les crédits pour leur faire une place commune ; sa mise en page ne dit rien du déplacement du pot.'),
  c('a8_log','notebook',659,284,'Liste du déménagement','I-24 bis, en terre cuite, est bien arrivée dans un autre pavillon. La photo de la veille montre pourquoi cette liste ne peut pas expliquer la disparition du bac bleu.'),
  c('a8_call','person',520,351,'Maud, réception','Le jardinier dont le nom a été retiré a appelé au sujet du panneau, puis a spécifiquement demandé qu’on ne touche pas aux boutures. Maud n’a jamais dit l’avoir vu sur place.','« Déçu, oui. Dans la serre cette nuit ? Je n’en sais rien. »')
 ],'Les lettres découpées attendent sur du tissu gris. Quelques mots dessinent encore l’ancien plan de la serre.')
 ],
 theory:['L’iris exposé a été mis à l’écart pour inspection ; l’autre pot a suivi le déménagement.','L’ancien jardinier a repris le plant exposé pour protester contre le panneau.','Le bac bleu et la bouture en terre cuite sont le même objet déplacé deux fois.'],
 proof:[['a8_tray','a8_protocol'],['a8_photo','a8_protocol']],
 ending:'Le bac retrouvé est bien celui de l’exposition. Le cahier rattache sa mise à l’écart aux soins, et la photo permet de le distinguer de la bouture. L’entrée peut ouvrir sans transformer un oubli de transmission en accusation.',
 choices:[
  ['Afficher le motif de l’absence et demander un nouveau panneau de crédits','Les habitués reviennent le lendemain pour l’iris. À la prochaine impression, le nom du jardinier reparaît ; il est venu vérifier la taille des lettres.','a8_credits'],
  ['Garder les détails de soin dans le cahier et proposer autre chose aux visiteurs','Éva réoriente la visite vers les semis. Son nouveau panneau porte une simple invitation : « Venez d’abord voir les feuilles. »','a8_quiet']
 ]
},
{
 title:'Le tirage en double', tone:'AFFAIRE 09 / COLLECTION ITINÉRANTE',
 brief:'Une association prête une gravure à une galerie. Trois jours plus tard, une autre galerie la présente aussi. L’artiste se souvient de deux tirages similaires, mais pas de deux autorisations ; la première galerie accuse la régisseuse d’avoir profité d’un transport.',
 opening:'Dans le verre d’une porte fermée, tu distingues la gravure et son reflet. À côté du cadre, la régisseuse a laissé une fiche retournée et un téléphone qui vibre sans cesse. Elle attend que tu lises avant de prendre un appel.',
 rooms:[
 room('a9_white','Galerie des premiers prêts','blue',[
  c('a9_photo','photo',275,138,'Tirage exposé','Au pied du hêtre de la gravure, une cassure de trait forme un triangle. La marge porte EC-19, et derrière le passe-partout figure le chiffre 2. Le cadre et le scellé d’entrée sont intacts.'),
  c('a9_loan','notebook',651,277,'Fiche de prêt original','Le prêt signé vise EC-19, épreuve 2, uniquement pour cette galerie. Le volet de droite ne contient aucun numéro de sortie et la case de restitution est vide.'),
  c('a9_leo','person',497,348,'Léo, régisseur','Léo a repris la gravure deux heures pour faire traiter le passe-partout et l’a ramenée avant l’ouverture. Il montre la ligne de l’atelier ; elle ne permet pas de savoir pourquoi une deuxième galerie a accepté une autre épreuve.','« Deux cadres semblables, ça ne fait pas deux trajets identiques. »')
 ],'Le jour donne à la scène gravée des reflets gris. On a suspendu l’étiquette de l’artiste avec une épingle provisoire.'),
 room('a9_other','Salle sur cour','amber',[
  c('a9_second','photo',310,152,'Second tirage','Le bas du hêtre est d’un seul trait et la marge porte EC-19 / épreuve 4. La différence ne saute pas aux yeux de loin. La photographie de réception montre déjà cette cassure absente.'),
  c('a9_stamp','note',655,253,'Bon d’entrée seconde galerie','Le formulaire donne le numéro EC-19, sans numéro d’épreuve. Il porte le coin replié d’une fiche de consultation. Sur la ligne, le texte « candidat à la sortie » a été recopié comme « sortie autorisée ».'),
  c('a9_mila','person',511,345,'Mila, commissaire','Mila explique qu’elle a validé sur la copie fournie lors d’une réunion, pas sur le double signé. Elle serait capable d’indiquer quelle pile a circulé mais ne sait pas qui l’a constituée.','« J’ai rempli la case d’après, sur la mauvaise feuille. »',['a9_stamp'])
 ],'Les verres filtrent une lumière de cour, plus douce que celle de la première galerie. Les deux gravures ont des dimensions presque identiques.'),
 room('a9_prints','Réserve de l’imprimeur','green',[
  c('a9_plates','case',299,319,'Carton des épreuves','L’imprimeur a noté la cassure en fin de tirage de l’épreuve 2. L’épreuve 4 a servi de copie de travail et n’a pas reçu de visa de prêt. Les deux ont été tirées la même semaine.'),
  c('a9_mirror','notebook',625,286,'Bordereau miroir M-26','La copie de suivi porte une paire de codes : EC-19 à gauche, M-26 à droite. La colonne M est un rapprochement documentaire. Dans la marge, une ancienne instruction du Relieur demande de ne jamais recopier la colonne M comme un droit de sortie.', '', ['a9_loan','a9_stamp']),
  c('a9_left','note',492,205,'Deux destinations','Un feuillet de préparation commun aux expositions a été dupliqué. Seule la destination sur cour a retenu M-26 comme référence d’autorisation ; la première galerie conserve la fiche signée initiale.', '', ['a9_mirror'])
 ],'Le carton boit l’odeur de poussière et d’encre. Les feuillets sont coincés sous une pierre plate.')
 ],
 theory:['Il y a deux épreuves ; la seconde est partie avec une ligne de suivi prise pour une autorisation.','Le passe-partout a masqué un aller-retour du même tirage entre deux galeries.','L’artiste a donné les deux épreuves aux galeries au moment de l’impression.'],
 proof:[['a9_second','a9_plates'],['a9_second','a9_left'],['a9_stamp','a9_mirror']],
 ending:'On suspend seulement l’exposition de l’épreuve 4. Le tirage 2 et son prêt restent valides, et la comparaison des marges innocente la régisseuse. Tu conserves la copie M-26 séparément : son pli ne dit rien à lui seul, mais sa colonne a changé de fonction en route.',
 choices:[
  ['Restituer l’épreuve 4 en présence des deux galeries','Les régisseurs consignent ensemble les deux numéros. Mila te laisse la photo de la pile utilisée et demande une réunion à froid.','a9_share'],
  ['Faire restituer l’épreuve 4 directement à l’association','L’association récupère son tirage sans annonce. La copie M-26 reste disponible pour la vérification interne.','a9_return']
 ],
 cross:{from:'slip7',requires:['a9_mirror','a9_second'],label:'Rapprocher C-43 et M-26',text:'Pour C-43, retirer le préfixe avait confondu deux familles de documents. Ici les deux références sont encore visibles, mais leur fonction a changé. La vraie ressemblance est la perte de la différence entre suivi et permission, pas la simple présence d’une lettre.'}
},
{
 title:'La moitié du refrain', tone:'AFFAIRE 10 / PAROLE RETIRÉE',
 brief:'Au dernier jour d’un atelier de quartier, l’affiche d’un spectacle annonce que les habitants ont refusé de signer la version finale. Des participants répondent qu’on a inversé leur décision, et chacun apporte une photo du tableau de vote.',
 opening:'Dans le petit théâtre, deux parapluies sèchent devant la régie. Une habitante arrive avec le refrain imprimé, comme si elle s’attendait à devoir le chanter pour se faire entendre.',
 rooms:[
 room('a10_hall','Hall du théâtre','amber',[
  c('a10_board','map',307,151,'Photo du tableau','Deux colonnes, l’une marquée d’un rond et l’autre d’une croix. Les vingt-sept pastilles du rond semblent claires, mais la phrase sur laquelle porte le vote dépasse du cadre.'),
  c('a10_poster','photo',654,142,'Affiche finale','Le texte indique « les habitants ont refusé de signer ». Le fichier porte une note manuscrite : « 27 non d’après photo ». La photo est le seul document cité par l’affiche.'),
  c('a10_yas','person',499,351,'Yasmine, participante','Elle a voté « oui » à une proposition pendant la pause. La phrase du vote lui revient seulement jusqu’au verbe. Elle ne veut pas remplacer une affiche imprécise par son souvenir incomplet.','« Je me rappelle qu’on voulait garder quelque chose. Ce qu’on signait, c’est moins clair. »')
 ],'La moitié des guirlandes est démontée. Des vies de quartier se croisent encore au pied de la scène.'),
 room('a10_stage','Régie de plateau','blue',[
  c('a10_minutes','notebook',278,285,'Feuille de régie','À 16 h 20 : question 1, garder le refrain ; 27 ronds. À 16 h 32 : question 2, mettre les noms au programme ; pas de vote, renvoyé en fin de semaine. Les pastilles n’ont jamais changé de question.', '', ['a10_board']),
  c('a10_key','note',657,248,'Convention du tableau','Le rond signifie oui. Une seconde légende, écrite en réserve sous la ligne, explique la croix comme « je ne me prononce pas », et non « non ».'),
  c('a10_max','person',523,348,'Max, régisseur','Max a déplacé l’en-tête du tableau pour que les enfants puissent signer le refrain imprimé à côté. Il n’a pas l’autorité pour transformer ces signatures décoratives en liste de noms publiable.','« Ce ne sont pas trois colonnes ; c’est trois usages du même bout de mur. »',['a10_minutes'])
 ],'La régie est étroite ; le meuble sur lequel on posait le tableau porte encore deux aimants.'),
 room('a10_print','Comptoir de l’imprimeur','green',[
  c('a10_batch','case',305,311,'Épreuve retirée','L’épreuve qui précédait l’affiche annonçait seulement la conservation du refrain. Le n° du document correspond à la question 1 de la feuille de régie.'),
  c('a10_note','note',652,251,'Courriel de préparation imprimé','Le lendemain du vote, le texte sur les noms devait être discuté par l’ensemble du groupe. Aucun résultat n’avait été transmis au comptoir.'),
  c('a10_ama','person',506,351,'Ama, imprimeuse','Ama a cru comprendre que les ronds étaient simplement des refus de paraître au programme, alors elle a traité le vote comme une opposition. Elle accepte une correction, mais veut conserver une version de l’erreur pour son équipe.','« La prochaine fois, il me faut la question entière, pas la photo de trois aimants. »',['a10_batch'])
 ],'Sous une lampe, l’encre de deux affiches voisines a séché de couleurs différentes.')
 ],
 theory:['Le vote a porté sur le refrain ; aucune décision sur les noms n’avait été prise.','Les habitants ont voté à la majorité pour retirer leurs noms du programme.','Le groupe a signé le programme à l’unanimité en posant ses noms près du tableau.'],
 proof:[['a10_minutes','a10_key'],['a10_minutes','a10_batch'],['a10_minutes','a10_note']],
 ending:'L’affiche attribue à un vote sur le refrain une décision que les habitants n’avaient pas prise. Tu fais rectifier le texte, sans publier de noms et sans interpréter des signatures décoratives comme un accord.',
 choices:[
  ['Inviter le groupe à tenir la discussion avant l’impression','Les participants établissent leur propre règle de crédit. Le refrain et le programme sont présentés comme deux décisions distinctes.','a10_discuss'],
  ['Imprimer provisoirement le spectacle sans noms','Le spectacle a lieu immédiatement. Le groupe fixe une nouvelle date pour décider calmement du futur programme.','a10_delay']
 ]
},
{
 title:'Le panier du jeudi', tone:'AFFAIRE 11 / LIVRAISON À CONTRETEMPS',
 brief:'La boulangère tient à apporter chaque jeudi un panier à une permanence de quartier. Depuis la fermeture de l’entrée principale, les bénévoles disent qu’ils ne reçoivent plus rien. Elle produit les tickets de livraison, et le gardien montre exactement le même casier vide.',
 opening:'Tu arrives une minute avant sept heures. Le panier est encore chaud sous son tissu. La boulangère refuse de te le confier tant que tu ne lui as pas expliqué où les deux derniers ont terminé.',
 rooms:[
 room('a11_bakery','Fournil après ouverture','amber',[
  c('a11_label','note',306,249,'Étiquette du panier','L’étiquette imprimée indique « Bureau J ». En dessous, une pastille brune porte le texte « bâtiment J ». L’ancien responsable avait gardé le raccourci J pour le local du jeudi.'),
  c('a11_receipts','notebook',646,285,'Bordereaux de livraison','Les deux bordereaux récents reprennent la marque « J – loge » et sont signés A. M. Les dix anciens portent « J – salle » et des initiales différentes. Une signature confirme une réception, pas la bonne destination.'),
  c('a11_nora','person',509,351,'Nora, boulangère','Elle a gardé le même panier et repris à l’identique les étiquettes du jeudi. L’entrée temporaire lui a été indiquée par un panneau, pas par l’association.','« On m’a dit de laisser à la loge, je n’ai pas deviné qu’il y en avait deux. »',['a11_receipts'])
 ],'Le verre de la vitrine est encore chaud. Le panier sous le tissu fait de la buée.'),
 room('a11_pass','Passage de l’ancienne salle','blue',[
  c('a11_sign','photo',267,147,'Plan du passage','Le panneau provisoire fait passer par un couloir commun aux bâtiments J et K. Au croisement, le plan sépare la salle associative située en K du comptoir du bâtiment J.'),
  c('a11_box','case',623,315,'Casier bénévole','Le casier « permanence du jeudi » est au fond de la salle K. Il porte le nom de l’association mais pas de lettre. On n’y a conservé que des torchons propres.'),
  c('a11_val','person',508,349,'Val, bénévole','Val comptait récupérer le panier dans la salle elle-même. La permanence a toujours eu lieu le jeudi, même quand son local était celui de l’entrée principale.','« J, pour nous c’est jeudi. Ce n’est pas le nom de notre bâtiment. »',['a11_box'])
 ],'Des voix résonnent dans deux directions. L’ancien trajet, condamné par une bâche, donnait directement sur la salle.'),
 room('a11_desk','Loge du bâtiment J','green',[
  c('a11_tickets','notebook',301,280,'Double de réception','Deux signatures complètes « Adrien Marchal » correspondent aux heures des bordereaux. Faute de nom de destinataire, il a gardé les paniers pour le service d’accueil, où le pain est distribué le lendemain.', '', ['a11_receipts']),
  c('a11_map','map',651,145,'Trajet provisoire annoté','Le coursier a suivi le bâtiment plutôt que le jour. Le trajet relie bien le comptoir aux deux tickets ; il ne passe pas devant le casier de la permanence.'),
  c('a11_adrien','person',507,349,'Adrien, à la loge','Adrien se proposait de demander au fournil d’où venait ce pain. Sa collègue a pris les étiquettes pour un nouveau partenariat destiné à l’accueil.','« J’aurais dû appeler. Et je crois que j’aurais pu vous remercier il y a deux semaines. »',['a11_tickets'])
 ],'Une grande horloge surplombe deux paniers vides. Ils sont rangés à côté des parapluies prêtés au public.')
 ],
 theory:['Le détour a fait confondre le J de la permanence et le bâtiment J.','Le fournisseur a produit des bordereaux pour masquer deux livraisons annulées.','Les bénévoles ont volontairement laissé les deux paniers à la loge.'],
 proof:[['a11_receipts','a11_tickets'],['a11_label','a11_map'],['a11_sign','a11_tickets']],
 ending:'La loge avait reçu les paniers et les avait distribués, mais la permanence n’a rien eu. Tu remplaces le raccourci J par le nom de la permanence et un point de remise clairement indiqué au carrefour. Personne n’a perdu de pain ; certains ont perdu un rendez-vous.',
 choices:[
  ['Demander un autre panier pour servir les deux accueils','Nora accepte un mois d’essai, à condition d’avoir un panier plus petit pour la loge. Les deux services s’organisent séparément.','a11_extend'],
  ['Garder l’engagement envers la permanence uniquement','Nora accompagne le premier panier jusqu’au bon casier. Adrien installe des flèches que les deux associations peuvent lire sans se tromper.','a11_route']
 ]
},
{
 title:'Les cloches d’étiage', tone:'AFFAIRE 12 / DÉPÔT DE CRUE',
 brief:'Pendant une crue, la ville a demandé le déplacement préventif des six cloches de la rive basse. Après la décrue, quatre reviennent. Pour les deux autres, le transporteur a une destination et le propriétaire en a une autre ; les deux documents reprennent la même date.',
 opening:'À deux mètres du pont, une marque sur un mur dit jusqu’où l’eau est montée autrefois. Aujourd’hui, quelqu’un a relevé à la craie un second trait, plus bas, sous lequel il a écrit : « On rend ce qu’on peut ». Tu ignores encore qui est ce « on ».',
 rooms:[
 room('a12_quay','Quai du dépôt','blue',[
  c('a12_measure','map',297,145,'Repères sur le mur','Le nouveau trait désigne le dépôt provisoire que les équipes pouvaient utiliser pendant la crue, pas l’entrepôt léger de la ville : ce dernier était précisément sous le niveau d’évacuation.'),
  c('a12_six','notebook',635,276,'Liste des six cloches','Les cloches ont toutes un numéro de fonderie : D-81 à D-86. Les deux non revenues sont D-83 et D-85. La colonne « retour » est vierge pour les six, y compris les quatre déjà déposées au quai.'),
  c('a12_lou','person',515,350,'Lou, manutentionnaire','Les quatre premières avaient une destination de retour indiquée à la main. D-83 et D-85 étaient déjà séparées lorsque Lou a pris sa pause, mais toutes les six portaient leur numéro de fonderie.','« J’ai compté du bronze, pas des lignes dans un tableur. »',['a12_six'])
 ],'Le fleuve a baissé. Une bâche dépose ses dernières gouttes sur un chariot vide.'),
 room('a12_depot','Dépôt provisoire','green',[
  c('a12_return','note',288,234,'Consigne de retour','Le déplacement pendant la crue n’autorisait qu’une mise à l’abri temporaire. Après la décrue, les biens sont remis à la rive basse sur vérification du numéro de fonderie, sauf mention signée du propriétaire.'),
  c('a12_pair','notebook',653,283,'Doubles de livraison','Les fiches de D-83 et D-85 portent un nouveau code à droite, M-26/83 ou M-26/85, et deux destinations « dépôt réaffectation ». Le seul texte signé précise pourtant « mise à l’abri », sans cession.'),
  c('a12_zoe','person',518,348,'Zoé, coordinatrice','Elle a consulté deux listes pendant la décrue. L’une concernait les secours, l’autre des biens dont le statut devait être revu plus tard. Une personne a rangé les deux listes dans le même bac.','« Les cloches n’ont pas été perdues en route. Il faut regarder qui les considérait déjà à rendre et qui voulait encore trier. »',['a12_pair'])
 ],'L’air du dépôt est sec malgré des traces de limon sur les semelles. Les notes encore humides sèchent sur un carton aplati.'),
 room('a12_atlas','Atelier des inventaires','amber',[
  c('a12_found','case',305,315,'Cloches sous deux housses','Tu lis D-83 puis D-85 au bord du bronze. Rien n’indique qu’elles ont quitté le dépôt après la décrue. Elles ont simplement été installées dans la travée de réaffectation.', '', ['a12_pair']),
  c('a12_map','map',654,142,'Plan de revue des cotes','La carte n’est pas un plan de secours : elle cercle des pièces dont le droit de propriété n’a pas encore été confirmé. Les biens restitués ne sont pas entourés. Dans sa marge, « réaffectation dès passage miroir », avec renvoi à M-26.', '', ['a12_pair','a12_return']),
  c('a12_simon','person',503,346,'Simon, cartographe','Simon certifie avoir tracé uniquement les zones de sécurité. Les cercles de statut et la note en marge ne sont pas de lui. Il reconnaît les références miroir, mais n’a jamais eu le droit de décider une réaffectation.','« Je dessine où les choses sont. Cette personne s’intéresse surtout à celles dont personne ne vérifie le nom au bon moment. »',['a12_map'])
 ],'Des plans anciens pendent le long d’une règle en bois. Les housses portent de la poussière de plâtre, pas des taches de crue.')
 ],
 theory:['Les deux cloches sont au dépôt : une liste de réaffectation a remplacé la consigne de retour.','Les deux cloches ont été emportées par la crue avant leur évacuation.','Le cercle sur la carte prouve que le cartographe a acheté les cloches.'],
 proof:[['a12_return','a12_pair'],['a12_pair','a12_found'],['a12_map','a12_return']],
 ending:'Les deux numéros concordent. Les cloches restent propriété de la rive basse et y repartent. Tu archives une copie du relevé : les annotations ajoutées ne ciblent pas les plus belles pièces, mais celles dont le droit de retour risque d’être discuté.',
 choices:[
  ['Demander une double validation pour les restitutions contestées','La ville distingue les consignes provisoires des décisions de propriété. Zoé te communiquera les prochaines anomalies de cote avant la remise.','a12_audit'],
  ['Traiter le retour des deux cloches sans ouvrir d’audit général','La rive basse récupère les cloches avant la reprise. La copie annotée reste dans ton carnet pour les affaires ultérieures.','a12_direct']
 ],
 cross:{from:'a9_mirror',requires:['a12_pair','a12_map'],label:'Rouvrir le bordereau M-26',text:'Sur la gravure, M-26 ne faisait que renvoyer à une fiche. Ici on exploite le même mot pour désigner une opération : des biens temporairement déplacés sont devenus candidats à la réaffectation. Quelqu’un a pu lire le document d’époque sans adopter sa règle de protection.'}
},
{
 title:'Le portrait sans modèle', tone:'AFFAIRE 13 / EXPOSITION DE QUARTIER',
 brief:'Un musée de quartier veut créditer la personne qui a posé pour un ancien portrait. Deux personnes reconnaissent une proche, et les deux apportent une photo à l’appui. La commissaire a déjà imprimé le nom le plus souvent cité.',
 opening:'Dans un couloir encombré de cimaises, tu peux marcher entre les portraits encore retournés. Le seul cadre visible montre une femme qui regarde à gauche. Ce qui te frappe le plus dans la pièce, c’est un miroir qu’on a posé au sol.',
 rooms:[
 room('a13_hall','Salle des cimaises','amber',[
  c('a13_frame','photo',286,147,'Portrait exposé','La personne porte le bouton blanc à sa gauche. Sous le bouton, trois traits dessinent un vêtement à carreaux. La signature de l’artiste, elle, est lisible à l’endroit.'),
  c('a13_print','note',651,245,'Bon à tirer du cartel','Le nom imprimé est celui de la tante d’Ange. Le carton se fonde sur un rapprochement proposé la semaine précédente mais ne cite aucun document du peintre.'),
  c('a13_ange','person',513,346,'Ange, cousine','Ange montre une photo où le bouton gauche, les carreaux et la posture coïncident. Elle n’a jamais vu sa tante poser et explique que la photo a été retirée d’un album pour l’exposition.','« Il y a quelque chose de la tante sur cette toile. Je ne peux pas vous dire si c’est elle tout entière. »',['a13_frame'])
 ],'Les couleurs des œuvres changent dès qu’on se baisse. Un cadre repose encore dans sa caisse.'),
 room('a13_room','Ancien atelier du peintre','blue',[
  c('a13_mirror','door',232,213,'Miroir sur trépied','Quand tu alignes le miroir comme sur le croquis, le carreau et le bouton changent de côté, mais pas la composition réelle de la toile. La marque des pieds du trépied correspond à la position du croquis.'),
  c('a13_sketch','notebook',633,280,'Croquis préparatoires','Un croquis décrit un pupitre à gauche et le modèle en reflet. Sur une page suivante : « emprunter la veste à Irène ; visage repris du croquis de Nora ; ne pas créditer comme portrait nommé ». Les dates précèdent le tableau.'),
  c('a13_paint','case',503,331,'Études de détails','La feuille « veste » zoom sur le bouton et les carreaux. La feuille « Nora » montre les yeux et le nez. La toile reprend précisément deux de ces zones et a inventé le profil de la bouche.', '', ['a13_sketch'])
 ],'Le miroir porte encore un rideau. Des taches de peinture ont la forme du bord d’une chaise.'),
 room('a13_records','Photothèque familiale','green',[
  c('a13_album','photo',317,150,'Photo entière de la veste','Au bord que la version publique a coupé, une inscription « prête la veste avant samedi » date de l’hiver précédent. Le bouton de gauche est une note de costume, pas une preuve d’identité.'),
  c('a13_receipt','note',647,253,'Billet de retour daté','Le billet signé de l’artiste rend la veste à Irène l’année du portrait. Il ne remercie personne pour une séance de pose et ne tranche pas à lui seul la question du visage.'),
  c('a13_lila','person',511,348,'Lila, responsable du fonds','La seconde photo présentée par un proche montre effectivement Nora. L’état civil confirme que ce sont deux personnes différentes. Lila demande si elle peut parler du travail sur modèles assemblés plutôt que de trancher entre deux familles.','« Je crois qu’on a demandé à la toile de choisir quelqu’un. Elle n’a pas été faite pour ça. »',['a13_album'])
 ],'Deux tasses attendent à côté d’un cadre qu’on n’a pas encore retourné.'),
 ],
 theory:['Le tableau compose un visage et un vêtement distincts ; ce n’est pas un portrait nominatif unique.','Le bouton prouve que le tableau représente intégralement Irène.','La photo de Nora prouve que chaque détail de la toile vient de Nora.'],
 proof:[['a13_sketch','a13_paint'],['a13_sketch','a13_album'],['a13_sketch','a13_receipt']],
 ending:'Le visage et le vêtement proviennent bien de deux sources ; la toile a encore pris des libertés avec ces deux apports. La commissaire retire le nom unique. Pour une fois, remettre un peu d’incertitude dans le texte le rend plus exact.',
 choices:[
  ['Proposer un cartel sur la composition sans nommer les personnes','Le musée explique le mélange des sources sans afficher de photos de famille. La commissaire invite les proches à lire le nouveau texte en avant-première.','a13_nameless'],
  ['Proposer un dossier de médiation avec les familles qui souhaitent participer','La toile est présentée sans nom. Trois semaines plus tard, la médiation raconte séparément la veste, les études du visage et ce que les familles acceptent de transmettre.','a13_together']
 ]
},
{
 title:'Le bal des sièges vides', tone:'AFFAIRE 14 / RÉAFFECTATION',
 brief:'Les organisateurs du bal de quartier trouvent la salle vidée de la moitié de ses chaises ; un inventaire récent les donne à une association qu’ils ne connaissent pas. La présidente soupçonne un coup de pression avant le vote des subventions, mais un groupe de couture assure les avoir transportées avec un justificatif.',
 opening:'Dans le parquet rayé de la salle, des traces plus claires dessinent les rangées manquantes. La présidente a disposé le seul siège pliant qui reste face à toutes les places vides.',
 rooms:[
 room('a14_ball','Salle des fêtes','amber',[
  c('a14_list','notebook',291,276,'Fiches des rangées','Les rangées B et C sont les seules prêtées par plusieurs familles pour les bals annuels. Ce sont aussi les seules qui manquent. Leur statut n’a pas été confirmé depuis la dernière reprise d’inventaire.'),
  c('a14_sign','photo',649,147,'Photo des plaques','Sous trois pieds, des plaques familiales portent « jusqu’en septembre » et des numéros S-B/C. On distingue plus loin des chaises de la ville qui portent des plaquettes métalliques d’un autre type.'),
  c('a14_ines','person',512,349,'Inès, présidente','Elle n’a jamais reçu de demande de cession et compte prévenir la presse. Il y a bien un vote cette semaine, mais pas de lien entre ce vote et l’absence des chaises qu’elle puisse établir.','« Expliquez-moi d’abord pourquoi ils ont choisi ces chaises et pas les autres. »',['a14_list'])
 ],'Les pas résonnent loin. Sur une table, une bouteille d’eau attend un orchestre qui n’a pas encore répété.'),
 room('a14_seams','Local du groupe de couture','green',[
  c('a14_bottom','case',295,319,'Plaques sous les chaises','Plusieurs numéros B et C concordent avec la photo du bal. Les chaises ont été rapportées ici à partir d’un bon de mise à disposition ; les marques de prêt sont restées visibles.', '', ['a14_sign']),
  c('a14_order','note',653,249,'Bon à coin plié','Le document dit « rendre visible le fonds » en intitulé et propose un autre lieu de consultation. En bas, une mention « transfert permanent » a été ajoutée sur la version tamponnée. Aucune signature du propriétaire ne figure après cet ajout.'),
  c('a14_anna','person',519,343,'Anna, couturière','Anna croyait équiper une représentation publique pour un seul mois. Personne n’a expliqué au groupe que le transfert avait été rendu permanent dans un inventaire.','« Les chaises sont venues pour des gens, pas pour nos comptes. Si on doit les rendre, on les rend. »',['a14_order'])
 ],'Des patrons de vestes pendent sur le dossier des chaises. Une étiquette de fil cache en partie une plaque ancienne.'),
 room('a14_admin','Bureau des locaux partagés','blue',[
  c('a14_trace','notebook',278,285,'État avant et après','« Rendre visible le fonds » était le titre d’une liste de consultation signée par deux agents. Une version suivante garde le titre mais transforme seulement les lignes à propriétaires multiples en « transfert permanent ». L’historique atteste la date ; il ne donne pas le nom de la personne qui a demandé ce changement.', '', ['a14_order','a14_list']),
  c('a14_compare','map',657,150,'Matrice des statuts','Le formulaire distingue rendre consultable, prêter et céder. Une copie de liste ne remplace jamais l’accord de tous les prêteurs. Les seuls statuts modifiés sont ceux qui n’avaient pas été revus lors du précédent contrôle.'),
  c('a14_assist','person',512,345,'Mounir, gestionnaire','Il a bloqué une nouvelle vague de transferts en voyant qu’ils ne contenaient plus d’expiration. Il n’a pas reconnu d’auteur. Il refuse de signer une date de retour fictive et préfère que les familles répondent.','« On nous a annoncé une consultation ; les lignes se sont mises à parler autrement. »',['a14_trace'])
 ],'Les boîtes de documents sont marquées au crayon, sauf une dont la cote a été recouverte par un papier blanc.')
 ],
 theory:['Une version corrigée a présenté comme permanent un simple accès aux chaises prêtées.','Les familles ont donné toutes les chaises au groupe de couture.','Le vote des subventions prouve que la présidente a organisé la disparition.'],
 proof:[['a14_trace','a14_compare'],['a14_trace','a14_bottom'],['a14_order','a14_compare']],
 ending:'Les familles n’ont rien signé pour changer la durée ou le lieu de prêt. Les chaises retournent au bal et le groupe de couture reçoit des sièges municipaux qui peuvent lui être attribués. Tu conserves deux détails : le détournement suit le statut des objets ; le vocabulaire d’ouverture au public a servi à légitimer un changement permanent.',
 choices:[
  ['Remettre une chronologie documentée aux deux associations','Les deux équipes définissent une remise commune et refusent de présenter les couturières comme responsables. Inès annule sa conférence de presse.','a14_chronology'],
  ['Faire restituer les chaises et réserver la chronologie aux propriétaires','Le bal ouvre avec ses chaises habituelles. Les familles reçoivent chacune l’historique de leurs objets, sans diffusion des autres noms.','a14_owners']
 ],
 cross:{from:'a12_map',requires:['a14_trace','a14_compare'],label:'Comparer les statuts ciblés',text:'Au dépôt, les cercles entouraient les droits de propriété non confirmés. Ici, les lignes modifiées présentent le même point faible. Le coin plié n’est pas la signature d’un individu : la sélection des lignes, elle, raconte une méthode.'}
},
{
 title:'La planche-contact', tone:'AFFAIRE 15 / PIÈCE X',
 brief:'Le laboratoire photographique doit rendre un lot d’images de repérage aux archives. Un tirage a été décrit comme la preuve qu’une personne est entrée dans l’annexe en 2011. L’homme du badge 17 y figure, mais certains détails ne cadrent ni avec le lieu ni avec la date portée au catalogue.',
 opening:'De toutes les places dans le laboratoire, Aude t’a laissé celle où le plafonnier ne se reflète pas sur les photos. À côté du plateau, un papier griffonné demande de ne pas confondre « une place dans la série » et « ce que la série montre ». Tu poses ton carnet à côté.',
 rooms:[
 room('a15_lab','Laboratoire des tirages','blue',[
  c('a15_claim','photo',291,146,'Tirage cité comme preuve','Le badge 17 et les lambris rappellent la vieille photo de gala. Le tirage montre pourtant plusieurs bordures coupées. Le coin inférieur a une bande mate qui ne figure pas sur le négatif, et le numéro imprimé dans la marge appartient à l’agrandissement.'),
  c('a15_contact','notebook',648,277,'Planche de la série 2011','Sur la vue voisine, l’homme au badge est encore au gala. On retrouve la même couture de manche qui touche le bord du cadre, la même personne au premier plan et les mêmes lambris. Sur la planche, l’image appartient clairement à la séquence du gala.', '', ['a15_claim']),
  c('a15_aude','person',513,351,'Aude, photographe','Aude a développé le lot récemment. Elle a recadré les angles à la demande du dossier mais refuse de transformer un décor coupé en lieu vérifié. Au crayon, elle a conservé le numéro du négatif à côté de la commande.','« Je peux vous dire d’où vient l’image. Dire où est cette porte, c’est une autre question. »',['a15_contact'])
 ],'Une bande de lumière jaune s’arrête devant les bacs. Les planches sont posées entre deux feuilles de verre.'),
 room('a15_hall','Vestibule du gala','amber',[
  c('a15_rail','door',237,218,'Lambris du vestibule','La rainure triple et la plaque près de la patère correspondent au fond de la planche. La porte indiquée « Annexe » a une autre hauteur de poignée et aucun lambris de ce type.'),
  c('a15_flyer','note',645,243,'Programme du gala','Les badges d’accès secondaire étaient prêtés aux personnes chargées du transport des étuis. Le programme confirme le jour de la séquence ; il ne donne pas le nom de la personne qui a porté le badge pendant cette photo.'),
  c('a15_em','person',523,350,'Emma, ancienne bénévole','Elle reconnaît le coin de la photo, près de la petite table qui servait à rendre les badges. Elle n’a pas reconnu le visage. Elle rappelle qu’une même personne pouvait porter le badge pendant plusieurs minutes et le rendre ensuite.','« Il faut arrêter de demander à ces photos de remplacer ce qu’on n’a pas noté. »',['a15_rail'])
 ],'La patère en métal n’a pas changé depuis le gala. Les tables, elles, ont été déplacées plusieurs fois.'),
 room('a15_index','Dépôt des reproductions','green',[
  c('a15_stack','case',306,319,'Caisse des copies de consultation','Certains paquets ont un coin replié et d’autres non. Avant les révisions d’inventaire, le pli signalait seulement une image recadrée ou une coupe de texte. On en trouve dans des séries qui n’ont jamais circulé en dehors de la photothèque.'),
  c('a15_line','notebook',651,278,'Catalogue avant reprise','La mention initiale est « badge visible, lieu à confirmer par la planche ». La mention récente « entrée annexe » reprend l’indice visuel mais supprime la réserve. Les références du tirage et du négatif sont toutes deux présentes.', '', ['a15_contact','a15_stack']),
  c('a15_pair','map',511,155,'Rapprochement reproductions et M-26','La table d’origine sépare le sujet proposé, la pièce et le contrôle de provenance. Le catalogue récent ne conserve que la pièce et le sujet. Le document montre que cette façon de rapprocher deux références existait avant la campagne de réaffectation ; personne n’y est nommé comme commanditaire.', '', ['a15_line'])
 ],'Au fond d’un cylindre gris, un papier indique que le classeur a reçu deux copies mais qu’une seule provient du laboratoire.')
 ],
 theory:['Le recadrage montre le vestibule du gala ; il ne prouve aucune entrée dans l’annexe.','Le badge 17 permet d’identifier la personne et prouve son entrée dans l’annexe.','Le coin plié suffit à attribuer toutes les copies à un seul faussaire.'],
 proof:[['a15_contact','a15_rail'],['a15_contact','a15_line']],
 ending:'Tu corriges la localisation et rends au dossier sa réserve d’origine : l’image prouve ce qu’elle montre, pas le passage d’une porte. Le rapprochement conserve une piste utile sur le mode opératoire de la reprise des inventaires, sans faire d’un détail visuel une identité.',
 choices:[
  ['Joindre au dossier la planche et une note de prudence','L’ancienne image redevient exploitable avec son contexte. Les archives conservent une note signalant qu’aucune entrée n’a été démontrée par ce tirage.','a15_context'],
  ['Limiter la copie de travail et déposer la planche auprès du fonds d’origine','Le tirage est rendu sans diffuser de visages hors contexte. Un renvoi précis indique où consulter la série complète.','a15_limited']
 ],
 cross:{from:'photo',requires:['a9_mirror','a15_contact','a15_pair'],label:'Rapprocher le badge 17 et M-26',text:'La photo ancienne donne un accès possible, le bordereau donne une cote possible ; aucune des deux choses n’est une permission démontrée. La Table des retours servait à vérifier ce genre de distinction. La reprise contemporaine en garde les codes, mais pas le contrôle.'}
}
];
