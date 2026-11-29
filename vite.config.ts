/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

/**
 * Storybook lives under /ui. In production it is the static build in dist/ui (`npm run build`);
 * `vite preview` just needs the trailing slash. In dev Storybook runs on its own port, so /ui hops there.
 */
function storybookMount(): Plugin {
  return {
    name: 'glixor-storybook-mount',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url ?? ''
        if (url !== '/ui' && !url.startsWith('/ui/') && !url.startsWith('/ui?')) return next()
        const rest = url.slice(3) || '/'
        const host = (req.headers.host ?? 'localhost').replace(/:\d+$/, '')
        const base = process.env.VITE_STORYBOOK_URL ?? `http://${host}:6006`
        res.statusCode = 302
        res.setHeader('Location', `${base}${rest.startsWith('/') ? rest : `/${rest}`}`)
        res.end()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url ?? ''
        if (url === '/ui' || url.startsWith('/ui?')) {
          res.statusCode = 302
          res.setHeader('Location', `/ui/${url.slice(3)}`)
          res.end()
          return
        }
        next()
      })
    },
  }
}

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
/** Keeps every response (site and Storybook) out of search results. Remove at launch, see the README. */
const NO_INDEX = { 'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet, noimageindex' }

export default defineConfig({
  plugins: [react(), storybookMount()],
  server: { headers: NO_INDEX },
  preview: { headers: NO_INDEX },
  test: {
    projects: [{
      extends: true,
      plugins: [
      // The plugin will run tests for the stories defined in your Storybook config
      // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
      storybookTest({
        configDir: path.join(dirname, '.storybook')
      })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: playwright({}),
          instances: [{
            browser: 'chromium'
          }]
        }
      }
    }]
  }
});