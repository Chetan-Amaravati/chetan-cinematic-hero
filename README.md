# Cinematic Video Hero — VideoIntro

A fullscreen, sticky, cinematic hero section built for Chetan Amaravati's
portfolio: a talking-head video foreground, a blurred ambient duplicate
behind it, a Three.js warm-bokeh particle field with mouse parallax, and a
GSAP page-load reveal for the name/role/controls.

## 1. Install dependencies

```bash
npm install gsap three
```

(React and Next.js are assumed to already be in your project — App Router,
Next 14+.)

## 2. Copy files into your project

```
your-app/
├─ app/
│  ├─ layout.jsx          ← wires up the 3 font roles (see below)
│  └─ page.jsx            ← example usage of <VideoIntro />
├─ components/
│  └─ VideoIntro/
│     ├─ VideoIntro.jsx
│     ├─ VideoIntro.module.css
│     ├─ CinematicLayer.jsx
│     └─ useEntranceAnimation.js
└─ public/
   └─ videos/
      └─ chetan-hero.mp4   ← your uploaded video, already muxed at 1280×720
```

If your project already has an `app/layout.jsx`, just merge in the
`next/font/google` block rather than overwriting your file.

## 3. Fonts (required for the intended look)

The component reads three CSS custom properties — `--font-display`,
`--font-body`, `--font-mono` — set at the `<html>` level. `app/layout.jsx`
shows the exact `next/font/google` setup (Bricolage Grotesque, Manrope,
Space Mono). If those variables aren't present, the component still works —
it falls back to system fonts via `var(--font-x, fallback)` — but the
"movie-title" feel of the giant name depends on Bricolage Grotesque's
weight.

## 4. Drop the component in

```jsx
import VideoIntro from '@/components/VideoIntro/VideoIntro'

<VideoIntro
  videoSrc="/videos/chetan-hero.mp4"
  eyebrow="Full Stack Developer — Java · AI / ML"
  firstName="Chetan"
  lastName="Amaravati"
  role="Final-year AI & Data Science engineer crafting full-stack products with Java, Spring Boot and React."
  nextSectionId="work"   // id of the section the scroll-cue jumps to
/>
```

## How it works

- **Sticky pin, not `position: fixed`.** The wrapper is `130vh`; the inner
  hero is `position: sticky; top: 0; height: 100vh`. That gives you the
  "pinned while the next section rises over it" cinematic reveal without
  hijacking scroll or breaking normal document flow.
- **Two `<video>` elements, one source.** The background copy is scaled
  1.2× and blurred 70px for the ambient glow; the foreground is sharp and
  `object-fit: cover`. They're kept in sync on `timeupdate` so they never
  visibly drift.
- **`CinematicLayer`** is a transparent, `aria-hidden` Three.js canvas
  (additive-blended warm/white bokeh points, soft sine-wave drift, gentle
  mouse-parallax camera dolly). It pauses its render loop on tab-hide and
  disposes every geometry/material/texture/renderer on unmount — nothing
  leaks across route changes.
- **`useEntranceAnimation`** runs a single GSAP timeline once the video
  fires `onCanPlay`, targeting `data-anim="…"` attributes (not the hashed
  CSS-module class names). It fully respects
  `prefers-reduced-motion: reduce` — reduced-motion visitors get a plain
  fade-in, and the particle drift amplitude is also cut down in
  `CinematicLayer`.
- **The "LIVE FOOTAGE" HUD tag** (top-left, pulsing dot, monospace) is the
  one deliberate signature flourish — it frames the video as footage
  being screened rather than a decorative background loop, tying the
  cinematic language back to the developer/terminal vernacular.

## Customization

| What | Where |
|---|---|
| Colors | CSS variables at the top of `.heroWrapper` in `VideoIntro.module.css` |
| Particle count / colors | `PARTICLE_COUNT`, `PALETTE` in `CinematicLayer.jsx` |
| Entrance timing/easing | `useEntranceAnimation.js` |
| Name/eyebrow/role copy | props on `<VideoIntro />` |
| Where "Scroll" jumps to | `nextSectionId` prop → matching `id` on your next `<section>` |

## Performance notes

- Particle count auto-drops on screens `< 768px` (150 → 60).
- Renderer pixel ratio is capped at 2.
- Mouse parallax listener is skipped entirely on coarse-pointer (touch)
  devices.
- The Three.js render loop pauses via the Page Visibility API when the tab
  isn't active.
- All Three.js resources (`geometry`, `material`, `texture`, `renderer`)
  are explicitly disposed in the `useEffect` cleanup.
