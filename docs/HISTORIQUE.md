# Historique des itérations

## Itération 1 — 26/11/2026
- Demande : mettre en ligne le code existant de GénéraFleur (créé avec Claude Cowork) pour le voir sur Vercel.
- Fait : `index.html` = code importé sans modification ; ajout de `vercel.json`, `CLAUDE.md`, dossier `docs/`.

## Itération 2 — 29/11/2026
- Demande : suivre l'utilisation de toutes les applis (visites et temps passé) avec GoatCounter, sans cookie ni donnée personnelle.
- Fait : script GoatCounter (compte outils-pe) : visites sous `/fleurlexicale` ; toutes les 60 s, si l'onglet est visible et qu'il y a eu une activité dans les 2 dernières minutes, une minute comptée sous `/temps/fleurlexicale` (avec `ns=true`) ; aucun effet si GoatCounter est bloqué. Règle ajoutée à `METHODE_DE_TRAVAIL.md` et `CLAUDE.md`. Itération 2 bis (même jour) : correctif pour que chaque minute soit comptée (`ns=true`).
