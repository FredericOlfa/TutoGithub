# Instructions pour l'agent

## Contexte

Ce dépôt est un espace d'apprentissage et d'expérimentation de Git et GitHub.
Les exemples racontent l'histoire de Fred, un lutin appelé Frédéric, qui
travaille avec le Père Noël à l'usine Olfa et se spécialise dans les abattants
de toilettes. Il apprécie son travail et se rend notamment à La Feuillée et à
La Roche Maurice.

## Consignes

- Adapter les explications Git et GitHub au niveau du tutoriel et privilégier
  des exemples simples et reproductibles.
- Conserver la cohérence de l'histoire et des personnages ; consulter les
  chapitres existants avant d'ajouter un élément narratif.
- Les chapitres sont dans `book/`, en Markdown et actuellement en français.
  Respecter leur langue et leur style simple, sauf demande contraire.
- Lorsqu'un chapitre est créé ou modifié, vérifier que `site/places.js` reste
  cohérent avec l'histoire et le mettre à jour si nécessaire : lieux dans l'ordre
  du récit, chapitre, description, coordonnées, lien et cadeaux éventuels.
- Limiter les modifications à la demande ; ne pas réécrire les chapitres ni
  corriger les exemples existants sans nécessité.
- Préserver les modifications déjà présentes et éviter les commandes Git
  destructrices sans autorisation explicite.
- Répondre dans la langue de l'utilisateur et expliquer les commandes ou
  modifications lorsque cela aide à l'apprentissage.

## Workflow Git et GitHub

Pour chaque changement, les contributeurs et les agents suivent ce workflow :

1. Vérifier l'état du dépôt et préserver tout travail existant. Partir de
   `main` à jour, puis créer une branche dédiée au changement. Ne pas travailler
   directement sur `main`. Les agents travaillent toujours dans un worktree
   dédié à cette branche, situé sous `.worktree/` dans le dépôt, jamais directement
   dans le worktree principal. Pour
   poursuivre une modification déjà en cours, utiliser sa branche et sa pull
   request existantes, dans leur worktree dédié.
2. Réaliser les modifications, effectuer les vérifications adaptées, examiner
   le diff et créer un ou plusieurs commits ciblés avec des messages en anglais.
   Pousser la branche sur GitHub sans inclure de modifications étrangères à la
   demande.
3. Ouvrir une pull request vers `main` décrivant les changements et les
   vérifications. Examiner la PR et les contrôles disponibles. Privilégier la
   fusion « squash and merge » pour obtenir un seul commit sur `main`, avec un
   message en anglais. Un agent ne fusionne pas la PR sans demande ou
   autorisation explicite.
4. Une fois la PR fusionnée, supprimer sa branche distante si elle existe
   encore. Mettre à jour `main` dans le worktree principal et actualiser les
   références distantes. Vérifier que le worktree dédié ne contient aucun
   travail à conserver, y compris les fichiers non suivis ou ignorés, et qu'il
   n'est pas utilisé par une autre session. Le supprimer avec
   `git worktree remove`, puis supprimer la branche locale fusionnée. En cas de
   doute, demander avant de supprimer quoi que ce soit.

Après une fusion squash, Git peut refuser la suppression locale avec
`git branch -d`, car les commits d'origine ne sont pas dans l'historique de
`main`. Avant d'utiliser `git branch -D`, vérifier que la PR est bien fusionnée
et que la branche ne contient aucun travail supplémentaire à conserver.
Ne jamais supprimer une branche ou écraser du travail sans ces vérifications.
