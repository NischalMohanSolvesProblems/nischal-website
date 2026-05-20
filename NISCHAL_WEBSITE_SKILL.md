# Nischal Personal Website — Design Skill

## Aesthetic Direction

**Reference feel**: Spotify × Netflix × Mobbin × Orbsite (tridimensi.github.io/orbsite-landing)

**Core identity**: Cinematic dark web. Confident. Premium. Human but technically sharp.
Not corporate. Not startup-generic. Personal, warm in tone, cold in execution.

---

## Colour System

```css
--bg-primary: #0A0A0A;         /* Near-black, NOT pure #000000 */
--bg-secondary: #111111;       /* Cards, elevated surfaces */
--bg-tertiary: #1A1A1A;        /* Hover states, subtle panels */
--accent-primary: #E8590C;     /* Warm orange — energy, action */
--accent-secondary: #3B82F6;   /* Electric blue — links, highlights */
--accent-glow: rgba(232,89,12,0.15); /* Soft orange glow for hover halos */
--text-primary: #F5F5F5;       /* Headlines, high-emphasis */
--text-secondary: #A0A0A0;     /* Body copy, secondary info */
--text-muted: #555555;         /* Labels, metadata */
--border-subtle: rgba(255,255,255,0.06); /* Barely visible dividers */
--border-active: rgba(255,255,255,0.15); /* Visible on hover/focus */
```

---

## Typography

- **Display / Hero headlines**: `Clash Display` or `Cabinet Grotesk` — large, bold, confident. NOT Inter, NOT Roboto.
- **Body / UI text**: `Satoshi` or `DM Sans` — clean, highly legible, modern.
- **Accent / labels**: `JetBrains Mono` or `Space Mono` — used sparingly for metadata, dates, tags.

### Type Scale
- Hero: 72–96px, weight 700, tight letter-spacing (-0.03em)
- Section titles: 48–56px, weight 600
- Subheadings: 24–32px, weight 500
- Body: 16–18px, weight 400, line-height 1.7
- Labels/tags: 11–13px, uppercase, weight 600, letter-spacing 0.1em

### Typography Rules
- Headlines break across lines intentionally — never force onto one line
- First word or key phrase of hero headline may use accent colour
- Large numbers (metrics, years) should feel oversized and proud
- Never centre-align body copy — left-align always

---

## Motion & Animation Philosophy

**Guiding principle**: Everything moves with purpose. Motion reveals information — it never decorates.

### Scroll Animations
- All sections animate in on scroll using Intersection Observer or Framer Motion `whileInView`
- Default reveal: fade up from 30px below, opacity 0→1, duration 0.6s, ease `[0.22, 1, 0.36, 1]`
- Stagger child elements 0.08–0.12s apart
- Do NOT animate things already in the viewport on page load — only trigger as they enter

### Hover States
- Cards: subtle lift — `translateY(-4px)`, border becomes `--border-active`, soft glow appears behind card
- Text links: underline slides in from left, not a simple colour change
- Buttons: background fills from left to right on hover (not instant)
- Profile image: subtle zoom (scale 1.02), no border flash
- Navigation items: character by character colour shift if possible, else smooth colour transition

### Cursor
- Custom cursor: small circle that follows mouse, slightly delayed (magnetic feel)
- On hovering interactive elements, cursor enlarges to 40–50px and changes colour to accent

### Page Load
- Staggered entrance: nav fades in first (0.2s), then hero text word by word (0.4–0.8s), then supporting elements
- No skeleton loaders — use opacity transitions only

### Transitions Between Sections
- Smooth scroll behaviour: `scroll-behavior: smooth`
- Active nav item updates as user scrolls through sections

---

## Layout & Spatial Rules

- Max content width: 1200px, centred
- Section padding: 120px top/bottom on desktop, 80px on mobile
- Never use a layout that looks like a template — break the grid occasionally
- Hero section: full viewport height (100vh), content vertically centred
- Use generous whitespace — breathing room makes things feel premium
- Asymmetric layouts where appropriate — content left, visual element right, not always 50/50
- Subtle background texture on `--bg-primary`: very faint noise grain overlay (`opacity: 0.03`)

---

## Component Behaviour

### Navigation
- Sticky, transparent on hero section, becomes `--bg-secondary` with `backdrop-filter: blur(20px)` after scrolling 80px
- Mobile: full-screen overlay menu with staggered link animation
- Current section highlighted in nav as user scrolls

### Cards (Projects, Work Experience)
- Dark card `--bg-secondary`, subtle border `--border-subtle`
- On hover: border transitions to `--border-active`, card lifts, faint accent glow appears
- Tags/chips: small pill shapes, monospace font, muted colour
- Never use drop shadows — use border glow instead

### Section Headings
- Large overline label in muted monospace (e.g., "01 / ABOUT") above main heading
- Main heading in display font, large
- Optional: heading has a faint large number watermark behind it

### Metrics / Numbers
- Large numbers (e.g., "Rs. 1.5 Bn GMV", "19% YoY") displayed oversized, in accent colour
- Animate counter from 0 to value when section enters viewport

### Timeline / Work Experience
- Vertical timeline with animated line that draws downward as user scrolls
- Each entry appears as user reaches it

### Photo Treatment
- Profile photo: background removed, placed on a subtle gradient radial glow
- NOT a circular avatar crop — use natural silhouette
- Position slightly off-centre in hero for visual tension

---

## What To Avoid

- NO purple gradient on dark background (cliché AI aesthetic)
- NO glowing neon text everywhere — accent colour used sparingly
- NO cookie-cutter card grids that look like every portfolio template
- NO stock illustration style elements
- NO excessive particle effects or three.js overload
- NO full-page video backgrounds
- NO Comic Sans, Papyrus, Arial, Roboto, or Inter
- NO centred body text
- NO box shadows in favour of border + glow approach
- NO section that looks identical in structure to the previous one — vary rhythm

---

## Tech Stack (use this exactly)

- **Framework**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS v3
- **Animation**: Framer Motion
- **UI Components**: shadcn/ui where applicable
- **Icons**: Lucide React
- **Fonts**: Load from Google Fonts or Fontsource — Clash Display / Satoshi / JetBrains Mono
- **Image optimisation**: Next.js `<Image>` component always
- **Background removal**: `@imgly/background-removal` npm package (runs in browser, no API key needed)

---

## File & Code Standards

- Each section is its own component file inside `components/sections/`
- Animation variants defined in a shared `lib/animations.ts` file
- All colours and tokens in `tailwind.config.js` — never hardcode hex values in components
- Mobile-first responsive — design works at 375px width minimum
- Smooth scroll on `<html>` element
- `prefers-reduced-motion` media query respected — disable animations if user has it on

---

## Tone of Voice (for any copy generated)

- Direct, confident, no filler words
- First person but not self-congratulatory
- Numbers and outcomes over adjectives
- The bio already has an excellent voice — match it, don't dilute it
- Section intros: one punchy sentence max, no paragraph-length introductions
