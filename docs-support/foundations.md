## 1. Foundations

### 1.1 Core Architecture & Principles
* **Neo-Brutalist HUD Aesthetic:** Stark geometric layouts, hard-contrast color blocking, monospaced data readouts, and terminal/hardware metaphors.
* **Dual-State Light/Dark Strategy:**
  * **Light Mode:** High-contrast clinical white canvas with obsidian-slate structural frames and neon electric accents.
  * **Dark Mode:** Deep void-dark canvas with illuminated neon wireframes and chromatic glow layers.
* **Non-Destructive Text Readability:** Interactive glitch effects (jitter, stretch, slicing) are strictly confined to structural frames, borders, and overlays; all typography and data values remain perfectly static and legible.

---

### 1.2 The Universal `.cyber-fx` Glitch Engine
The foundational wrapper for interactive components (buttons, inputs, cards, pagers, selects, dropdowns, and toggles). It layers six architectural sub-elements around an elevated content container:

```html
<div class="cyber-fx group">
  <!-- 1. Stretchy Overshoot Cyan Bar (Top-Right) -->
  <span class="cyber-bar-top"></span>
  
  <!-- 2. Stretchy Overshoot Magenta Bar (Bottom-Left) -->
  <span class="cyber-bar-bottom"></span>
  
  <!-- 3. Floating Structural Pips (Magenta Left, Cyan Right) -->
  <span class="cyber-pip-left"></span>
  <span class="cyber-pip-right"></span>
  
  <!-- 4. Chromatic Jitter Layers (Activated on Hover / Focus / Active) -->
  <div class="chromatic-cyan"></div>
  <div class="chromatic-magenta"></div>

  <!-- 5. Elevated Content Box (Z-10 surface covering underlying glitch layers) -->
  <div class="relative z-10 border-2 border-slate-900 dark:border-white bg-white dark:bg-brand-darkSurface">
    <!-- Component Content -->
  </div>
</div>
```

---

### 1.3 Universal Animation Suite

```css
/* 1. Universal Jitter Displacement */
@keyframes glitchJitter {
  0% { transform: translate(0, 0); }
  25% { transform: translate(-3px, 1.5px); }
  50% { transform: translate(3px, -1.5px); }
  75% { transform: translate(-2px, -1px); }
  100% { transform: translate(0, 0); }
}

/* 2. Elastic Horizontal Stretch for Overshoot Bars */
@keyframes glitchStretch {
  0% { transform: scaleX(1) translateX(0); }
  50% { transform: scaleX(1.35) translateX(-6px); }
  100% { transform: scaleX(1) translateX(0); }
}

/* 3. Linear HUD Sweep Beam */
@keyframes scanline {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(1000%); }
}

/* 4. Stepped Bitmap / 8-Bit Decode */
@keyframes bitmapDecode {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

/* 5. Phase 1 Screen Tear (Modal Initialization) */
@keyframes screenTear {
  0% { clip-path: inset(0 0 0 0); transform: translate(0,0) skewX(0); filter: invert(0); opacity: 1; }
  10% { clip-path: inset(20% 0 60% 0); transform: translate(-20px, 10px) skewX(-10deg); background: rgba(0,240,255,0.2); }
  20% { clip-path: inset(80% 0 5% 0); transform: translate(20px, -10px) skewX(10deg); filter: invert(1); }
  30% { clip-path: inset(40% 0 40% 0); transform: translate(-10px, 20px) skewX(0); filter: invert(0); }
  40% { clip-path: inset(10% 0 80% 0); transform: translate(15px, -5px); background: rgba(255,0,127,0.2); opacity: 0.8; }
  50% { clip-path: inset(0 0 0 0); transform: translate(0,0); filter: invert(0); opacity: 1; }
  60% { clip-path: inset(60% 0 20% 0); transform: translate(-15px, 5px) skewX(5deg); }
  70% { clip-path: inset(30% 0 60% 0); transform: translate(10px, 10px); }
  80% { clip-path: inset(85% 0 2% 0); transform: translate(-5px, -15px); filter: invert(1); }
  90% { clip-path: inset(10% 0 70% 0); transform: translate(25px, 0); filter: invert(0); background: transparent; }
  100% { clip-path: inset(0 0 0 0); transform: translate(0,0) skewX(0); opacity: 1; }
}

/* 6. Image Transition Slicing (Cyan / Magenta & Yellow / Red) */
@keyframes sliceCyan {
  0% { clip-path: inset(10% 0 80% 0); transform: translate(-10px, 2px); }
  20% { clip-path: inset(80% 0 5% 0); transform: translate(10px, -2px); filter: invert(1); }
  40% { clip-path: inset(30% 0 40% 0); transform: translate(-15px, 0); }
  60% { clip-path: inset(60% 0 20% 0); transform: translate(15px, 5px); }
  80% { clip-path: inset(15% 0 70% 0); transform: translate(-5px, -5px); }
  100% { clip-path: inset(50% 0 30% 0); transform: translate(5px, 0); filter: invert(0); }
}

@keyframes sliceMagenta {
  0% { clip-path: inset(80% 0 10% 0); transform: translate(10px, -2px); }
  20% { clip-path: inset(10% 0 80% 0); transform: translate(-10px, 2px); }
  40% { clip-path: inset(60% 0 20% 0); transform: translate(15px, 5px); filter: invert(1); }
  60% { clip-path: inset(30% 0 40% 0); transform: translate(-15px, 0); }
  80% { clip-path: inset(50% 0 30% 0); transform: translate(5px, 0); }
  100% { clip-path: inset(15% 0 70% 0); transform: translate(-5px, -5px); filter: invert(0); }
}
```

