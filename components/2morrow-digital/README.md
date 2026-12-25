# 2Morrow – Pilier Digital (ESTARIX) (Next.js + TypeScript)

Contenu en anglais destiné au site 2Morrow. Référence : Business Plan 2Morrow Entreprise 360° 2027–2030.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000 -> redirige vers /pillars/digital
npm run build && npm start
```

Node 20+. Next.js 16 (App Router), React 19, TypeScript strict, CSS sans Tailwind.

## Page(s)

| URL | Contenu |
| --- | --- |
| `/pillars/digital` | logo ESTARIX, 5 groupes, client Digital / partenaire, diffusion en 5 étapes, CRM, abonnements + estimateur de budget interactif, FAQ, formulaire démo |

## Fichiers propres

- `src/app/pillars/digital/page.tsx` + `src/components/pillars/DigitalPillarPage.tsx` + `src/components/pillars/DigitalEstimator.tsx` + `src/data/digitalOffer.ts`
- `src/styles/pillars.css` : styles des pages des piliers (classes `pl-*`)

## Modèle commun des pages des piliers

- `src/data/pillars.ts` : les trois piliers (mission, offres, origine des recettes, logos, icônes), les 9 étapes, Personne → Bien, **toutes les URL** (`PILLAR_ROUTES`) et la sous-navigation
- `src/components/pillars/` : PillarNav (sous-menu des 6 pages), PillarHero, PillarCards, JourneySteps (filtre par pilier), LeadForm + ContactBlock, Faq, ValuesBand
- `public/images/pillars/` : logos des piliers, logo ESTARIX (PNG, horizontal, SVG éditable), visuels ; `public/images/icons/` : les 16 icônes 2Morrow
- Animations : `src/components/options/ScrollMotion.tsx` (via StickyCta), désactivées si l'utilisateur préfère réduire les animations

## À brancher

- Formulaires : `PREVIEW_MODE = true` dans `src/components/pillars/LeadForm.tsx` ; rien n'est envoyé. Chaque formulaire envoie `leadCategory`, `leadSource` et `pillar` pour le CRM.
- Les liens vers `/real-estate/...`, `/destinations` et `/projet-de-vie` pointent vers les pages livrées dans leurs propres zips.
- Prix Digital (abonnements et services) : prix proposés hors TVA du Business Plan, à confirmer avant mise en ligne (`src/data/digitalOffer.ts`).

Aperçus : dossier `apercu/`.
