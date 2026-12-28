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

This repository holds the component library, its Storybook (themed with the Glixor logo and palette, mounted under `/ui`), a homepage built from the library's own components, and the config to ship all of it as one Cloudflare Worker.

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

Dark mode is class-based: add `class="dark"` to an ancestor (usually `<html>`). Inter is the default sans font, so load it yourself if you want it.

## Tech stack

| Layer | Tool |
| :--- | :--- |
| UI | React 19 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS |
| Documentation | Storybook |
| Package | npm, as `@meddhiaka/glixor` (ESM, CJS and types) |
| Hosting | Cloudflare Workers with static assets |
| Testing | Vitest + Playwright |

## Responsive

Every component is desktop first and works down to a 320px phone. Storybook has **Desktop, Tablet, Mobile and Small mobile** presets in the viewport toolbar. Navbar collapses to a menu button below `md` (768px), its mega-menu opens as an inline section, and Modal, Sidebar (overlay), Tooltip, Pagination and Table adapt to the screen instead of overflowing it. To check by hand, open any story, pick a preset and look for sideways scrolling.

## Foundations

- Semantic color tokens (primary, secondary, alert, warning, success) with full light/dark support
- Shared `.cyber-fx` glitch engine — animated borders, floating pips, chromatic aberration — reused across every interactive component
- Typography scale, geometric corner chamfers, and surface-pattern utilities
- Documented in Storybook under `Foundations/*`

## Components

Every preview below is an animated GIF captured from Storybook; click one to open its MP4 video. The full clips live in [`docs/previews`](docs/previews).

| Component | Highlights | Status | Preview |
| :--- | :--- | :---: | :---: |
| Button | Variants, sizes, chamfer cuts, loading/disabled states, icons | ✅ | <a href="docs/previews/button.mp4?raw=1"><img src="docs/previews/button.gif" alt="Button preview" width="240"></a> |
| Badge | Status pills, outline, solid, and micro-tag styles | ✅ | <a href="docs/previews/badge.mp4?raw=1"><img src="docs/previews/badge.gif" alt="Badge preview" width="240"></a> |
| Input | Style variants, sizing, validation, search adornment, segmented groups | ✅ | <a href="docs/previews/input.mp4?raw=1"><img src="docs/previews/input.gif" alt="Input preview" width="240"></a> |
| Card | Surface hierarchy, media/title/footer sub-components | ✅ | <a href="docs/previews/card.mp4?raw=1"><img src="docs/previews/card.gif" alt="Card preview" width="240"></a> |
| Modal | Glitch-intro sequence, focus trap, alert tone | ✅ | <a href="docs/previews/modal.mp4?raw=1"><img src="docs/previews/modal.gif" alt="Modal preview" width="240"></a> |
| Pagination | Numbered pager, stepper, jump-to-page, load-more | ✅ | <a href="docs/previews/pagination.mp4?raw=1"><img src="docs/previews/pagination.gif" alt="Pagination preview" width="240"></a> |
| Skeletons | Four animated loading placeholders | ✅ | <a href="docs/previews/skeleton.mp4?raw=1"><img src="docs/previews/skeleton.gif" alt="Skeletons preview" width="240"></a> |
| Sliders | Media carousel with slicing transitions and a hazard override skin | ✅ | <a href="docs/previews/slider.mp4?raw=1"><img src="docs/previews/slider.gif" alt="Sliders preview" width="240"></a> |
| Radio | Dot and card looks, glitch on selection, native keyboard support | ✅ | <a href="docs/previews/radio.mp4?raw=1"><img src="docs/previews/radio.gif" alt="Radio preview" width="240"></a> |
| Tooltip | Glitch-in popover with shortcut chip, four sides, alert tone | ✅ | <a href="docs/previews/tooltip.mp4?raw=1"><img src="docs/previews/tooltip.gif" alt="Tooltip preview" width="240"></a> |
| Progress | Bar and segmented fills, glitching head, indeterminate mode | ✅ | <a href="docs/previews/progress.mp4?raw=1"><img src="docs/previews/progress.gif" alt="Progress preview" width="240"></a> |
| Sidebar | Glitch-in panel, sections, overlay mode | ✅ | <a href="docs/previews/sidebar.mp4?raw=1"><img src="docs/previews/sidebar.gif" alt="Sidebar preview" width="240"></a> |
| Navbar | Glitch-in bar with full-width mega-menu panels and a collapsing mobile menu | ✅ | <a href="docs/previews/navbar.mp4?raw=1"><img src="docs/previews/navbar.gif" alt="Navbar preview" width="240"></a> |
| Table | Search, sort, selection, paging and expandable rows | ✅ | <a href="docs/previews/table.mp4?raw=1"><img src="docs/previews/table.gif" alt="Table preview" width="240"></a> |
| Form controls | Textarea, dropdown, checkbox, switch | 🚧 | — |

