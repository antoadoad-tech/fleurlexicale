# Rapport technique — GénéraFleur

- Fichier unique `index.html` (~12 600 lignes, HTML + CSS + JS).
- Bibliothèque CDN : html2canvas 1.4.1 (exports image/PDF). PDF construit à la main (`buildPdfFromCanvas`).
- Polices : Calibri, Verdana, Marelle, OpenDyslexic (jsDelivr).
- Données : état normalisé par `normalizeState`, sauvegarde auto dans `localStorage` (`queueSave` / `restoreLocal`), projet enregistrable/ouvrable en fichier.
- Historique annuler/rétablir (`commitHistory`, `undoAction`, `redoAction`).
- Rendu : `render()` → en-tête, cœur, tige/feuilles (SVG), pétales, images importées ; calques ordonnables (`moveLayer`).
- Exports : PNG, JPG, PDF, SVG, aperçu avant impression, mode projection.

## Suivi d'audience (GoatCounter, depuis le 29/11/2026)

- Bloc placé juste avant `</body>` de `index.html` : script `//gc.zgo.at/count.js` (compte `outils-pe`, `data-goatcounter-settings='{"path": "/fleurlexicale"}'`), puis un petit script autonome.
- Visite comptée sous `/fleurlexicale` au chargement. Signal de temps : `setInterval` de 60 s ; si `document.visibilityState === 'visible'` et une activité (`click`, `pointerdown`, `keydown`, `scroll`, `wheel`, `touchstart`, écoutés en capture) date de moins de 2 min (l'ouverture de la page compte), envoi de l'événement `/temps/fleurlexicale` (1 = une minute).
- L'adresse est construite avec `goatcounter.url()` + `&ns=true` (sans session : chaque minute est comptée) et envoyée par `navigator.sendBeacon` (image en secours) ; `goatcounter.filter()` est respecté (`#toggle-goatcounter`). À défaut, `goatcounter.count()`.
- Tout est dans des `try/catch` et vérifie que `window.goatcounter` existe : un bloqueur de pub ou l'absence de réseau n'a aucun effet sur l'appli. Aucun cookie, aucune donnée de l'appli n'est envoyée.
