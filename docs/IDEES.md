# Idées et demandes en attente

## Constats du test de l'itération 1 (26/11/2026)
- 🐞 Le cœur est décalé vers le bas à droite (d'environ la moitié de sa taille) : il cache les pétales « Objets » et le pétale orange. Il manque le centrage `translate(-50%,-50%)` sur `.center`, sauf pour la forme cœur.
- 🐞 La police Marelle pointe vers « https://education.fr » : elle ne se charge jamais.
- Aucune alerte avant de fermer ou d'actualiser la page (`beforeunload`).
- Pas de numéro de version visible (`APP_VERSION`).
- La signature est en haut du panneau, pas fixée en bas à droite.
- Pas de mode clair / sombre / automatique.
- Pas de boutons d'aide (?).
- Les boutons de la barre rapide sont minuscules (texte de 8 px).
- Le panneau de gauche est très long (une quinzaine de sections).

## Réponses aux questions de cadrage (26/11/2026)
1. Utilisateurs : moi **et mes collègues** → appli simple à prendre en main.
2. Usages : **tous** (projection, impression fleur complète, fleur à compléter) + **impression 2 fleurs par page**.
3. Niveaux : **cycles 1, 2 et 3**. Contenu : de tout (surtout du vocabulaire), sous forme de **textes et d'images**.
4. Défauts actuels : **mal centré, compliqué à comprendre, trop éparpillé**.
5. Nouveautés voulues : modèles tout prêts, bibliothèque de fleurs, version différenciée, plusieurs fleurs par page… + autres idées à proposer par Claude.
6. Panneau : **réorganiser** (onglets ou modes Simple / Avancé).
7. Rien n'est figé : on peut tout modifier (première appli).
8. Prochaine étape : **définir ensemble la liste des améliorations et un plan détaillé par étapes** avant tout codage.

## 29/11/2026
- Reprendre l'onglet « Jeux » (travail des mots) de mon appli de dictées → itération 8 du plan (nom du dépôt à me demander).
- **Bouton « Utiliser hors ligne »** : permettre aux enseignants qui n'ont pas internet en classe d'utiliser l'outil quand même avec leurs élèves (ex. : télécharger l'appli en un seul fichier HTML à ouvrir sans connexion, ou mode hors ligne via le navigateur). *(noté le 29/11/2026)*

## 01/12/2026
- **Définitions par clic droit + encart « En savoir plus »** (retour d'une collègue) : clic droit sur un mot → lui ajouter une définition ; un encart « En savoir plus » en bas de la page liste chaque mot avec sa définition. Avantages : pétales moins chargés en texte, et moins de vide sur la page à l'export.

## Suivi d'audience

- ✅ **Suivi d'audience GoatCounter en place depuis le 29/11/2026** (compte outils-pe, sans cookie ni donnée personnelle) : visites sous `/fleurlexicale`, minutes d'utilisation active sous `/temps/fleurlexicale`. Les totaux seront affichés dans l'appli vitrine (gérée ailleurs).
- 29/11/2026 : fonctions supprimées par la refonte (réglages individuels des pétales, Marelle…) → inventaire fait, A. D'ORIO choisit lesquelles reviennent (à intégrer à l'étape suivante).
- 29/11/2026 : export PNG/PDF (html2canvas) aplatit un peu les courbes des pétales → envisager un rendu des formes en SVG, ou proposer « Imprimer → Enregistrer en PDF » (rendu exact).
- 29/11/2026 : option « même taille de texte dans tous les pétales » (aujourd'hui chaque pétale s'ajuste seul) ; avec 7–8 pétales la fleur pourrait s'étirer en largeur (disposition en ellipse).
- 29/11/2026 : glisser librement les pétales (et le cœur) à la souris sur la page, chevauchement autorisé → **très important**, ✅ fait en E3.
- 01/12/2026 (tests E2, test 5) : interligne réglable par pétale plus visible/plus large (aujourd'hui menu 1 à 2) ; en Marelle les lignes se chevauchent → interligne plus grand par défaut pour Marelle. → ✅ corrigé en E3.
- 01/12/2026 (tests E2, test 8) : 🐞 un élément envoyé tout « Derrière » passe sous le calque de la tige (SVG pleine page) et n'est plus cliquable → rendre la tige et l'en-tête « transparents aux clics ». → ✅ corrigé en E3.
- Tests E2 : 1-4, 6, 7, 9-16 OK.

## Retours du 01/12/2026 (tests E3 tous OK)
- Barre du haut fixe : y mettre Enregistrer, Ouvrir, Nouvelle fleur vide, Remettre l'exemple (à côté de ✨ Tout optimiser).
- « Nouvelle fleur vide » et « ✨ Tout optimiser » : disposition **compacte et esthétique** (pétales serrés qui se chevauchent et passent sous le cœur, **aucun blanc entre le cœur et les pétales**), quitte à jouer sur l'orientation et la largeur/hauteur des pétales, **sans que les textes se chevauchent**.
- Clic sur le titre de la fiche → section Titre ; clic sur la tige ou les feuilles → section Tige.
- Ctrl+A = tout sélectionner ; clic-glisser sur le fond = sélection multiple (lasso) ; déplacer plusieurs éléments à la fois.
- Définitions par clic droit + encart « En savoir plus » → à intégrer à la prochaine étape.
- Impression 2 par page à faire **en même temps** que les images.
- Condenser au maximum la suite du plan.
- 01/12/2026 : (idée Claude) en disposition auto, donner plus de place aux pétales qui ont beaucoup de texte ; avec 8 pétales très remplis le texte devient petit.

## Étape A bis (retours du 01/12/2026) → ✅ faite (itération 7)
- ✨ Tout optimiser / 🌼 Nouvelle fleur : rendu jugé hideux. Modèle = fleur « Automne » distribuée aux élèves : **pétales en étoile autour d'un petit cœur** (orientés vers l'extérieur comme une vraie fleur), qui se chevauchent un peu à la base ; esthétique prioritaire, quitte à ce que ça se superpose ou coupe un tout petit peu.
- **Cœur jamais énorme** (7 pétales → cœur géant : inutilisable).
- **Ne plus détecter les chevauchements** pour réarranger le texte (trop énervant, moche).
- Faire tourner le pétale entier **ou seulement le texte** ; bouton « texte à l'horizontale » quelle que soit l'orientation du pétale (le texte se réorganise pour rentrer).
- 📽️ Projeter : ouvrir la projection dans **une nouvelle fenêtre** (à glisser sur le vidéoprojecteur en affichage étendu), **mise à jour en direct** quand on modifie la fleur (comme dans « Mes-dict-es-projeter »).

