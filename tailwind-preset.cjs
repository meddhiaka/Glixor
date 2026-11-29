/**
 * Glixor Tailwind preset — brand colors, fonts, glow shadows and glitch animations.
 * Add it to your Tailwind config: `presets: [require('@meddhiaka/glixor/tailwind-preset')]`.
 * @type {import('tailwindcss').Config}
 */
module.exports = {
  darkMode: 'class',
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
      boxShadow: {
        'glow-primary': '0 0 15px theme(colors.brand.primary / 0.4)',
        'glow-secondary': '0 0 15px theme(colors.brand.secondary / 0.4)',
        'glow-alert': '0 0 20px theme(colors.brand.alert / 0.3)',
        'card-lift': '0 8px 30px rgb(0 0 0 / 0.06)',
      },
      animation: {
        'glitch-jitter': 'glitchJitter 0.25s infinite linear',
        'glitch-stretch': 'glitchStretch 2s infinite ease-in-out alternate',
        scanline: 'scanline 2s linear infinite',
        'screen-tear': 'screenTear 0.3s infinite linear',
        'slice-cyan': 'sliceCyan 0.35s infinite linear alternate-reverse',
        'slice-magenta': 'sliceMagenta 0.35s infinite linear alternate-reverse',
        'modal-enter': 'modalGlitchIn 0.45s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'radio-in': 'radioGlitchIn 0.4s steps(8, end) 1',
        'radio-out': 'radioGlitchOut 0.3s steps(6, end) 1 forwards',
        'radio-slice-cyan': 'radioSlice 0.4s linear 1 forwards',
        'radio-slice-magenta': 'radioSliceAlt 0.4s linear 1 forwards',
        'tooltip-frame': 'tooltipFrameGlitch 0.3s steps(6, end) 1',
        'tooltip-text': 'tooltipText 0.18s ease-out 1',
        'progress-sweep': 'progressSweep 1.4s steps(14) infinite',
        'progress-indeterminate': 'progressIndeterminate 1.4s steps(14) infinite',
        'progress-indeterminate-slow': 'progressIndeterminate 1.8s linear infinite',
        'progress-done': 'tooltipFrameGlitch 0.4s steps(6, end) 1',
        'sidebar-in': 'sidebarGlitchIn 0.45s steps(9, end) both',
        'sidebar-out': 'sidebarGlitchOut 0.28s steps(6, end) forwards',
        'sidebar-item': 'sidebarItemIn 0.3s steps(5, end) both',
        'navbar-in': 'navbarGlitchIn 0.5s steps(10, end) backwards',
        'navbar-panel': 'navbarPanelIn 0.35s steps(7, end) backwards',
        'backdrop-enter': 'backdropFlicker 0.4s ease-out forwards',
      },
    },
  },
};