## Roadmap

Shipped:

- 📦 Published on npm as [`@meddhiaka/glixor`](https://www.npmjs.com/package/@meddhiaka/glixor), see [Using the package](#using-the-package)
- 🌐 A homepage at the site root with every component running live, and Storybook (docs, controls, stories) mounted under `/ui`

Next:

- Form controls: Textarea, Select (dropdown), Checkbox and Switch. Table carries a small checkbox of its own until the real one lands
- Feedback and navigation: Toast, Tabs and Popover
- A form field wrapper shared by every input, plus Avatar and Breadcrumb
- Table: a stacked card layout on phones (today it scrolls sideways inside its frame)
- Tooltip: flipping away from the screen edge (today you pick the `side` yourself)

## Getting started

```bash
npm install
npm run dev          # the homepage, at http://localhost:5173/
npm run storybook    # Storybook, at http://localhost:6006/
```

In development `/ui` on the homepage server redirects to Storybook. A production build puts them together:

```bash
npm run build        # the site in dist/ and Storybook in dist/ui
npm run preview      # http://localhost:4173/  (site)  and  http://localhost:4173/ui/  (Storybook)
```

### Project layout

| Path | What lives there |
| :--- | :--- |
| `src/components` | The library: one folder per component (component, stories, `index.ts`) |
| `src/index.ts` | The public entry point of the npm package |
| `src/site` | The homepage, built from the library's own components |
| `src/tailwind.css`, `tailwind-preset.cjs` | Keyframes, the `.cyber-fx` engine and the Tailwind preset that ships with the package |
| `.storybook` | Storybook config, including the Glixor theme for its own interface |
| `public` | Static files served as they are: logos, favicon, `404.html`, `robots.txt` and `_headers` |
| `wrangler.jsonc` | Cloudflare Workers settings (see [Deploying](#deploying-to-cloudflare-workers)) |
| `vite.lib.config.ts`, `tsconfig.lib.json`, `scripts` | The npm package build, plus `capture-previews.mjs` for the README previews |
| `docs/previews` | Animated GIF previews and MP4 clips of every component, captured from Storybook with Playwright |
| `docs-support` | The design references the components were built from: an HTML mockup per component family, `foundations.md` and the Storybook setup notes |

## Search engines

The site and Storybook are **excluded from search results** until you decide otherwise. Four layers do that, so one forgotten file does not leak the site:

| Layer | File |
| :--- | :--- |
| `<meta name="robots" content="noindex, ...">` on the homepage | `index.html` |
| The same meta tag on Storybook (manager and story iframe) | `.storybook/manager-head.html`, `.storybook/preview-head.html` |
| `Disallow: /` for every crawler | `public/robots.txt` |
| `X-Robots-Tag: noindex` on every response (dev server, `vite preview`, and static hosts that read `_headers`) | `vite.config.ts`, `public/_headers` |

Not every host reads `public/_headers` (Netlify and Cloudflare Pages do). On another host, add the same `X-Robots-Tag` response header in its own config.

**To allow indexing at launch**, remove the meta tags from the three HTML files, replace `public/robots.txt` with `User-agent: *` and `Allow: /`, and delete the `NO_INDEX` headers in `vite.config.ts` and `public/_headers`.

## Deploying to Cloudflare Workers

The whole project deploys as one **Cloudflare Worker with static assets**: the homepage at `/` and Storybook at `/ui/`, from the `dist/` folder. There is no Worker script, so nothing runs on the server. `wrangler.jsonc` holds the settings:

| Setting | Value | Why |
| :--- | :--- | :--- |
| `assets.directory` | `./dist` | The output of `npm run build` (site plus `dist/ui`) |
| `html_handling` | `auto-trailing-slash` | `/ui/` is served from `dist/ui/index.html`, and `/ui` redirects to `/ui/` |
| `not_found_handling` | `404-page` | Unknown paths get `dist/404.html` (from `public/404.html`), not the homepage |

**First deploy**

```bash
npx wrangler login     # once: authorizes your Cloudflare account in the browser
npm run deploy         # builds, then uploads dist/ and prints the *.workers.dev URL
```

`npm run deploy:dry` builds and validates the config without uploading anything (no login needed).

**Deploy on every push.** In the Cloudflare dashboard (Workers & Pages), create a Worker from the GitHub repository and set the build command to `npm run build` and the deploy command to `npx wrangler deploy`.

**Custom domain.** Worker, Settings, Domains & Routes, then add the domain.

**Checks after deploying**

```bash
curl -I https://<your-url>/                 # 200, with x-robots-tag: noindex ...
curl -I https://<your-url>/ui               # 307 to /ui/
curl -I https://<your-url>/does-not-exist   # 404 (the branded page)
```

`public/_headers` is copied into `dist/` and Cloudflare applies it, so the no-index header from [Search engines](#search-engines) is sent on every route. Note that Cloudflare serves `/ui/iframe.html` through a redirect to `/ui/iframe` and keeps the query string, which Storybook follows without trouble.

## Publishing (maintainers)

```bash
git checkout main && git pull
npm run build:lib            # ESM + CJS bundles, .d.ts files, styles.css  ->  dist-lib/
npm publish --dry-run        # review exactly what will be published
npm publish --auth-type=web  # runs lint + build:lib first (prepublishOnly)
```

With a passkey or security key on the npm account there is no one-time code to type. `npm publish --auth-type=web` prints a link, you open it and approve with the passkey (on Windows, "use a phone or tablet" and scan the QR code with your phone). The scoped package is public through `publishConfig`.

Bump `version` in `package.json` for every release. npm never allows re-publishing a version, and the README shown on the npm page is the one inside the published package, so README changes need a new version too.

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the homepage dev server (`/ui` redirects to Storybook) |
| `npm run storybook` | Start Storybook |
| `npm run build` | Type-check, then build the site (`dist/`) and Storybook (`dist/ui`) |
| `npm run preview` | Serve the production build locally |
| `npm run build-storybook` | Build only the static Storybook (into `dist/ui`) |
| `npm run capture:previews` | Re-capture the component preview GIFs and MP4s from the deployed Storybook (needs Playwright Chromium and ffmpeg) |
| `npm run build:lib` | Build the npm package into `dist-lib/` |
| `npm run lint` | Lint with oxlint |
| `npm run deploy` | Build, then deploy `dist/` to Cloudflare Workers |
| `npm run deploy:dry` | Build and validate the Cloudflare config without uploading |

## Contributing

Work happens in small pull requests.

- **Branches** are named for the change: `feat/<name>-component`, `fix/<what>`, `chore/<what>`.
- **Commits** are short, lowercase and imperative, one idea each, for example `add Tooltip component with glitch-in`.
- **Pull requests** follow `.github/PULL_REQUEST_TEMPLATE.md`: a summary, then the checklist (tested locally, `npm run build` passes, stories updated, no unrelated changes).
- A new component is a folder in `src/components` with the component, its stories and an `index.ts`, plus an export in `src/index.ts`. Check it at the Mobile and Small mobile presets in Storybook before opening the PR.

## License

Apache 2.0 — see [LICENSE](https://github.com/meddhiaka/Glixor/blob/main/LICENSE).
