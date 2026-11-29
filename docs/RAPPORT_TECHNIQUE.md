# Rapport technique — GénéraFleur (refonte, itération 2)

## Fichiers
- `index.html` : appli complète (HTML + CSS + JS). `ancienne.html` : version Cowork d'origine, intacte.
- `vercel.json` : seule `main` est déployée, et seulement si `index.html` change.

## Bibliothèques (CDN)
html2canvas 1.4.1 (capture PNG/PDF), jsPDF 2.5.1 (PDF), Google Fonts Andika, OpenDyslexic (jsDelivr fontsource 5.3.0).

## Données
- `state` (version `v:2`) : `title, subtitle, showHeader, showFields, center{text,color,shape,size}, petals[{title,words,color}], style{palette,shape,font,upper,align,flowerSize,spacing,textMax,border,borderWidth,shadow,numbers,underline}, stem{on,leaves,color}, page, blank{lines,count}`.
- `normalize()` fusionne avec `example()` : toute clé manquante reprend sa valeur par défaut (migration douce).
- `localStorage` : `generafleur.v2` (fleur en cours), `generafleur.prefs` (mode, thème, onglet). L'ancienne clé `fleurLexicaleState` n'est pas touchée.
- Fichier projet `.generafleur` = JSON `{app:"GénéraFleur", v:2, saved, state}`.

## Fonctionnement
- Champs du panneau reliés à l'état par l'attribut `data-k` (chemin, ex. `style.font`) ; `changed()` = rendu + sauvegarde auto + historique (pile de 80 instantanés JSON).
- `layout()` : calcule la taille des pétales pour h = 1, la boîte englobante (pétales + cœur), puis l'échelle qui la fait tenir dans la zone libre (page − marges 15 mm − en-tête) et la centre. Si la tige est affichée et le nombre de pétales pair, la fleur pivote pour laisser un espace en bas.
- `fitText()` : recherche dichotomique de la taille de police qui tient dans chaque pétale / le cœur.
- Feuille rendue en pixels à 96 ppp (A4 paysage = 1123 × 794) puis réduite à l'écran par `transform: scale`.
- Exports : clone de la feuille hors écran → html2canvas ×2 → PNG ou jsPDF. Impression : clone dans `#printArea` + `@page` dynamique. Projection : clone en plein écran.
