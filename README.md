# ceck.app

Marketing and investor site for **ceck.app**, a live, real-time visual marketplace: creators go live from anywhere, viewers pay per minute and control the camera, and every session is monetized.

The site is a static Next.js export with eight languages.

## What's in it

| Route | What it is |
| --- | --- |
| `/[locale]` | Landing page (vision, opportunity, how it works, business model, scale, investors) |
| `/[locale]/invest` | Early-investment page: tiers, bank transfer and USDT payment details |
| `/[locale]/invest/thank-you` | Post-investment confirmation |
| `/[locale]/<policy>` | Legal pages: terms, privacy, community guidelines, content moderation, creator monetization, KYC/AML, refunds, investor terms |

Locales: `en`, `fr`, `ro`, `it`, `es`, `zh`, `ar` (RTL), `ja`. The bare `/` redirects to `/en`.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router), React 19, TypeScript
- `output: 'export'`: `npm run build` produces a fully static site in `out/`
- [next-intl](https://next-intl.dev) for translations (`src/messages/<locale>.json`, routing in `src/i18n/`)
- Tailwind CSS 4, GSAP, lucide-react icons

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /en)
npm run build      # static export to out/
npm run lint
```

`npm run optimize-images` regenerates the `.webp` versions of the images in `public/`.

## Project layout

```
src/
  app/[locale]/          pages per locale (ClientPage.tsx is the landing page)
  components/ceck/       ceck.app design: header, footer, spiral hero canvas, logo checkbox, ceck.css tokens
  components/common/     shared nav, scroll bar, footer and language switcher used by the invest and legal pages
  messages/              translation files, one per locale
  i18n/                  next-intl routing and request config
public/                  images, logos and payment assets
```

## Design

The landing page uses the ceck.app design: warm paper background (`#f7f5f3`), near-black type in Roboto Flex, large display headings and soft rounded cards. All of it is scoped under the `.ceck` class in `src/components/ceck/ceck.css`, so the invest and legal pages keep their own dark styles until they are moved over.

### Credits

The logo icon (`src/components/ceck/CeckLogoCheckbox.*`) is adapted from [Uiverse.io by chase2k25](https://uiverse.io/chase2k25/nice-grasshopper-13), MIT License, Copyright (c) chase2k25 (chandu.exe).

## Editing copy

All visible text lives in `src/messages/*.json`. When you add or change a key, update every locale so no language falls back to an empty string.
