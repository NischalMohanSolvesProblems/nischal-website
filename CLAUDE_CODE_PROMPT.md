# CLAUDE CODE PROMPT — NISCHAL MOHAN PERSONAL WEBSITE
# Copy everything below this line and paste into Claude Code after /init and /hooks-web

---

Before starting, read the skill file at: [PATH TO YOUR SKILL FILE]/NISCHAL_WEBSITE_SKILL.md
Follow every rule in that file without exception throughout this entire project.

---

## Project Brief

Build a personal website for Nischal Mohan. This is a mix of professional portfolio and 
personal brand site. The audience is both potential business collaborators/clients AND 
professional contacts. It should feel premium, personal, and memorable — not a standard 
portfolio template.

---

## Content — Use Exactly This

### Personal Details
- Name: Nischal Mohan
- Location: Bangalore, India
- Email: nischalmohan1998@gmail.com
- Phone: +91-8880870172
- LinkedIn: [LinkedIn URL — add before running]
- One-liner: "Business leader. Builder. Lifelong athlete."

### About / Bio
Use the full bio from the personal bio document provided. Do not summarise or shorten it.
The bio is the centrepiece of the About section — give it space and weight.

### Work Experience

**Category Manager – Fashion Jewellery & Watches | Amazon India**
Jul 2024 – Present
Key highlights (display as oversized metrics):
- Rs. 1.5 Bn GMV, 19% YoY growth
- Swarovski onboarded: Rs. 100 Mn ARR
- Operating Profit improved 310 bps YoY
- Team of 4 Vendor & In-stock Managers
Supporting detail: Drove conversion improvements, luxury brand onboarding, Ad Spend 
revenue growth (+600 bps YoY), and brand turnarounds.

**Founder's Office – Growth & Strategy | BeatO (Health-Tech)**
May 2023 – Jun 2024
Key highlights:
- Re-engaged 50,000 dormant users → Rs. 1.5 Mn QoQ revenue growth
- Built 3 new revenue verticals generating Rs. 0.5 Mn MRR
- Subscription plan organic sales +30% YoY
- 120+ user interviews → recommender algorithm
Supporting detail: GTM strategy, product management, WhatsApp journeys, push 
notification optimisation.

**Founder's Office – Strategy & Growth | Drona Edu (EdTech)**
Mar 2021 – Mar 2022
Key highlights:
- Geographic expansion into Gulbarga — 60%+ growth projected
- 4,500+ new customers via new distribution model
- Operational productivity +100%
Note: Handpicked by founder for accelerated promotion.

**Operations Manager | Spandana Health Care**
Jun 2020 – Feb 2021
- Pan-India B2B partnership with Decathlon — Rs. 7.2 L from greenfield relationship

### Education

**Indian School of Business (ISB)**
Post Graduate Programme — Marketing & Strategy | Apr 2022 – Mar 2023
- President, Music Club — Best social club, 'Exceeded Expectation' rating (600 respondents)

**VIT, Vellore**
B.Tech, Mechanical Engineering (Automotive) | 2016 – 2020 | CGPA: 8.53/10
- Team Leader – Vehicle Dynamics, KI Racing: Built full off-road buggy; Race finalist 
  (10th out of 108 teams) at BAJA SAE Oregon 2018, USA
- Top 0.6% JEE Advanced; Top 1% VITEEE; State Topper Allen Test Series Karnataka

### Projects (AI Work — list these as a separate section)
- Pickleball Court Booking App (vibe-coded web app)
- Personal Task Tracker (vibe-coded web app)
- Currently building: AI-powered products and services for businesses
Label this section: "What I'm Building" — keep it forward-looking in tone

### Beyond Work
Organise into 4 cards:

**Sport**
Basketball since childhood. SAI representative — 5 state tournaments. 
Golf gold medallist at 155BH U-14 Nationals. Pro bono basketball coaching for children.

**Creative**
Self-taught guitarist. Composed original melodies. Ran guitar summer camps. 
Performed live. Writes Hindi poetry.

**Adventure**
Trekking enthusiast. Reached 15,000 feet. Currently planning 17,000 feet.
Grew up across 8 cities — Army household background.

**Social**
Volunteer, RESQ Charitable Trust (Pune) and CUPA LARRC (Bangalore).
Animal rescue and rehabilitation work.

### Profile Photo
- Filename will be: nischal_photo.jpg (will be placed in /public/images/)
- Remove background using @imgly/background-removal package
- Display as natural silhouette on a radial gradient glow, NOT a circular crop
- Place in hero section, right side, slightly off-centre

---

## Sections Required (in this order)

1. **Navigation** — sticky, transparent over hero, blurs on scroll
2. **Hero** — Full viewport height. Name large. One-liner. Short teaser line from bio. 
   Photo right side. CTA buttons: "See My Work" and "Get In Touch"
3. **About** — Full bio. Not summarised. Give it breathing room.
4. **Work Experience** — Vertical animated timeline. Metrics displayed large.
5. **Education** — Clean, compact. ISB and VIT with key callouts.
6. **What I'm Building** — AI projects section. Forward-looking tone.
7. **Beyond Work** — 4 cards: Sport, Creative, Adventure, Social.
8. **Contact** — Email, LinkedIn, phone. Simple. No form needed.

---

## Animations Required (non-negotiable)

- Custom cursor: small circle, magnetic feel, enlarges on hover over interactive elements
- Hero text: word-by-word staggered entrance on page load
- All sections: fade-up reveal on scroll entry (Framer Motion whileInView)
- Work experience timeline: line draws downward as user scrolls
- Metric counters: count up from 0 when section enters viewport
- Cards: lift + border glow on hover
- Nav: active section highlight updates on scroll
- Nav background: transparent → blurred dark on scroll
- Photo: subtle parallax movement on scroll in hero

---

## Technical Requirements

- Next.js 14 with App Router
- Tailwind CSS v3
- Framer Motion for all animations
- shadcn/ui for any UI components
- @imgly/background-removal for photo background removal
- Lucide React for icons
- Fonts: Clash Display (headlines), Satoshi (body), JetBrains Mono (labels/tags)
- Fully responsive — mobile-first, works at 375px minimum
- prefers-reduced-motion respected
- Each section as its own component in /components/sections/
- Animation variants in /lib/animations.ts
- All design tokens in tailwind.config.js

---

## What NOT To Do

- Do not use Inter, Roboto, Arial, or system fonts
- Do not use purple gradients
- Do not use drop shadows — use border + glow instead
- Do not make the layout look like a template
- Do not summarise or shorten the bio
- Do not centre-align body copy
- Do not add sections not listed above
- Do not use circular profile photo crop

---

## Starting Instruction

Start with Plan Mode. Review these requirements fully, propose the component structure, 
file structure, and build sequence. Do not write a single line of code until the plan 
is approved.
