import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Library build for npm: ESM + CJS bundles, React stays external (peer dependency).
// Type declarations come from tsconfig.lib.json, styles from scripts/build-css.mjs.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: 'dist-lib',
    emptyOutDir: true,
    sourcemap: true,
    lib: {
      entry: 'src/index.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
})
