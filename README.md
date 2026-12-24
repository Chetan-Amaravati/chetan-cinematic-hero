# Chetan N Amaravati — Developer Portfolio

Personal portfolio for **Chetan N Amaravati** (Java Full Stack Developer), built with Next.js 16 (App Router), React 19, CSS Modules, GSAP ScrollTrigger, Three.js, and `qrcode`.

## Features & Section Order

1. **Opening Intro (`components/IntroSequence/`):** Short animated intro sequence with an immediate `Skip intro` button (`Escape` supported, disabled automatically under `prefers-reduced-motion`).
2. **Video Hero (`components/VideoIntro/`):** Full-bleed introduction video (`public/videos/chetan-hero.mp4` + `chetan-hero-poster.jpg`), GSAP name reveal, off-screen `IntersectionObserver` pause, reduced-motion poster + Play button, and desktop-only lazy Three.js particles.
3. **About & 3D Lanyard ID Card (`components/AboutSection/`):** Physics-driven hanging 3D developer badge featuring `public/images/chetan.jpeg` (`next/image`) that swings, tilts, drags, and flips (mouse, touch, and keyboard Arrow/Enter controls), paired with summary copy and animated real-metric counters.
4. **Journey (`components/JourneySection/`):** Chronological education, internship, and project timeline whose progress rail draws itself on scroll via GSAP `ScrollTrigger`.
5. **Skills (`components/PortfolioSections/`):** Grouped skills (`Programming`, `Frontend`, `Backend`, `Database`, `AI & Data`, `Tools & Deployment`, `Core`) with bidirectional project highlighting and no fabricated mappings.
6. **Projects (`components/PortfolioSections/` & `components/RequestTracer/`):** **Aurum Jewellery Store** and **CareerPilot AI** as desktop pinned scroll stories with interactive request tracers (`data/traces.js`) and case study pages (`/work/aurum`, `/work/careerpilot`), followed by **FashionStore**, **PeopleDesk HRMS**, and **AI-Based Resume Parser** as 3D tilt cards.
7. **How I Build (`components/HowIBuild/`):** Interactive 5-stage engineering walkthrough (`API`, `Database`, `Frontend`, `Testing`, `Deployment`).
8. **Experience, Education & Achievements (`components/ExperienceSection/`):** TAP EdTech internship, SDM Institute of Technology B.E. details, and verified achievements.
9. **Contact & vCard QR (`components/Contact/` & `lib/vcard.js`):** Portrait card, Copy email button, Web3Forms contact form (`botcheck` honeypot, preserved message + `mailto:` fallback on failure), and a scannable vCard QR code + `.vcf` download.
- **Global Chrome:** Night/Day aurora + grid + ambient particle backdrop (`AmbientBackground`), active-section Header, scroll progress bar, Back to Top button, Lamp View Transitions theme switch, Command Palette (`Ctrl/⌘ K`), Open Graph portrait card (`app/opengraph-image.jsx`), JSON-LD `Person`, `sitemap.xml`, and `robots.txt`.

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production check:

```bash
npm run build
npm run start
```

## Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local`):

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | For live form delivery | Web3Forms access key for the contact form |
| `NEXT_PUBLIC_SITE_URL` | For deployed SEO/OG URLs | Canonical origin (defaults to `http://localhost:3000`) |
| `GEMINI_API_KEY` | Unused | Reserved for optional assistant (not enabled) |
| `GEMINI_MODEL` | Unused | Reserved for optional assistant (not enabled) |

## Editing Content & Assets

- **Profile, Stats, Journey, How I Build, Projects, Skills, Case Studies:** Edit [data/profile.js](data/profile.js). Empty `todo` fields (`TODO(Chetan)`) do not render in the UI.
- **Request Tracer Flows & Scenarios:** Edit [data/traces.js](data/traces.js).
- **Portrait Photo:** Replace `public/images/chetan.jpeg` (used in the 3D ID Card, Contact card, and Open Graph preview).
- **Hero Video & Poster:** Replace `public/videos/chetan-hero.mp4` and `public/videos/chetan-hero-poster.jpg`.
- **Resume Download:** Place your PDF at `public/Chetan_Amaravati_Resume.pdf`.