---

## 2. Colors & Design Tokens

### 2.1 Tailwind CSS Configuration
```javascript
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#00f0ff',        /* Electric Cyan */
          secondary: '#ff007f',      /* Electric Magenta */
          alert: '#ff003c',          /* Neon Crimson / Danger */
          warning: '#ffea00',        /* Neon Yellow / Hazard */
          success: '#00e676',        /* Neon Matrix Green */
          dark: '#0a0b10',           /* Deep Base Canvas (Dark) */
          darkSurface: '#12141e',    /* Primary Elevated Surface (Dark) */
          darkSurfaceSub: '#1a1d2d', /* Secondary Surface (Dark) */
          darkSurfaceTert: '#22273b',/* Tertiary Highlight Surface (Dark) */
          darkInput: '#12141e',      /* Form Input Fill (Dark) */
          light: '#ffffff',          /* Base Canvas (Light) */
          lightSurface: '#ffffff',   /* Primary Surface (Light) */
          lightSurfaceSub: '#f4f6fb',/* Secondary Surface (Light) */
          lightSurfaceTert: '#e9edf5',/* Tertiary Surface (Light) */
          lightInput: '#ffffff',     /* Form Input Fill (Light) */
        }
      },
      animation: {
        'glitch-jitter': 'glitchJitter 0.25s infinite linear',
        'glitch-stretch': 'glitchStretch 2s infinite ease-in-out alternate',
        'scanline': 'scanline 2s linear infinite',
      }
    }
  }
}
```

### 2.2 Semantic Color Token Map

| Token | Hex Value | Usage Role |
| :--- | :--- | :--- |
| `brand-primary` | `#00f0ff` | Primary CTA buttons, active state glows, focus rings, top glitch bars, checkmarks. |
| `brand-secondary` | `#ff007f` | Secondary buttons, bottom glitch bars, alert pips, secondary accents. |
| `brand-alert` | `#ff003c` | Destructive modals, error validation, override hazard feeds, crosshairs. |
| `brand-warning` | `#ffea00` | Warning badges, threshold level alerts, hazard diagonal stripes. |
| `brand-success` | `#00e676` | Verified tags, system operational nodes, 100% progress markers. |
| `brand-dark` | `#0a0b10` | Dark mode global canvas background. |
| `brand-darkSurface` | `#12141e` | Dark mode cards, modals, and input containers. |
| `brand-light` | `#ffffff` | Light mode global canvas background. |
| `brand-lightSurface` | `#ffffff` | Light mode card and container surfaces. |

### 2.3 Functional Surface Patterns

