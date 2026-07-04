# ☁️ Nimbus — AI Meeting Copilot Landing Page

A conversion-focused SaaS landing page concept built with **flat design principles and a bento feature grid** — semantic HTML, modern CSS, vanilla JS, zero dependencies.

**[Live demo →](https://prabhulite.github.io/nimbus/)**

## Design system

Generated with a design-intelligence workflow (ui-ux-pro-max):

| Decision | Value |
|---|---|
| Pattern | Bento Grid Showcase — scannable value props, high density without clutter |
| Style | Flat Design — no gradients, no shadows, color/border-shift interactions only |
| Palette | Teal `#0D9488` primary · orange `#EA580C` action CTA (deliberately reserved for conversion actions) |
| Typography | Plus Jakarta Sans, single-family with weight hierarchy (400 → 800) |
| Motion | 150–200ms ease transitions, scroll reveal, disabled under `prefers-reduced-motion` |

## Highlights

- **Bento grid with intentional hierarchy** — the flagship capability (live transcription) gets a 2×2 cell with an inline product mock (speaker-labeled transcript + extracted action chip); supporting features get 1×1 cells. Not a uniform card grid.
- **CTA color discipline** — orange appears *only* on conversion actions (Start free / Start trial). Navigation, features, and secondary actions stay in the teal system, so the eye always knows where "go" is.
- **Interactive pricing toggle** — accessible `role="switch"` monthly/yearly billing switch that re-renders plan prices from `data-*` attributes.
- **Zero-JS accordion FAQ** — native `<details>/<summary>`, keyboard-accessible by default, styled to match the system.
- **Accessible by construction** — skip link, landmark structure, `aria-expanded` menu state, focus-visible rings, WCAG AA contrast throughout.
- **Mobile-first responsive** — bento collapses 4 → 2 → 1 columns; tested at 375 / 768 / 1024 / 1440.

## Stack

- HTML5 (semantic, landmark-structured)
- CSS3 (custom properties, grid, `clamp()` fluid type)
- Vanilla JavaScript (no build step)

## Run locally

Open `index.html`, or:

```bash
npx serve .
```

---

*Portfolio concept project. All product and brand content is fictional.*
