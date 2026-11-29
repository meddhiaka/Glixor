import { create } from 'storybook/theming'

/**
 * The Glixor look for Storybook's own UI (sidebar, toolbar, panels, docs pages).
 * Palette comes from the logo: red #d90510 as the accent on light surfaces.
 * The logo is served from /public (see `staticDirs` in main.ts), so the path is relative to the Storybook page.
 */
export const glixorTheme = create({
  base: 'light',

  brandTitle: 'Glixor',
  brandUrl: '/',
  brandImage: './logo.png',
  brandTarget: '_self',

  colorPrimary: '#d90510',
  colorSecondary: '#d90510',

  // Surfaces: the library's light tones
  appBg: '#f4f6fb',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: 'rgba(10, 11, 16, 0.10)',
  appBorderRadius: 14,

  // Text
  textColor: '#0a0b10',
  textInverseColor: '#ffffff',
  textMutedColor: '#64748b',

  // Toolbar
  barTextColor: '#475569',
  barHoverColor: '#d90510',
  barSelectedColor: '#d90510',
  barBg: '#ffffff',

  // Controls
  buttonBg: '#ffffff',
  buttonBorder: 'rgba(10, 11, 16, 0.15)',
  booleanBg: '#e9edf5',
  booleanSelectedBg: '#ffffff',
  inputBg: '#ffffff',
  inputBorder: 'rgba(10, 11, 16, 0.15)',
  inputTextColor: '#0a0b10',
  inputBorderRadius: 10,

  fontBase: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
})
