# Historique des itérations

## Itération 1 — 26/11/2026
- Demande : mettre en ligne le code existant de GénéraFleur (créé avec Claude Cowork) pour le voir sur Vercel.
- Fait : `index.html` = code importé sans modification ; ajout de `vercel.json`, `CLAUDE.md`, dossier `docs/`.

## Itération 2 — 29/11/2026
- Demande : suivre l'utilisation de toutes les applis (visites et temps passé) avec GoatCounter, sans cookie ni donnée personnelle.
- Fait : script GoatCounter (compte outils-pe) : visites sous `/fleurlexicale` ; toutes les 60 s, si l'onglet est visible et qu'il y a eu une activité dans les 2 dernières minutes, une minute comptée sous `/temps/fleurlexicale` (avec `ns=true`) ; aucun effet si GoatCounter est bloqué. Règle ajoutée à `METHODE_DE_TRAVAIL.md` et `CLAUDE.md`. Itération 2 bis (même jour) : correctif pour que chaque minute soit comptée (`ns=true`).

## Itération 3 – étape E1 — 29/11/2026
- Demande : démarrer la refonte (plan `docs/PLAN.md`), étape E1.
- Fait : nouvelle appli (bloc GoatCounter de l'itération 2 conservé tel quel) écrite de zéro (~1 000 lignes au lieu de 12 600). Ancienne version conservée dans `ancienne.html` (lien dans l'onglet ③).
  - 3 onglets : ① Contenu, ② Apparence, ③ Imprimer ; interrupteur Simple / Avancé.
  - Fleur toujours centrée dans la zone libre de la page ; texte qui rétrécit tout seul pour tenir dans chaque pétale (en avance sur E2).
  - Cœur : cercle, ovale, étoile, cœur. Pétales : 5 formes, 3 à 8 pétales, 6 palettes (dont gris pour économiser l'encre).
  - Police Andika (apprentissage de la lecture) remplace Marelle (introuvable en ligne) ; option MAJUSCULES pour le cycle 1.
  - Impression directe, PDF, PNG, projection plein écran, fichier `.generafleur` (enregistrer / ouvrir), sauvegarde automatique.
  - Annuler / rétablir, Ctrl+S, Ctrl+P, alerte avant fermeture, confirmation à 3 choix, aides (?), thème clair/sombre/auto, signature en bas à droite, `APP_VERSION`.
- Pas encore repris de l'ancienne version : images, déplacement libre des pétales à la souris, ouverture des anciens fichiers (prévus en E3 et itération 4).

## Itération 3 – étape E2 — 29/11/2026
- Demande : rétablir en mode Avancé toutes les fonctions supprimées par la refonte, ajouter un bouton ✨ Optimiser par élément, texte libre et mis en forme dans les pétales, police Marelle (fichiers fournis).
- Fait :
  - Texte des pétales libre (mots, phrases, « / », listes) avec barre G / I / S / Surligner / Liste / Effacer ; collage en texte brut.
  - « Réglages de ce pétale » (Avancé) : police, forme, alignement, interligne, couleur du texte, taille du texte et du titre (0 = auto), largeur, hauteur, rotation, position, devant/derrière, dupliquer, vider, ✨ Optimiser.
  - Cœur (Avancé) : couleur, police, taille, taille du texte, position, devant/derrière, ✨ Optimiser.
  - Tige : feuille gauche / droite séparées ; (Avancé) couleurs tige et feuilles, épaisseur, longueur, taille des feuilles, courbure (ondulée, droite, gauche, droite), position, devant/derrière, ✨ Optimiser.
  - Général : ✨ Tout optimiser (barre du haut), interligne, aspect dessiné, déplacement de toute la fleur, champ Classe, Prénom/Date/Classe pré-remplissables.
  - Polices Marelle (cursive) et Marelle bâton (script) intégrées (`fonts/`, licence SIL OFL jointe), Calibri Light.
  - Pétales qui ne se chevauchent plus (texte jamais caché par le voisin).
  - Les fleurs de l'étape E1 gardées dans le navigateur sont converties automatiquement.

## Itération 4 — signature-lien vers la vitrine — 30/11/2026

**Demande :** que ma signature soit aussi un lien vers ma vitrine, pour accéder à toutes mes applis.
**Fait :** signature transformée en lien vers `https://vitrine-d-outils.vercel.app/` (nouvel onglet, aspect inchangé, souligné au survol, bulle « Voir tous mes outils ») ; clic compté dans GoatCounter sous `/vers-vitrine/fleurlexicale`. Version « itération 4 ».

## Itération 5 — refonte, étape E3 — 01/12/2026
- Demande : retrouver le glisser-déposer libre des pétales (chevauchement autorisé), poignées taille/rotation, ouverture des anciens fichiers ; correctifs des tests E2 (interligne par pétale, élément « Derrière » plus cliquable).
- Fait :
  - Sur la fleur : clic = sélection (cadre bleu) + ouverture des réglages ; glisser = déplacer pétale ou cœur n'importe où, chevauchement libre ; poignée carrée = taille (pétale : largeur/hauteur ; cœur : taille) ; poignée ronde = rotation (Maj = pas de 15°, aimant à 0/90°) ; flèches du clavier = déplacement fin (Maj = ×10), Échap = désélection.
  - La taille du cœur ne déplace plus les pétales.
  - Tige et en-tête transparents aux clics : un élément envoyé tout « Derrière » reste cliquable.
  - Interligne de chaque pétale en curseur (jusqu'à 3, tout à gauche = auto) ; interligne global jusqu'à 3 ; interligne conseillé automatique pour Marelle (1,75), Marelle bâton (1,35) et OpenDyslexic (1,45).
  - Ouverture des fichiers de l'ancienne version : texte, couleurs, polices, formes, tailles, rotation, champs Prénom/Date/Classe, tige ; positions reprises en disposition libre (sinon disposition automatique). Les images seront reprises à l'itération « Images ».
- Tests E2 : 1-4, 6, 7, 9-16 OK ; 5 et 8 corrigés ici.

## Itération 6 — étape A « Belle fleur et ergonomie » — 01/12/2026
- Demande : boutons Enregistrer/Ouvrir/Nouvelle/Exemple dans la barre du haut ; « Nouvelle fleur » et « Tout optimiser » = belle fleur compacte, sans blanc entre cœur et pétales, textes jamais cachés ; clic sur titre/tige → leur section ; Ctrl+A, lasso, déplacement groupé ; définitions par clic droit + encart « En savoir plus ».
- Fait :
  - Barre du haut : 💾 Enregistrer, 📂 Ouvrir, 🌼 Nouvelle fleur, ↺ Exemple (libellés masqués sur petit écran) ; rubriques retirées de l'onglet ③.
  - Nouvelle disposition automatique : pétales qui passent sous le cœur (aucun blanc), voisins qui se chevauchent un peu, cœur qui grandit si besoin ; essais de plusieurs orientations et étirements, garde la plus grande fleur ; place gardée en bas pour voir la tige et les feuilles.
  - Zone de texte protégée : dans chaque pétale, le texte se place dans le plus grand rectangle qui n'est caché ni par le cœur ni par un pétale posé dessus (calcul mis en cache).
  - Option « Même taille de texte dans tous les pétales » (Avancé).
  - Clic sur le titre → rubrique Titre ; clic sur la tige → rubrique Tige ; clic sur l'encart → rubrique Définitions.
  - Sélection multiple : Ctrl+A, Maj+clic, cliquer-glisser sur le fond (lasso) ; déplacement groupé à la souris et aux flèches ; la tige se sélectionne et se déplace aussi.
  - Définitions : clic droit sur un mot → ajouter / modifier / supprimer ; repère ¹ ² ³ après la 1re occurrence du mot ; encart « En savoir plus » en bas de page (2 colonnes au-delà de 3 définitions, police réduite si besoin) ; rubrique « Définitions » dans l'onglet ①.

## Itération 7 — étape A bis — 01/12/2026
- Demande : la disposition « Tout optimiser / Nouvelle fleur » de l'étape A est jugée hideuse (cœur énorme, textes qui se réarrangent selon les chevauchements). Modèle : fleur « Automne » distribuée aux élèves. Pouvoir tourner le pétale ou seulement le texte, bouton « texte à l'horizontale ». Projection dans une nouvelle fenêtre mise à jour en direct.
- Fait :
  - Nouvelle disposition par défaut **en étoile** : pétales allongés orientés vers l'extérieur, base sous un petit cœur (taille fixe, plus jamais géant), léger chevauchement à la base, pétale en haut, tige sous la fleur. Option « Droits (à l'horizontale) » dans ② Apparence → Disposition des pétales.
  - **Plus aucune détection de chevauchement** : le texte garde toujours la même place dans son pétale (plus grand rectangle dans l'ellipse, léger décalage vers l'extérieur).
  - Texte orienté automatiquement (toujours à moins de 45° de l'horizontale, le long d'un axe du pétale, comme sur le modèle) ; bouton **A─** sur chaque pétale (texte à l'horizontale ↔ automatique) ; curseur « Rotation du texte » et « Rotation du pétale » séparés en mode Avancé.
  - **📽️ Projeter** (barre du haut + onglet ③) : ouvre une fenêtre à part (à glisser sur le vidéoprojecteur, bouton « Plein écran »), mise à jour en direct à chaque modification (via l'événement `storage`) ; cette fenêtre ne compte pas de visite GoatCounter supplémentaire.
- Abandonné : rectangles de texte « protégés » de l'étape A (`textRects/bestRect`), étirement automatique des pétales, cœur qui grandissait.

## Itération 8 — correctifs A bis + étape B « Images et impression » — 01/12/2026
- Demande (réponses 1b, 2b, 3a+, 4a, 5a, 6a, 7a, 8a, 9a) : nouvelle fleur **et exemple** en A4 portrait ; pastilles de numéro droites à la pointe des pétales ; Projeter seulement dans la barre du haut ; images dans un pétale (au-dessus du texte, puis **déplaçables librement, sans rattachement, redimensionnables et tournables avec les poignées comme les pétales**), devant un mot (imagier), libres ; pictogrammes ARASAAC avec mention ; images réduites automatiquement ; 2 fleurs par page (A4 paysage, deux fois la même) ; exports aux courbes nettes (SVG) ; tout en une seule mise en ligne.
- Fait :
  - Correctifs A bis (portrait, pastilles, bouton Projeter).
  - Rubrique « 🖼️ Images » (onglet ①), bouton 🖼️ sur chaque pétale, bouton « 🖼️ Image » dans la barre du texte, clic droit sur un mot → image devant ce mot, glisser-déposer et Ctrl+V, recherche ARASAAC, reprise des images des anciens fichiers.
  - Pétales et cœur dessinés en SVG : PNG/PDF nets (ombre comprise), clics limités à la vraie forme du pétale.
  - Impression et PDF « 2 fleurs par feuille » avec trait de découpe.
  - Bogue caché corrigé : chaque clic sur la fleur lançait une capture d'export en arrière-plan (deux fonctions `capture`).

## Itération 9 — étape C + cartes de vocabulaire et tri en projection — 01/12/2026
- Demande : correctifs des tests B (2 fleurs par page pour une fiche paysage = feuille portrait, l'une au-dessus de l'autre ; numéros des pétales sur le bord, sans toucher le texte) ; étape C (fleur à compléter, version élève, 3 niveaux, banque de mots, « complète + à compléter » sur une feuille, projection « révélation ») ; **urgent** : cartes de manipulation du vocabulaire (modèle : cartes de la fleur Automne) et tri des cartes en projection par glisser-déposer.
- Fait :
  - Pastille de numéro à cheval sur le contour, à la pointe ; le texte ne bouge plus.
  - 2 fleurs par feuille : orientation automatique (fiche portrait → côte à côte sur A4 paysage ; fiche paysage → l'une au-dessus de l'autre sur A4 portrait) ; option « une complète + une à compléter » (impression et PDF).
  - Fleur à compléter : clic droit → « Cacher ce mot » / « Cacher toute l'expression » / « Réafficher » ; « Tout cacher sauf les titres », « Tout réafficher », « Cacher au hasard X % » ; interrupteur 👩‍🏫 Complète / ✏️ Élève dans la barre du haut ; niveaux ★ (première lettre + cases), ★★ (ligne), ★★★ (pétale vide avec lignes) ; image devant un mot caché toujours visible ; banque de mots (option étiquettes à découper) ; mots cachés soulignés en rouge à l'écran en version complète.
  - Projection : clic sur un trou = révèle le mot ; bouton « 🎭 Révélation » = pétales cachés, révélés au clic dans l'ordre voulu.
  - Onglet ④ Cartes : une carte par mot ou expression de la fleur (séparateurs « - », « / », virgule, retour à la ligne), à cocher/décocher (bouton « Surlignées » pour ne garder que les mots surlignés), texte et image modifiables sans toucher la fleur (image de la fleur reprise par défaut), familles de couleurs libres + couleur par carte, contenu mot + image / mot / image, 3 tailles (9, 12, 20 par feuille A4 paysage, bord à bord), ordre fleur / alphabétique / mélangé, 1 à 6 exemplaires du jeu, impression et PDF, aperçu à droite.
  - Tri en projection (nouvelle fenêtre) : cartes blanches mélangées en bas, à glisser (souris ou doigt) dans les pétales (titres seuls) ou dans des colonnes (familles) ; « ✔ Vérifier » (couleurs révélées, cadre vert/rouge, score), « 🔀 Recommencer », bascule pétales/colonnes.
  - Bogue évité : la fleur reste mesurable quand l'onglet ④ est ouvert (impression correcte depuis cet onglet).

## Itération 10 — améliorations après les tests de l'itération 9 — 02/12/2026
- Demande : cacher des mots trop compliqué (zone du mot invisible, concept incompris, niveaux et banque introuvables) ; zoomer sur la fleur sans zoomer la page ; dans le tri, une carte posée cache le pétale → zones de couleur pâle jusqu'au bord, qui s'éclairent, cartes plus petites ; bouton « à partir des noms des pétales » (tri en colonnes + familles). Réponses : 1a, 2c, 3a, 4a, 5a, 6a, 7a, 8a.
- Fait :
  - Nouvel onglet **③ À compléter** en 4 étapes numérotées (choisir les mots / niveau avec aperçu / banque de mots / voir et imprimer). Les onglets deviennent ① Contenu ② Apparence ③ À compléter ④ Imprimer ⑤ Cartes.
  - Bouton « 🙈 Choisir les mots à cacher » : chaque mot ou expression s'encadre au survol, un clic le cache (barré en rouge), un second le réaffiche ; bandeau rouge « Terminé » ; Échap pour sortir. Étiquettes cliquables par pétale dans l'onglet. Choisir un niveau affiche la version élève.
  - Clic droit sur un mot : le mot visé est encadré.
  - Zoom de la fleur seule : boutons − / % / + en bas à droite, Ctrl + molette (zoom autour de la souris), défilement quand on est zoomé.
  - Tri : bac de cartes en colonne à droite (sous les boutons), curseur « Cartes » (taille), petite fleur au centre entourée de zones de la couleur pâle de chaque pétale jusqu'au bord de l'écran ; la zone sous la carte s'éclaire pendant le glisser ; menu Pétales / Colonnes = familles / Colonnes = pétales ; score dans la barre (plus de chevauchement avec le titre).
  - Onglet ⑤ → Familles : « 🌼 Créer à partir des noms des pétales » (une famille par pétale, couleur pâle, cartes rangées).

## Itération 10 bis — 02/12/2026
- Demande : tests de l'itération 10 tous OK sauf le 8 : au clic droit, le cadre du mot restait horizontal et chevauchait d'autres mots dans les pétales tournés.
- Fait : le cadre est maintenant posé dans le texte lui-même (il tourne avec lui) et retiré à la fermeture du menu.

## Itération 10 ter — 02/12/2026
- Demande : le cadre au clic droit reste « bancal » ; le mot doit s'encadrer **au survol**, pour savoir quand on est dessus avant de cliquer.
- Fait : le mot sous la souris s'encadre au survol (incliné comme le texte), dans les pétales, le cœur et le titre ; le clic droit agit sur ce mot. Cause du « bancal » trouvée et corrigée : la détection du mot utilisait des boîtes horizontales, fausses dans un pétale incliné → détection lettre par lettre (`caretRangeFromPoint`), testée juste sur tous les mots de l'exemple.

## Itération 11 — étape D — 02/12/2026
- Demande : étape D (bibliothèque, modèles, partage, hors ligne, jeux) + idées en réserve. Réponses : 1b (tout en une mise en ligne), 2a, 3b (+ réorganiser, supprimer, renommer, dupliquer), 4b, 5b (rappel 15 j réglable), 6a (sélection ⭐ de modèles), 7a, 8c, 9 (tous les jeux, à faire évoluer ensuite), 10a (version douce, légère, harmonie d'abord), 10b, 11a, 12a, 13a, 14a, 15a, 16b, 17a.
- Fait :
  - 📚 **Bibliothèque** (barre du haut) : chaque fleur modifiée y est rangée toute seule (miniature, date) ; recherche, étiquettes avec filtre, tri (mon ordre par glisser-déposer / récentes / A→Z), ouvrir, renommer, dupliquer, étiquettes, partager, corbeille (30 jours, restaurer, vider) ; une fleur vide ou jamais modifiée n'y entre pas. 🌼 Nouvelle fleur et ↺ Exemple ne demandent plus de confirmation (rien n'est perdu) ; l'alerte avant de fermer la page n'apparaît plus quand la bibliothèque fonctionne.
  - 💾 **Sauvegarde de la bibliothèque** en un fichier `.generafleurs`, import sans écrasement ; rappel tous les 15 jours (réglable : 📚 → ⚙️ Réglages).
  - 🌱 **9 modèles** : ferme, couleurs, saisons (C1, en majuscules) ; famille de « terre », contraires, « pluie » (C2) ; synonymes de « dire », famille de « monter », champ lexical de la mer (C3).
  - 📤 **Partager** : une fleur (.generafleur) ou une sélection (.generafleurs), avec explications.
  - 📶 **Sans Internet** (onglet ④) : 📲 Installer l'appli (PWA) et ⬇️ Télécharger l'appli en un seul fichier HTML (~1,6 Mo).
  - 🌼 **Fleur équilibrée** : les pétales très remplis sont un peu plus grands, les presque vides un peu plus petits ; case « Pétales de taille égale » ; les anciennes fleurs gardent leurs pétales égaux jusqu'au prochain ✨ Tout optimiser.
  - 🖼️ **PNG 2 fleurs par page**.
  - 🎲 **Onglet ⑥ Jeux** : 9 fiches (mots mêlés + mot mystère, mots croisés, ordre alphabétique, lettres mélangées, mots en boîtes, lettres manquantes, relie le mot à sa définition, le bon mot, du script au cursif) avec solutions, impression/PDF ; projection dans la fenêtre 📽️ de ces jeux + ⛄ pendu et ⚡ mot flash (clavier dans les deux fenêtres).

## Itération 11 bis — 02/12/2026
- Demande : tests de l'itération 11 tous OK. Dans l'onglet ⑥, cliquer sur un mot pour le barrer en rouge et l'exclure des jeux (réponses 1a : jeux seulement, cartes inchangées ; 2a : boutons Tous / Aucun ; 3a : tout de suite).
- Fait : mots cliquables (barré rouge = exclu, reclic = remis), boutons « ☑ Tous » / « ☐ Aucun », compteur « N mots dans les jeux (sur M) », barre de défilement de la liste harmonisée en thème sombre.

## Itération 11 ter — 02/12/2026
- Demande : un clic sur un mot bas dans la liste faisait remonter la liste ; bouton « Modifier la liste des mots compris dans les jeux » ouvrant une fenêtre dédiée, fiches refaites seulement à la validation (ordinateurs lents). Réponses 1b, 2b, 3a, 4a, 5a.
- Fait : l'onglet ⑥ montre un résumé + le bouton ✏️ ; fenêtre avec grandes étiquettes (barré rouge = exclu), recherche, « ☑ Tous » / « ☐ Aucun » (sur les mots affichés), compteur en direct, définition au survol ; un clic ne redessine rien (plus de remontée) ; fermeture seulement par « ✔ Valider » (fiches refaites une seule fois) ou « Annuler » (rien ne change) ; Échap et clic à côté ne ferment pas.

## Itération 12 — signature modifiable depuis la vitrine — 02/12/2026

**Demande :** rendre la signature de l'appli modifiable depuis ma vitrine.
**Fait :** le bloc « Icône de l'onglet » devient « Icône de l'onglet et signature » : avec la même requête à la vitrine, il remplace le texte du lien de signature quand la vitrine renvoie une signature non vide ; sinon (vide, absente, vitrine indisponible) la signature d'origine reste. Lien, bulle et comptage des clics inchangés. Version « itération 12 ».

## Notes : économie de jetons (22/12/2026)

**Demande :** réduire la consommation de jetons, de la même façon dans tous mes dépôts (modèle : `ma-compta`).
**Fait :** résumé de la méthode ajouté dans `CLAUDE.md` ; `docs/REPRISE.md` créé ; `METHODE_DE_TRAVAIL.md` identique à celle de `ma-compta` (§8 réécrite) ; réglages de lecture dans `.claude/settings.json` ; `vercel.json` corrigé (une mise en ligne n'échoue plus si l'historique GitHub est réécrit). Appli non modifiée.
