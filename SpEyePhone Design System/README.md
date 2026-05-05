# SpEyePhone — Design System

> **Tagline:** See everything. Anywhere. **LIVE.**

---

## What is SpEyePhone?

SpEyePhone is a premium live-streaming / live-video product positioned not as "another app" but as a **new market category** — the brand explicitly resists being framed as software. Every external surface (and especially the investor-facing material this system was originally created to support) is engineered to read as **cinematic, futuristic, and inevitable**, in the spirit of an Apple or Tesla launch page.

The product blends three ideas from the source brief:
1. **Live** — real-time video, broadcast/consume in the moment.
2. **Bidding / market mechanic** — there is a marketplace layer (live, bidding, control are mentioned as core UI screens).
3. **Eye / observation** — the brand mark is a stylized neon eye; "Sp**Eye**Phone" puns on _spy_ + _eye_ + _phone_.

The first surface to design against this system is an **investor landing page** (one-pager, scroll-driven), in Romanian + English-friendly copy, that reaches one emotional beat per section:
Problem → Opportunity → Product → How it works → Monetization → Scale → Vision → Investor CTA.

> Within **10 seconds** a visitor should think _"OK… this is something big."_
> Within **30 seconds** they should think _"I want to talk to the founder."_

---

## Sources & inputs

This system was built from the following materials supplied at kickoff:

| File | Role |
|------|------|
| `uploads/logo-black.jpeg` | Primary brand lockup — neon eye mark + wordmark + tagline on black. Source of the entire color story. |
| `uploads/WhatsApp Image 2026-05-01 at 17.41.292.jpeg` | Wordmark on white background — light-mode logo asset. |
| `uploads/WhatsApp Image 2026-05-01 at 17.41.2923.jpeg` | Wordmark on black background — dark-mode logo asset. |
| `uploads/` brief (Romanian) | Product positioning + page brief: dark premium, neon, cinematic, "not an app — a new market." |

No codebase, Figma file, or product screenshots were provided. **All UI kit screens are inferred from the written brief** ("live, bidding, control" were named as core screens) and from the brand DNA in the logo. Treat them as plausible-direction mocks, not pixel-truth recreations.

---

## CONTENT FUNDAMENTALS — voice, tone, copy

The brief is in Romanian; the system supports both **RO** (primary investor audience) and **EN** (international). Voice characteristics, with examples drawn from the brief itself:

### Tone
- **Declarative, almost manifesto.** Short lines. Full stops. No hedging.
- **Cinematic.** Copy reads like film titles, not product marketing.
- **Confident, founder-mode.** Never apologetic, never feature-listing.

### Structure
- **One idea per section.** Each scroll moment lands a single thought. No paragraphs of supporting bullets.
- **Two-line couplets** are the dominant pattern: a setup line, then a punchline.
- **Negation → assertion** is the signature rhetorical move:
  > "Nu construim o aplicație. Construim o nouă piață."
  > _("We're not building an app. We're building a new market.")_
  > "Viitorul nu va mai fi privit. Va fi trăit LIVE."
  > _("The future will no longer be watched. It will be lived LIVE.")_

### Casing & grammar
- Headlines: **sentence case**, ending with a **period**. Periods are aesthetic — they make a line feel final, sealed.
- A single word per line gets full caps for emphasis: **LIVE**, **AHEAD**, **NOW**.
- Buttons: short verbs / noun phrases — _Acces privat_, _Vezi viziunea_. No "Click here", no "Learn more."
- Pronoun: **first-person plural ("noi" / "we")** — founder voice talking _to_ the investor. Avoid "you/our users."
- Numbers: written as digits when factual ("10 sec", "30 sec"), spelled out when rhetorical.