```css
/* Disabled Element Striped Pattern */
.bg-striped {
  background-size: 10px 10px;
  background-image: repeating-linear-gradient(
    45deg,
    rgba(0, 0, 0, 0.08),
    rgba(0, 0, 0, 0.08) 5px,
    transparent 5px,
    transparent 10px
  );
}
.dark .bg-striped {
  background-image: repeating-linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.08),
    rgba(255, 255, 255, 0.08) 5px,
    transparent 5px,
    transparent 10px
  );
}

/* Industrial Hazard Diagonal Tape */
.bg-hazard {
  background-size: 20px 20px;
  background-image: repeating-linear-gradient(
    45deg,
    #000000,
    #000000 10px,
    #ffea00 10px,
    #ffea00 20px
  );
}

/* 8-Bit Dither Grid Texture */
.bg-dither {
  background-image: radial-gradient(rgba(0, 240, 255, 0.25) 1px, transparent 1px);
  background-size: 4px 4px;
}
```

---

## 3. Typography

### 3.1 Font Stacks
* **Monospace (`font-mono`):** Primary UI language. Used for all headings, inputs, buttons, pagers, badges, code blocks, and metadata tags.
* **Sans-Serif (`font-sans`):** Secondary content language. Used strictly for multi-line body paragraphs and modal descriptions.

### 3.2 Typographic Hierarchy & Scale

```
Display Header:     text-xl to text-2xl | font-black | uppercase | tracking-widest
Section Heading:    text-xs to text-sm  | font-black | uppercase | tracking-widest
Interactive Labels: text-xs             | font-bold  | uppercase | tracking-wider
Body Text:          text-sm             | font-sans  | font-medium | leading-relaxed
Micro / Meta Tags:  text-[9px] - [10px] | font-black | uppercase | tracking-widest
```

### 3.3 Static Text Chromatic Aberration
Used on static badges to replicate color-splitting without running continuous animations:

```css
.text-glitch-static {
  text-shadow: -1.2px 0 0 rgba(0, 240, 255, 0.7), 1.2px 0 0 rgba(255, 0, 127, 0.7);
}
.dark .text-glitch-static {
  text-shadow: -1.2px 0 0 rgba(0, 240, 255, 0.9), 1.2px 0 0 rgba(255, 0, 127, 0.9);
}
```

---

## 4. Spacing & Sizing Scale

* **Base Unit:** 4px grid system.
* **Standard Density Scale:**
  * **Micro Tags & Pips:** `px-1.5 py-0.5`
  * **Status Badges:** `px-3 py-1`
  * **Small Buttons / Steppers:** `px-3.5 py-1.5`
  * **Standard Inputs & Dropdowns:** `px-4 py-2.5`
  * **Primary Buttons & Action Triggers:** `px-6 py-3`
  * **Card Containers:** `p-5` to `p-8`
* **Vertical Page Rhythm:**
  * Component Inter-Spacing: `space-y-4` to `space-y-6`
  * Major Page Section Separation: `space-y-12` to `space-y-20`

---

## 5. Icons & Graphical Glyphs

### 5.1 SVG Construction Rules
All SVG icons adhere to strict geometric constraints:
* `stroke-linecap="square"` (never round)
* `stroke-linejoin="miter"` (hard acute corners)
* `stroke-width="2.5"` to `stroke-width="4"` (for high visibility)

### 5.2 Terminal & HUD Character Glyphs

| Glyph | Semantic Meaning | Example Context |
| :--- | :--- | :--- |
| `[v]` | Dropdown Selector Chevron | Custom select trigger |
| `[>]` / `&gt;` | Forward Action / Next Node | Chamfer button, breadcrumb |
| `[+]` | Expansion / Tick Node | HUD bracket button |
| `//` | Meta-Commentary Prefix | `// SUDO_REQ`, `// OVERRIDE_PROTOCOL` |
| `[■]` | Active Boolean / Matrix Core | Active radio / matrix indicator |
| `⌘K` | Command Palette Shortcut | Global search reticle |

---

## 6. Shadows, Borders & Geometry

### 6.1 Structural Borders
* **Standard Weight:** Hard 2px solid (`border-2`).
* **Light Canvas Frame:** `border-slate-900`.
* **Dark Canvas Frame:** `border-white`.
* **Focus / Active Frame:** `border-brand-primary` or `border-brand-secondary`.

### 6.2 Geometric Corner Chamfers (`clip-path`)

