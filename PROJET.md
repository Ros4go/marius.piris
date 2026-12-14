# marius-piris.com — hub perso de Marius Piris

Site « hub » au style Persona (rouge/noir/crème) : menu lanceur → Jeux & Outils (dont le wiki JDR Archipelago), Profil (CV), Contact.
Tout le texte du site et les commentaires du code sont en **français**.

## Stack
- React 18 + Vite 8 (JS/JSX, pas de TypeScript), Tailwind 3 + PostCSS.
- Aucune lib de routage : routeur hash maison (`src/core/router.js`, URLs `#/studio/...`).
- Pas de tests. Seule vérif : `npm run check:bootcamp` (valide les JSON du Bootcamp).

## Commandes
- `npm run dev` : dev avec rechargement à chaud.
- `npm run build` : `check:bootcamp` puis build dans `dist/`.
- `npm run preview` ou `python scripts/serve.py` : servir le build.

## Déploiement
Push sur `main` → GitHub Actions (`.github/workflows/deploy.yml`) build et publie sur GitHub Pages.
Domaine perso `www.marius-piris.com` (`public/CNAME`), donc `base: '/'`. Repo : `Ros4go/marius.piris`.

## Structure
- `src/main.jsx`, `src/App.jsx` : point d'entrée ; `/` = menu, sinon module dans le `Shell`.
- `src/core/modules.js` : **registre des modules** du menu (une entrée = un module).
- `src/core/lazy.js` : `lazyPage()` = React.lazy qui recharge la page une fois après un déploiement.
- `src/shell/` : Menu, Splash, Shell (topbar), ErrorBoundary, PersonaBg. `src/ui/` : Modal.
- `src/styles/persona.css` : design system (variables `--red`, `--black`…, aussi `persona-*` dans Tailwind).
- `src/modules/`
  - `studio/` : catalogue Jeux & Outils. **`catalog.js` = source unique** des vignettes et routes.
    - `jeux/frometons/` : jeu idle React (gros fichier `FrometonsGame.jsx`).
    - `jeux/neuvieme-vie/` : plateforme 2D en JS brut (canvas, niveaux CSV), hors Vite/Tailwind.
    - `outils/bootcamp/` : quiz/fiches par catégorie (voir son `README.md`).
    - `outils/guitare/`, `outils/generateur-emails/` : pages HTML autonomes.
    - `outils/tapedeck/` : PWA déjà compilée (wasm, sw.js), copiée telle quelle.
  - `archipelago/` : wiki JDR, page HTML autonome avec sa propre config Tailwind (listée comme outil dans le catalogue du Studio).
  - `portfolio/` (CV, données dans `data.js`), `contact/`.
- `public/` : CNAME, favicon, og-image, CV PDF.

## Ajouter quelque chose
- **Jeu ou outil** : une entrée dans `src/modules/studio/catalog.js` (`kind: 'route'` + composant, ou `kind: 'external'` + `href`).
- **Page HTML autonome** : en plus, une ligne dans `STANDALONE` de `vite.config.js` (`html` = traitée par Vite, `dir` = copiée brute). Les URLs publiques sont `/pages/...` et `/games/...`.
- **Module du menu principal** : une entrée dans `src/core/modules.js`.
- **Catégorie Bootcamp** : voir `src/modules/studio/outils/bootcamp/README.md`.

## Conventions
- Fins de ligne LF (`.gitattributes`), le dev se fait sous Windows.
- Images en `.webp` dans `src/assets/`, importées depuis le JS.
- Modules lourds chargés via `lazyPage()`.
- Préfixes CSS par module (ex. `bc-` pour le Bootcamp).
- Messages de commit actuels : « Up » (pas de convention).
