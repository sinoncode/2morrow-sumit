# 2morrow – Pages destinations (Next.js + TypeScript)

Refonte de la page « Destinations » de 2morrow real estate (référence : `2morrow-sumit.vercel.app/destinations/new-york`)
avec une charte commune au site **2morrow** et au site **Lois immobilières** (`realestatelaws.2morrow-re.com`).

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Node 20+ requis. Next.js 16 (App Router), React 19, TypeScript strict, CSS sans dépendance (pas de Tailwind).

## Pages

| URL | Contenu |
| --- | --- |
| `/` | Choix des 3 variantes de design |
| `/destinations` | Page d'ensemble, **variante A · Clarté** (URL canonique) |
| `/destinations/<pays>` | Page pays, variante A (26 pays) |
| `/variantes/b/destinations[/<pays>]` | **Variante B · Éditorial** |
| `/variantes/c/destinations[/<pays>]` | **Variante C · Immersif** |

Une fois la variante choisie, il suffit de garder la variante voulue dans `src/app/destinations/*` (`variant="b"` ou `"c"`)
et de supprimer le dossier `src/app/variantes` ainsi que la barre de variantes dans `src/components/VariantShell.tsx`.

## Bouton « Lois immobilières »

- Composant : `src/components/LawsButton.tsx`, présent sur chaque carte pays, dans le comparateur, le hero,
  l'encadré « Cadre juridique », le parcours et l'appel à l'action de chaque page pays.
- Liens : `https://realestatelaws.2morrow-re.com/fr/destinations/<lawsSlug>.html`, vérifiés depuis l'index du site
  (25 pays). La Suisse n'a pas de page dédiée : son bouton renvoie vers l'index.
- Libellé modifiable en un seul endroit : `SITE.lawsLabel` dans `src/data/content.ts`.

## Intégration dans le site existant

- **Données** : `src/data/destinations.ts` (pays, images, régions, lien lois), `src/data/content.ts` (textes, FAQ, parcours).
- **Composants** réutilisables : `src/components/*` (aucune dépendance externe).
- **Styles** : `src/app/globals.css`. Jetons de marque dans `:root` (navy `#072453`, bleu `#0874d8`, vert `#2cb67d`…),
  variantes via l'attribut `data-variant="a|b|c"`.
- **Images** : `public/images/{countries,regions,services,brand}`.
- Polices : Inter (+ Cormorant Garamond pour la variante B) via `next/font/google`.

## À compléter

- Panama : pas d'image fournie, un visuel générique 2morrow est utilisé (`src/data/destinations.ts`).
- Émirats arabes unis et Panama : pas d'images de régions, la section « Régions phares » est masquée.
- Les liens du menu et du pied de page (Propriétés, Angels, Articles…) pointent vers des chemins à raccorder au site existant.
