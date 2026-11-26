# Rapport technique — GénéraFleur

- Fichier unique `index.html` (~12 600 lignes, HTML + CSS + JS).
- Bibliothèque CDN : html2canvas 1.4.1 (exports image/PDF). PDF construit à la main (`buildPdfFromCanvas`).
- Polices : Calibri, Verdana, Marelle, OpenDyslexic (jsDelivr).
- Données : état normalisé par `normalizeState`, sauvegarde auto dans `localStorage` (`queueSave` / `restoreLocal`), projet enregistrable/ouvrable en fichier.
- Historique annuler/rétablir (`commitHistory`, `undoAction`, `redoAction`).
- Rendu : `render()` → en-tête, cœur, tige/feuilles (SVG), pétales, images importées ; calques ordonnables (`moveLayer`).
- Exports : PNG, JPG, PDF, SVG, aperçu avant impression, mode projection.
