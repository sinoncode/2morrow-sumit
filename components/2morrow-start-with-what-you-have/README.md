# 2Morrow Real Estate – page « Start with what you already have » (Next.js + TypeScript)

Ce dossier contient **uniquement la page Start with what you already have**, avec le modèle commun des pages d'options patrimoniales.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000 -> redirige vers /real-estate/start-with-what-you-have
npm run build && npm start
```

Node 20+. Next.js 16 (App Router), React 19, TypeScript strict, CSS sans Tailwind.

## Page

| URL | Contenu |
| --- | --- |
| `/real-estate/start-with-what-you-have` | Page **Start with what you already have** (EN), page d'entrée : les cinq rôles du bien (Capital, Income, Security, Potential, Flexibility), liens vers les cinq pages et les six options, formulaire de contact |

## Fichiers de la page

- `src/app/real-estate/start-with-what-you-have/page.tsx` : route, SEO (meta title, description, canonical)
- `src/components/start-with-what-you-have/` : contenu de la page

- `src/styles/option-page.css` : styles communs des pages d'options
- `src/styles/start-with-what-you-have.css` : styles propres à cette page

## Modèle commun (identique dans chaque page d'option)

- `src/components/options/` : SectionHead, StickyCta (« Request a consultation »), RelatedOptions, ContactForm, MoneyField
- `src/data/propertyOptions.ts` : les six options dans l'ordre 01 Sell, 02 Keep, 03 Renting out, 04 Renovate, 05 Develop or densify, 06 Refinance, et leurs URL `/real-estate/<option>`
- `src/data/format.ts` : format CHF

## Modèle « Start with what you already have »

- `src/components/topics/` : TopicPage (gabarit des cinq pages Capital, Income, Security, Potential, Flexibility), TopicNav (cartes des cinq rôles), TopicRoutes (options qui mènent à ce rôle)
- `src/data/topics.ts` : les cinq rôles, leurs URL `/real-estate/<rôle>`, la page d'entrée `/real-estate/start-with-what-you-have` et le calculateur lié à chaque rôle
- `src/styles/topic-page.css` : styles communs de ces pages
- Les autres pages (rôles et options) sont livrées dans leurs propres dossiers.

## À brancher (Sumit / Deepak)

- **Formulaire** : `ContactForm` est en mode aperçu (`PREVIEW_MODE = true`), aucune donnée n'est envoyée.
  Champs CRM envoyés : lead category « Property Owner », lead source « Website – Real Estate – Start with what you already have ».
- **Liens** : les cartes des autres options pointent vers leurs URL `/real-estate/<option>` ; ces pages sont livrées dans leurs propres dossiers.
  `OPTION_LINKS` (dans `propertyOptions.ts`) : page de comparaison des options, Destinations, Your Life Project.
- **Calculateurs** : la page renvoie vers les calculateurs des pages d'options (livrées séparément).
