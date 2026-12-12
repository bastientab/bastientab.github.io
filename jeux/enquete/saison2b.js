const c=(id,kind,x,y,label,text,quote='',needs=[])=>({id,kind,x,y,label,text,quote,needs});
const room=(id,label,palette,props,description,theme)=>({id,label,palette,props,description,theme});

export const casesB=[
{
 title:'L’image de 20 h 04', tone:'AFFAIRE 16 / IMAGE TROMPEUSE',
 brief:'L’affiche de l’exposition montre une toile qu’on croyait déjà décrochée. L’heure de la photo accuse Maël, le seul volontaire encore sur place. L’artiste exige que l’on reconstitue la soirée avant de signer un signalement.',
 opening:'Le vernissage est fini. Sur la place, on entend la galerie démonter ses grilles. Maël t’attend sur les marches avec son badge déchiré : il l’a rendu avant qu’on le lui demande.',
 rooms:[
 room('b16_gallery','Galerie de la Verrière','green',[
  c('b16_frame','photo',234,175,'Mur sous la verrière','Quatre crochets et deux rectangles plus clairs. Le plus petit correspond à une toile que la galeriste avait retirée pour une retouche. Le cartel est resté.'),
  c('b16_press','photo',629,210,'Photo envoyée à la presse','L’image affiche 20 h 04 dans ses informations. Dans le verre au mur, on voit le néon de l’entrée s’éteindre à mi-chemin. Dans le cadre, la toile est encore là.'),
  c('b16_door','door',132,275,'Panneau d’accueil','Le tableau de fermeture indique que le néon reste allumé jusqu’au départ du dernier visiteur, sauf déclenchement consigné. Le rideau métallique n’est pas commandé par le même circuit.'),
  c('b16_mael','person',515,346,'Maël, bénévole','Il a passé la serpillière après le départ de l’artiste. Il se souvient d’avoir heurté le cadre vide de l’ancien cartel, pas d’avoir vu la toile.','« La photographe l’a reprise avant que je rentre, il pleuvait déjà. »')
 ],'Le verre est encore chaud sous les spots ; dehors, la rue a pris la couleur du soir.','gallery'),
 room('b16_control','Local des compteurs','blue',[
  c('b16_neon','notebook',313,254,'Main courante de la Verrière','Une extinction du néon à 19 h 47, contrôle préalable à la fermeture. Aucun autre test de la semaine. Le badge de Maël a servi à la porte du vestiaire à 19 h 58.'),
  c('b16_invoice','note',658,247,'Bon de retouche signé','Toile remise par Élise à la restauratrice à 19 h 54. Départ d’accord avec la fiche d’exposition, puis retour prévu le mercredi. Le format permet d’identifier la toile.'),
  c('b16_keeper','person',520,351,'Élise, galeriste','Elle reconnaît sa signature sur le bon. Le fichier photo ne lui est arrivé que le lendemain ; elle a pris 20 h 04 pour l’heure réelle.','« Le cartel devait rester. On a gardé le trou au mur pour l’accrochage du retour. »',['b16_invoice'])
 ],'Un vieux ventilateur fait battre une fiche de maintenance.','office'),
 room('b16_darkroom','Laboratoire photo','amber',[
  c('b16_camera','case',298,308,'Boîtier de la photographe','Lors du réglage, l’horloge du boîtier affichait 18 h 17 contre 18 h 00 à la pendule du laboratoire. Le décalage figurait au carnet deux jours avant la prise de vue.', '',['b16_press']),
  c('b16_edit','notebook',613,267,'Cahier de retouche numérique','Une fiche d’export indique une correction de contraste et la référence du fichier original. Le cadre et le reflet sont déjà visibles avant export.'),
  c('b16_adele','person',512,348,'Adèle, photographe','Elle se souvient du clignotement dans son viseur. La photographie a été prise juste avant que le néon s’éteigne complètement, sans traitement de l’heure par son logiciel.','« Mes originaux ont les mauvaises heures ; je n’aurais pas dû les envoyer sans le préciser. »',['b16_camera'])
 ],'L’établi est encombré de gaines, de boîtes noires et de gants de coton.','workshop')
 ],
 theory:['La photo précède le passage de Maël : prise à 19 h 47, elle montre l’œuvre avant son départ autorisé à 19 h 54.','Maël a décroché la toile après 20 h, puis antidaté le bon de retouche.','La photographe a ajouté la toile dans l’image après l’export.'],
 proof:[['b16_camera','b16_invoice'],['b16_neon','b16_invoice']],
 ending:'Le reflet date la prise de vue indépendamment du boîtier. Une fois les dix-sept minutes retirées, il n’y a plus de conflit avec le bon signé. La restauratrice confirme l’arrivée de la toile et Maël récupère son badge.',
 choices:[
  ['Demander une rectification visible dans la galerie','Un petit cartel précise la véritable heure de la photo, sans nommer Maël. Lors du raccrochage, il revient pour donner un coup de main.','b16_public'],
  ['Garder la rectification dans le dossier interne','Maël est rétabli auprès de l’équipe, mais n’a pas à lire le récit de la soirée sous l’affiche. Il choisit de revenir plus tard.','b16_private']
 ]
},
{
 title:'Le moulin hors de sa caisse',tone:'AFFAIRE 17 / RESTITUTION',
 brief:'Une maquette de moulin devait revenir au foyer dont les résidents l’ont construite. La caisse revenue est pleine, mais trop lourde. Le musée s’appuie sur une fiche à coin plié pour prétendre que le retour est correctement enregistré.',
 opening:'Un ancien du foyer pose une vieille roue dentée sur ton bureau. Il la tourne du doigt. « On a mis deux ans à finir le vrai mécanisme. Ce qu’ils nous ont rendu, ça ne tourne même pas. »',
 rooms:[
 room('b17_foyer','Salle commune des Tilleuls','amber',[
  c('b17_wheel','case',277,296,'Roue de rechange','La roue possède douze dents ; l’une a été volontairement raccourcie pour compenser une irrégularité du bois. Sur la maquette des résidents, l’axe porte trois bagues.'),
  c('b17_group','photo',640,176,'Photo du concours','Sur l’agrandissement, trois bagues brillent près de l’axe. L’écriteau de l’exposition indique « Prêt M-216 », et non « entrée définitive ».'),
  c('b17_roger','person',505,350,'Roger Lazare','Il ouvre la caisse avec toi. Le moulin enfermé n’a pas d’axe traversant : le mécanisme visible n’est qu’une frappe peinte. Il croit d’abord que le musée l’a remplacé pendant l’exposition.','« Notre première version était comme celle-là. Elle servait surtout aux démonstrations. »')
 ],'Une pendule à l’heure et une au cadran vide se font face au-dessus du buffet.','lounge'),
 room('b17_loading','Quai intérieur du musée','blue',[
  c('b17_tags','note',240,224,'Étiquettes M-216 et D-021','La maquette prêtée est identifiée M-216. D-021 désigne une copie didactique de même format. Chaque caisse porte son identifiant au revers de la poignée, sous le carton extérieur.'),
  c('b17_load','notebook',626,266,'Journal de chargement','La poignée D-021 a été lue à la sortie, mais le carton M-216 a été attaché par-dessus. Le second mouvement d’origine a été renvoyé en réserve faute de créneau.'),
  c('b17_original','case',328,310,'Caisse demeurée en réserve','Sous la poignée, l’identifiant M-216 est intact. À travers l’ouverture de contrôle, on voit trois bagues métalliques et la dent écourtée de la roue.','',['b17_tags','b17_wheel']),
  c('b17_inez','person',552,351,'Inès, manutentionnaire','Elle distingue les deux caisses à la poignée et non au poids : on ajoute du lest à certaines maquettes pour les présentations.','« Qu’un carton dise la bonne chose ne fait pas voyager la bonne caisse. »',['b17_load'])
 ],'Le quai est si calme qu’on entend craquer la sangle bleue sous les allées et venues.','warehouse'),
 room('b17_record','Bureau des mouvements','green',[
  c('b17_fold','photo',306,185,'Fiche de restitution au coin plié','Elle ne contient que M-216 et une date. Le pli est droit et traverse le numéro, au lieu de libérer l’espace prévu pour inscrire un renvoi.'),
  c('b17_register','notebook',645,257,'Table des retours, feuillet ancien','Deux lignes se répondent : M-216 / T-074 côté musée, T-074 / M-216 côté foyer. Dans ce registre, l’objet et la déclaration de remise doivent se désigner mutuellement. Un coin replié à la main libère la marge ; le pli n’est pas une validation.','',['b17_fold','b17_group']),
  c('b17_archive','person',518,346,'Sabine, responsable des mouvements','Elle a validé le carton, pensant que le coin plié signifiait que la Table avait été consultée. Tu lui demandes d’ajouter les deux références avant d’organiser le vrai retour.','« J’ai fait confiance à un signe. Le signe ne savait pas ce qu’il y avait dans la caisse. »',['b17_register'])
 ],'Un vieux cahier est posé sous le vocabulaire plus récent des logiciels de collecte.','archives')
 ],
 theory:['La copie D-021 a quitté le musée avec le carton M-216. La maquette originale est restée en réserve.','Le musée a perdu le moulin original durant l’exposition et glissé une copie pour le cacher.','Le pli sur la fiche établit que le foyer a accepté une restitution définitive de la copie.'],
 proof:[['b17_original','b17_load'],['b17_tags','b17_load']],
 ending:'La maquette est reconnue en réserve et réexpédiée sous les deux références concordantes. Le coin plié explique une fausse confiance administrative ; il ne suffit pas pour conclure à un échange volontaire.',
 choices:[
  ['Ouvrir les deux caisses avec Roger et Inès','Roger montre la mécanique aux manutentionnaires. À la prochaine restitution, Inès propose de comparer avec le destinataire les deux clés d’identification.','b17_workshop'],
  ['Faire vérifier par écrit toutes les restitutions du mois','Plusieurs cartons ont été réemployés ; Sabine les fait retirer. La maquette revient au foyer à huis clos, sur demande de Roger.','b17_review']
 ],
 cross:{from:'slip7',requires:['b17_register','b17_fold'],label:'Comparer le préfixe C-43 et les deux renvois',text:'Sur les anciennes fiches, supprimer une des deux références supprime la vérification, pas seulement une précision. Le dossier C-43 et la maquette ont la même fragilité : l’intitulé affiché peut survivre alors que le chemin pour le vérifier a disparu.'}
},
{
 title:'La lumière manquante',tone:'AFFAIRE 18 / VITRAIL',
 brief:'Le vitrail du pavillon devait faire réapparaître, chaque midi, un petit oiseau bleu sur le sol. Depuis dimanche il ne le fait plus. Les bénévoles accusent ceux du jardin voisin, qui ont taillé la haie la veille.',
 opening:'Un dessin d’enfant est épinglé à l’entrée : l’oiseau y fait la taille d’une chaise. Sur la pierre du pavillon, il ne restait habituellement qu’une lumière de la taille d’une main.',
 rooms:[
 room('b18_pavilion','Pavillon du jardin','green',[
  c('b18_window','photo',279,191,'Verrière complète','Vu à la lumière du jour, le petit oiseau est toujours là : ses jointures et ses bords semblent intacts. Le vitrage a donc changé de trajet ou de transparence, pas de forme.'),
  c('b18_marks','map',643,240,'Repères sur les dalles','Trois repères peints guident les visites. Une ancienne photo montre le bleu d’un oiseau près de la pierre du repère B. Depuis le remplacement du panneau voisin, le rectangle de lumière atteint A mais pas B.'),
  c('b18_tess','person',505,346,'Tess, jardinière','À midi, elle voit une trace bleu-gris dans la poussière de la bâche, à mi-hauteur, derrière l’échelle. En fin de visite, l’échelle et la bâche sont rentrées ensemble.','« Ce n’est pas là qu’on regarde d’habitude. On regarde tous par terre. »')
 ],'Les ombres des feuilles glissent sur la pierre. Au milieu, la bâche de chantier ne bouge pas.','hall'),
 room('b18_work','Établi du vitrailliste','amber',[
  c('b18_route','map',329,180,'Plan du trajet lumineux','Le rayon doit traverser une fente latérale avant d’arriver vers B. Une bâche suspendue dans l’encadrement capterait l’image avant la dalle, sans soustraire l’oiseau au vitrail.'),
  c('b18_fabric','case',647,274,'Échantillon de bâche','L’échantillon est opaque au-delà d’une couche. Un panneau de la même bâche a été posé en double pendant la protection de la fenêtre.'),
  c('b18_path','notebook',240,282,'Carnet de fin de chantier','Les travaux sont terminés. La bâche du passage latéral est encore cochée « à lever ». La haie est notée au nord et n’est pas dans l’axe indiqué par le vitrailliste.'),
  c('b18_amina','person',524,351,'Amina, vitrailliste','Elle accepte une comparaison avec la bâche retirée sous surveillance. Elle ne trouve aucune marque d’un démontage récent du vitrage.','« On a protégé chaque chose fragile ici. C’est peut-être nous qui avons caché la plus jolie. »',['b18_route'])
 ],'Les chutes de verre sont rangées selon leur couleur, non leur mesure.','workshop'),
 room('b18_shed','Serre des bénévoles','blue',[
  c('b18_hedge','map',259,219,'Plan des tailles du jardin','La haie taillée se trouve derrière le pavillon, sur la face qui ne voit pas le soleil à midi. Le retrait de branches y a d’ailleurs augmenté la lumière diffuse.'),
  c('b18_draw','note',640,252,'Dessin de visite','Au dos, l’heure exacte notée est 12 h 42, pas midi civil. Les dimanches où l’oiseau paraissait absent, les groupes sont arrivés entre 12 h 35 et 12 h 49, ce qui inclut la fenêtre habituelle.'),
  c('b18_noon','photo',495,320,'Essai à 12 h 42','Bâche levée, l’oiseau bleu réapparaît près de B. Abaissée seule, elle le capte à mi-hauteur. Les autres paramètres sont restés les mêmes.','',['b18_path','b18_route','b18_draw'])
 ],'Un pot de terre humide maintient ouverts les plans qui prennent la lumière.','greenhouse')
 ],
 theory:['L’image de l’oiseau est interceptée par la bâche de chantier, sans disparition ni dommage du vitrail.','Les bénévoles ont modifié la haie de sorte que son ombre soit passée devant l’oiseau.','Les visiteurs sont tous entrés trop tôt pour observer le vitrail.'],
 proof:[['b18_route','b18_noon'],['b18_path','b18_noon']],
 ending:'Le trajet lumineux explique les apparitions à mi-hauteur. Tu fais constater l’essai, et l’oiseau reprend sa place sur la dalle sans remplacer une seule vitre.',
 choices:[
  ['Afficher l’explication à côté du vitrail','La pancarte transforme l’incident en petite expérience d’optique, et personne n’est nommé.','b18_explain'],
  ['Laisser les bénévoles guider la redécouverte','Le dimanche suivant, Amina et Tess lèvent ensemble la bâche devant les familles. Le pavillon retrouve son silence juste après.','b18_reveal']
 ]
},
{
 title:'La récolte des deux enveloppes',tone:'AFFAIRE 19 / CONSIGNE INVERSÉE',
 brief:'Une grainothèque a promis d’exposer les fèves de quatre familles. Deux enveloppes ont été confiées à la mauvaise famille. Sur la liste officielle pourtant, les numéros se suivent sans aucune rature.',
 opening:'Au bout d’un long couloir, une dame attend devant une poignée d’enveloppes kraft. Sur une seule, elle a écrit un prénom, à l’endroit où l’on met normalement une adresse.',
 rooms:[
 room('b19_seed','Guichet de la grainothèque','amber',[
  c('b19_numbers','notebook',250,265,'Liste lue au guichet','Les numéros 6 et 9 ont été imprimés au même format. Sur la version approuvée, un petit trait placé sous les deux chiffres indique leur sens. Le trait est visible sur la liste.'),
  c('b19_fold','note',660,231,'Lot de rabats retournés','Aucun signe ne distinguerait les deux numéros si le bord avec le trait était replié. Les rabats du lot ont précisément été fermés sur le bord imprimé.'),
  c('b19_queue','person',520,347,'Sarah, au guichet','Elle a remis les enveloppes en les tenant par la fermeture. Aucune étiquette nominative n’était exposée au public. En fin de matinée, elle a fait la tournée dans l’ordre inverse des présentoirs.','« On a pensé à garder les noms privés. On n’a pas pensé au sens dans lequel on retournerait les sachets. »')
 ],'De petites étiquettes déclinent des nuances de vert comme s’il s’agissait de peintures.','office'),
 room('b19_green','Serre de semis','green',[
  c('b19_draw','photo',280,195,'Photographies avant emballage','Au lot 6, les fèves sont uniformément sombres. Au lot 9, elles sont claires avec un bord irrégulier. Les photos datent de la répartition des graines, avant les enveloppes.'),
  c('b19_sample','case',658,299,'Godets témoins','Les deux séries de godets ont conservé, au pied des semis, quelques fèves de réserve de l’emballage originel. Les numéros correspondent aux photos du lot avant le guichet.'),
  c('b19_employee','person',523,348,'Jo, technicien de semis','Les graines visibles ne suffiraient pas à distinguer toutes les variétés du monde. Ici, les témoins ont été mis à part des deux lots précis à vérifier.','« On n’a pas deviné la variété ; on a gardé ce qui était arrivé le même jour. »',['b19_draw'])
 ],'Une cloche de verre produit un bruit sourd quand on la repose sur le bois.','greenhouse'),
 room('b19_house','Maison des jardiniers','blue',[
  c('b19_jars','case',319,304,'Pots apportés par les familles','Le sachet remis comme 6 contient des fèves claires. Le sachet remis comme 9 contient des fèves sombres. Les quantités sont correctes et les autres lots n’ont pas été ouverts.', '',['b19_sample']),
  c('b19_hand','map',632,191,'Schéma du présentoir','Le présentoir retournait les rabats vers le guichet pour laisser voir le reste au public. Dans cette seule position, avec les traits cachés, les numéros des deux sachets se lisent à l’envers.'),
  c('b19_family','person',516,353,'Madeleine, déposante','Elle souhaite retrouver la lignée de graines, pas faire publier les noms qu’elle avait demandé de laisser privés. Elle veut aussi que la grainothèque continue d’accepter les petits lots.','« Je veux que les bonnes pousses reviennent. Le reste n’a pas besoin d’être affiché. »',['b19_jars'])
 ],'La bouilloire vient de se taire. On distingue les deux pots alignés au bord de la nappe.','lounge')
 ],
 theory:['Seuls les lots 6 et 9 ont été intervertis au guichet : le rabat cachait les traits de sens et le présentoir retournait les étiquettes.','Les fèves ont muté pendant le transport, en changeant de couleur sans changer de sachet.','Toutes les numérotations ont été réécrites avant la distribution.'],
 proof:[['b19_hand','b19_jars']],
 ending:'Tu rends les deux lots, sans imposer aux familles d’expliquer en public ce qu’elles avaient choisi de garder privé. Trois nombres désormais distincts remplacent les deux chiffres faciles à retourner.',
 choices:[
  ['Ajouter un identifiant simple et sans nom aux sachets','Les familles peuvent encore déposer anonymement ; on distingue les nouveaux lots en les retournant ou non.','b19_anon'],
  ['Proposer une remise en main propre pour les petits lots rares','Madeleine rencontre une autre déposante. Elles échangent quelques fèves, cette fois par choix.','b19_personal']
 ]
},
{
 title:'La levée des scellés',tone:'AFFAIRE 20 / DOCUMENT DISCORDANT',
 brief:'Le comité de la Maison du Trait ouvre une enveloppe scellée après la séance. La décision imprimée autorise la sortie d’une tapisserie qui, à l’audience, devait rester exposée. Quatre personnes avaient signé le bord, mais aucune ne reconnaît le texte.',
 opening:'La présidente t’accueille dans une salle où chaque chaise a déjà été retournée sur sa table. Une seule chaise reste au sol. Sa propriétaire tenait le crayon.',
 rooms:[
 room('b20_hearing','Salle de la Maison du Trait','green',[
  c('b20_rough','notebook',285,279,'Sténogramme manuscrit','La tapisserie reste à la Maison du Trait jusqu’au rendez-vous de conservation. Une réserve ajoutée à la fin exige le contrôle du dernier point de couture bleu.'),
  c('b20_seal','photo',661,171,'Photo du scellement','Le pli de l’enveloppe coïncide avec un tampon circulaire. Les quatre personnes signent l’extérieur ; aucune ne paraphe l’intérieur sur cette photo.'),
  c('b20_oldchair','person',520,349,'Armand, président de séance','Il a lu la décision à voix haute. Au terme du vote il a demandé une copie du sténogramme. Son souvenir confirme la conservation, pas le texte de la feuille finalement produite.','« La forme du tampon n’a jamais dit ce qu’on mettait derrière. »')
 ],'Les ombres des chaises dessinent une même ligne au bas des murs.','stage'),
 room('b20_office','Bureau des procès-verbaux','amber',[
  c('b20_print','note',658,241,'Décision trouvée dans l’enveloppe','Elle porte « sortie autorisée mercredi ». Le prétendu repli est un gris imprimé et, au verso, le papier est lisse et sans pli. Dans le deuxième renvoi, un caractère a été remplacé par le très différent symbole étoile.'),
  c('b20_original','notebook',293,278,'Fiche carbone de la séance','Le double carbone porte la marque d’un vrai coin replié à la main. Les renvois E-86 / T-049 concordent. La formulation et la mention de la couture bleue correspondent au cahier de séance.','',['b20_rough','b20_print']),
  c('b20_codes','map',352,177,'Feuillet des codes d’impression','Le bas du document imprimé porte le code de lot P-04. Le bureau n’a reçu les carnets de cette série que ce mois-ci, après la séance datée dans le document.'),
  c('b20_sec','person',517,343,'Selma, secrétaire','Elle a choisi un carnet carbone parce que le comité avait demandé deux exemplaires. Au pliage final, le seul document qui a été montré aux signataires est l’enveloppe elle-même.','« Le tampon a tenu. C’est après la présentation du texte qu’on aurait dû vérifier ce qu’on signait. »',['b20_original'])
 ],'La lumière du bureau rend les papiers presque de la même couleur, à part le carbone.','office'),
 room('b20_loom','Atelier de tissage','blue',[
  c('b20_stitch','case',289,313,'Tapisserie et couture bleue','Le point prévu au procès-verbal est présent. La tapisserie n’a donc pas quitté l’atelier avant l’ouverture de l’enveloppe.'),
  c('b20_label','note',648,212,'Tampon de l’atelier','On reconnaît l’ancien code T-049 et son renvoi au numéro E-86. Aucun formulaire de l’atelier ne contient le caractère étoile.'),
  c('b20_mira','person',520,351,'Mira, restauratrice','Elle a reçu, avant l’ouverture de l’enveloppe, une consigne écrite la priant de préparer le départ mercredi. Elle n’a pas pu identifier l’expéditeur.','« La consigne citait un papier qui n’était pas encore public. C’est la seule chose que je peux affirmer. »',['b20_print','b20_label'])
 ],'Des fils sont rangés le long d’une règle ancienne. Un seul dépasse, d’un bleu profond.','workshop')
 ],
 theory:['Le texte autorisant la sortie n’est pas celui de l’audience : les signatures authentiques sur le bord n’authentifient pas la feuille imprimée.','Les signataires ont voté tous ensemble la sortie mercredi. Le tissage bleu n’a jamais été mentionné.','Le vrai coin plié est la marque du document trouvé dans l’enveloppe.'],
 proof:[['b20_original','b20_print'],['b20_original','b20_codes']],
 ending:'La sortie est suspendue ; le procès-verbal est établi à partir de la fiche carbone et du cahier. Le papier divergent est conservé. Un pli imprimé indique ici un faux signe de vérification, mais pas la personne qui l’a introduit.',
 choices:[
  ['Décrire le document divergent sans désigner de responsable','Le comité peut corriger sa procédure dès la prochaine séance. Mira garde ses notes, dans l’attente d’un contre-témoignage.','b20_procedure'],
  ['Geler les mouvements jusqu’au prochain recoupement','La tapisserie reste en place. Selma demande maintenant que chaque correction soit reliée à sa trace de départ et d’arrivée.','b20_hold']
 ],
 cross:{from:'b17_register',requires:['b20_original','b20_print'],label:'Distinguer le pli d’une vérification',text:'Sur le feuillet du moulin, le retrait d’une ligne a suffi à faire circuler la mauvaise caisse. Dans l’enveloppe le pli n’est même plus matériel : quelqu’un a reproduit la silhouette d’un geste de contrôle en ignorant comment il fonctionnait.'}
},
{
 title:'Le rappel entre deux prises',tone:'AFFAIRE 21 / ENREGISTREMENT',
 brief:'Une chorale se sépare après une dispute : on reproche à Zoé d’avoir récupéré un enregistrement de répétition pour une candidature. Les deux fichiers semblent pourtant de longueurs différentes, et aucun ne porte le même nom.',
 opening:'Zoé refuse d’ouvrir son audition devant les autres. « Tout le monde entend ma voix, mais personne n’écoute précisément ce qu’elle fait. » Tu sors un casque, un seul.',
 rooms:[
 room('b21_rehearsal','Salle des répétitions','amber',[
  c('b21_score','map',286,179,'Partition annotée','La quatrième mesure comporte une hésitation sur la note du soliste. A la dix-septième, l’accompagnateur a ajouté, pour cette répétition seulement, un court appel de trois notes.'),
  c('b21_chair','notebook',653,267,'Plan de placement','Le cabas métallisé de la cheffe était derrière le piano. Toute personne au micro près du banc entendait distinctement le raclement de sa boucle contre le pied de chaise.'),
  c('b21_zoe','person',521,350,'Zoé, choriste','Elle a utilisé la prise E, un essai capté par l’équipe pour sa candidature. Elle dit avoir emprunté le nom de la version révisée parce que le formulaire demandait un titre facile à lire.','« Le fichier s’appelait encore export final final… J’ai cru que le nom ne comptait pas. »')
 ],'Un siège bas est posé contre le piano. Le couvercle est fermé, mais on devine les doigts de poussière sur le bois.','stage'),
 room('b21_sound','Cabine d’écoute','blue',[
  c('b21_track','case',270,307,'Pistes à comparer','Dans le fichier de candidature, l’appel ajouté tombe à 1 min 20. Sur l’extrait incriminé du dossier, il tombe à 1 min 40. Le raclement, net sur chacun, se produit respectivement à 2 min et 2 min 30.'),
  c('b21_rate','note',656,232,'Rapport de rendu de la piste E','Un test exportait la présentation de l’audition à une vitesse de 1,25 fois celle du fichier source. Le nom E reste en revanche lié au contenu du fichier, indépendamment du titre choisi après export.'),
  c('b21_scratch','photo',406,192,'Marques au point de coupe','En ramenant les deux écoutes à la même vitesse, l’hésitation, l’appel et le raclement alignent leurs débuts et leurs fins. Le bruit exact dans sa longueur ne correspond pas au fichier F d’une autre séance.','',['b21_track','b21_rate','b21_score']),
  c('b21_laurent','person',538,351,'Laurent, régisseur','Il confirme avoir placé lui-même le formulaire et les deux versions de E dans le dossier. Il n’avait pas laissé la feuille de réglages visible dans la salle.','« On a lancé deux fichiers à des vitesses différentes, et on a comparé des minutes comme si elles étaient les mêmes. »',['b21_scratch'])
 ],'La cabine est assez petite pour que l’on voie une salutation à travers la vitre sans rien entendre.','studio'),
 room('b21_desk','Bureau des candidatures','green',[
  c('b21_receipt','note',262,242,'Accusé de réception de la piste E','La cheffe avait autorisé Zoé à transmettre une copie de E avec son audition. Le fichier F d’une séance collective est soumis à un accord différent.'),
  c('b21_checksum','notebook',616,288,'Table des fichiers de concours','Le titre saisi dans le formulaire reprend celui d’un brouillon de F, mais le rendu E n’a jamais changé de numéro d’enregistrement au studio.'),
  c('b21_conductor','person',517,346,'Agathe, cheffe de chœur','Elle se rappelle avoir accepté l’envoi à la fin de la répétition. Elle voudrait attendre que les voix cessent de monter avant d’inviter le groupe à comparer les deux extraits.','« Je veux des excuses. Et qu’on finisse le dernier morceau. Pourquoi faudrait-il choisir ? »',['b21_receipt'])
 ],'Une enveloppe blanche reste coincée sous un tampon trop lourd.','office')
 ],
 theory:['L’audition est un rendu accéléré de la piste E autorisée ; son titre ressemble à F mais l’enregistrement source n’est pas le même.','Zoé a couvert la voix d’une autre choriste en copiant une prise sans autorisation.','Les deux fichiers ont exactement la même vitesse et des interprètes différents.'],
 proof:[['b21_scratch','b21_receipt']],
 ending:'Tu démontres que l’appel et le bruit de chaise tombent à la même position une fois le facteur de vitesse retiré. La piste F n’a pas été envoyée. Zoé accepte de reparler au groupe si elle n’est pas forcée de rejouer l’audition devant tout le monde.',
 choices:[
  ['Organiser une écoute commune des seuls repères sonores','L’attention se déplace vers le banc et le court rappel. Le groupe reprend la répétition sans rejouer la partie de Zoé.','b21_listen'],
  ['Remettre une conclusion écrite et laisser Zoé choisir la suite','Agathe relit ta note à huis clos. Elle attend que Zoé revienne d’elle-même pour choisir une nouvelle date de concert.','b21_space']
 ]
},
{
 title:'La ligne qui n’allait nulle part',tone:'AFFAIRE 22 / DOSSIER MIROIR',
 brief:'Un vieux métier à tisser est promis à un centre pour élèves. Le dépôt l’oriente deux fois de suite vers un transit sans destination finale. Une association produit une dérogation historique pour transformer ce transit en remise définitive.',
 opening:'Tu reconnais la forme de la fiche avant les mots : le coin est trop gris, le dernier trait trop propre. Sur l’ancien plan du dépôt, un trait mène bien quelque part. Le trait n’a jamais été validé.',
 rooms:[
 room('b22_depot','Dépôt des réserves vivantes','green',[
  c('b22_object','case',264,308,'Métier et réglette témoin','La réglette porte la référence L-032. Le plan du centre lui donne un emplacement, mais rien dans l’état du métier ne permet de considérer que le transfert au centre a déjà eu lieu.'),
  c('b22_record','notebook',641,271,'Deux confirmations de transit','Un premier retour du document, puis une deuxième confirmation, renvoient tous deux au même bureau de transit. Aucun exemplaire n’identifie une personne ayant réceptionné la pièce.'),
  c('b22_runner','person',526,351,'Erell, coursière du dépôt','Elle a vu les caisses rester à leur point de départ. Le mot « transit » désigne un ordre sur le papier. Elle ne pouvait emporter le métier sans adresse ni bon de remise.','« On m’a donné deux directions identiques, et toujours aucune personne à qui parler. »')
 ],'Les couvertures trop courtes laissent voir les pieds des meubles alignés.','warehouse'),
 room('b22_maps','Annexe des plans et destinations','blue',[
  c('b22_grid','map',287,212,'Grille des acheminements','Un parcours validé possède une référence d’objet et une réception retour ; un parcours provisoire ne peut conserver de bordereau de remise. La colonne demandeur n’est pas la colonne validation.'),
  c('b22_exception','notebook',635,259,'Dérogation originale : abri temporaire','La dérogation T-018 autorisait le stationnement hors inventaire pour une seule exposition de deux jours. Elle cite le reçu de retour R-092, signé et daté. Le reçu décrit un pupitre, pas le métier.','',['b22_grid','b22_object']),
  c('b22_approval','note',336,306,'Grille des demandes récentes','Les deux demandes concernant le métier reprennent T-018 sous « visa final ». Les initiales de la validation apparaissent sur la version vierge du lot : l’image du visa existait avant le dépôt.','',['b22_exception','b22_record']),
  c('b22_tim','person',532,351,'Tim, documentaliste','Il peut vérifier les itinéraires déjà clos mais pas identifier l’auteur des scans. Il a gardé au crayon le dernier état des anciennes tables, là où le rapport numérique n’affiche plus que les demandes acceptées.','« On m’a appris à enlever les rayures du tableau. C’est pourtant la seule chose qui indique où une décision s’est arrêtée. »',['b22_approval'])
 ],'Un grand plan sur papier calque est roulé du côté où le tracé s’interrompt.','archives'),
 room('b22_corridor','Atelier sous la passerelle','amber',[
  c('b22_reception','note',246,234,'Accusé de réception du centre','Le centre mentionne la réservation d’un emplacement, pas la réception d’un objet. Le responsable est prêt à attendre le procès-verbal de remise.'),
  c('b22_spine','map',649,198,'Parcours annulé, calque conservé','Le parcours V-64 aboutit à l’ancienne salle de réception de la passerelle. Sur le registre original, la ligne a été rayée avant validation ; sur deux scans récents, la même ligne a été remise en circulation sans la rayure. Le parcours et la salle sont des pistes à recouper, pas la preuve d’une remise.','',['b22_approval','b22_reception']),
  c('b22_nada','person',513,349,'Nada, tutrice d’atelier','Elle reconnaît la passerelle sur le calque mais refuse d’identifier la silhouette d’un ancien membre à partir de cette seule information. Elle propose une vérification des dossiers réellement reçus dans la salle.','« Ne me demandez pas de mettre un nom à côté d’un trait. Demandez-moi plutôt quelle porte on ouvrait. »',['b22_spine'])
 ],'Dans l’atelier, le bruit des trains se coupe exactement au milieu d’une phrase.','workshop')
 ],
 theory:['La dérogation d’abri du pupitre ne vaut pas remise du métier : le dépôt a traité une pièce hors sujet comme une validation qu’aucun reçu ne confirme.','L’exception T-018 transfère définitivement chaque objet suivant le trajet de la passerelle.','Les deux confirmations de transit prouvent deux réceptions distinctes du métier.'],
 proof:[['b22_exception','b22_reception'],['b22_exception','b22_approval']],
 ending:'Le métier reste au dépôt et le centre obtient un véritable créneau de remise avec double confirmation. Les copies du parcours annulé donnent une direction à suivre. Tu as des dossiers précis à recouper, mais toujours pas de signature personnelle qui t’autorise à accuser quelqu’un.',
 choices:[
  ['Conserver une copie du calque au cabinet','Tim conserve l’original à plat. La passerelle est notée comme piste, et le centre reçoit la date corrigée sans mention d’un suspect.','b22_copy'],
  ['Confier le calque à Tim et lui demander un recoupement écrit','La piste reste documentée par sa source. Tim propose de vérifier d’abord les anciens reçus avant que tu n’aies besoin de sa mémoire.','b22_verify']
 ],
 cross:{from:'b20_original',requires:['b22_approval','b22_spine'],label:'Retrouver la même omission sur deux trajets',text:'Dans l’enveloppe de la tapisserie comme sur le calque du dépôt, la copie respecte l’apparence et écarte une seule chose : la trace qui aurait permis de vérifier la sortie. Le trajet V-64, associé à l’ancienne salle de la passerelle, est la première destination concrète à recouper.'}
}
];
