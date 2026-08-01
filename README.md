# Ujwal Abhishek — Portfolio

A cinematic, interactive personal portfolio built with React, Vite, Three.js
(via React Three Fiber + Drei) and Framer Motion. No backend, no database —
everything runs client-side.

## Stack

- **React 18 + Vite** — app shell and dev/build tooling
- **Three.js / @react-three/fiber / @react-three/drei** — the hero's 3D scene
- **Framer Motion** — every animation: entrances, hovers, the magnetic
  buttons, the loading screen, page fade-in
- **CSS Modules** — scoped styling per component, plus a small set of global
  design tokens in `src/styles/global.css`

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # serve the production build locally
```

## Project structure

```
src/
  components/
    scene/            # the 3D crystal object + Canvas wrapper
    Hero.jsx           # home section (copy + 3D scene)
    About.jsx           # bio + portrait + quick facts
    Skills.jsx           # animated skill cards with progress bars
    Projects.jsx           # project grid
    Experience.jsx           # vertical timeline + certifications
    Contact.jsx               # form (opens mailto:) + direct links
    Navbar.jsx, Footer.jsx, Loader.jsx, CustomCursor.jsx, MagneticButton.jsx
  data/
    portfolioData.js    # ALL site copy lives here — edit this file only
                         # to update names, projects, skills, etc.
  hooks/
    useMousePosition.js, useScrollProgress.js, useActiveSection.js, useIsMobile.js
  styles/
    global.css          # color tokens, type scale, resets, layout helpers
```

## Editing content

Everything you're likely to want to change — your name, bio, project list,
skills, experience, contact details — lives in one file:

```
src/data/portfolioData.js
```

Update the values there and the whole site reflects it; no component code
needs to change for routine content edits.

## The 3D scene

`src/components/scene/CrystalObject.jsx` renders a faceted glass-like
icosahedron (via Drei's `MeshTransmissionMaterial`) with a slower
counter-rotating wireframe echo, two tilted orbit rings, and a soft field of
ambient particles (`Sparkles`). It idles on its own, leans gently toward the
cursor, and sinks/shrinks slightly as you scroll past the hero. Geometry
detail and particle count both drop automatically on small/mobile viewports,
and it's lazy-loaded so it never blocks the rest of the page.

## Notes

- The contact form has no backend by design — submitting it opens the
  visitor's email client via a `mailto:` link with the message pre-filled.
- Reduced-motion preferences are respected: animation durations collapse and
  the 3D scene's idle motion slows dramatically for anyone with
  `prefers-reduced-motion` enabled.
- The custom cursor is desktop-only and automatically disabled on touch
  devices.
