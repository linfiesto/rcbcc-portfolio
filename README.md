# RCBCC Static Portfolio

Static React implementation of the Redeemer&apos;s Covenant Baptist Church of Cebu homepage ([rcbcc.net](http://rcbcc.net/)) built with Vite+, React 19, TypeScript, and Tailwind CSS, with a focus on semantic HTML, accessibility, and performance.

## Tech stack

- Vite+ (`vite-plus`)
- React 19
- TypeScript 5
- Tailwind CSS 3
- PostCSS + Autoprefixer
- `@vitejs/plugin-react`
- Oxc via Vite+ (`vp check`, `vp lint`, `vp fmt`)
- pnpm (`packageManager: pnpm@9.15.4`)

## Getting started

First install the global `vp` CLI:

```bash
curl -fsSL https://vite.plus | bash
```

Then open a new terminal and run:

```bash
vp install
vp dev
```

Then open `http://localhost:5173` in your browser.

## Available commands

```bash
vp dev
vp build
vp preview
vp check
vp lint
vp fmt --check
```

## Project structure

- `src/main.tsx` – React entry point.
- `src/App.tsx` – Top-level layout wiring all sections.
- `src/components/Header.tsx` / `src/components/Footer.tsx` – Shared layout and navigation.
- `src/sections/*Section.tsx` – Page sections mirroring content from `rcbcc.net` (hero, quotes, countdown, featured post, latest posts, visit us).
- `src/config/media.ts` – Centralized external image URLs (e.g. RCBCC logo).

## Accessibility & semantics

- Single `h1` in the hero, with logical `h2`/`h3` hierarchy in sections.
- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`.
- Skip-to-content link defined in `index.html`.
- Buttons vs links chosen according to whether an element performs an action or navigation.
- External links that open a new tab use `target="_blank"` with `rel="noreferrer"`.

See additional guidelines in:

- `.cursor/rules/react-best-practices/RULE.md`
- `.cursor/rules/accessibility/RULE.md`
- `.cursor/rules/performance/RULE.md`

## Linting & formatting

This project uses **Vite+** for the app lifecycle and **Oxc** for formatting/linting.

```bash
vp check
vp lint
vp fmt --check
```

Configuration lives in `vite.config.ts`, including the `fmt` and `lint` blocks used by Vite+.
