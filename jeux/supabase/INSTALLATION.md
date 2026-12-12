# Brancher Jeux à Supabase

Le site fonctionne en local sans compte. Supabase n'est requis que pour les profils, les tableaux publics, le défi Culture G classé et la sauvegarde en ligne. L'URL du projet et la clé **publique** sont déjà dans `../shared/backend.js`. Aucun mot de passe de la base ni clé secrète n'est nécessaire dans GitHub.

1. Dans ton projet Supabase, ouvre **SQL Editor → New query**. Colle et exécute [01-schema.sql](./01-schema.sql). Garde la **Data API** activée et l'ouverture automatique des droits API **désactivée**. Le script crée les droits précis dont le site a besoin et ne touche pas aux tables extérieures au projet Jeux.
2. Dans une deuxième requête, colle et exécute **02-defi-classe.sql**, le fichier transmis séparément. Ne le mets pas dans le dépôt public : il contient les réponses du défi classé. Il n'est pas nécessaire pour commencer à jouer hors classement. Les deux scripts peuvent être exécutés une deuxième fois sans dupliquer les entrées.
3. Dans **Authentication → URL Configuration**, mets `https://bastientabordet.fr/jeux/` comme URL de redirection autorisée. Mets cette URL en Site URL si ce projet Supabase ne sert qu'à Jeux. Pour une prévisualisation locale, ajoute aussi ton URL exacte, par exemple `http://localhost:8765/jeux/`.
4. Dans **Authentication → Sign In / Providers**, vérifie que **Email** est activé. Garde la confirmation d'adresse si tu veux vérifier les comptes. Un service SMTP de production peut être nécessaire pour envoyer les confirmations à des personnes hors de l'équipe de ton projet.
5. Sur `/jeux/`, crée un compte test, confirme l'adresse s'il y a un mail, connecte-toi et choisis un pseudo. Termine une partie d'arcade et fais le défi classé de Culture G. Vérifie les deux tableaux et teste la reprise de l'enquête avec un compte test. Si tu ne coches pas l'option correspondante, ton avancement d'enquête ne doit pas être publié.

## Vérification en lecture seule (SQL Editor)

```sql
select count(*) as questions_pour_le_defi from bt_games_private.questions;
select count(*) as comptes_avec_pseudo from bt_games_private.profiles;
select public.bt_games_leaderboard('runner', 'week');
```

Le mode entraînement utilise sa propre banque et ne gagne pas de points de classement. Le serveur fixe la série quotidienne sur l'heure de Paris et ne livre un corrigé qu'après validation de la réponse. Les scores arcade remontent d'un jeu exécuté dans le navigateur : pensés pour jouer entre amis, ils ne sont pas certifiés anti-triche. Même principe pour l'avancement public, qui est volontairement distinct de la sauvegarde privée. Le site ne publie ni les e-mails ni le contenu des carnets.

Le service d'authentification fournit l'adresse au compte connecté, jamais aux tableaux publics. Pour supprimer un compte de test, utilise **Authentication → Users** ; les données rattachées à ce compte sont supprimées par la base.
