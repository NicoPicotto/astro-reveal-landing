# CLAUDE.md

Operating guide for the **astro-reveal landing / demo site**.

## What we're building

A single-page landing + demo for [`astro-reveal`](https://www.npmjs.com/package/astro-reveal), a published npm package. The goal is conversion: a visitor scrolls and immediately wants the library. **The site is the live demo** — it's built *with* the package, in purist mode, so it ships ~zero JS for animations and proves the thesis by example. Full documentation lives in the package's GitHub README; this site links out to it rather than duplicating it.

## The package we're showcasing

- npm: `astro-reveal` · repo: `github.com/NicoPicotto/astro-reveal`
- **Two engines, one API.** Purist (native CSS scroll-driven animations, **zero runtime JS**) is the default; observer (IntersectionObserver, ~0.6 KB gzipped, plays once and stays) is opt-in.
- Install: `npm install astro-reveal`. Add to `astro.config`:
  ```js
  import reveal from "astro-reveal";
  export default defineConfig({ integrations: [reveal()] }); // default = purist
  ```
- Component: `import Reveal from "astro-reveal/Reveal.astro"`.
  Props: `animation` (`"up"|"down"|"left"|"right"|"fade"|"scale"|"blur"`), `distance`, `index` (stagger position), `duration`, `as` (tag).
- Raw attribute (works on any element / any framework's output): `<div data-reveal="up">…</div>`.
- Tuning via CSS custom properties: `--reveal-distance`, `--reveal-scale`, `--reveal-blur`, `--reveal-duration`, `--reveal-easing`, `--reveal-index`, `--reveal-stagger`.
- Animation naming = the direction the element **travels** as it appears (AOS-style). `up` starts below and rises.

## Critical constraints — read before building

1. **The site runs in purist mode** (`reveal()` with its default `mode: "scroll"`). This ships zero client JS for the animations — that's the entire pitch, so we eat our own dog food. Do **not** switch the live integration to observer.
2. **You cannot run two engines in one build.** The mode is global (set once in `astro.config`). So do **not** try to show purist and observer "side by side" by reconfiguring the integration. Demonstrate observer mode with **code snippets + prose** (and, if useful, a small clearly-labelled hand-rolled illustration), never by changing the integration mid-site.
3. **Purist mode is scrubbed**: animations reverse as you scroll back up. This is intentional — lean into it, it literally demonstrates what scroll-driven animation *is*. Not a bug.
4. **Animate sections, not dense text.** Reveals belong on hero / feature / section blocks. Don't animate every paragraph — it hurts readability and looks cheap.
5. **Respect `prefers-reduced-motion`.** The library already does. Any *extra* custom motion you add (Tailwind/CSS) must be gated by it too.

## Tech stack

- **Astro** (latest), static output (the default).
- **Tailwind** via `npx astro add tailwind`. **No daisyUI / component kit** — this is a bespoke landing; templated components undercut the custom feel and the "wow". (daisyUI is fine to *mention* as compatible; we just don't build on it.)
- The **published** `astro-reveal` from npm — not a local copy.

## Design direction *(change this block freely for a different look)*

Minimal, editorial, typographic. Lots of whitespace and generous vertical spacing between sections so each one enters dramatically on scroll. One vivid accent against a near-neutral background. Large, confident type — a strong display face for headings, a clean sans for body. Optional dark mode. Restraint everywhere except the motion; **the animation is the personality.** Lean on your frontend-design skill for tokens and typography.

## Page structure (single page, anchor nav)

- **Hero** — name, one-liner ("Scroll reveal animations for Astro. Zero JS by default."), the install command, CTAs to npm + GitHub. The hero reveals on load.
- **Why** — three revealing cards: zero runtime JS (native scroll-driven), UI-agnostic (any framework or none), FOUC-proof + accessible by design.
- **Live gallery** *(the centrepiece)* — one block per animation type, each labelled, each next to its `data-reveal` snippet.
- **Stagger** — a grid/list using `index` to cascade.
- **Quickstart** — `astro add` + minimal usage (component + attribute), with copy buttons.
- **Modes** — purist vs observer comparison + when to use which, plus the honest browser-support note (link `caniuse.com` for `animation-timeline`). Snippets only — see constraint #2.
- **Customisation** — the CSS vars, ideally with one live tweakable example.
- **Footer** — npm, GitHub, README, MIT, author (Nicolás Picotto).

## Commands

```sh
npm run dev       # local dev
npm run build     # static build -> dist/
npm run preview   # preview the build
```

## Deployment (Hostinger, static)

- Set `site: "https://<subdomain>.<domain>"` in `astro.config` (canonical URLs + sitemap).
- `npm run build`, then upload the **contents of `dist/`** to the folder Hostinger maps to the subdomain. No Node server — it's plain static HTML/CSS.
- Optional: `npx astro add sitemap`.

## Definition of done

- Builds static and ships **zero JS for animations** — verify: `grep -rl "<script" dist/` should surface only things you intentionally added (e.g. analytics), nothing from the reveal runtime.
- Every animation type is shown **live** with its snippet.
- Looks intentional, not templated. Reduced-motion respected. Clean on mobile.
- Hero + at least the gallery use the **real** `<Reveal>` / `data-reveal` API, not re-implemented CSS.
