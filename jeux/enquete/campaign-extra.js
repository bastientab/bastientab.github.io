import {normalizeRewards,earnCaseReward,earnFieldReward,hasUpgrade,renderCabinet} from './cabinet.js';
import {openAction} from './action.js';
import {newFields} from './campaign-field.js';
export {normalizeRewards,earnCaseReward,earnFieldReward,hasUpgrade,renderCabinet,openAction};

export async function fieldLauncher(spec){
 if(spec.kind==='aim'){const {openAimAction}=await import('./action-tir.js');return options=>openAimAction(options);}
 if(spec.kind==='puzzle'){const {openPuzzle}=await import('./action-pistes.js');return options=>openPuzzle(document.body, options.id, options.onComplete, options.onClose, options.sceneOverride);}
 return options=>openAction(options);
}

export const fieldPlans={...newFields,
 15:{id:'filature',title:'Vérification en mouvement',target:'b16_adele',
 brief:'Retrouve sur le terrain la trace qui mène à l’entretien. Tu peux aussi exploiter le boîtier de la photographe, sans quitter l’enquête principale.',
 confirmation:'Ta vérification de terrain a donné à Adèle un point de départ pour son récit. Le décalage d’horloge reste à établir avec les pièces, pas avec ta seule observation.',
 scene:{subtitle:'Retrouve le parcours d’Adèle sans interrompre le départ des autres équipes de la galerie.',hint:'Relève les repères dans l’ordre et évite de te mettre en travers du passage.',backup:'Maël a noté la bande F-17 sur le matériel photo. Le numéro confirme le parcours vers le laboratoire, pas l’heure de la prise de vue.',evidence:{title:'Repère F-17 du matériel photo',details:'La bande F-17 correspond au matériel qui rejoint le laboratoire. Tu peux demander le témoignage d’Adèle avant de relever le décalage d’horloge sur le boîtier.'},targets:[{label:'Vérifier le point de départ',hint:'La sortie de la Verrière donne sur le parcours du matériel.'},{label:'Observer la bande F-17',hint:'La bande identifie le matériel, pas la personne qui le transporte.'},{label:'Repérer le laboratoire photo',hint:'C’est par là qu’Adèle a indiqué ramener son boîtier.'}]}},
 22:{id:'entrepot',title:'Visite de la réserve',target:'f23_histoire',
 brief:'Fais une reconnaissance de la réserve pour recouper le lieu signalé avant de rencontrer Édith. Rien ne t’oblige à la faire : au local de l’association, la copie suffit pour ouvrir l’entretien.',
 confirmation:'Ta visite confirme qu’Édith a parlé de la bonne réserve. Sa déclaration éclaire le dossier ; elle ne remplace ni le feuillet ni le protocole de Solange.',
 scene:{subtitle:'Dans la réserve temporaire, identifie le lot et le local dont Édith parle.',hint:'Relève trois marques des caisses sans déplacer les objets ni bloquer le passage.',backup:'L’association te remet un double du circuit de dépôt. Le lot 26/11 porte bien la marque de sa réserve temporaire.',evidence:{title:'Lot 26/11 · réserve temporaire',details:'Le triangle du registre se retrouve sur les caisses 26/11. Édith parlait donc de la bonne réserve ; les étiquettes ne prouvent aucun transfert de propriété.'},targets:[{label:'Examiner l’étiquette extérieure',hint:'Elle porte le numéro 26/11.'},{label:'Vérifier la seconde caisse',hint:'Un triangle permet de reconnaître le lot dans la réserve.'},{label:'Comparer le registre de sortie',hint:'La marque est la même, mais il n’y figure aucune remise signée.'}]}},
 23:{id:'relais',title:'Faire remonter le double',target:'f24_jonas',
 brief:'Passe par le relais pour ouvrir plus vite le dialogue avec le service de reprographie. Tu peux aussi comparer les deux décisions comme d’habitude.',
 confirmation:'Le relais a permis à Jonas de préparer son témoignage avant la comparaison. Il saura te dire où chercher un décalage ; l’original reste indispensable pour l’établir.',
 scene:{subtitle:'Jonas a laissé une référence de reprographie au relais. Réunis ses trois pièces de transmission.',hint:'Ramasse les pièces dans l’ordre de leur remise : duplicata, talon puis fiche de prise en charge.',backup:'Le relais te transmet les copies de Jonas, sans te faire traverser la salle. Tu peux lui demander tout de suite où comparer les deux décisions.',evidence:{title:'Double transmis par Jonas',details:'Deux feuillets et une fiche de prise en charge mènent à la reprographie. Ils ouvrent le témoignage de Jonas, mais ne remplacent pas la superposition avec l’original.'},targets:[{label:'Récupérer le duplicata',hint:'Le premier pli porte une référence de l’atelier.'},{label:'Recueillir le talon',hint:'Le talon montre que le double vient de la reprographie.'},{label:'Rapprocher avec la fiche de relais',hint:'La fiche rattache les deux pièces à Jonas.'}]}}
};
