# Setting Up the Neo-Brutalist HUD Design System in Storybook

This guide sets up Storybook to host the design system defined in `foundations.md` — the `.cyber-fx` glitch engine, Tailwind tokens, dual light/dark theming, typography, and the component registry (badges, buttons, cards, inputs, modals, pagination, skeletons, sliders, and extended form controls).

It's built directly from the official Storybook docs:
- Install guide — https://storybook.js.org/docs/get-started/install
- Tailwind CSS recipe — https://storybook.js.org/recipes/tailwindcss
- Doc Blocks reference — https://storybook.js.org/docs/writing-docs/doc-blocks
- MDX authoring — https://storybook.js.org/docs/writing-docs/mdx
- Backgrounds addon — https://storybook.js.org/docs/essentials/backgrounds
- `main.js|ts` configuration — https://storybook.js.org/docs/api/main-config

---

## 1. Install Storybook

Run this from your project root (works for a new or existing project):

```bash
npm create storybook@latest
```

The CLI detects your framework (React, Vue, Angular, etc.) and your bundler (Vite or Webpack), and will prompt you to choose:
- **Recommended** — component development, docs, testing, and accessibility features
- **Minimal** — just component development essentials

For this design system, choose **Recommended** so the Docs and a11y addons are installed up front — you'll want both for a token/component library.

Start it once installed:

```bash
npm run storybook
```

This launches the dev server at `http://localhost:6006`.

> **Project requirements** (per the official docs): Node.js 20+, npm 10+, Vite 5+ or Webpack 5+. If you're on React, use `react-vite` or `react-webpack5` as your framework preset.

---

## 2. Wire Up Tailwind CSS

The foundations doc's entire token system (`tailwind.config`, `brand.*` colors, custom `animation` keyframes) lives in Tailwind, so Storybook needs to compile and load the same Tailwind pipeline used by the app. This follows Storybook's official Tailwind recipe.

### 2.1 Configure PostCSS

Tailwind compiles through PostCSS. If your project uses **Vite**, `@storybook/nextjs`, or Angular, PostCSS is already wired in for you — skip to 2.2.

If you're on **Webpack**, install the styling addon:

```bash
npx storybook@latest add @storybook/addon-styling-webpack
```

Select **PostCSS** when the configuration script prompts you.

### 2.2 Provide Tailwind to your stories

Move (or recreate) the `foundations.md` `tailwind.config` block into an actual `tailwind.config.js` at your project root, and create a single stylesheet that pulls in Tailwind's layers plus the design system's custom CSS (glitch keyframes, chamfer clip-paths, hazard/dither/striped patterns, and the `.text-glitch-static` utility from the foundations doc):

```js
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx,mdx}', './.storybook/**/*.{js,ts}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#00f0ff',
          secondary: '#ff007f',
          alert: '#ff003c',
          warning: '#ffea00',
          success: '#00e676',
          dark: '#0a0b10',
          darkSurface: '#12141e',
          darkSurfaceSub: '#1a1d2d',
          darkSurfaceTert: '#22273b',
          darkInput: '#12141e',
          light: '#ffffff',
          lightSurface: '#ffffff',
          lightSurfaceSub: '#f4f6fb',
          lightSurfaceTert: '#e9edf5',
          lightInput: '#ffffff',
        },
      },
      animation: {
        'glitch-jitter': 'glitchJitter 0.25s infinite linear',
        'glitch-stretch': 'glitchStretch 2s infinite ease-in-out alternate',
        scanline: 'scanline 2s linear infinite',
      },
    },
  },
  plugins: [],
};
```

```css
/* src/tailwind.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Universal Animation Suite — from foundations.md §1.3 */
@keyframes glitchJitter { /* ... paste keyframes from foundations.md ... */ }
@keyframes glitchStretch { /* ... */ }
@keyframes scanline { /* ... */ }
@keyframes bitmapDecode { /* ... */ }
@keyframes screenTear { /* ... */ }
@keyframes sliceCyan { /* ... */ }
@keyframes sliceMagenta { /* ... */ }

/* Functional Surface Patterns — foundations.md §2.3 */
.bg-striped { /* ... */ }
.bg-hazard { /* ... */ }
.bg-dither { /* ... */ }

/* Geometric Corner Chamfers — foundations.md §6.2 */
.clip-chamfer { /* ... */ }
.clip-chamfer-tl-br { /* ... */ }
.clip-tag { /* ... */ }

/* Static Text Chromatic Aberration — foundations.md §3.3 */
.text-glitch-static { /* ... */ }
```

Import that single stylesheet into Storybook's preview config so every story gets the full token set:

```ts
// .storybook/preview.ts
import type { Preview } from '@storybook/your-framework'; // e.g. '@storybook/react-vite'
import '../src/tailwind.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
```

