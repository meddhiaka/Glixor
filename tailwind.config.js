import preset from './tailwind-preset.cjs'

/** @type {import('tailwindcss').Config} */
export default {
  presets: [preset],
  content: ['./src/**/*.{js,jsx,ts,tsx,mdx}', './.storybook/**/*.{js,jsx,ts,tsx,mdx}'],
}
