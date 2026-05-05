---
name: speyephone-design
description: Use this skill to generate well-branded interfaces and assets for SpEyePhone — the live + bidding + control product positioned as a new market category — for production code, throwaway prototypes, investor materials, decks, or mocks. Contains essential design guidelines, neon-on-dark colors, type tokens, fonts, brand assets (eye-mark logo, gradient), and a reusable investor landing UI kit.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc.), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions (audience? RO or EN? scroll-driven page or single screen? include the product showcase or skip it?), and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Brand cheat sheet
- **Voice:** declarative, founder-mode "we", two-line couplets ending in periods, negation→assertion ("Not X. Y.")
- **Color:** dark cinematic backgrounds (`#000`–`#141a35`), one neon gradient moment per viewport (cyan → blue → violet → magenta → hot pink), white text in 4 opacity tiers
- **Type:** Sora display (700, tight tracking -0.025em); ~heroic display sizes up to 144px on hero
- **Components:** capsule (pill) buttons; soft-rounded cards (20px); device frames with violet/magenta halo; LIVE badge with pulse
- **Don't:** emoji, photography backgrounds, parallax, bouncy animations, light mode, feature-stack hero copy

## Files in this skill
- `README.md` — full system: content fundamentals, visual foundations, iconography
- `colors_and_type.css` — drop-in CSS variables (import this first)
- `assets/` — logo lockups (eye-mark + wordmarks)
- `preview/` — design-system tab cards (color, type, components)
- `ui_kits/investor-site/` — JSX components for the investor landing (Hero, ProductShowcase, etc.) — use these as reference and as paste-able starters
