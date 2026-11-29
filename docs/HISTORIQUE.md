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
