# Plan des améliorations — GénéraFleur

Décidé le 29/11/2026. Chaque itération : test en ligne → validation → suivante.

## Décisions
- **Refonte complète** : nouvelle appli propre reprenant les bonnes idées de l'actuelle. L'ancienne version reste en ligne à `/ancienne.html`. Les fichiers `.generafleur` existants pourront être ouverts dans la nouvelle.
- **Pictogrammes ARASAAC** : oui (source à citer).
- **Pas de police cursive** supplémentaire (Calibri, Verdana, Marelle, OpenDyslexic).
- L'**impression 2 par page** est avancée.

## Itérations
> Les numéros d'itération réels suivent `docs/HISTORIQUE.md` (d'autres sessions en utilisent aussi : itération 4 = signature-lien). Ce tableau donne l'**ordre** des étapes : prochaine étape = **Impression 1 ou 2 fleurs par page**.
(L'itération 2 a été utilisée pour le suivi d'audience GoatCounter : la refonte commence à l'itération 3.)

| N° | Contenu |
|---|---|
| **3** | **Nouvelle base** — E1 : fondations (signature en bas à droite, `APP_VERSION`, alerte avant fermeture, aide (?), mode clair/sombre/auto, police Marelle corrigée) + 3 onglets (Contenu / Apparence / Imprimer-Projeter) + mode Simple/Avancé. E2 : fleur toujours centrée, texte qui s'adapte au pétale, aucun chevauchement (3 à 8 pétales). E3 : écrire directement sur la fleur, ouverture des anciens `.generafleur`, `ancienne.html`. |
| **4** | **Impression** : 1 ou 2 fleurs par page ; fleur complète + fleur à compléter sur la même feuille ; PDF A4 propre. |
| **5** | **Images** : image par pétale ou à côté de chaque mot (imagier), glisser-déposer, Ctrl+V, recherche de pictogrammes ARASAAC. |
| **6** | **Fleur à compléter** : mots « à cacher », version élève automatique, niveaux de difficulté, banque de mots/images à découper. |
| **7** | **Bibliothèque et modèles** : fleurs enregistrées avec miniatures, modèles prêts par cycle, export/import JSON de toute la bibliothèque. |
| **8** | **Jeux sur les mots** : reprendre le contenu de l'onglet « Jeux » de l'appli de dictées de A. D'ORIO (dépôt à préciser). |
| **9** | **En classe et partage** : projection « révélation » pétale par pétale, partage d'une fleur par fichier. |

## Décisions du 29/11/2026 (après inventaire des fonctions supprimées)
- **Tout revient en mode Avancé** : réglages individuels des pétales (police, tailles, couleur du texte, forme, largeur/hauteur, interligne, alignement, rotation, position, dupliquer, effacer), texte mis en forme (gras, italique, souligné, surligné, liste), déplacement de la fleur et du cœur, ordre d'affichage, police et taille du texte du cœur, réglages complets de la tige et des feuilles, Marelle, Calibri Light, interligne global, aspect dessiné, champ Classe, Prénom/Date/Classe pré-remplis.
- **Bouton ✨ Optimiser** sur chaque élément (pétale, cœur, tige) + **✨ Tout optimiser** : remet taille, position, rotation et taille de texte en automatique, sans toucher à la police, à la mise en forme, aux couleurs ni au texte.
- Taille, position et rotation : **poignées à la souris** (E3) **et** curseurs en Avancé (E2).
- **Abandonnés** (arguments acceptés) : Réorganiser / Optimiser l'espace / Centrer (remplacés par ✨ Tout optimiser), export JPG, export SVG, aperçu avant impression, interrupteur de sauvegarde automatique, boutons « J'ai fini » / « Haut de page » / navigation rapide.
- **Itération 3 – E2** : retour de ces réglages + ✨ Optimiser + texte mis en forme + amélioration de la mise en page. **E3** : poignées à la souris, ouverture des anciens fichiers.

## Plan condensé (décidé le 01/12/2026)
| Étape | Contenu |
|---|---|
| **A – Belle fleur et ergonomie** | Boutons Enregistrer/Ouvrir/Nouvelle/Exemple dans la barre du haut ; disposition automatique compacte et esthétique (pas de blanc cœur-pétales, texte jamais caché) ; clic titre/tige → sa section ; Ctrl+A, lasso, déplacement groupé ; définitions par clic droit (repère ¹ ² ³) + encart « En savoir plus » en bas de page. |
| **B – Images et impression** | Images (pétales, à côté des mots, libres, pictogrammes ARASAAC, reprise des anciens fichiers) ; impression 1 ou 2 fleurs par page ; exports aux courbes nettes. |
| **C – En classe** | Fleur à compléter (mots cachés, version élève auto, niveaux, étiquettes à découper) ; projection « révélation ». |
| **D – Bibliothèque et partage** | Bibliothèque avec miniatures, modèles par cycle, jeux sur les mots (appli de dictées), partage, « Utiliser hors ligne ». |

## État au 01/12/2026 (fin de la 1re conversation Claude Code) — à lire pour reprendre
- **Fait et en ligne** : refonte (itérations 3 et 5), étape A (itération 6), étape A bis (itération 7, version affichée « Itération 7 – étape A bis »). Les itérations 2 et 4 viennent d'autres sessions (GoatCounter, icône d'onglet, signature-lien vers la vitrine) : toujours garder leurs blocs tels quels.
- **Prochaine conversation = étape B + correctifs A bis** (voir `docs/IDEES.md`, section « Retours des tests A bis ») :
  1. Correctifs A bis : nouvelle fleur en A4 portrait ; numéros des pétales (pastille droite, à la pointe, hors texte) ; bouton Projeter seulement dans la barre du haut.
  2. Étape B : images (dans un pétale, à côté d'un mot, libres sur la page, glisser-déposer / Ctrl+V, pictogrammes ARASAAC avec mention de la source, reprise des images des anciens fichiers `.generafleur`) ; impression 1 ou 2 fleurs par page ; exports PNG/PDF aux courbes nettes (html2canvas aplatit les ellipses).
- **Ensuite** : étape C (fleur à compléter + projection « révélation »), étape D (bibliothèque + modèles + jeux de l'appli « Mes-dict-es-projeter » + partage + hors ligne).
- Idées en réserve : plus de place aux pétales très remplis ; même taille de texte (option déjà là).
- Méthode : demander le feu vert 🟢 avant toute mise en ligne de `index.html` ; les notes peuvent être poussées sans feu vert ; vérifier `main` avant de pousser (d'autres sessions y écrivent).
