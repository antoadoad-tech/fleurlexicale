# GénéraFleur — cahier des charges

> Méthode de travail : voir `METHODE_DE_TRAVAIL.md`.

## But
Faciliter la création de **fleurs lexicales** par les enseignants (cœur = mot/thème central, pétales = familles de mots, synonymes, etc.), à projeter en classe ou à imprimer, éventuellement en version « à compléter » pour les élèves.

## Décisions
- **Support :** ordinateur.
- **Signature :** « Outil créé par A. D'ORIO, professeur des écoles. »
- La signature est un **lien vers la vitrine** `https://vitrine-d-outils.vercel.app/` (nouvel onglet ; aspect inchangé au repos, souligné au survol, bulle « Voir tous mes outils ») ; chaque clic est compté dans GoatCounter sous `/vers-vitrine/fleurlexicale` (décidé le 30/11/2026). Son texte peut être remplacé depuis la vitrine (🔒 Administration → fiche de l'appli → Signature ; vide = signature d'origine ci-dessus, gardée comme signature de secours) (décidé le 02/12/2026).
- **Polices :** Calibri, Calibri Light, Andika, Marelle (cursive), Marelle bâton (script), Arial, Verdana, OpenDyslexic. Marelle fournie par A. D'ORIO (licence SIL OFL, fichiers dans `fonts/`).
- **Texte des pétales :** mise en page libre (mots, phrases, « / », listes), mise en forme G / I / S / surligné.
- **Mode Avancé :** toutes les anciennes fonctions y sont rétablies ; bouton ✨ Optimiser par élément + ✨ Tout optimiser (ne touche jamais police ni mise en forme).
- **Origine :** appli créée avec Claude Cowork, reprise avec Claude Code (itération 1 = import du code tel quel).
- **Utilisateurs :** moi et mes collègues (cycles 1, 2, 3) → simplicité prioritaire.
- **Usages :** projection, impression fleur complète, fleur à compléter, impression 2 fleurs par page ; contenu texte et images.
- **Rien n'est figé** dans le code existant.
- **Refonte complète** décidée (ancienne version gardée à `/ancienne.html`). Plan : `docs/PLAN.md`.
- **Bibliothèque** (itération 11) : fleurs rangées automatiquement dans le navigateur (IndexedDB) ; rappel de sauvegarde tous les **15 jours** par défaut, réglable ; corbeille 30 jours ; 9 modèles (3 par cycle).
- **Hors ligne** : appli installable (PWA) **et** fichier HTML unique téléchargeable. Fichiers indispensables en plus d'`index.html` : `sw.js`, `manifest.webmanifest`, `icons/` (cités dans l'`ignoreCommand` de `vercel.json`).
- **Jeux** (onglet ⑥) : repris de l'appli « Mes-dict-es-projeter » (dépôt `antoadoad-tech/mes-dict-es-projeter`), mots = cartes cochées, indices = définitions ; pas de « phrases à trous ». Les jeux vont évoluer (à discuter).

## Suivi d'audience (GoatCounter)

- **Règle :** Toute appli doit inclure le script de suivi GoatCounter (compte outils-pe, visites + signal de temps) avec son nom d'appli, et toute nouvelle appli doit être ajoutée à la vitrine.
- Nom d'appli pour le suivi : `fleurlexicale` — visites `/fleurlexicale`, temps `/temps/fleurlexicale` ; adresse : https://fleurlexicale.vercel.app/. En place depuis le 29/11/2026.
- Détail technique et marche à suivre : `METHODE_DE_TRAVAIL.md` (section 3) ; bloc à la fin de `index.html`, à garder tel quel (ne jamais le retirer sans demander).