> If you're on **Angular**, styles aren't imported in `preview.ts` — add the stylesheet path to `angular.json` instead:
> ```json
> {
>   "storybook": {
>     "builder": "@storybook/angular:start-storybook",
>     "options": { "styles": ["src/tailwind.css"] }
>   }
> }
> ```

---

## 3. Add the Light/Dark Theme Switcher

The foundations doc's **Dual-State Light/Dark Strategy** (§1.1) needs a way to flip themes while browsing stories. Storybook's official recipe uses `@storybook/addon-themes` with `darkMode: 'class'`, which matches the config above.

Install and register the addon:

```bash
npx storybook@latest add @storybook/addon-themes
```

Then add the class-based theme decorator:

```ts
// .storybook/preview.ts
import { withThemeByClassName } from '@storybook/addon-themes';

export const decorators = [
  withThemeByClassName({
    themes: {
      light: 'light',
      dark: 'dark',
    },
    defaultTheme: 'light',
  }),
];
```

This adds a toolbar dropdown in Storybook's UI to toggle `.dark` on the preview root — driving every `dark:` variant in the design system (e.g. `dark:bg-brand-darkSurface`, `dark:border-white`).

### 3.1 Pair it with Backgrounds

Since Light Mode uses a clinical white canvas and Dark Mode uses a void-dark canvas (`#0a0b10`), configure the **Backgrounds** addon (included in Storybook's Essentials) so the canvas itself matches:

```ts
// .storybook/preview.ts
const preview: Preview = {
  parameters: {
    backgrounds: {
      options: {
        light: { name: 'light', value: '#ffffff' },
        dark: { name: 'dark', value: '#0a0b10' },
      },
    },
  },
};
```

---

## 4. Document the Foundations as MDX Pages

Storybook's **Doc Blocks** (`@storybook/addon-docs/blocks`) are purpose-built for exactly what sections 2, 3, and 5 of the foundations doc need: color palettes, type scales, and icon/glyph galleries. These render as standalone documentation pages, separate from component stories.

Create a `src/foundations/` directory with one `.mdx` file per section.

### 4.1 Colors — `ColorPalette` / `ColorItem`

```mdx
{/* src/foundations/Colors.mdx */}
import { Meta, ColorPalette, ColorItem } from '@storybook/addon-docs/blocks';

<Meta title="Foundations/Colors" />

# Semantic Color Tokens

<ColorPalette>
  <ColorItem
    title="brand-primary"
    subtitle="Electric Cyan — CTAs, active glows, focus rings"
    colors={{ '#00f0ff': '#00f0ff' }}
  />
  <ColorItem
    title="brand-secondary"
    subtitle="Electric Magenta — secondary buttons, bottom glitch bars"
    colors={{ '#ff007f': '#ff007f' }}
  />
  <ColorItem
    title="brand-alert"
    subtitle="Neon Crimson — destructive modals, error validation"
    colors={{ '#ff003c': '#ff003c' }}
  />
  <ColorItem
    title="brand-warning"
    subtitle="Neon Yellow — warning badges, hazard stripes"
    colors={{ '#ffea00': '#ffea00' }}
  />
  <ColorItem
    title="brand-success"
    subtitle="Neon Matrix Green — verified tags, operational nodes"
    colors={{ '#00e676': '#00e676' }}
  />
  <ColorItem
    title="dark surfaces"
    subtitle="dark / darkSurface / darkSurfaceSub / darkSurfaceTert"
    colors={{
      dark: '#0a0b10',
      darkSurface: '#12141e',
      darkSurfaceSub: '#1a1d2d',
      darkSurfaceTert: '#22273b',
    }}
  />
  <ColorItem
    title="light surfaces"
    subtitle="light / lightSurface / lightSurfaceSub / lightSurfaceTert"
    colors={{
      light: '#ffffff',
      lightSurface: '#ffffff',
      lightSurfaceSub: '#f4f6fb',
      lightSurfaceTert: '#e9edf5',
    }}
  />
</ColorPalette>
```

`ColorItem` accepts `colors` as either an object (key labels shown above the swatch) or a string array, and supports CSS gradients too — useful later if you want to preview the `.bg-dither` or `.bg-hazard` patterns as swatches.

### 4.2 Typography — `Typeset`

```mdx
{/* src/foundations/Typography.mdx */}
import { Meta, Typeset } from '@storybook/addon-docs/blocks';

<Meta title="Foundations/Typography" />

# Typographic Hierarchy

Monospace is the primary UI language (headings, inputs, buttons, badges, metadata).
Sans-serif is reserved for multi-line body copy and modal descriptions.

export const typeSpecimens = {
  fontFamilies: ['ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'],
  fontSizes: ['9px', '10px', '0.75rem', '0.875rem', '1.25rem', '1.5rem'],
  fontWeight: 900,
  sampleText: 'DISPLAY HEADER // SECTION HEADING',
};

<Typeset {...typeSpecimens} />
```

### 4.3 Glyphs & Icons — `IconGallery` / `IconItem`

```mdx
{/* src/foundations/Glyphs.mdx */}
import { Meta, IconGallery, IconItem } from '@storybook/addon-docs/blocks';

<Meta title="Foundations/Terminal Glyphs" />

# Terminal & HUD Character Glyphs

<IconGallery>
  <IconItem name="[v] — Dropdown Selector Chevron">
    <span className="font-mono">[v]</span>
  </IconItem>
  <IconItem name="[>] — Forward Action / Next Node">
    <span className="font-mono">[&gt;]</span>
  </IconItem>
  <IconItem name="[+] — Expansion / Tick Node">
    <span className="font-mono">[+]</span>
  </IconItem>
  <IconItem name="// — Meta-Commentary Prefix">
    <span className="font-mono">//</span>
  </IconItem>
  <IconItem name="[■] — Active Boolean / Matrix Core">
    <span className="font-mono">[■]</span>
  </IconItem>
  <IconItem name="⌘K — Command Palette Shortcut">
    <span className="font-mono">⌘K</span>
  </IconItem>
</IconGallery>
```

### 4.4 Register the foundations pages

Make sure `.storybook/main.ts` picks up `.mdx` files alongside your component stories:

```ts
// .storybook/main.ts
import type { StorybookConfig } from '@storybook/your-framework';

const config: StorybookConfig = {
  framework: '@storybook/your-framework',
  stories: [
    '../src/foundations/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-themes',
    '@storybook/addon-a11y',
  ],
};

export default config;
```

---

## 5. Story Structure for the Component Registry

Map each file in the **Component Registry** (`foundations.md` §8) to a Storybook title so the sidebar mirrors the design system's own architecture matrix:

| Source file | Storybook title | Notes |
| :--- | :--- | :--- |
| `badges.html` | `Components/Badges` | Include a story showing `.text-glitch-static` on a badge |
| `buttons.html` | `Components/Buttons` | One story per chamfer/RGB-split variant; wrap each in `.cyber-fx` |
| `cards.html` | `Components/Cards` | Show `darkSurface` → `darkSurfaceTert` elevation as a story per tier |
| `input.html` | `Components/Inputs` | Size-scale (`xs`–`lg`) as `argTypes` control, plus a dedicated `⌘K search` story |
| `modals.html` | `Components/Modals` | Use a `play` function or `autoplay` story to trigger the Phase 1 screen-tear on mount |
| `pagination.html` | `Components/Pagination` | Controls for page count, active index |
| `skeletons.html` | `Components/Skeletons` | Good candidate for the `scanline`/`bitmapDecode` keyframes |
| `sliders.html` | `Components/Sliders` | Story per transition type (`sliceCyan`, `sliceMagenta`) |
| `textarea, dropdown, checkbox, switch.html` | `Components/Forms/*` | Split into four separate story files — one component each — since each has independent state |

Example story shell for a `.cyber-fx` button, using Component Story Format 3 (CSF3):

```tsx
// src/components/Button/Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  title: 'Components/Buttons',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'EXECUTE',
  },
};

export const Chamfered: Story = {
  args: {
    variant: 'chamfer',
    label: '[> DEPLOY]',
  },
};
```

Because `tags: ['autodocs']` is set, Storybook auto-generates a docs page per component (title, description, controls table, and every story) — you don't need to hand-write MDX for each one, only for the shared foundations pages above.

---

## 6. Sidebar Result

With this setup, the Storybook sidebar reads:

```
Foundations/
  Colors
  Typography
  Terminal Glyphs
Components/
  Badges
  Buttons
  Cards
  Inputs
  Modals
  Pagination
  Skeletons
  Sliders
  Forms/
    Textarea
    Dropdown
    Checkbox
    Switch
```

...with a theme toggle (light/dark) in the toolbar driving every `dark:` utility across all of it, and Tailwind's full token set (colors, animations, chamfers, glow shadows) available inside every story canvas.

---

## 7. Reference Checklist

- [ ] `npm create storybook@latest` — installed and running on `:6006`
- [ ] `tailwind.config.js` mirrors `foundations.md` §2.1 exactly, `darkMode: 'class'`
- [ ] Single `tailwind.css` imported in `.storybook/preview.ts` (or `angular.json`)
- [ ] `@storybook/addon-themes` installed, `withThemeByClassName` decorator added
- [ ] `backgrounds` parameter set to light `#ffffff` / dark `#0a0b10`
- [ ] `Foundations/Colors.mdx`, `Foundations/Typography.mdx`, `Foundations/Terminal Glyphs.mdx` created with `ColorPalette`, `Typeset`, and `IconGallery` blocks
- [ ] `.storybook/main.ts` `stories` glob includes both `*.mdx` and `*.stories.*`
- [ ] One `.stories.tsx` file per registry component, tagged `autodocs`
