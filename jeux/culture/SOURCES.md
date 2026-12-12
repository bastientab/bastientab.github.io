# Banque Culture G : origine et maintenance

Les trois fichiers de données sont séparés. Les licences des jeux de données importés s’appliquent à leurs fichiers, **pas** au code du jeu.

| Fichier | Origine et conditions |
| --- | --- |
| `original-bank.json` | Questions rédigées pour le projet dans `facts.txt` et `associations.txt`, exercices calculés et questions sur les symboles et numéros atomiques. Le [tableau périodique IUPAC](https://iupac.org/what-we-do/periodic-table-of-elements/) est la référence générale pour ces faits, pas un texte recopié. |
| `geo-bank.json` | Contient des informations adaptées de [mledoze/countries](https://github.com/mledoze/countries), disponibles sous [Open Database License 1.0 (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/). Cette base de données dérivée est distribuée sous la même licence. Modifications : sélection de pays, conversion et normalisation des noms géographiques en français, exclusions pour éviter les questions géopolitiques ambiguës, création de questions, corrections, propositions et identifiants. Le fichier constitue une copie téléchargeable des données dérivées utilisées ici. [Licence de la source](https://github.com/mledoze/countries/blob/master/LICENSE). |
| `openquizz-bank.json` | Questions et anecdotes issues d’[OpenQuizzDB](https://www.openquizzdb.org/) par Philippe Bresoux et les autres auteurs cités par question dans `sourceLabel`. Distribuées sous [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr), conformément à la [licence d’OpenQuizzDB](https://www.openquizzdb.org/licence/). Modifications : sélection des thèmes, filtrage des questions dépendantes de l’actualité et des doublons, normalisation de la structure, nouvel ordre de propositions, intégration dans le jeu. Le lien du pack d’origine est présent dans chaque question. |

La frise comprend ses propres fiches dans `rounds.js`. Les questions entraînement / hors classement sont statiques : les réponses sont donc lisibles par le navigateur. **Le défi classé est séparé**, avec une banque privée, une session Supabase et une vérification serveur.

### Vérification et mise à jour

1. Lancez `node jeux/culture/validate.mjs` depuis la racine du dépôt : contrôle du nombre de questions, des thèmes, des doublons, des choix, du mélange fixe et des bornes de la frise.
2. Pour régénérer uniquement le fichier original après modification des textes : `node jeux/culture/generate.mjs`.
3. Pour ajouter les dérivations géographiques à partir d’un instantané JSON de mledoze : `node jeux/culture/generate.mjs countries=/chemin/countries.json`.
4. Pour les quiz sous licence ouverte, préparez un dossier de fichiers `<id>.json` OpenQuizzDB au format v4, et un JSON de la forme `{"films":[225,407],"musique":[311]}`. Lancez `node jeux/culture/generate.mjs open=/chemin/dossier catalog=/chemin/catalogue.json`. Lorsqu’on régénère simultanément plusieurs banques, passer toutes les options à la même commande évite de réintroduire des doublons entre les fichiers.
