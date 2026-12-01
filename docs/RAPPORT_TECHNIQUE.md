# Rapport technique — GénéraFleur (refonte, à jour itération 8)

## Fichiers
- `index.html` : appli complète (HTML + CSS + JS). `ancienne.html` : version Cowork d'origine, intacte.
- `vercel.json` : seule `main` est déployée, et seulement si `index.html` change.

## Bibliothèques (CDN)
html2canvas 1.4.1 (capture PNG/PDF), jsPDF 2.5.1 (PDF), Google Fonts Andika, OpenDyslexic (jsDelivr fontsource 5.3.0). Marelle et Marelle bâton servies depuis `fonts/` (licence SIL OFL dans `fonts/LICENSE-Marelle.txt`) ; nouveau rendu quand une police finit de charger (`document.fonts` « loadingdone »).

## Données
- `state` (version `v:2`) : `title, subtitle, showHeader, showFields, fields{name,date,cls}, center{text,color,shape,size,font,textSize,dx,dy,z}, petals[{title,html,color,textColor,font,shape,align,lineHeight,textSize,titleSize,w,h,rot,dx,dy,z}], style{palette,shape,font,upper,align,lineHeight,flowerSize,spacing,textMax,border,borderWidth,shadow,hand,numbers,underline,globalX,globalY}, stem{on,color,leafColor,leafL,leafR,leafSize,width,height,curve,dx,dy,z}, page, blank{lines,count}`.
- Réglages individuels : `""` ou `0` = « comme toute la fleur » / automatique. `w`,`h` en % de la taille automatique ; `dx`,`dy` en px de feuille ; `z` = décalage d'ordre d'affichage (tige 5+z, pétales 10+z, cœur 30+z).
- ✨ Optimiser = remettre la géométrie (`PETAL_GEOMETRY`, taille/position du cœur, taille/position de la tige) en automatique ; ne touche jamais police, mise en forme, couleurs, formes, alignement, interligne.
- Texte des pétales = HTML filtré par `cleanHtml()` (balises B, I, U, MARK, BR, DIV, P, UL, OL, LI, SPAN et quelques styles seulement). Migration E1 : `words` → `html`, `stem.leaves` → `leafL/leafR`.
- `normalize()` fusionne avec `example()` : toute clé manquante reprend sa valeur par défaut (migration douce).
- `localStorage` : `generafleur.v2` (fleur en cours), `generafleur.prefs` (mode, thème, onglet). L'ancienne clé `fleurLexicaleState` n'est pas touchée.
- Fichier projet `.generafleur` = JSON `{app:"GénéraFleur", v:2, saved, state}`.

## Fonctionnement
- Champs du panneau reliés à l'état par l'attribut `data-k` (chemin, ex. `style.font`) ; `changed()` = rendu + sauvegarde auto + historique (pile de 80 instantanés JSON).
- `layout()` : calcule la taille des pétales pour h = 1, la boîte englobante (pétales + cœur), puis l'échelle qui la fait tenir dans la zone libre (page − marges 15 mm − en-tête) et la centre. Si la tige est affichée et le nombre de pétales pair, la fleur pivote pour laisser un espace en bas.
- `fitText()` : recherche dichotomique de la taille de police qui tient dans chaque pétale / le cœur.
- Feuille rendue en pixels à 96 ppp (A4 paysage = 1123 × 794) puis réduite à l'écran par `transform: scale`.
- Exports : clone de la feuille hors écran → html2canvas ×2 → PNG ou jsPDF. Impression : clone dans `#printArea` + `@page` dynamique. Projection : clone en plein écran.

## Suivi d'audience (GoatCounter, depuis le 29/11/2026)