## Retours des tests A bis (01/12/2026) → ✅ corrigés à l'itération 8
- 🌼 **Nouvelle fleur vide** : partir en **A4 portrait** par défaut (plus joli). Garder A4 paysage pour « Exemple » sauf avis contraire.
- 🐞 **Numérotation des pétales** (case « Numéroter les pétales ») : en disposition en étoile, la pastille tourne avec le pétale, se pose sur le titre ou le texte, à des endroits incohérents (ex. sur « Végétaux », au milieu de « Verbes »). → Pastille toujours droite (non tournée), placée à la pointe extérieure du pétale, hors du texte.
- 📽️ **Projeter** : le bouton est déjà dans la barre du haut → **le retirer de l'onglet ③ Imprimer** (ne garder que la barre du haut).

## Étape B (01/12/2026) → ✅ faite (itération 8)
- Réponses : 1b (Exemple aussi en portrait), 2b (tout en une fois), 3a + image de pétale déplaçable ultra-librement (plus rattachée ensuite), redimensionnable et tournable avec les poignées, 4a, 5a, 6a, 7a, 8a, 9a.
- À vérifier en ligne : la recherche ARASAAC (non testable depuis l'environnement de Claude).

## Retours des tests B (01/12/2026) — tous OK (« bravo »), sauf : → ✅ corrigés (itération 9)
- 2 fleurs par page : fiche en **paysage** → feuille **A4 portrait** avec 2 fleurs l'une au-dessus de l'autre (trait de découpe horizontal). Portrait → paysage côte à côte (déjà fait).
- Numéros des pétales : **beaucoup moins d'incidence sur le texte** (ne plus décaler ni rétrécir le texte) ; pastille **sur le bord, à l'extérieur**.

## Étape C — réponses du 01/12/2026 → ✅ faite (itération 9)
- 1a (pastille à cheval sur le contour, à la pointe), 2c (clic droit « Cacher ce mot » + « Tout cacher sauf les titres » + curseur « cacher X % au hasard »), 3a (interrupteur Version complète / Version élève), 4a (3 niveaux ★ / ★★ / ★★★), 5a (image devant un mot caché reste visible), 6a (banque de mots + étiquettes à découper), 7a (2 par page : « une complète + une à compléter »), 8c (révéler un pétale ou un mot **en cliquant dessus**, dans l'ordre choisi, aucun ordre prédéfini).

## 🔥 Cartes de vocabulaire + tri en projection (01/12/2026) → ✅ faits (itération 9)
- **Mise en page des cartes de manipulation du vocabulaire** (cartes à imprimer et découper).
- Directement lié : **outil de catégorisation en projection**, glisser-déposer des cartes directement sur l'écran de projection.
- Réponses : 1b (C + cartes en une seule mise en ligne), 2 dès que possible, 3c (mot + image / mot seul / image seule ; chaque mot peut avoir son image), 5a (blanches par défaut) mais couleurs **entièrement personnalisables** (son usage : couleur selon la nature du mot — noms bleu, verbes rose, adjectifs vert — pas selon le pétale ; aucun choix imposé par l'appli), 6a, 7a+b au choix (pétales ou colonnes), 8a (bouton Vérifier).
- Modèle fourni (zip « cartes et étiquettes », fleur Automne) : cartes = les 18 mots **surlignés** ; 9 cartes par A4 paysage (3×3), mot en gras en haut + photo ; versions avec déterminant / sans déterminant (ordre alphabétique) / images seules ; 2× et 4× exemplaires.
- Réponses finales cartes (01/12/2026) : 1b (cartes = tous les mots, à décocher ; l'outil Surligner reste), 2a (texte modifiable carte par carte + ordre fleur / alphabétique / mélangé), 3c (familles de couleurs + couleur libre par carte), 4a (familles vides au départ), 5a (petites 20 / moyennes 12 / grandes 9 par feuille + nombre d'exemplaires), 6a (image reprise de la fleur, mais modifiable sur la carte sans toucher la fleur), 7a+b (tri en pétales ou en colonnes = familles, au choix), 8a (cartes blanches pendant le tri, couleurs révélées par « Vérifier »), 9a (onglet ④ Cartes). Feu vert donné → itération 9.

## Retours des tests de l'itération 9 (02/12/2026) → ✅ corrigés (itération 10 ; réponses 1a, 2c, 3a, 4a, 5a, 6a, 7a, 8a)
- Test 3 : cacher un mot est très compliqué → montrer la **zone cliquable du mot au survol** (ne plus cliquer « au pif ») ; le concept cacher / montrer est difficile à comprendre.
- **Zoomer sur la fleur** sans zoomer toute la page du navigateur.
- Tri en projection : une carte posée cache le pétale → **zones de la couleur pâle du pétale étendues jusqu'au bord de l'écran**, qui s'éclairent au survol ; **cartes plus petites**.
- Bouton **« Créer des colonnes à partir des noms des pétales »** dans le tri en colonnes, et le même bouton dans l'onglet ④ → Familles.
- Test 5 : niveaux introuvables / incompris ; test 6 : banque de mots introuvable.
- (vu sur capture) dans la fenêtre de tri, le message et le score se superposent au titre de la fiche.

## Retours des tests de l'itération 10 (02/12/2026)
- Tous OK sauf le test 8 : le cadre du clic droit restait horizontal (pas tourné avec le texte) et passait sur d'autres mots → ✅ corrigé (itération 10 bis : le cadre est posé dans le texte).
- Prochaine conversation : étape D (questions à poser d'abord).

## Étape D — réponses du 02/12/2026
- 1b (D en une seule mise en ligne, jeux compris), 2a (bouton 📚 dans la barre du haut), 3b (fleur ajoutée et mise à jour automatiquement dans la bibliothèque ; dans la bibliothèque : réorganiser, supprimer, renommer, dupliquer…), 4b (étiquettes libres + filtre), 5b (rappel de sauvegarde, **15 jours par défaut, réglable dans les paramètres**), 6a (Claude propose des idées de modèles), 7a, 8c (fichier HTML téléchargeable **et** appli installable), 9 : dépôt « Mes-dict-es-projeter », **tous les jeux** à reprendre mais ils vont évoluer → à discuter, 10a (à décider sur capture avant/après), 10b oui (PNG 2 par page).
- Suite des réponses : 13a (version douce, légère, harmonie d'abord), 11a, 12a, 14a, 15a, 16b, 17a ; modèles = sélection ⭐ (a c d e h i j k l). → ✅ faits (itération 11).
- À discuter : évolution des jeux (A. D'ORIO : « ils vont sûrement évoluer »).
- Exclure des mots des jeux par clic (onglet ⑥) → ✅ fait (itération 11 bis).

## Retours des tests de l'itération 11 (02/12/2026)
- Tous les tests OK.
- Onglet ⑥ Jeux, encart des mots : clic sur un mot = barré en rouge et exclu des jeux (reclic = réintégré), pour ne garder que les mots voulus quand la fleur en a beaucoup.
- (vu sur capture, Claude) en thème sombre, la barre de défilement de cet encart est blanche : à harmoniser.

## Retours des tests de l'itération 11 bis (02/12/2026)
- Tests OK sauf : 🐞 cliquer sur un mot bas dans la liste (onglet ⑥) fait remonter la liste tout en haut.
- Bouton « Modifier la liste des mots compris dans les jeux » → fenêtre dédiée, fermée seulement par « Valider » ; les fiches ne sont refabriquées qu'à la validation (ordinateurs lents des collègues). → ✅ fait (itération 11 ter), ainsi que le défilement.

## Retours des tests de l'itération 11 ter (02/12/2026)
- Tous les tests OK. Pas d'évolution des jeux prévue pour l'instant (« on verra avec le temps »).
