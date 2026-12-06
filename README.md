# Traiteur Abou Youssef — Maquette interactive

Prototype frontend (Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide).
Aucune logique métier : navigation, animations et formulaires visuels uniquement.

## Lancer la maquette

```bash
npm install --legacy-peer-deps
npm run dev        # http://localhost:3000
# ou, version optimisée pour la présentation :
npm run build && npm start
```

## Pages

| Route | Contenu |
|---|---|
| `/` | Accueil : hero, services, offre entreprises, présentation, chiffres, étapes, galerie, avis |
| `/services` | Les 4 catégories + présentation détaillée |
| `/services/[slug]` | Fiche service (entreprises, cantines-ecoles, evenements-prives, buffets-receptions) |
| `/menus` | Menus signatures, carte filtrable par catégorie, galerie avec lightbox |
| `/entreprises` | Page commerciale B2B, formules, process |
| `/a-propos` | Histoire, valeurs, approche |
| `/contact` | Coordonnées, réseaux, carte, formulaires contact / devis (`?demande=devis` ouvre l'onglet devis) |

## Organisation

```
src/
  app/            Pages (App Router) + template.tsx (transition entre pages)
  components/
    layout/       Header (menu déroulant + menu mobile), Footer, boutons flottants
    ui/           Button, Reveal, SectionHeading, PageHero, CtaBanner, Gallery, Logo
    home/ menus/ contact/   Sections propres à chaque page
    icons/        Logos réseaux sociaux et ornements SVG
  data/           Contenus centralisés (site, services, menus, contenus d'exemple)
public/images/    Photos (Unsplash, libres de droits) — à remplacer par les photos du client
```

Pour modifier textes, plats, tarifs ou coordonnées : éditer uniquement `src/data/*`.

## À valider avec le client

- Plats, tarifs, formules (`src/data/menus.ts`, `src/data/services.ts`) : exemples.
- Chiffres clés, témoignages, « depuis plus de 10 ans » (`src/data/content.ts`, hero) : exemples à confirmer ou retirer.
- Photos : banque d'images en attendant les photos réelles.
- Palette : `src/app/globals.css` (`@theme`).
