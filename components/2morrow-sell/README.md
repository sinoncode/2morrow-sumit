# 2Morrow Real Estate – page « Sell » (Next.js + TypeScript)

Ce dossier contient **uniquement la page Sell**, avec le modèle commun des pages d'options patrimoniales.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000 -> redirige vers /real-estate/sell
npm run build && npm start
```

Node 20+. Next.js 16 (App Router), React 19, TypeScript strict, CSS sans Tailwind.

## Page

| URL | Contenu |
| --- | --- |
| `/real-estate/sell` | Page **Sell** (EN), calculateur de capital libéré (impôt suisse sur les gains immobiliers par canton), formulaire de contact |

## Fichiers de la page

- `src/app/real-estate/sell/page.tsx` : route, SEO (meta title, description, canonical)
- `src/components/sell/` : contenu de la page, calculateur, icônes
- `src/data/sellSwissTax.ts` : règles et calcul
- `src/styles/option-page.css` : styles communs des pages d'options

## Modèle commun (identique dans chaque page d'option)

- `src/components/options/` : SectionHead, StickyCta (« Request a consultation »), RelatedOptions, ContactForm, MoneyField
- `src/data/propertyOptions.ts` : les six options dans l'ordre 01 Sell, 02 Keep, 03 Renting out, 04 Renovate, 05 Develop or densify, 06 Refinance, et leurs URL `/real-estate/<option>`
- `src/data/format.ts` : format CHF

## À brancher (Sumit / Deepak)

- **Formulaire** : `ContactForm` est en mode aperçu (`PREVIEW_MODE = true`), aucune donnée n'est envoyée.
  Champs CRM envoyés : lead category « Property Owner », lead source « Website – Real Estate – Sell ».
- **Liens** : les cartes des autres options pointent vers leurs URL `/real-estate/<option>` ; ces pages sont livrées dans leurs propres dossiers.
  `OPTION_LINKS` (dans `propertyOptions.ts`) : page de comparaison des options, Destinations, Your Life Project.
- **Calculateur** : estimation indicative ; faire valider les hypothèses fiscales par un fiscaliste avant la mise en ligne.
