<div align="center">

<img src="https://github.com/user-attachments/assets/3885ac77-70b7-4baf-b749-83fe3bb486de" alt="Glixor logo" width="120"/>

# Glixor

A neo-brutalist, glitch-driven UI component library and design system — built with React, TypeScript, and Storybook.

<img src="https://github.com/user-attachments/assets/b649440d-3345-4952-8265-2594eec3dcb4" alt="Glixor component preview" width="100%" />


[![npm version](https://img.shields.io/npm/v/@meddhiaka/glixor?logo=npm&color=d90510)](https://www.npmjs.com/package/@meddhiaka/glixor)
[![npm downloads](https://img.shields.io/npm/dm/@meddhiaka/glixor?color=3e9aca)](https://www.npmjs.com/package/@meddhiaka/glixor)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Storybook](https://img.shields.io/badge/Storybook-10-FF4785?logo=storybook&logoColor=white)](https://storybook.js.org)
[![License](https://img.shields.io/badge/license-Apache_2.0-blue.svg)](https://github.com/meddhiaka/Glixor/blob/main/LICENSE)

Built by **Dhia Kassab** — developer, 🇹🇳 Tunisian vibes
[LinkedIn](https://linkedin.com/in/meddhiaka) · [mohameddhiakb@gmail.com](mailto:mohameddhiakb@gmail.com)

</div>

---

## Overview

Glixor is a component library built around a distinctive "cyber HUD" aesthetic — hard geometric cuts, chromatic-aberration glitch effects, and a shared dual-theme (light/dark) token system. Every component draws from the same foundations: semantic color tokens, animation keyframes, and a reusable `.cyber-fx` glitch engine that any interactive component can opt into.

## Using the package

```bash
npm install @meddhiaka/glixor react react-dom
```

Glixor needs [Tailwind CSS 3](https://tailwindcss.com) in your app. Three one-time steps:

**1. Add the preset and let Tailwind scan the package** (`tailwind.config.js`)

```js
module.exports = {
  presets: [require('@meddhiaka/glixor/tailwind-preset')],
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/@meddhiaka/glixor/dist-lib/**/*.js',
  ],
}
```

**2. Import the styles once** (the glitch engine, keyframes, chamfers and surface patterns)

```ts
import '@meddhiaka/glixor/styles.css'
```

**3. Use the components**

```tsx
import { Button, Badge, Progress } from '@meddhiaka/glixor'

<Button variant="primary">Execute</Button>
```

Dark mode is class-based: add `class="dark"` to an ancestor (usually `<html>`). Inter is the default sans font — load it yourself if you want it.

## Tech stack

| Layer | Tool |
| :--- | :--- |
| UI | React 19 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS |
| Documentation | Storybook |
| Testing | Vitest + Playwright |

## Foundations

- Semantic color tokens (primary, secondary, alert, warning, success) with full light/dark support
- Shared `.cyber-fx` glitch engine — animated borders, floating pips, chromatic aberration — reused across every interactive component
- Typography scale, geometric corner chamfers, and surface-pattern utilities
- Documented in Storybook under `Foundations/*`

## Components

| Component | Highlights | Status | Preview |
| :--- | :--- | :---: | :---: |
| Button | Variants, sizes, chamfer cuts, loading/disabled states, icons | ✅ | 🎥 _coming soon_ |
| Badge | Status pills, outline, solid, and micro-tag styles | ✅ | 🎥 _coming soon_ |
| Input | Style variants, sizing, validation, search adornment, segmented groups | ✅ | 🎥 _coming soon_ |
| Card | Surface hierarchy, media/title/footer sub-components | ✅ | 🎥 _coming soon_ |
| Modal | Glitch-intro sequence, focus trap, alert tone | ✅ | 🎥 _coming soon_ |
| Pagination | Numbered pager, stepper, jump-to-page, load-more | ✅ | 🎥 _coming soon_ |
| Skeletons | Four animated loading placeholders | ✅ | 🎥 _coming soon_ |
| Sliders | Media carousel with slicing transitions and a hazard override skin | ✅ | 🎥 _coming soon_ |
| Radio | Dot and card looks, glitch on selection, native keyboard support | ✅ | 🎥 _coming soon_ |
| Tooltip | Glitch-in popover with shortcut chip, four sides, alert tone | ✅ | 🎥 _coming soon_ |
| Progress | Bar and segmented fills, glitching head, indeterminate mode | ✅ | 🎥 _coming soon_ |
| Sidebar | Glitch-in panel, sections, overlay mode | ✅ | 🎥 _coming soon_ |
| Navbar | Glitch-in bar with full-width mega-menu panels | ✅ | 🎥 _coming soon_ |
| Table | Search, sort, selection, paging and expandable rows | ✅ | 🎥 _coming soon_ |
| Form controls | Textarea, dropdown, checkbox, switch | 🚧 | — |

## Roadmap

- 📖 A standalone documentation site (separate from Storybook) is planned for the future
- 📦 Glixor is packaged for npm as `@meddhiaka/glixor` (see [Using the package](#using-the-package))

## Getting started

```bash
npm install
npm run storybook
```

Storybook runs at `http://localhost:6006`.

## Publishing (maintainers)

```bash
npm run build:lib        # ESM + CJS bundles, .d.ts files, styles.css  ->  dist-lib/
npm pack --dry-run       # review exactly what will be published
npm login
npm publish              # runs lint + build:lib first (prepublishOnly); scoped package is public via publishConfig
```

Bump `version` in `package.json` for every release — npm never allows re-publishing a version.

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite dev server |
| `npm run storybook` | Start Storybook |
| `npm run build` | Type-check and build for production |
| `npm run build-storybook` | Build a static Storybook (into `dist/ui`) |
| `npm run build:lib` | Build the npm package into `dist-lib/` |

## License

Apache 2.0 — see [LICENSE](https://github.com/meddhiaka/Glixor/blob/main/LICENSE).
