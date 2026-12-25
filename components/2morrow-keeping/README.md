# 2Morrow Real Estate – page « Keep » (Next.js + TypeScript)

Ce dossier contient **uniquement la page Keep**, avec le modèle commun des pages d'options patrimoniales.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000 -> redirige vers /real-estate/keep
npm run build && npm start
```

Node 20+. Next.js 16 (App Router), React 19, TypeScript strict, CSS sans Tailwind.

## Page

| URL | Contenu |
| --- | --- |
| `/real-estate/keep` | Page **Keep** (EN), calculateur du coût de conservation (coût annuel, capital immobilisé, bilan sur la durée), formulaire de contact |

## Fichiers de la page

- `src/app/real-estate/keep/page.tsx` : route, SEO (meta title, description, canonical)
- `src/components/keep/` : contenu de la page, calculateur, icônes
- `src/data/keepCalc.ts` : règles et calcul
- `src/styles/option-page.css` : styles communs des pages d'options
- `src/styles/keep.css` : styles propres à cette page

## Modèle commun (identique dans chaque page d'option)

- `src/components/options/` : SectionHead, StickyCta (« Request a consultation »), RelatedOptions, ContactForm, MoneyField
- `src/data/propertyOptions.ts` : les six options dans l'ordre 01 Sell, 02 Keep, 03 Renting out, 04 Renovate, 05 Develop or densify, 06 Refinance, et leurs URL `/real-estate/<option>`
- `src/data/format.ts` : format CHF

## À brancher (Sumit / Deepak)

- **Formulaire** : `ContactForm` est en mode aperçu (`PREVIEW_MODE = true`), aucune donnée n'est envoyée.
  Champs CRM envoyés : lead category « Property Owner », lead source « Website – Real Estate – Keep ».
- **Liens** : les cartes des autres options pointent vers leurs URL `/real-estate/<option>` ; ces pages sont livrées dans leurs propres dossiers.
  `OPTION_LINKS` (dans `propertyOptions.ts`) : page de comparaison des options, Destinations, Your Life Project.
- **Calculateur** : estimation indicative ; faire valider les hypothèses fiscales par un fiscaliste avant la mise en ligne.
