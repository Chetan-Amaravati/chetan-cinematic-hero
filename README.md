# Chetan N Amaravati — Developer Portfolio

Interactive, scroll-driven portfolio for **Chetan N Amaravati** (Java Full Stack Developer). Built with Next.js 16 (App Router), React 19, CSS Modules, GSAP (`ScrollTrigger`), Three.js, and `qrcode`.

- **Live Site:** https://chetan-cinematic-hero.vercel.app
- **Case Studies:** `/work/aurum` (Aurum Jewellery Store) · `/work/careerpilot` (CareerPilot AI)
- **GitHub:** https://github.com/Chetan-Amaravati
- **LinkedIn:** https://linkedin.com/in/chetan-amaravati
- **Email:** chetanamaravati07@gmail.com

---

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack), React 19
- **Styling:** CSS Modules + Day/Night atmospheric tokens (aurora gradient, grid, ambient particles)
- **Motion & 3D:** GSAP `ScrollTrigger` (pinned scroll stories, rail animations, reveals) + Three.js (hero bokeh)
- **Utilities & SEO:** `qrcode` (vCard QR generation), dynamic `opengraph-image`, JSON-LD `Person`, `sitemap.xml`, `robots.txt`

---

## Page Structure & Key Features

1. **Opening Intro (`components/IntroSequence/`):** Brief intro curtain with a `Skip intro` button (`Escape` supported; automatically skipped under `prefers-reduced-motion`).
2. **Video Hero (`components/VideoIntro/`):** Full-bleed HD intro video (`public/videos/chetan-hero.mp4` + `chetan-hero-poster.jpg`) with GSAP title reveal and Three.js ambient particles. Starts automatically once per visit and on refresh (no loop and no mute/pause UI clutter), playing unmuted immediately where permitted by browser policy (or playing visually immediately and unmuting on first interaction if blocked by strict browser autoplay rules), and automatically pauses when scrolled off-screen or switching browser tabs/windows.
3. **About & 3D Lanyard ID Card (`components/AboutSection/`):** Interactive physics-driven hanging ID card (`chetan.jpeg` via `next/image`) supporting mouse drag, tilt, flip, and keyboard Arrow/Enter controls, paired with summary copy and animated metric counters (`30+`, `35`, `18`, `34`).
4. **Journey (`components/JourneySection/`):** Chronological timeline for education, TAP EdTech internship (`Jan 2026 – Aug 2026`), and key engineering builds with a scroll-drawn progress rail.
5. **Skills (`components/PortfolioSections/`):** Categorized stack with bidirectional skill-to-project highlighting.
6. **Projects & Request Tracers (`components/PortfolioSections/`, `components/RequestTracer/`):**
   - **Aurum Jewellery Store** & **CareerPilot AI** as pinned desktop scroll stories with interactive code-path request tracers and dedicated `/work/[slug]` case study pages.
   - **FashionStore**, **PeopleDesk HRMS**, and **AI-Based Resume Parser** as 3D tilt cards.
7. **How I Build (`components/HowIBuild/`):** Interactive 5-stage engineering workflow (`API`, `Database`, `Frontend`, `Testing`, `Deployment`).
8. **Experience, Education & Achievements (`components/ExperienceSection/`):** TAP EdTech internship details, SDM Institute of Technology B.E. credentials, awards, and certifications.
9. **Contact, vCard QR & Footer (`components/Contact/`, `components/Footer/`):** Contact form powered by Web3Forms (with `mailto:` fallback), one-click Copy email, scannable `.vcf` QR card (email, GitHub, and LinkedIn), and a multi-column responsive footer.
- **Navigation & Accessibility:** Scroll progress bar, active section highlighting, lamp View Transitions Night/Day toggle, Command Palette (`Ctrl/⌘ K`), full keyboard navigation, and reduced-motion support.

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Verify a production build locally:

```bash
npm run build
npm run start
```

---

## Environment Variables

Copy `.env.example` to `.env.local` for local runs, and set production variables in Vercel **Project Settings → Environment Variables** (never commit `.env.local`):

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | For live contact emails | Web3Forms access key used by the Contact form |
| `NEXT_PUBLIC_SITE_URL` | Optional | Overrides canonical SEO/sitemap origin (auto-resolved on Vercel; defaults to `http://localhost:3000` locally) |

---

## Updating Content & Assets

- **Profile, Bio, Stats, Projects, Skills, Case Studies:** `data/profile.js`
- **Request Tracer Steps & Error Paths:** `data/traces.js`
- **Portrait Photo:** `public/images/chetan.jpeg` (used in ID Card, Contact card, and Open Graph card)
- **Hero Video & Poster:** `public/videos/chetan-hero.mp4` and `public/videos/chetan-hero-poster.jpg`
- **Downloadable Resume PDF:** `public/Chetan_Amaravati_Resume.pdf`
