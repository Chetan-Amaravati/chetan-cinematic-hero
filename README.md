# Chetan N Amaravati — Developer Portfolio

Personal portfolio for **Chetan N Amaravati** (Java Full Stack Developer), built with Next.js 16 (App Router), React 19, CSS Modules, GSAP, and Three.js.

## Features

- **Lamp-lit Desk Design System:** Night (default) and Day themes via CSS custom properties in [app/globals.css](app/globals.css), persisted in `localStorage` with a zero-flash inline initializer and View Transitions circular reveal on the lamp toggle.
- **Cinematic Video Hero:** Poster-backed introduction video ([components/VideoIntro/VideoIntro.jsx](components/VideoIntro/VideoIntro.jsx)) with GSAP reveal, `IntersectionObserver` off-screen pause, `prefers-reduced-motion` support (poster + Play button), and desktop-only lazy-loaded Three.js bokeh particles.
- **Selected Work & Interactive Request Tracer:** Deep-dive featured entries for **Aurum Jewellery Store** and **CareerPilot AI**, expandable rows for secondary builds, and a reusable `<RequestTracer />` ([components/RequestTracer/RequestTracer.jsx](components/RequestTracer/RequestTracer.jsx)) simulating verified backend paths and error status codes.
- **Case Studies:** Dedicated static pages at `/work/aurum` and `/work/careerpilot` with architecture diagrams, key code decisions, test coverage notes, embedded tracers, and CSS scroll-driven reading progress.
- **Skills ("Where I've used it"):** Bidirectional highlight linking skill categories to matching projects without fabricating mappings for unmapped core skills.
- **Command Palette (`Ctrl/⌘ K`):** Accessible keyboard navigation dialog to jump to sections, open case studies or repos, copy email, download resume, or switch themes.
- **Contact Form:** Web3Forms integration with `botcheck` honeypot, sending/sent/failed states, typed-message preservation, and `mailto:` fallback.
- **SEO & Sharing:** Static metadata, dynamic Open Graph image (`app/opengraph-image.jsx`), JSON-LD `Person` schema, `app/sitemap.js`, `app/robots.js`, and SVG icon (`app/icon.svg`).

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To run a production build locally:

```bash
npm run build
npm run start
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure values locally (never commit `.env.local`):

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | For live form delivery | Web3Forms access key for the contact form |
| `NEXT_PUBLIC_SITE_URL` | For deployed SEO/OG URLs | Canonical origin (defaults to `http://localhost:3000`) |
| `GEMINI_API_KEY` | Unused unless assistant enabled | Reserved for optional AI assistant |
| `GEMINI_MODEL` | Unused unless assistant enabled | Reserved for optional AI assistant |

## Editing Content & Assets

- **Profile, Experience, Projects, Skills, Achievements, Education, Case Studies:** Edit [data/profile.js](data/profile.js). Empty `todo` fields (`TODO(Chetan)`) do not render in the UI.
- **Request Tracer Flows & Break-It Scenarios:** Edit [data/traces.js](data/traces.js).
- **Hero Video & Poster:** Replace `public/videos/chetan-hero.mp4` and `public/videos/chetan-hero-poster.jpg`.
- **Resume Download:** Place your PDF at `public/Chetan_Amaravati_Resume.pdf`.
