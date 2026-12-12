# La salle de jeux

Une extension autonome de bastientabordet.fr, servie dans `/jeux/`. Rien à compiler : les pages sont statiques et les jeux tournent dans le navigateur. Les visuels, les sons procéduraux et le code des jeux sont propres à ce projet. Les titres de jeux commerciaux servent uniquement de références de gameplay.

## Essayer la branche

Depuis la racine du dépôt, sur la branche `jeux/arcade-culture-enquete` :

```sh
python -m http.server 8765
```

Ouvrir <http://localhost:8765/jeux/>. Évite de double-cliquer sur `index.html` : les modules JavaScript sont faits pour être chargés via HTTP. Pour le jeu hors ligne, lance le serveur local et ignore les classements en ligne.

- **Arcade** : `arcade/`, puis `bonus/` pour les classiques supplémentaires. Les records et les médailles locales n'exigent pas de compte.
- **Culture G** : `culture/` pour jouer par thème, au défi quotidien et à la frise. Le défi des comptes connectés est corrigé par le serveur.
- **Les Dossiers dormants** : `enquete/`, jeu d'enquête solo. Le carnet et la progression sont enregistrés dans le navigateur ; la sauvegarde liée au compte est facultative.
- **Supabase** : suivre [l'installation](supabase/INSTALLATION.md) pour passer du mode local au mode connecté. Les réponses du défi classé sont livrées séparément et ne doivent pas être poussées dans le dépôt public.

La branche ne change pas `/menu/`, `/cisco/`, `/dj/`, ni la publication actuelle de GitHub Pages. L'adresse publique `/jeux/` ne sera disponible qu'après l'intégration de cette branche à la branche de publication.
