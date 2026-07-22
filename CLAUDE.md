# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Keyboard Tester — a single-page React app that renders a visual ANSI keyboard and highlights
physical keys as they're pressed, for testing that every key on a keyboard works.

## Stack

- React 18 + TypeScript
- Vite 5 (dev server / build)
- Tailwind CSS 4, wired in via the `@tailwindcss/vite` plugin (no `tailwind.config.js` /
  `postcss.config.js` — v4 config lives in `vite.config.ts` and the `@import "tailwindcss"` in
  `src/index.css`)

## Commands

```bash
npm run dev      # start Vite dev server
npm run build    # tsc -b type-check, then vite build
npm run preview  # preview a production build
```

There is no test suite or linter configured.

## Structure

- `src/keyboardLayout.ts` — static data describing the physical keyboard: rows of `KeyDef`
  objects (`code` = `KeyboardEvent.code`, `label`, optional `sublabel`/`w` width in key-units).
  Add new keys here, not in components.
- `src/components/Key.tsx` — renders a single key; purely presentational, takes `pressed`/`tested`
  booleans.
- `src/App.tsx` — owns all state: currently pressed keys, ever-tested keys, last event details,
  and the scrolling event history. Key detection is keyed off `KeyboardEvent.code` (physical key,
  layout-independent), not `.key` (which is layout/shift dependent) — keep it that way.

## Conventions

- Key sizing uses a `--key-size` CSS custom property (set on the root div in `App.tsx`) rather
  than hardcoded Tailwind width classes, since key widths are fractional multiples of a base unit
  (e.g. Space = 6.25 units, Tab = 1.5 units).
- No test framework or component library is installed — keep additions dependency-light unless
  the user asks otherwise.