- Bloc placé juste avant `</body>` de `index.html` (repris tel quel dans la refonte ; absent de `ancienne.html`) : script `//gc.zgo.at/count.js` (compte `outils-pe`, `data-goatcounter-settings='{"path": "/fleurlexicale"}'`), puis un petit script autonome.
- Visite comptée sous `/fleurlexicale` au chargement. Signal de temps : `setInterval` de 60 s ; si `document.visibilityState === 'visible'` et une activité (`click`, `pointerdown`, `keydown`, `scroll`, `wheel`, `touchstart`, écoutés en capture) date de moins de 2 min (l'ouverture de la page compte), envoi de l'événement `/temps/fleurlexicale` (1 = une minute).
- L'adresse est construite avec `goatcounter.url()` + `&ns=true` (sans session : chaque minute est comptée) et envoyée par `navigator.sendBeacon` (image en secours) ; `goatcounter.filter()` est respecté (`#toggle-goatcounter`). À défaut, `goatcounter.count()`.
- Tout est dans des `try/catch` et vérifie que `window.goatcounter` existe : un bloqueur de pub ou l'absence de réseau n'a aucun effet sur l'appli. Aucun cookie, aucune donnée de l'appli n'est envoyée.

## Signature-lien vers la vitrine (30/11/2026)

- La signature est une balise `<a … data-lien-vitrine>` (au lieu d'un `<div>`) vers `https://vitrine-d-outils.vercel.app/`, `target="_blank" rel="noopener"`, `title="Voir tous mes outils"`. Mêmes classe / identifiant et même aspect qu'avant.
- CSS commun `a[data-lien-vitrine]` : `pointer-events: auto !important` (la règle de la signature gardait `pointer-events: none`), pas de soulignement au repos, souligné au survol et au focus clavier.
- Bloc GoatCounter : écouteur de clic (phase de capture) qui envoie `goatcounter.count({ path: '/vers-vitrine/fleurlexicale', event: true })`, dans un `try/catch`, sans effet si GoatCounter est absent ou bloqué.

## Interactions sur la fleur (E3)
- `sel` = élément sélectionné (`{kind:"petal", i}` ou `{kind:"center"}`), `lastL` = dernière disposition calculée. `drawSelection()` ajoute un `.selframe` (cadre + poignées `.hd-size`, `.hd-rot`) recopiant position/taille/rotation de l'élément ; retiré des clones (export, impression, projection).
- `onSheetDown/Move/Up` (Pointer Events, capture sur la feuille) : coordonnées converties en px de feuille (`toSheet`) ; pendant le geste on ne modifie que le style de l'élément (pas de nouveau rendu), puis `changed(true)` au relâchement. Clic sans mouvement = ouvrir les réglages.
- Redimensionnement : vecteur pointeur-centre ramené dans le repère du pétale (rotation inverse) → `w`, `h` en % de la taille auto. Rotation : `atan2` + 90°, moins le léger décalage de l'aspect dessiné.
- `.stem` et `.sh-head` ont `pointer-events:none` (sinon le SVG pleine page de la tige masquait les éléments placés derrière).
- `FONTS[x].lh` = interligne minimal conseillé pour la police.
- `importOld()` : convertit un fichier de l'ancienne version (objet `state` brut avec `petals[].contentHtml`, `composition`, `decor`…). Positions absolues = centre de page + `globalX/centerOffsetX` + `freeX × scale` (mode libre), recalées en `dx/dy` par rapport à la disposition auto ; tailles converties en % de la taille auto.

## Étape A (itération 6)
- `layout(pg, top, bottomLimit)` : pour chaque orientation possible (avec tige : un espace en bas) et chaque étirement (0,85 à 1,6), `ringGeometry()` calcule la couronne pour h = 1 : distance cœur-pétale `R_i = max(TUCK·cR + étendue radiale, écart mini voisins)` (TUCK = 0,6 ; écart `RING[n]`), cœur agrandi pour que `R_i − étendue ≤ 0,85·cR` (aucun blanc). Score = aire des pétales ; 18 % de la hauteur gardés pour la tige. Renvoie `px[i]`, `py[i]` (centres auto), `stretch`, `cR`, `flowerBottom`.
- `textRects(geo, heart)` / `bestRect()` : pour chaque pétale, grille 7×7 de centres × 4 proportions × dichotomie sur la taille ; un rectangle est valable si 12 points de son bord sont dans l'ellipse du pétale (×0,92) et hors du cœur et des pétales placés au-dessus (ordre `z`, puis indice). Résultat mis en cache par géométrie. Le texte (`.ptext`) est placé dans ce rectangle.
- Sélection : `sels` = clés `"p<i>"`, `"c"`, `"s"` ; `drawSelection()` dessine un cadre par élément (poignées si un seul) ; lasso = rectangle `.lasso`, sélection des éléments dont le centre est dedans ; déplacement groupé = `dx/dy` de chaque élément (tige : `translate` pendant le geste).
- Définitions : `state.defs = [{word, def}]`, `state.showDefs`. `markDefs()` insère `<sup class="dnum">n</sup>` après la 1re occurrence (regex Unicode, insensible à la casse) dans le cœur puis les pétales ; `renderDefs()` dessine `.sh-defs` et réduit la zone de la fleur. Clic droit : `wordAtPoint()` repère le mot sous le pointeur via `Range.getClientRects()`.

## Étape A bis (itération 7) — remplace la disposition de l'étape A
- `layout()` : `style.orient` = `"radial"` (défaut) ou `"upright"`. En étoile, unité = largeur de pétale : cœur `cR = 0,5`, longueur `len = max(1,6 ; 2·(0,425/sin(π/n) − 0,55·cR))`, distance `R = 0,55·cR + len/2` (× écartement), axe de chaque pétale = son angle (`axis[i]`, degrés). Droits : `R_i = 0,6·cR + étendue radiale`, axe 0. Boîte englobante des ellipses tournées → échelle pour tenir dans la page (16 % gardés pour la tige).
- `petalBase(L, p)` : taille de base (px) ; `petalRadius()` : coins arrondis adaptés (en étoile, le grand axe est horizontal dans la boîte puis tourné).
- Rotation totale d'un pétale `T = axis[i] + p.rot + aspect dessiné`. Texte : `p.textAngle` = 999 (auto : `autoTextAngle(T)`, ramené à ±45°) ou angle absolu (0 = horizontal). Le cadre `.ptext` est tourné de `textAngle − T` et dimensionné à 0,7 × le rayon de l'ellipse dans ses deux directions ; décalé de 12 % vers l'extérieur si le pétale touche le cœur. Aucune prise en compte des voisins.
- Projection : `?projection=1` → `startProjection()` (classe `projmode`, pas de sauvegarde, pas de GoatCounter `no_onload`) ; relit `localStorage` à chaque événement `storage` (sauvegarde auto de la fenêtre principale toutes les 120 ms max).

## Étape B (itération 8) — images, 2 fleurs par page, exports nets
- **Formes en SVG** : `shapeSvg(w, h, spec, fill, stroke, bw, shadow)` dessine pétales et cœur (cercle/ovale) à partir de la même règle que l'ancien `border-radius` CSS (`radiiOf()` + `roundedPath()` : arcs elliptiques, réduction des rayons comme en CSS). Contour = deux remplissages (forme extérieure couleur du contour, forme intérieure réduite de `bw`), ombre = filtre SVG `feDropShadow` (marge `P = 34` px autour). Les `div.petal` / `.center` ne réagissent plus à la souris (`pointer-events:none`) : seuls les chemins `path.hit` reçoivent les clics → les coins vides d'un pétale ne « volent » plus les clics. Clic droit sur un mot : on retrouve `.pin` / `.ctext` depuis `.petal` / `.center`.
- **Exports** : `snapshot(scale)` (anciennement `capture()`, qui écrasait la fonction `capture(e)` de capture du pointeur → chaque clic lançait un html2canvas). Dans la copie, chaque `svg.pshape` est remplacé par une `<img>` SVG en 4× (html2canvas place mal les SVG qui débordent de leur boîte). Échelle 3, JPEG 0,92 pour le PDF. `cloneSheet()` renomme les `id` des filtres (sinon l'impression pointe vers les filtres de l'original masqué).
- **Images** : `state.images[{id, src, x, y, w, h, rot, z, petal, op, ara}]`. `petal ≥ 0` = rattachée au pétale : rendue en `.pimg` en tête de `.pin` (hauteur 3,4 em, partage la place avec le texte via `fitText`). `petal = -1` = libre : `.fimg` centrée en (x, y), taille w×h, rotation `rot`, `z-index 40+z` (`z = -38` = derrière tout), opacité `op`. Clé de sélection `"m:<id>"` (poignées taille — proportions gardées — et rotation). `detachImg()` transforme une image de pétale en image libre à la même place (boîte lue dans le DOM) dès qu'on la déplace, la redimensionne, la tourne ou la passe devant/derrière. Suppr = supprimer ; clic droit = devant / derrière / remettre droite / supprimer. Les index `petal` suivent les pétales (monter/descendre, dupliquer, supprimer → l'image devient libre).
- **Images devant un mot** : `<img src alt="arasaac"?>` dans `p.html` (`cleanHtml` garde `src` data:/https: et `alt="arasaac"`), hauteur 1,5 em. Bouton « 🖼️ Image » de l'éditeur (au curseur), collage / dépôt dans l'éditeur, clic droit sur un mot → `insertImgBeforeWord()`.
- **Sources** : `pickImage(maxDim)` (fenêtre : recherche ARASAAC `https://api.arasaac.org/v1/pictograms/fr/search/<mot>`, vignettes `static.arasaac.org/pictograms/<id>/<id>_300.png`, ou fichier) ; `fetchPicto()` télécharge le 500 px et le convertit en data URL (secours : URL en ligne). Glisser un fichier sur la fleur (sur un pétale = dedans), Ctrl+V hors champ de saisie (pétale sélectionné = dedans). `compressImage()` : 800 px max (240 px devant un mot), WebP 0,86 (sinon PNG si transparence, JPEG sinon). Mention ARASAAC `.sh-credit` en bas à gauche de la fiche si `usesArasaac()`. Mémoire pleine → fenêtre d'alerte (une fois).
- **2 fleurs par page** : `state.perPage` `"1"`/`"2"`. Impression : `.print2` A4 paysage, deux cellules 148,5 × 209,5 mm contenant la fiche réduite (`scale`), trait de découpe pointillé. PDF : même image placée deux fois + trait (jsPDF `setLineDashPattern`).
- **Correctifs A bis** : nouvelle fleur et exemple en A4 portrait ; pastille de numéro droite (contre-rotation), à la pointe extérieure (grand axe du pétale côté extérieur, sinon direction cœur → pétale), texte réduit et poussé à l'opposé ; bouton Projeter retiré de l'onglet ③.
- Anciens fichiers : `d.images` repris (centre = centre de page + décalages globaux + x/y, transparence → `op`, `layer:"back"` → derrière).

## Étape C + cartes (itération 9)
- État : `petals[].hide` (mots/expressions cachés), `student` (version élève), `gap{level "1"|"2"|"3", bank, cut}`, `perPage` `"1"|"2"|"2mix"`, `cards{items, fams, show, size "L"|"M"|"S", order, copies, colored, sortMode, seed}`. Carte : `cardDefaults()` (`key` = mot de la fleur en minuscules, `#n` si doublon ; `text` vide = le mot ; `src` "" = image de la fleur (`fsrc`), "none" = aucune ; `fam`, `color`, `on`, `manual`).
- `parseItems(p)` découpe le HTML d'un pétale en mots/expressions (séparateurs `\s[-–—/]\s`, `\n`, `,`, `;`), repère l'image placée devant (marqueur `\u0001`) et le surlignage (MARK ou background-color). Sert aux cartes, à « tout cacher » et au hasard.
- `syncCards()` (appelée à chaque `render()` hors projection) reconstruit la liste en gardant les réglages par `key` ; `buildCards()` / `buildFams()` dessinent le panneau ; `buildCardPages()` produit les feuilles (1122 × 793 px, marge 38 px, grille bord à bord) pour l'aperçu (`#cardsView`, classe `body.cardsmode`), l'impression (`.printcards`) et le PDF (html2canvas page par page).
- Trous : `applyGaps(container, words, "gaps"|"marks", i)` remplace les occurrences (regex sur mots entiers, plus longues d'abord) par `span.gap` (niveaux 1/2) ou `span.hidw` (repère écran, classe `sheet.marks` retirée par `cloneSheet`). Niveau 3 : corps remplacé par des lignes. Banque : `renderBank()` dans `.sh-bottom` (au-dessus des définitions), ordre stable par `hashStr`.
- 2 par page : `sheetVariants()` + `withStudent(v, fn)` (rend la fleur en version complète/élève le temps d'une copie ou d'une capture, sync ou async).
- Projection : `revealMode`, `shownPetals`, `shownWords` (locaux à la fenêtre, conservés lors des mises à jour `storage`) ; clic sur `.gap` ou sur un pétale. Tri : `?projection=1&tri=1` → `startSort()` / `buildSort()` / `placeSortCards()` (taille des cartes calculée pour tenir dans le bac, police réduite jusqu'à tenir) / `sortDown()` (glisser, cible via `elementsFromPoint` : `.petal` ou `.scol`) / `checkSort()`. Pas de mise à jour en direct dans la fenêtre de tri.
- Numéros : pastille centrée sur le contour (`rad(t) + bw/2`), contre-rotation ; plus aucun effet sur le texte.

## Itération 10
- Onglet `trous` (③). `hideMode` (fenêtre principale) : `render()` passe à `applyGaps(body, p.hide, mode, i, pick)` la liste des expressions (`parseItems`) → `span.itm` (cliquable, `isHidden` barré) ; `onSheetDown` ne fait que cacher/réafficher (`hideWord` / `unhideWord`) tant que `hideMode` est actif. `buildChips()` (étiquettes). `printVersion(perPage, student)`.
- `flashWord()` : cadre `.wordflash` sur le mot du clic droit (retiré par `closeMenu`).
- Zoom : variable `zoom` (0,5–4), `setZoom(z, e)` garde le point sous la souris ; `#sheetWrap{margin:auto}` dans `.preview` (flex sans centrage) pour pouvoir défiler.
- Tri : `sortMode` `"petals" | "columns" | "pcols"` (aussi `state.cards.sortMode`). `drawSectors()` dessine dans `#sortSectors` une part par pétale (bissectrices entre les angles des pétales autour du cœur, rayon = 2 × diagonale) ; `targetAt(x, y)` = part (angle) ou `.scol` (`data-target`). Bac à droite (`--tray: 24vw`), sous `#projBar`. `pale(hex, k)` éclaircit une couleur. `famsFromPetals()`.
- 10 bis : `flashWord()` entoure le mot d'un `span.wordflash` (via `Range.surroundContents`) au lieu d'un cadre absolu ; `closeMenu()` le déballe.
- 10 ter : `wordAtPoint()` utilise `caretRangeFromPoint` / `caretPositionFromPoint` (pointer-events rendus « auto » le temps de l'appel), vérifie que la lettre est bien sous la souris, puis étend au mot. `onSheetHover()` (pointermove, requestAnimationFrame) encadre le mot survolé via `flashWord()` ; `clearFlash()` déballe et `normalize()`.