### What we do NOT do
- ❌ Emoji in the product or marketing surfaces. (The brief uses them as section dividers but they don't appear in actual copy.)
- ❌ Adjective stacks. "Powerful, intuitive, beautiful" → cut.
- ❌ Feature lists in the hero.
- ❌ "Welcome to…" / "Introducing…" openings.
- ❌ Question headlines. Statements only.

### Copy specimens
> **Hero**
> Nu construim o aplicație.
> Construim o nouă piață.
>
> **Section opener**
> Problema. Oportunitatea.
>
> **Closing CTA**
> Viitorul nu va mai fi privit.
> Va fi trăit **LIVE**.

---

## VISUAL FOUNDATIONS

### Mood
**Dark premium. Cinematic. Neon-electric.** The reference points are an Apple keynote splash, a Tesla launch microsite, and the credit sequence of a sci-fi film. Every screen should feel like the curtain has just gone up.

### Color
- **Backgrounds are near-black, never pure mid-grey.** `--void (#000)` for cinematic full-bleed moments, `--abyss (#05060d)` as the standard page surface, `--midnight` and `--deep-blue` for layered depth.
- **Accent is a five-stop gradient** pulled directly from the wordmark: cyan → blue → violet → magenta → hot pink. It appears as: text fills on accent words ("LIVE"), thin glowing lines, button glows, behind-the-eye iris. Used sparingly — one gradient moment per viewport.
- **Pure white is reserved for the strongest-emphasis copy** (hero headlines). Body copy is white at 78% opacity to recede slightly.
- **No tertiary brand colors.** Anything that isn't dark-bg, white text, or the gradient is an accent on the gradient ramp.

### Type
- **Sora** as the working substitute for the custom italic-sliced geometric sans in the wordmark. Display sizes are aggressive — hero can go to 144px. Tracking goes negative (-0.025em to -0.04em) on display, neutral on body.
- Copy hierarchy is **two levels in most places**: a giant headline, and one sub-line. Resist a third level.
- **Italic forward-slant treatment** on hero words (skew or italic Sora 700) echoes the wordmark.

### Backgrounds
- Default: `--abyss` flat black-blue.
- Hero & section transitions: a **radial violet/blue glow** at the top center, fading to black (`--gradient-hero-bg`).
- Optional layer: **starfield / particle dust** — sparse, slow-drifting white pinpoints at low opacity. Never busy.
- **No photography** as backgrounds in v1. **No textures, no grain, no patterns.** Empty space is the texture.

### Imagery
- Product UI is shown inside a **device frame floating in a glow halo** — the iPhone bezel with a violet→pink aura behind it. The screen content is the imagery; the frame is the picture frame.
- When marketing photography is added later, treat it **cool / blue-shifted / slightly desaturated**, never warm.

### Animation
- **Easing:** `cubic-bezier(0.22, 0.61, 0.36, 1)` (smooth deceleration, "Apple-soft"). No bounces, no springy overshoot.
- **Durations:** 200ms for micro-interactions (hover, press), 600–900ms for entrances, 1.2s for the hero glow pulse.
- **Patterns:**
  - Hero copy: words fade-in + 8px slide-up, staggered 80ms.
  - Sections on scroll: opacity 0→1 + translateY(24px→0), triggered at 30% in viewport.
  - Glow pulse: a slow 4s ease-in-out opacity loop on the eye-mark glow.
- **No** parallax scroll, no auto-rotating carousels.

### Hover & press states
- **Primary buttons:** on hover, glow intensifies (shadow blur radius +50%), background gradient brightens by ~8%. On press, scale to `0.98` for 120ms.
- **Secondary / ghost:** hover lifts border opacity from 0.18 → 0.35 and fades a faint gradient wash in.
- **Cards:** hover raises a 1px hairline from `rgba(255,255,255,0.06)` → `0.12` and reveals a soft inner glow.
- **Links:** underline appears as a 1px gradient line, animating left → right over 200ms.

### Borders & hairlines
- All structural borders are **1px hairlines** at `rgba(255,255,255,0.06)` (resting) → `0.12` (hover) → gradient (focus / live state).
- **No 2px+ borders anywhere.** Heavy borders break the cinematic feel.
- Focus ring: 2px outer glow in `--neon-magenta`, never a solid outline.

### Shadows & glows
- We don't use traditional drop shadows for elevation — depth is conveyed by **glows + slight surface lift**.
- `--shadow-card` is a deep black under-shadow (cards sit on a stage, not paper).
- `--glow-soft` and `--glow-strong` are violet/magenta haloes attached to hero objects (eye mark, device, primary CTA).
- **No inner shadows on inputs.** Inputs are flat with a 1px hairline.

### Layout
- **Generous whitespace.** A hero section is 90vh+ with at most 3 elements visible. Investor copy is read in scroll moments, not screens.
- **Max content width:** `1200px` for primary copy, `1440px` for full-bleed hero.
- **Vertical rhythm:** sections are at least `--s-10 (128px)` apart; hero pads `--s-12 (200px)` top.
- **Grid:** 12-col desktop / 4-col mobile. Most marketing layouts are 1-col centered with off-axis accent elements.
- **Fixed elements:** a thin top nav (60px) that fades in only after scrolling past the hero. No sticky CTAs that hijack the scroll.

### Transparency & blur
- Use **glass blur (`backdrop-filter: blur(20px)`) sparingly** — only on the top nav after scroll, and on the focus-state device-frame overlay. Never on cards.
- Translucency on cards is `rgba(20, 26, 53, 0.6)` over the glow background.

### Corner radii
- Buttons: `--r-pill (999px)` — fully rounded "capsule" CTAs are the brand's default.
- Cards: `--r-lg (20px)` — softly rounded, never sharp.
- Device frame inner screen: `--r-2xl (40px)`.
- Inputs: `--r-md (14px)`.

### Card anatomy
A SpEyePhone card is:
- Background: `--ink` with a `--glow-soft` halo when active.
- Border: 1px hairline `rgba(255,255,255,0.06)`.
- Radius: `--r-lg` (20px).
- Shadow: `--shadow-card`.
- Inner padding: `--s-6` (32px).
- No inner border-left accent strip. No colored top-bars. No emoji icons.

---

## ICONOGRAPHY

No icon set was provided in the source materials. Approach:

- **Primary library: Lucide** (linked from CDN — `https://unpkg.com/lucide@latest`). Lucide's stroke style (1.5px, rounded caps, geometric) matches the wordmark's clean futuristic feel and reads well on dark surfaces. **This is a substitution and is flagged here — please send your icon set if you have one and we'll swap it in.**
- **Stroke weight:** `1.5` (Lucide default). Never filled.
- **Sizing:** 16 / 20 / 24 / 32. Use 20 for inline UI, 24 for primary actions, 32 for feature cards.
- **Color:** inherit `currentColor`; never apply the brand gradient to icons (that treatment is reserved for type and the eye mark).
- **The eye mark itself is the only "branded" icon.** It is not used inline as a UI icon — it lives as a logomark in nav, hero, and the investor closing.
- **Emoji:** **never** used in product or marketing copy. They appear in internal briefs only.
- **Unicode chars as icons:** avoid. Only `•` (bullet) and `—` (em-dash for breath in copy) are blessed.
- **No PNG icons.** Vector or icon font only.

---

## File index

| Path | What it is |
|------|------------|
| `README.md` | This file — full system documentation. |
| `colors_and_type.css` | Design tokens — CSS custom properties for color, type, spacing, radii, shadows, gradients. Import this first in any new file. |
| `SKILL.md` | Agent-skill manifest so this system can be invoked by name in Claude Code. |
| `assets/` | Brand assets — logos, marks. |
| `assets/logo-eye-mark.jpeg` | Primary lockup with neon eye + wordmark + tagline on black. Hero use. |
| `assets/logo-wordmark-light.jpeg` | Wordmark only, light background. |
| `assets/logo-wordmark-dark.jpeg` | Wordmark only, dark background — the standard nav logo. |
| `preview/` | Design-system tab cards (color swatches, type specimens, components). |
| `ui_kits/investor-site/` | Investor landing page UI kit — JSX components + index.html. |

---

## How to use this system

1. **Always import `colors_and_type.css` first.** Every token you need is there.
2. **Reach for the gradient sparingly.** One gradient moment per viewport — typically hero headline accent word, or a device halo.
3. **Default to space, not content.** When in doubt, remove the element.
4. **Match the voice.** Two-line couplets, periods at end of headlines, founder-mode "we."
5. **Stay dark.** A light-mode variant is not in scope.
