import {casesA} from './dossiers-s2a.js';
import {casesB} from './saison2b.js';
import {casesFinal} from './dossiers-finale.js';

const c=(id,kind,x,y,label,text,quote='',needs=[])=>({id,kind,x,y,label,text,quote,needs});
const room=(id,label,palette,props,description)=>({id,label,palette,props,description});

export const dossiers=[
{
 title:'Le violon de 18 h 12', tone:'AFFAIRE 01 / OBJET DISPARU',
 brief:'Claire Roche a promis d’apporter le violon de son père sur scène vendredi. Hier, l’étui a disparu du conservatoire. Le concierge jure que la réserve était fermée.',
 opening:'La pluie s’accroche aux vitres du cabinet. Claire pose un ticket de vestiaire sur ton bureau. Sur le carton, une seule annotation : « 18 h 12 ».',
 rooms:[
 room('cabinet','Cabinet Lenoir','amber',[
  c('photo','photo',320,123,'Vieille photographie','Photo de gala, 2011. Près du père de Claire, un homme porte un petit badge gravé 17. Au dos, une ligne au crayon : « Salle basse ».'), 
  c('ticket','note',658,267,'Ticket de vestiaire','Billet n° 43. Au verso, le tampon du conservatoire indique 18 h 12. Il y a une goutte de vernis rouge dans le pli.'),
  c('claire','person',510,334,'Claire Roche','Claire a confié l’étui à la réserve à 17 h 45. Le violon portait une corde cassée qu’elle voulait remplacer après la répétition.','« Il n’a pas de valeur pour n’importe qui. Mais je lui avais promis de rejouer dessus. »')
 ],'Un radiateur tape sous la fenêtre. La lumière du couloir s’éteint toute seule.'),
 room('reserve','Réserve du conservatoire','blue',[
  c('hinge','door',207,219,'Porte de la réserve','Pêne, serrure et dormant intacts. Le registre d’accès confirme que la porte n’a pas été forcée.'),
  c('log','notebook',484,278,'Registre des sorties','À 18 h 12, la ligne 43 porte les initiales L. B. et la mention « navette atelier ». Les sorties par navette étaient autorisées avant la fermeture.'),
  c('concierge','person',667,322,'Henri, concierge','Henri a verrouillé la porte à 18 h 20. Si la sortie a eu lieu avant, il ne pouvait pas la voir depuis son poste.','« J’ai fermé la salle. Je n’ai pas dit que personne n’était sorti avant. »')
 ],'Des housses pendent dans la réserve. Il y a de la place pour un étui de plus.'),
 room('atelier','Atelier des cordes','green',[
  c('case','case',313,305,'Étui sous un drap','Le numéro 43 figure sur l’étui. À l’intérieur, le violon du père de Claire : la corde cassée a été remplacée.'),
  c('receipt','note',656,242,'Bon de réparation','Bon de l’atelier signé Léa Besson. Heure de dépôt : 18 h 32. Le motif, « corde cassée », correspond au témoignage de Claire.', '', ['log']),
  c('lea','person',507,346,'Léa Besson','Léa montre le retour préparé pour vendredi. Elle a pris l’étui dans la navette habituelle, sans savoir que la demande venait d’un vieux bon déjà annulé.','« J’aurais dû appeler directement Claire. Maintenant, j’aimerais pouvoir lui rendre moi-même. »',['case'])
 ],'Ça sent le bois et le vernis. Un métronome est arrêté sur le bord de l’établi.')
 ],
 theory:['L’étui est parti en atelier avant la fermeture.','Henri a caché l’étui après la fermeture.','Quelqu’un a forcé la réserve depuis le couloir.'],
 proof:[['log','case'],['log','receipt'],['case','receipt'],['lea','case'],['lea','receipt']],
 ending:'Le registre, le violon et le témoignage de Léa convergent. Il n’y a pas eu effraction : l’instrument est sorti par la navette. Claire peut jouer vendredi.',
 choices:[
  ['Faire se rencontrer Léa et Claire','Léa restitue le violon en personne. Quand tu repasses à l’atelier, elle te glisse sa carte. « La prochaine fois, appelle-moi directement. »','trust-lea'],
  ['Rendre l’étui toi-même','Claire reçoit le violon le soir même. Tu notes l’erreur administrative et tu gardes ton rapport centré sur les faits.','discreet-lea']
 ]
},
{
 title:'Les lumières du quai', tone:'AFFAIRE 02 / INCIDENT PUBLIC',
 brief:'Le soir d’un marché nocturne, la place a plongé dans le noir. L’organisateur est persuadé qu’un voisin s’est vengé de lui. La ville menace d’arrêter le festival.',
 opening:'Sous un auvent, un bénévole ramasse des guirlandes mouillées. Il te demande simplement : « Vous pouvez nous dire ce qu’on a raté ? »',
 rooms:[
 room('scene','Place du marché','blue',[
  c('stageplan','map',307,205,'Plan des stands','Le stand C7 a été déplacé du côté scène huit minutes avant la coupure. Le plan électrique imprimé n’avait pas été corrigé.'),
  c('poster','photo',637,147,'Affiche de la soirée','Programme : le projecteur et les friteuses devaient être alimentés sur des départs séparés.'),
  c('noe','person',506,354,'Noé, bénévole','Noé a utilisé la rallonge marquée C7 pour raccorder le stand déplacé. Il n’a pas touché au tableau.','« On m’a dit d’utiliser la prise la plus proche. Je n’ai pas vérifié ce qu’il y avait déjà au bout. »',['stageplan'])
 ],'Le parquet de la petite scène est noir d’eau. Les derniers visiteurs sont partis.'),
 room('service','Galerie de service','green',[
  c('seal','door',242,219,'Scellés du tableau','Le coffret principal est encore scellé. Les traces visibles sur sa poignée datent de la pose des scellés.'),
  c('breaker','map',495,178,'Journal du tableau','À 21 h 06, départ B : déclenchement sur surcharge. Aucun défaut remonté sur le départ A, qui était censé alimenter les friteuses.'),
  c('cable','case',667,320,'Rallonge marquée C7','Le départ B alimente la rampe et, par cette rallonge, les deux appareils de cuisson. Les étiquettes de prises se confondent sous les guirlandes.')
 ],'Un témoin vert clignote dans la pénombre du local technique.'),
 room('cafe','Café du quai','amber',[
  c('stamp','notebook',350,271,'Reçu horodaté','À 21 h 04 et 21 h 08, le voisin a encaissé deux ventes au café. Cela ne prouve pas à lui seul qu’il ne pouvait pas rejoindre la place.'),
  c('owner','person',525,355,'Mina, gérante','Mina a vu les lampes clignoter deux fois juste après que les friteuses ont été mises en route.','« J’ai vu la rampe vaciller. Le voisin, lui, courait d’une table à l’autre chez moi. »'),
  c('photoq','photo',658,183,'Photo du branchement','Une photo prise juste avant la panne montre la rallonge C7 repartir du bloc d’alimentation du projecteur.', '', ['cable'])
 ],'La machine à café est éteinte. L’odeur de pluie entre avec chaque client.')
 ],
 theory:['Le déplacement du stand a surchargé le départ de la scène.','Le voisin a coupé l’alimentation pour faire arrêter le festival.','Le réseau public est tombé en panne dans tout le quartier.'],
 proof:[['breaker','cable'],['breaker','photoq']],
 ending:'La ligne B a récupéré les appareils de cuisson en plus de la rampe. Le journal du tableau, puis le suivi du câble, expliquent le déclenchement sans invoquer un sabotage.',
 choices:[
  ['Préparer un retour d’expérience sans nommer le bénévole','La ville maintient le festival. Noé donne un coup de main pour tracer le nouveau plan des stands.','protect-noe'],
  ['Mentionner son branchement dans le compte rendu','La ville maintient aussi le festival. Noé n’est pas accusé de sabotage, mais ne souhaite plus intervenir sur la logistique.','name-noe']
 ]
},
{
 title:'La Salle basse', tone:'AFFAIRE 03 / ARCHIVES MUNICIPALES',
 brief:'Une archiviste découvre que des séances officielles apparaissent deux fois dans l’inventaire. Les versions publiques ont la même heure et deux noms de salle différents.',
 opening:'La mairie ferme à dix-huit heures. Léonie t’attend au pied de l’escalier, un carton d’archives sous le bras.',
 rooms:[
 room('archives','Bureau des archives','green',[
  c('copies','notebook',327,275,'Deux pages de registre','Les deux pages ont le même numéro et la même heure, mais la page dactylographiée ajoute un tampon de transfert. L’original porte « Salle basse ».'),
  c('librarian','person',510,335,'Léonie, archiviste','Les registres étaient recopiés avant transfert. Les archives marquées « temporaires » partaient dans une annexe, pas au rebut.','« Pour la salle basse, retrouve une entrée 17. Ce n’est pas un matricule, c’est un accès. »',['copies']),
  c('rule','note',666,248,'Note de procédure','Une copie de consultation peut remplacer un original dans le registre seulement si l’original est transféré. La copie garde le même numéro.')
 ],'Des lampes blanches éclairent le bureau. Les stores ferment sur la cour.'),
 room('back','Couloir de l’annexe','blue',[
  c('plaque','door',219,205,'Porte sans plaque','La plaque a été retirée. Deux traces de peinture forment encore « S. B. ». Pas de numéro sur le bois.'),
  c('hooks','map',570,170,'Panneau des badges','Badge 17 : « accès annexe, niveau inférieur ». Les badges sont des accès temporaires, pas des identifiants de personne.', '', ['librarian']),
  c('janitor','person',682,320,'Rémi, gardien','Il ouvre la salle sur présentation de la référence du registre et de la seconde fiche d’accès.','« Je signerai le registre. Demain, quelqu’un saura que les papiers ont bougé. »',['hooks'])
 ],'Les néons grésillent doucement. Une trace de craie mène vers l’escalier.'),
 room('vault','Salle basse','amber',[
  c('transfer','notebook',351,277,'Fiche de transfert','L’original est coté S-B / 17. La copie a servi à la consultation. Le carton contient les feuilles manuscrites qui n’étaient pas jointes à la copie.'),
  c('session','note',649,249,'Feuillet manuscrit','La séance concernait le prêt d’instruments à des associations. Une fiche de remise manque ; elle n’avait jamais été cotée séparément.'),
  c('sound','case',514,356,'Carnet des objets','Une mention « conservatoire, boîte 43 » désigne un versement papier. La date de remise n’a pas été saisie dans la copie publique.','',['transfer'])
 ],'Les étagères arrivent jusqu’au plafond. La poussière est moins épaisse au milieu.')
 ],
 theory:['Un original a été transféré ; la copie a gardé son numéro.','Les deux pages prouvent que deux séances différentes ont eu lieu.','Tous les originaux ont été détruits et la copie a été inventée.'],
 proof:[['copies','transfer'],['rule','transfer']],
 ending:'La cote du transfert mène aux originaux. La seconde ligne ne correspond pas à une seconde séance : elle désigne la copie de consultation.',
 choices:[
  ['Remettre un inventaire limité aux cotes','Léonie peut rectifier l’inventaire sans rendre publics des noms qui n’ont rien à voir avec le dossier.','limited-archive'],
  ['Proposer la publication des feuillets après anonymisation','Léonie accepte d’examiner la publication. Elle te demande de relire les feuillets qui nomment des familles.','public-archive']
 ],
 cross:{from:'photo',requires:['hooks','sound'],text:'Sur la photo du premier dossier, le badge 17 ne permettait pas d’identifier la personne. Il établit pourtant qu’elle avait accès à cette annexe. Le numéro 43 oriente vers un autre document, pas vers une preuve de culpabilité.'}
},
{
 title:'Une place au premier rang', tone:'AFFAIRE 04 / TÉMOIGNAGES',
 brief:'Après la rénovation d’une petite salle, une annonce indique qu’un anonymat promis à ses anciens donateurs a été levé. On te demande d’identifier la source avant l’inauguration.',
 opening:'La nouvelle moquette absorbe les pas. Dans le hall, le gérant récite encore les phrases de son discours.',
 rooms:[
 room('hall','Hall de la petite salle','amber',[
  c('poster4','photo',315,156,'Panneau d’inauguration','Le panneau imprimé ne donne que les initiales des donateurs. La liste en ligne présente trois noms complets.'),
  c('clerk4','person',513,347,'Inès, à l’accueil','Elle a reçu une photo de la version de travail et l’a envoyée au prestataire avant le week-end. Elle n’a jamais validé le texte publié.','« Le vrai panneau était déjà prêt. Je voulais qu’on ait juste la même taille de texte partout. »',['poster4']),
  c('email4','note',653,254,'Message du vendredi','Le prestataire a répondu « texte importé » avant de recevoir le panneau final, qui lui a été envoyé lundi.')
 ],'On entend une voix s’échauffer de l’autre côté du rideau.'),
 room('print','Atelier d’impression','green',[
  c('print4','notebook',481,276,'Bon à tirer papier','Le bon signé samedi ne contient que les initiales. Aucun nom complet n’a été imprimé pour l’affichage public.'),
  c('img4','photo',672,160,'Photo originale du brouillon','Au feutre, on lit trois noms complets dans la marge. Une consigne au dos dit « remplacer par initiales ».'),
  c('artist4','person',618,342,'Alex, imprimeur','Alex a utilisé le bon à tirer et n’a pas lié le panneau matériel à la page web.','« La demande web est allée à une autre équipe. Nous, on a imprimé le samedi. »')
 ],'Les massicots sont en pause. Un reste de papier crème sort du bac.'),
 room('regie','Régie de la salle','blue',[
  c('publish4','map',467,160,'Historique de la page','La page a été importée depuis la photo de vendredi, puis programmée. La mise à jour de lundi n’a touché que le titre.', '', ['email4']),
  c('f9','case',276,322,'Dossier de corrections','Le texte proposé lundi corrige bien tous les noms. Il a été joint au dossier papier seulement, pas au compte de publication.'),
  c('tech4','person',661,334,'Salomé, régisseuse','Elle a programmé la publication, persuadée que les deux supports étaient synchronisés. Elle peut retirer la page immédiatement.','« Je voyais la même date. J’ai cru que c’était la même version. »',['publish4'])
 ],'Une barre de temps est figée sur l’écran. L’enceinte de contrôle souffle à peine.')
 ],
 theory:['La version web a repris le brouillon reçu avant la correction.','Le panneau physique a révélé les noms, puis la page les a copiés.','Le prestataire a publié les noms après avoir reçu la version corrigée.'],
 proof:[['img4','publish4'],['email4','publish4']],
 ending:'Les noms étaient dans le brouillon, pas dans le bon à tirer. Le décalage entre les deux circuits de validation explique la publication.',
 choices:[
  ['Faire retirer la page et transmettre un rapport privé','Les noms disparaissent et l’inauguration est maintenue. Les prochaines mises en ligne nécessitent une seconde validation.','privacy-report'],
  ['Faire publier un rectificatif sans répéter les noms','La salle reconnaît l’erreur publiquement, sans republier les données. Inès et Salomé valident ensemble le prochain texte.','public-report']
 ]
},
{
 title:'Le train de 6 h 04', tone:'AFFAIRE 05 / BAGAGE NON RÉCLAMÉ',
 brief:'Une technicienne descend de son train de nuit, mais la valise qu’elle retrouve sur le quai n’est pas à elle. Quelqu’un a pris la sienne ; elle contient les maquettes d’une exposition.',
 opening:'Tu arrives à la gare avant le jour. Camille se tient près d’une valise bleue. « Même marque, même ruban. Sauf que la mienne avait une roue cassée. »',
 rooms:[
 room('quai','Quai de la gare','blue',[
  c('label5','note',345,280,'Ticket de la valise restante','Le ticket PL-09-11 indique la voiture 4. Camille avait le ticket PL-09-14, posé dans le compartiment 2. Les deux valises étaient sur le même chariot avant la descente.'),
  c('time5','map',620,185,'Afficheur de la gare','Le train arrive sur le quai à 6 h 08. Il y a quatre minutes d’écart entre l’heure prévue et l’heure de mise à quai.'),
  c('camille5','person',520,351,'Camille, scénographe','Sa valise porte un ruban bleu foncé noué à gauche. La valise encore sur le quai a un ruban bleu presque identique, noué à droite.','« J’ai cru que le nœud avait glissé. Je n’ai pas vérifié le numéro. »')
 ],'L’annonce d’arrivée est encore visible sur le panneau. Le train est vide.'),
 room('bagages','Objets trouvés','green',[
  c('index5','notebook',484,278,'Transferts d’objets','PL-09-14 figure parmi les signalements du matin ; sa fiche indique une roue arrière fendue. Le numéro a été relevé sur le ticket d’origine.'),
  c('transfer5','note',660,249,'Feuillet de dépôt','La valise PL-09-14 a été déposée à 6 h 32 par une voyageuse qui demandait à récupérer PL-09-11. Toutes deux sont arrivées dans la même rame.', '', ['label5']),
  c('agent5','person',315,345,'Marlon, aux objets trouvés','Marlon a enregistré le numéro, mais son logiciel a classé le bagage comme « trouvé en ville ». Cela ne dit pas où il a été pris.','« La rubrique obligatoire ne correspondait à rien. J’ai choisi la moins fausse. »')
 ],'Plusieurs sacs attendent derrière la grille, chacun avec un ticket blanc.'),
 room('guichet','Guichet des correspondances','amber',[
  c('receipt5','notebook',343,291,'Reçu de restitution','La valise PL-09-11 n’a pas quitté la gare dans le registre. Son ancienne propriétaire peut la reconnaître grâce à une rayure sur la poignée.'),
  c('case5','case',650,286,'Valise à la roue fendue','Les numéros du ticket et du registre concordent. Les maquettes sont encore emballées, sans trace de déplacement.','',['transfer5']),
  c('woman5','person',525,343,'Élodie, voyageuse','Elle a découvert une roue cassée à la sortie et a rapporté la valise. Elle montre le deuxième ticket sur son téléphone.','« Je me suis trompée en sortant. Quand j’ai vu le numéro, je suis revenue. »',['transfer5'])
 ],'La gare s’éclaire lentement. Un guichet a ouvert en avance pour toi.')
 ],
 theory:['Deux valises presque identiques ont été échangées par erreur.','Les bagages ont disparu parce que la correspondance est partie trop tôt.','L’agent a déposé une valise de remplacement avant l’arrivée du train.'],
 proof:[['label5','transfer5'],['index5','woman5'],['transfer5','case5']],
 ending:'Les deux tickets se répondent : Élodie a sorti la valise de Camille et rapporté PL-09-14 en cherchant PL-09-11. Les maquettes partent ensuite pour l’exposition.',
 choices:[
  ['Aider les deux voyageuses à récupérer leurs valises','Les deux propriétaires comparent elles-mêmes les poignées et repartent avec le bon bagage. Camille te donne une invitation pour l’exposition.','reunite-bags'],
  ['Laisser la restitution au guichet sur présentation des tickets','L’équipe enregistre deux remises distinctes. Les voyageuses repartent avec leurs bagages sans avoir à donner leur numéro de téléphone.','station-restores']
 ]
},
{
 title:'Les silences de Radio Traverse', tone:'AFFAIRE 06 / BANDE SONORE',
 brief:'Un montage anonyme circule depuis hier : on y entend une bénévole annoncer un concert fantôme. Elle assure avoir simplement lu un ancien texte antenne.',
 opening:'Sur l’antenne de Radio Traverse, le direct ne reprend qu’à midi. Au casque, le silence entre deux phrases te paraît plus net que les mots eux-mêmes.',
 rooms:[
 room('studio','Studio de la radio','amber',[
  c('draft6','note',325,273,'Texte d’antenne','La version de mars annonce le concert sur la place. Le bandeau manuscrit précise « texte de test, date fictive ». Une autre ligne commence par « sauf en cas de fermeture ».'),
  c('transcript6','notebook',665,264,'Extrait mis en circulation','Le passage se coupe juste avant « date fictive ». La deuxième phrase est coupée au milieu de l’inspiration. Son fond sonore change dès qu’elle commence.'),
  c('host6','person',520,337,'Lila, voix de la radio','Lila a prêté sa voix au test avec deux micros différents. Après ce test, elle a enregistré une bande pour les annonces officielles.','« J’ai lu ce qu’on me donnait. Regardez surtout ce qu’on a coupé avant le deuxième morceau. »')
 ],'La mousse sur les murs avale presque le bruit de tes pas.'),
 room('bande','Bibliothèque des bandes','green',[
  c('masters6','notebook',505,271,'Deux fichiers sources','Prise TEST_03 : mêmes premiers mots que l’extrait, plus « date fictive ». Prise INFO_12 : mêmes derniers mots, mais à propos d’un autre événement.', '', ['draft6']),
  c('schedule6','map',645,148,'Journal des passages','L’annonce définitive du jour ne cite pas la place. Aucun enregistrement de direct ne correspond à la succession de phrases de l’extrait.'),
  c('helper6','person',331,342,'Nacer, documentaliste','Les exports de montage gardent le numéro des pistes. Un passage antenne dans les archives garde plutôt l’identifiant de l’émission.','« Ça joue dans le même lecteur. Ça n’a pas la même origine. »')
 ],'Entre les cartons, des boîtes portent les couleurs des anciennes émissions.'),
 room('montage','Salle de montage','blue',[
  c('edit6','map',460,166,'Liste de montage','Les pistes TEST_03 et INFO_12 sont alignées à la coupe, avec une seule transition de 40 ms. Aucun micro en direct ne figure dans ce projet.', '', ['masters6']),
  c('export6','note',642,258,'Feuille d’export','L’export a servi d’exemple de montage pour un atelier public. Aucun identifiant ne permet de savoir qui a ensuite extrait le fichier.'),
  c('student6','person',579,353,'Jules, stagiaire','Le dossier d’atelier a été partagé avec les intervenants. Jules dit avoir pris cet assemblage pour une bande provisoire, pas pour une annonce.','« La démo devait montrer comment on recolle deux sons. Pas annoncer un concert. »',['edit6'])
 ],'Un casque pend au coin d’un écran. Le témoin rouge de diffusion est éteint.')
 ],
 theory:['L’extrait assemble deux prises distinctes et ne vient pas d’un direct.','L’extrait provient d’une annonce officielle diffusée par Lila en continu.','Jules a certainement inventé l’enregistrement et l’a publié lui-même.'],
 proof:[['masters6','edit6'],['transcript6','edit6']],
 ending:'Le changement s’entend, les sources correspondent et le montage le confirme. En revanche, aucun élément n’établit qui a mis l’extrait en circulation.',
 choices:[
  ['Publier un démenti avec les deux prises contextualisées','Lila accepte que ses prises soient diffusées avec leur contexte. La radio montre le montage et personne n’est désigné sans preuve.','broadcast-context'],
  ['Faire une mise au point sans republier les extraits','La radio clarifie son programme sans amplifier la circulation du montage. Les sources restent consultables sur demande.','quiet-correction']
 ]
},
{
 title:'Le premier prêt', tone:'AFFAIRE 07 / DERNIER DOSSIER',
 brief:'Un inventaire annonce la vente de trois instruments attribués à une ancienne association. Une seule fiche a servi à dater le transfert de propriété. Elle porte le numéro 43.',
 opening:'La liste du catalogue arrive pliée en quatre. Numéro 43. Tu restes un instant sur ce nombre avant de rallumer la lampe du bureau.',
 rooms:[
 room('inventaire','Salle d’inventaire','green',[
  c('lot7','photo',321,152,'Catalogue de la vente','Lot 43 : trois instruments « donnés à l’association ». Le numéro suit une ancienne cote administrative et ne correspond pas au numéro actuel des étuis.'),
  c('minutes7','notebook',480,277,'Compte rendu de la séance','Le texte parle du prêt de trois instruments pour deux concerts. Aucune mention de don dans le paragraphe signé, même si la vente le présente comme tel.'),
  c('curator7','person',650,349,'Sami, régisseur','Il a repris la qualification « don » d’un inventaire numérique. Il peut bloquer le lot, mais seulement si tu produis un document signé de la même époque.','« Si je retiens le lot, je dois savoir pourquoi. Un vieux numéro qui revient n’est pas une preuve. »',['lot7'])
 ],'Trois étuis sont posés le long du mur. Aucun n’a été ouvert.'),
 room('restauration','Réserve de restauration','blue',[
  c('seal7','door',209,226,'Armoire du versement','Une fiche de transfert renvoie à la salle basse. L’armoire contient le versement suivant, celui qui a été fait directement au conservatoire.'),
  c('slip7','note',666,250,'Feuillet signé C-43','Le versement C-43 décrit des instruments prêtés pour deux dates, à restituer ensuite. Les trois numéros de série concordent avec le catalogue.', '', ['lot7','minutes7']),
  c('conservator7','person',508,349,'Margot, restauratrice','Margot te confirme que le dossier a été rangé sous C-43, et non le seul numéro 43. Le préfixe a disparu lors d’une saisie sur l’ordinateur.','« Si on retire le C, on confond deux familles de documents. Ça arrive vite et ça ne saute pas aux yeux. »',['slip7'])
 ],'Une étiquette « C-43 » a été recopiée à la main au bord de l’étagère.'),
 room('loges','Loges du conservatoire','amber',[
  c('copy7','notebook',351,278,'Copie de remise','Copie signée de la sortie du fonds. Les familles restent propriétaires ; les instruments voyagent seulement pour concert.'),
  c('contract7','note',662,245,'Projet de catalogue corrigé','Le régisseur a déjà prévu une note d’arrêt du lot. Elle peut rester générale ou préciser que la cote avait été amputée de son préfixe.'),
  c('claire7','person',515,344,'Claire Roche','Claire a retrouvé une autre copie de la remise. Si on lui demande de prendre la parole, elle accepte de raconter l’origine du prêt, mais pas de nommer les autres familles.','« Mon père prêtait ses instruments, il ne les donnait pas. Les autres familles n’ont rien demandé, elles non plus. »',['copy7'])
 ],'Claire accorde son violon derrière le rideau. Tu reconnais l’étui du premier dossier.')
 ],
 theory:['Le lot repose sur une confusion de cotes : il s’agit d’un prêt, pas d’un don.','Le catalogue récent l’emporte sur tous les feuillets contemporains de la remise.','Le badge 17 prouve à lui seul que le régisseur a ratifié la cession.'],
 proof:[['slip7','copy7'],['slip7','minutes7']],
 ending:'Le document signé et les numéros de série permettent l’arrêt du lot. Les instruments restent en réserve jusqu’à ce que leurs propriétaires soient avisés. Il ne fallait pas un suspect : il fallait la bonne cote.',
 choices:[
  ['Retirer le lot et prévenir les familles séparément','La vente se tient sans le lot. Claire reçoit chez elle une copie de la remise. Elle préfère ne pas annoncer son nom pendant le concert.','final-private'],
  ['Faire corriger l’inventaire public sans nommer les familles','Le catalogue explique la confusion de cotes. Claire lit deux lignes sur les anciens prêts au conservatoire avant de monter sur scène.','final-record']
 ],
 cross:{from:'photo',requires:['slip7','copy7','hooks'],text:'L’annotation au dos de la photo du premier dossier te ramenait à la salle basse. Le badge 17 expliquait l’accès, et non la propriété. Avec les deux fiches, tu comprends maintenant pourquoi le « 43 » du catalogue ne suffisait pas. Le violon de Claire n’était pas un lot perdu : sa vieille étiquette gardait le souvenir d’un prêt.'}
}
 ,...casesA, ...casesB, ...casesFinal
];
