# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal website for Nischal Mohan — a premium portfolio/personal brand site. Audience: business collaborators, clients, professional contacts. Aesthetic: cinematic dark web, confident, premium. Reference: Spotify × Netflix × Mobbin.

**Before any work**, invoke the `/nischal-website-style` skill (stored at `~/.claude/skills/nischal-website-style.md`). Every design decision must follow those rules without exception.

Full project brief is in `CLAUDE_CODE_PROMPT.md`. Read it before writing any code.

## Build Status (as of 2026-05-19)

**All sections built and working. Dev server runs clean at localhost:3000. Production build passes.**

### What's done
- All 7 section components: Hero, About, WorkExperience, Education, WhatImBuilding, BeyondWork, Contact
- Navigation (sticky, blur on scroll, active section tracking, mobile overlay)
- CustomCursor (magnetic lag, enlarges on hover)
- AnimatedCounter (count-up on viewport entry, handles prefix/suffix)
- `lib/animations.ts` — all Framer Motion variants
- `tailwind.config.ts` — all design tokens
- `globals.css` — CSS variables, noise grain, smooth scroll
- Fonts loaded: Clash Display + Satoshi via Fontshare CDN `<link>` tags in `layout.tsx`; JetBrains Mono via `@fontsource` JS import in `layout.tsx`
- LinkedIn URL wired in: https://www.linkedin.com/in/nischal-mohan-78053513b/

### One outstanding item
**Hero photo background removal** — `public/images/nischal_photo.jpg` is the original photo with its background. Currently displayed with a cinematic CSS gradient overlay + orange radial glow. To get the full silhouette-on-glow effect from the brief, process the photo with any background-removal tool (remove.bg, Photoshop, or `@imgly/background-removal-node`) and save the result as `public/images/nischal_photo_nobg.png`, then update `src` in `components/sections/Hero.tsx`.

### Known fix applied
`@fontsource` CSS must be imported as a JS `import` in `layout.tsx`, NOT via `@import` in `globals.css` — webpack executes bare-specifier CSS @imports as JS modules and throws `__webpack_modules__[moduleId] is not a function`.

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS v3 — all design tokens in `tailwind.config.ts`, never hardcode hex values
- **Animation**: Framer Motion v12 — animation variants in `lib/animations.ts`
- **UI**: Lucide React icons
- **Fonts**: Clash Display + Satoshi via Fontshare CDN (linked in `layout.tsx` `<head>`); JetBrains Mono via `@fontsource/jetbrains-mono` (JS import in `layout.tsx`)

## Commands

```bash
npm run dev       # Start dev server (localhost:3000)
npm run build     # Production build
npm run lint      # ESLint
```

## Architecture

```
app/
  layout.tsx          # Root layout — fonts, global styles, custom cursor
  page.tsx            # Composes all section components in order
components/
  sections/           # One file per section: Hero, About, WorkExperience,
                      # Education, WhatImBuilding, BeyondWork, Contact
  ui/                 # Shared: Navigation, CustomCursor, AnimatedCounter
lib/
  animations.ts       # All Framer Motion variants (fadeUp, stagger, draw, etc.)
public/
  images/             # nischal_photo.jpg (source: nischal_photo.jpg.JPG in root)
```

## Section Order

Navigation → Hero → About → Work Experience → Education → What I'm Building → Beyond Work → Contact

## Key Constraints

- Never use Inter, Roboto, Arial, or system fonts
- No drop shadows — border + glow only (`--border-active` + `--accent-glow`)
- No purple gradients
- No circular profile photo crop — natural silhouette on radial glow
- No centred body copy
- Do not summarise or shorten the bio in the About section
- Do not add sections beyond the eight listed above

## Animations (all required)

- Custom cursor: small lagging circle, enlarges on interactive elements
- Hero text: word-by-word staggered entrance on page load
- Sections: `whileInView` fade-up (opacity 0→1, y 30→0, ease `[0.22,1,0.36,1]`, 0.6s), stagger children 0.1s
- Work timeline: SVG line draws downward as user scrolls
- Metric counters: count from 0 when section enters viewport
- Cards: `translateY(-4px)` + border glow on hover
- Nav: transparent → `backdrop-filter: blur(20px)` + `--bg-secondary` after 80px scroll
- `prefers-reduced-motion`: disable all animations when set
