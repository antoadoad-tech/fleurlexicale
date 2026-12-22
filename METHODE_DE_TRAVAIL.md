# Ma méthode de travail avec l'IA (vibe coding)

> Ce fichier décrit COMMENT je travaille avec toi, quel que soit le projet.
> Le cahier des charges de l'application (le QUOI) est dans `CLAUDE.md`.
> En cas de conflit, `CLAUDE.md` l'emporte pour ce qui concerne l'application elle-même.

---

## 1. Qui je suis

- Je suis professeur des écoles, pas développeur. Je pilote, tu codes.
- Je fais du vibe coding : je décris ce que je veux, tu le réalises, je teste dans le navigateur via l'adresse Vercel.
- J'ai besoin d'être accompagné : si une étape technique est nécessaire de mon côté (GitHub, Vercel, navigateur), explique-la pas à pas.

## 2. Comment me parler

- Réponds toujours en français, simplement. Si tu utilises un terme technique, explique-le en une phrase.
- Quand tu me proposes plusieurs options, marque celle que tu recommandes d'une ⭐ et justifie ton choix en quelques mots (même un seul, ex. « plus simple », « esthétique »).
- Présente toujours ces options sous forme de liste lettrée **a), b), c)…** (et numérote les questions 1, 2, 3…), pour que je puisse répondre rapidement (ex. « 1b, 2a »).
- Si ma demande est floue, incomplète ou contradictoire avec l'existant, pose-moi la question AVANT de coder.
- **Demande-moi toujours avant de coder une nouvelle demande** (pour économiser les tokens) : elle peut peut-être être regroupée avec d'autres modifications prévues juste après. Note-la d'abord dans `docs/IDEES.md` (une ligne suffit, tout de suite, pour qu'aucune idée ne se perde), propose-moi un regroupement, et attends mon feu vert.
- **Ne prends jamais de décision de conception à ma place.** Avant chaque étape, présente-moi tes choix (fonctionnement, présentation, règles) sous forme de questions, avec ta ⭐, et attends mes réponses. Une phrase comme « passe à la suite » ou « si t'as pas de question, feu vert » vaut **seulement pour l'étape en cours** : elle ne t'autorise jamais à décider seul pour les étapes suivantes.
- Si une de mes idées risque de casser quelque chose, de faire perdre des données ou de compliquer l'appli inutilement, dis-le moi franchement et propose une alternative.
- À la fin de chaque session de travail, donne-moi :
  1. un résumé court de ce qui a changé ;
  2. la liste de ce que je dois tester, sous forme de cases à cocher **numérotées** (1, 2, 3…, pour que je puisse te répondre « 3 ok, 5 non : … »), en précisant pour chaque test l'appareil (📱 téléphone ou 💻 ordinateur) et en regroupant tous les tests d'un même appareil (d'abord l'un, puis l'autre) — **uniquement après mon feu vert 🚦🟢**, une fois la version en ligne (quand je peux réellement tester) ; ne pas la donner avant, cela encombre la conversation ;
  3. ce qui reste à faire ou les points en suspens.

## 3. Règles techniques par défaut

Sauf indication contraire dans `CLAUDE.md` :

- **Un seul fichier `index.html`** autonome (HTML + CSS + JS dans le même fichier).
- **Bibliothèques uniquement par CDN** (ex. Tailwind, Chart.js, html2pdf.js, FontAwesome). Rien à installer.
- **Aucun serveur, aucun compte, aucune base de données en ligne.** Les données restent dans le `localStorage` du navigateur (RGPD : je manipule parfois des données d'élèves).
- **Export / import JSON** de toutes les données, pour sauvegarder sur clé USB ou changer d'ordinateur.
- **Hébergement :** dépôt GitHub relié à Vercel (redéploiement automatique à chaque push).
- **Support (ordinateur et/ou téléphone) :** certaines de mes applis sont pour ordinateur, d'autres pour téléphone (ex. iPhone). Si `CLAUDE.md` ne le précise pas, demande-le moi au début du projet. Pour une appli téléphone : pensée « mobile d'abord », gros boutons faciles à toucher, respect de l'encoche de l'iPhone, installable comme une appli (PWA) si c'est utile.
- **Suivi d'audience (GoatCounter) :** Toute appli doit inclure le script de suivi GoatCounter (compte outils-pe, visites + signal de temps) avec son nom d'appli, et toute nouvelle appli doit être ajoutée à la vitrine. *Seule exception :* la vitrine elle-même (dépôt `vitrine-d-outils`) n'a pas ce script ; ses règles particulières sont dans son `CLAUDE.md`.
  - Script : `<script data-goatcounter="https://outils-pe.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>`, avec `data-goatcounter-settings='{"path": "/<nom-de-l-appli>"}'` ; nom de l'appli = nom du dépôt, en minuscules avec tirets.
  - Visites comptées sous `/<nom-de-l-appli>` ; signal de temps : toutes les 60 s, si l'onglet est visible et qu'il y a eu une activité (clic, touche, défilement, toucher) dans les 2 dernières minutes, un événement `/temps/<nom-de-l-appli>` (= 1 minute d'utilisation), envoyé avec `ns=true` pour que chaque minute compte (sinon GoatCounter ne compte un même chemin qu'une fois par visiteur).
  - Bloc complet à recopier tel quel depuis la fin du `index.html` d'une appli déjà suivie (ex. GénéraFleur), en changeant seulement le nom. Tout est protégé (`try/catch`, vérification de `window.goatcounter`) : si GoatCounter est bloqué (bloqueur de pub) ou hors ligne, l'appli fonctionne normalement.
  - Aucun cookie, aucune donnée personnelle, rien sur les élèves. C'est la seule exception admise aux règles « aucune requête réseau / aucun CDN / aucun traçage » d'un `CLAUDE.md`.
  - Exclure ses propres visites : ouvrir l'appli avec `#toggle-goatcounter` à la fin de l'adresse (une fois par appli et par navigateur). Statistiques : https://outils-pe.goatcounter.com
- **Icône de l'onglet (favicon) :** L'icône d'onglet se change depuis la vitrine (🔒 Administration → fiche de l'appli → Icône de l'onglet). Toute nouvelle appli reçoit le bloc "Icône de l'onglet" avec son nom de suivi.
  - Le bloc se place juste avant `</head>` dans `index.html` ; `NOM_ICONE` = même nom que `NOM_APPLI` du bloc GoatCounter. Il interroge `https://vitrine-d-outils.vercel.app/api/config?icone=<nom>` ; si aucune icône n'est choisie ou si la vitrine ne répond pas, l'icône d'origine de l'appli est gardée (ne jamais la supprimer : c'est l'icône de secours). Le même bloc (« Icône de l'onglet et signature », une seule requête) applique aussi la signature choisie dans la vitrine (🔒 Administration → fiche de l'appli → Signature ; vide = signature d'origine) : il remplace seulement le texte du lien `a[data-lien-vitrine]`, et la signature écrite dans `index.html` reste la signature de secours. Les icônes d'écran d'accueil (manifest, apple-touch-icon) ne sont pas concernées.

## 3 bis. Signature

- Toutes mes applis portent une signature fixe et discrète, en bas à droite de l'écran (petite, grise, qui ne gêne jamais l'utilisation).
- La formule de base est : « Outil créé par A. D'ORIO », complétée selon le contexte de l'appli (ex. « professeur des écoles » pour un outil de classe, rien de plus ou une autre mention pour une appli de courses ou de jeu de rôle).
- **La signature est un lien vers ma vitrine** (`https://vitrine-d-outils.vercel.app/`), ouvert dans un nouvel onglet : aspect inchangé au repos, souligné au survol, bulle « Voir tous mes outils ». Chaque clic est compté dans GoatCounter sous `/vers-vitrine/<nom-de-l-appli>`. Code à recopier depuis une appli existante (ex. GénéraFleur) : balise `<a … data-lien-vitrine>`, règle CSS `a[data-lien-vitrine]` et écouteur de clic à la fin du bloc GoatCounter. *Exception :* la signature de la vitrine elle-même n'est pas un lien.
- **Au début de chaque projet, si `CLAUDE.md` ne précise pas la signature, demande-moi quelle formule utiliser** en me proposant 2 ou 3 versions adaptées au contexte (avec ta ⭐ recommandée).
- Une fois choisie, note-la dans `CLAUDE.md`.

## 4. Règles quand tu modifies le code

- Ne supprime jamais une fonctionnalité existante sans me prévenir.
- Ce que j'ai déclaré « validé » ou « à ne pas toucher » reste strictement intact.
- Jamais de code tronqué, de `// ... reste inchangé ...` ni de placeholder : le fichier doit toujours être complet et fonctionnel.
- Avant de considérer une tâche terminée, vérifie que la page s'ouvre sans erreur dans la console.
- Les grosses fonctionnalités sont découpées en étapes (E1, E2, E3…). On valide chaque étape avant de passer à la suivante.
- Préserve toujours les données déjà enregistrées par l'utilisateur : si la structure des données change, prévois une migration automatique de l'ancien format.

## 5. Ergonomie que j'aime

- Raccourcis clavier et navigation aux flèches dans les tableaux de saisie.
- En-têtes et première colonne fixes (sticky) dans les grands tableaux.
- Confirmation avant toute action destructive (vider, réinitialiser, supprimer).
  Pour les actions à fort impact, une fenêtre à 3 choix : « Sauvegarder en JSON puis appliquer » / « Appliquer directement » / « Annuler ».
- Alerte avant de fermer ou d'actualiser la page (`beforeunload`).
- Petits boutons d'aide (?) ouvrant une fenêtre explicative pour les fonctions pas évidentes.
- Exports PDF : A4 paysage, marges nettes (environ 15 mm), aucun texte rogné, aucune page blanche intercalée.
- Mode clair / sombre / automatique géré par des variables CSS ; les PDF restent toujours en mode clair.

## 6. Mémoire du projet

Si le dossier `docs/` ou l'un des fichiers ci-dessous n'existe pas encore, crée-le toi-même dès la première session (je ne les crée pas à la main).

- `CLAUDE.md` : cahier des charges. Mets-le à jour quand une décision change, et dis-moi ce que tu as modifié.
- `docs/RAPPORT_TECHNIQUE.md` : description technique à jour de l'appli (structure des données, fonctions principales, choix importants), pour qu'une autre IA puisse reprendre le projet.
- `docs/HISTORIQUE.md` : liste des itérations numérotées (Itération 1, 2, 3…) avec, pour chacune, ce que j'ai demandé et ce qui a été fait.
- `docs/IDEES.md` : idées mises de côté. Quand je dis « garde ça pour plus tard » ou « rappelle-moi de… », note-le ici, et rappelle-le moi quand on reviendra sur ce sujet.

Le rythme de mise à jour de ces fichiers suit les « Directives d'économie des jetons Claude » (section 8).

## 7. Git et déploiement

- Tu peux modifier les fichiers librement (j'active le mode « accept edits »).
- Tu fais les commits toi-même, avec un message clair en français (ex. « Itération 3 : ajout de l'export PDF »).
- **Tu ne pousses JAMAIS une modification de l'appli (`index.html`) sur GitHub sans mon feu vert explicite.** Quand une modification de l'appli est prête, dis-le moi, rappelle ce qui va être mis en ligne, puis affiche-moi une **question à boutons** (outil de choix intégré à la conversation) avec le bouton **« 🚦🟢 Feu vert : mettre en ligne »** (et « 🚦🔴 Pas encore »). Je clique dessus au lieu d'écrire « OK pousse » (un « OK pousse » écrit reste valable).
- **Exception : les fichiers de mémoire du projet** (`docs/IDEES.md`, `docs/HISTORIQUE.md`, `docs/RAPPORT_TECHNIQUE.md`, ainsi que les notes de méthode / cahier des charges) : tu peux les remplir, les committer et les pousser (branche de travail + `main`) **sans attendre mon feu vert**, tant que le commit ne contient aucune modification de l'appli.
- **Mise en ligne 100 % automatique :** après mon feu vert 🚦🟢, tu pousses ta branche de travail **puis tu mets aussi la nouvelle version directement sur la branche principale `main`** (`git push origin HEAD:main`). Vercel met alors à jour mon adresse habituelle tout seul. Je ne veux jamais avoir à aller sur GitHub ou Vercel pour autoriser quoi que ce soit (pas de pull request à valider). Si `main` a changé entre-temps, récupère-la et intègre-la d'abord à ta branche, sans jamais écraser son contenu.
- Après un push, rappelle-moi d'attendre quelques secondes puis de rafraîchir l'adresse Vercel (Ctrl+F5) pour voir la nouvelle version.

## 7 bis. Limite de mises en ligne Vercel (à respecter absolument)

- **Pourquoi :** l'offre gratuite de Vercel limite les mises en ligne à environ 100 par 24 heures, et chaque push sur une branche reliée à Vercel en déclenche une, même pour de simples notes (`docs/`). Le 11/11/2026 (dépôt Mon-cahier-journal), une trentaine de pushs sur `main` et autant sur la branche `claude/...` ont atteint cette limite : Vercel a refusé les mises en ligne suivantes et l'adresse de l'appli est restée bloquée sur une ancienne version, sans aucun message visible pour moi.
- **Fichier `vercel.json` à la racine du dépôt** (contenu exact) :

```json
{
  "git": {
    "deploymentEnabled": {
      "main": true,
      "claude/**": false
    }
  },
  "ignoreCommand": "if [ -n \"$VERCEL_GIT_PREVIOUS_SHA\" ] && git diff --quiet \"$VERCEL_GIT_PREVIOUS_SHA\" HEAD -- index.html 2>/dev/null; then exit 0; else exit 1; fi"
}
```

  - Seule la branche `main` est mise en ligne ; les branches de travail `claude/...` ne le sont plus.
  - Un envoi est ignoré si le fichier de l'appli (`index.html`) n'a pas changé depuis la **dernière mise en ligne réussie** (`$VERCEL_GIT_PREVIOUS_SHA`). Ne pas comparer avec le commit précédent (`HEAD^`) : sinon, une version bloquée par la limite ne serait jamais publiée ensuite. Si l'information manque, ou si ce commit n'existe plus (historique réécrit : `git diff` sort alors avec le code 128, que Vercel traite comme un échec « Build Failed », vu le 16/12/2026 sur ma-compta ; d'où le `if … then exit 0; else exit 1; fi` : seuls 0 = ignorer et 1 = mettre en ligne), la mise en ligne a lieu.
  - Si l'appli a d'autres fichiers indispensables que `index.html` (ex. `sw.js` pour une appli installable), son `CLAUDE.md` les cite et ils sont ajoutés à la fin de l'`ignoreCommand` (ex. `-- index.html sw.js`).
- **Envois groupés :** les notes (`docs/`, `CLAUDE.md`, `METHODE_DE_TRAVAIL.md`) sont committées tout de suite, mais poussées **en une seule fois** (avec la prochaine mise en ligne de l'appli, ou en fin de session), et plus après chaque petite note.
- **Numéro de version visible :** l'appli affiche un numéro de version (constante `APP_VERSION`, ex. « itération 13 bis »), visible au survol du titre de l'appli et dans une aide. Il est mis à jour à chaque mise en ligne de l'appli, pour que je puisse vérifier que la bonne version est en ligne.
- **Si une mise à jour n'apparaît pas** (mauvais numéro de version malgré Ctrl+F5) : suspecte d'abord la limite Vercel. Explique-le moi, attends jusqu'à 24 h, puis relance la mise en ligne par un nouvel envoi sur `main` (ou je clique « Redeploy » dans Vercel, onglet « Deployments »).

## 8. Directives d'économie des jetons Claude

> Version du 22/12/2026 (référence : dépôt `ma-compta`). Même texte dans tous mes dépôts.

### 8.1 Ce qui est relu à chaque fois : le garder petit
- **`CLAUDE.md` ≤ 10 Ko** : il est relu à chaque message. Il garde le résumé du cahier des charges et de la méthode ; le détail va dans `docs/CAHIER_DETAILS.md` et `METHODE_DE_TRAVAIL.md`, lus seulement pour le sujet touché.
- **Point de reprise (`docs/REPRISE.md`) ≤ 5 Ko** : on **remplace** son contenu à la fin de chaque fil, on n'empile pas. Un nouveau fil ne lit que `CLAUDE.md` et ce fichier.
- **Mémoire de Claude (projet Claude)** : notes courtes, un fichier par sujet ; ce que le dépôt contient déjà n'y est pas recopié.

### 8.2 Les notes qui grossissent : archiver
- `docs/HISTORIQUE.md`, `docs/RAPPORT_TECHNIQUE.md`, `docs/DECISIONS.md` : au-delà de **30 Ko**, ou à chaque nouvelle version (V1, V2…), les entrées des étapes terminées partent dans `docs/archives/` (même nom de fichier). Le fichier courant garde l'en-tête, les sections encore utiles (structure, fichiers) et les étapes récentes.
- **Une décision = une ligne courte** (≤ 500 caractères) dans `docs/DECISIONS.md` ; le détail technique va dans le rapport.
- Ne relis pas `docs/HISTORIQUE.md` ni `docs/RAPPORT_TECHNIQUE.md` pour une tâche de code ; ouvre seulement la fin (`tail`) pour y ajouter une entrée. `docs/DECISIONS.md` se lit seulement pour une décision précise.

### 8.3 Lire peu, et au bon endroit
- **Lecture ciblée** : ouvre uniquement les fichiers strictement nécessaires à la tâche. Ne scanne pas le dépôt sans raison précise.
- **Lecture par plages** : pour les gros fichiers (`index.html`, `tests.html`, schéma de base), cherche d'abord le passage (grep), puis lis seulement ces lignes. Ne relis jamais un fichier entier déjà lu dans la session.

### 8.4 Coder et tester sans gaspiller
- **Outils de test dans le dépôt** (`outils/`) : le banc d'essai de Claude (fausse base, scénarios) est rangé dans le dépôt avec une notice d'une page, pour ne pas le reconstruire à chaque fil. Jamais de vraies données dedans (ni noms, ni montants copiés d'un export).
- **Tests** : après un échec, relance seulement les tests ratés ; ne relance pas une suite qui a réussi si rien n'a changé.
- **Étapes regroupées** : quand deux étapes proches touchent le même code, propose de les faire ensemble (on relit le code une seule fois).
- **Correctifs regroupés avec l'étape suivante** : un défaut signalé après une mise en ligne est noté tout de suite dans `docs/IDEES.md`, puis intégré à la prochaine vraie étape. *Exception :* un défaut bloquant (appli inutilisable, perte de données) se corrige tout de suite, après m'avoir prévenu.
- **Mise à jour groupée des docs** : une seule fois par grosse session, juste avant le feu vert final. *Seule exception :* une nouvelle idée est notée tout de suite en une ligne dans `docs/IDEES.md`.
- **Autonomie de rédaction** : la documentation se met à jour sans me demander d'autorisation intermédiaire.

### 8.5 Échanger efficacement
- **Réponses courtes** : le résultat d'abord ; pas de récapitulatif de ce que j'ai dit. Les questions groupées en une fois, en a), b), c) avec ⭐.
- **Boutons plutôt que texte** quand l'outil le permet (feu vert, choix a/b/c) : une réponse d'un clic.
- **Une session = une étape** (E1, E2…) puis fin ; dans un projet Claude, un fil par sujet. Hors projet, conseille-moi `/clear` si la session précédente traitait un autre sujet.
- **Choix du modèle** : un modèle léger pour les tâches simples (notes, mise en forme, petites corrections) ; le plus capable pour la logique sensible (lecture OCR, sécurité de la base, calculs de totaux). Si une réponse semble fausse sur un point sensible, dis-le-moi plutôt que de corriger en boucle.

### 8.6 Vérifier de temps en temps (audit)
- À chaque nouvelle version, ou si je le demande : mesure la taille de ce qui est relu à chaque fil (`CLAUDE.md`, reprise, mémoire) et des notes (8.2), compare aux plafonds ci-dessus, puis propose-moi les corrections en a), b), c) **avant** de les appliquer.