```css
/* Standard 10px Double Chamfer (Opposite Corners) */
.clip-chamfer {
  clip-path: polygon(
    10px 0%, 100% 0%, 
    100% calc(100% - 10px), calc(100% - 10px) 100%, 
    0% 100%, 0% 10px
  );
}

/* 14px Heavy Diagonal Chamfer (Top-Left & Bottom-Right) */
.clip-chamfer-tl-br {
  clip-path: polygon(
    14px 0, 100% 0, 
    100% calc(100% - 14px), calc(100% - 14px) 100%, 
    0 100%, 0 14px
  );
}

/* Chevron Point / Data Tag */
.clip-tag {
  clip-path: polygon(
    0 0, 
    calc(100% - 12px) 0, 
    100% 50%, 
    calc(100% - 12px) 100%, 
    0 100%
  );
}
```

### 6.3 Glow & Elevation Utilities

* **Cyan Primary Glow:** `shadow-[0_0_15px_rgba(0,240,255,0.4)]`
* **Magenta Secondary Glow:** `shadow-[0_0_15px_rgba(255,0,127,0.4)]`
* **Alert Crimson Glow:** `shadow-[0_0_20px_rgba(255,0,60,0.3)]`
* **SVG Vector Drop-Shadow:** `drop-shadow-[0_0_8px_rgba(0,240,255,1)]`
* **Borderless Card Elevation:** `shadow-[0_8px_30px_rgb(0,0,0,0.06)]`

---

## 7. Responsive Breakpoints

The system maps to standard Tailwind CSS breakpoints, prioritizing responsive control reflows:

```
sm: 640px   (Controls reflow from full-width mobile stacks to inline HUD rows)
md: 768px   (Grid matrices expand from single-column to 2-column or 4-column)
lg: 1024px  (Full dashboard container boundaries)
xl: 1280px  (Max-width layout constraints)
```

### Viewport Max-Width Constraints
* **Compact / Stepper / Auth Modals:** `max-w-md` (`448px`)
* **Standard Forms & Badges:** `max-w-3xl` (`768px`)
* **Media Nodes & Carousels:** `max-w-4xl` (`896px`)
* **Full Dashboards & Pagers:** `max-w-5xl` (`1024px`) to `max-w-6xl` (`1152px`)

---

## 8. Component Registry & File Directory

```text
docs-support/
│
├── badges.html                            [15.2 KB]  ─  Status indicators & micro metadata tags
├── buttons.html                           [17.7 KB]  ─  Chamfered, HUD bracket & RGB split buttons
├── cards.html                             [18.6 KB]  ─  Surface hierarchy & authentication cards
├── input.html                             [20.3 KB]  ─  Segmented HUD fields & ⌘K search reticles
├── modals.html                            [23.9 KB]  ─  Screen-tearing overlays & dialogs
├── pagination.html                        [16.5 KB]  ─  Data pagers, steppers & load-more nodes
├── skeletons.html                         [12.5 KB]  ─  Pure canvas stepped & bitmap loaders
├── sliders.html                           [22.7 KB]  ─  Media carousels, scanners & range tuners
└── textarea, dropdown, checkbox, switch.html [26.2 KB]  ─  Extended form controls & glowing logic
```

### Component Architecture Matrix

| Component File | Domain Scope | Key Architectural Patterns |
| :--- | :--- | :--- |
| **`badges.html`** | Status tags, labels, pips | Static text chromatic aberration, solid cut tags, bracket tags `[PRO]`. |
| **`buttons.html`** | Action triggers, CTAs | Chamfer cuts, scanlines, double-offset chromatic borders, loading spinners. |
| **`cards.html`** | Container nodes, auth | Multi-tier surface elevation (`sub`/`tert`), `.cyber-fx` overshoot borders. |
| **`input.html`** | Single-line data fields | Size scale (`xs` to `lg`), credit card segmentation, `⌘K` search reticle. |
| **`modals.html`** | Dialog overlays, alerts | Phase 1 global screen-tear animation (1.5s), Phase 2 glitch entrance. |
| **`pagination.html`**| Data pagers, navigation | Numbered nodes, direct page jump input, dashed load-more expansion. |
| **`skeletons.html`** | Loading placeholders | Borderless, stepped 8-bit bitmap decodes, laser sweeps, hazard skews. |
| **`sliders.html`** | Media arrays, scanners | Slicing RGB transitions, before/after decryption laser slider, range tuning. |
| **`textarea, dropdown, checkbox, switch.html`** | Complex form logic | Terminal command areas, custom styled HUD dropdown menus, glowing boolean checks. |