# 2Morrow Real Estate – page « Flexibility » (Next.js + TypeScript)

Ce dossier contient **uniquement la page Flexibility**, avec le modèle commun des pages d'options patrimoniales.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000 -> redirige vers /real-estate/flexibility
npm run build && npm start
```

Node 20+. Next.js 16 (App Router), React 19, TypeScript strict, CSS sans Tailwind.

## Page

| URL | Contenu |
| --- | --- |
| `/real-estate/flexibility` | Page **Flexibility** (EN), page thématique « Flexibility » (soutien 2Morrow, liens vers les autres rôles et les options, renvoi vers le calculateur concerné), formulaire de contact |

## Fichiers de la page

- `src/app/real-estate/flexibility/page.tsx` : route, SEO (meta title, description, canonical)
- `src/components/flexibility/` : textes de la page (contenu passé au gabarit TopicPage)

- `src/styles/option-page.css` : styles communs des pages d'options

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
  Champs CRM envoyés : lead category « Property Owner », lead source « Website – Real Estate – Flexibility ».
- **Liens** : les cartes des autres options pointent vers leurs URL `/real-estate/<option>` ; ces pages sont livrées dans leurs propres dossiers.
  `OPTION_LINKS` (dans `propertyOptions.ts`) : page de comparaison des options, Destinations, Your Life Project.
- **Calculateurs** : la page renvoie vers les calculateurs des pages d'options (livrées séparément).
