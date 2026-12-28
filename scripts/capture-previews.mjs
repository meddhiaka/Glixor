#!/usr/bin/env node
/**
 * Captures a short preview clip for every component from the deployed Storybook
 * (dark theme), using Playwright to drive the interactions, then trims and
 * encodes each one to docs/previews/<name>.mp4 and docs/previews/<name>.gif.
 *
 * Requirements: Playwright's Chromium (`npx playwright install chromium`) and
 * ffmpeg on PATH. Set STORYBOOK_URL to capture from another Storybook instance
 * (defaults to the deployed one) and CHROMIUM_PATH to use a specific browser.
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT_DIR = path.join(ROOT, 'docs', 'previews')
const STORYBOOK_URL = (process.env.STORYBOOK_URL || 'https://glixor.mohameddhiakb.workers.dev/ui').replace(/\/$/, '')
const GIF_WIDTH = 360

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const onlyArg = process.argv.find((arg) => arg.startsWith('--only='))
const only = onlyArg ? new Set(onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean)) : null

/* Injected into every page so the capture gets a visible pointer (Playwright's
   video recording does not draw the real cursor) with a click ripple. */
function installCursor() {
  const style = document.createElement('style')
  style.textContent = `
    #__preview-cursor {
      position: fixed; left: 0; top: 0; z-index: 2147483647;
      width: 22px; height: 24px; pointer-events: none; opacity: 0;
      transform: translate(-2px, -1px);
      filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.55));
    }
    #__preview-cursor.is-visible { opacity: 1; }
    .__preview-ripple {
      position: fixed; z-index: 2147483646; width: 10px; height: 10px;
      margin: -5px 0 0 -5px; border: 2px solid #00f0ff; border-radius: 50%;
      pointer-events: none; animation: __preview-ripple 450ms ease-out forwards;
    }
    @keyframes __preview-ripple { to { transform: scale(4); opacity: 0; } }
  `
  document.head.appendChild(style)
  const cursor = document.createElement('div')
  cursor.id = '__preview-cursor'
  cursor.innerHTML =
    '<svg viewBox="0 0 22 24" width="22" height="24"><path d="M2 2l16 8.5-7 1.5 3.5 7.5-3 1.5-3.5-7.5-4 5z" fill="#00f0ff" stroke="#0a0b10" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  document.body.appendChild(cursor)
  document.addEventListener(
    'mousemove',
    (event) => {
      cursor.classList.add('is-visible')
      cursor.style.left = `${event.clientX}px`
      cursor.style.top = `${event.clientY}px`
    },
    true,
  )
  document.addEventListener(
    'mousedown',
    (event) => {
      const ripple = document.createElement('div')
      ripple.className = '__preview-ripple'
      ripple.style.left = `${event.clientX}px`
      ripple.style.top = `${event.clientY}px`
      document.body.appendChild(ripple)
      setTimeout(() => ripple.remove(), 500)
    },
    true,
  )
}

const previews = [
  {
    slug: 'button',
    story: 'components-buttons--with-icons',
    viewport: { width: 460, height: 260 },
    css: '#storybook-root { zoom: 2.2; }',
    async run({ page, start, moveTo, moveToElement, click, wait }) {
      const button = page.getByRole('button', { name: 'VERIFIED' })
      await moveToElement(button, 600)
      await wait(900)
      await click()
      await wait(550)
      await moveTo(start.x, start.y, 500)
      await wait(250)
    },
  },
  {
    slug: 'badge',
    story: 'components-badges--all-statuses',
    args: { glitch: 'true' },
    viewport: { width: 820, height: 180 },
    css: '#storybook-root { zoom: 1.9; }',
    async run({ page, start, moveTo, moveToElement, wait }) {
      const badges = page.locator('#storybook-root .cyber-fx')
      await moveToElement(badges.nth(0), 320)
      await wait(400)
      await moveToElement(badges.nth(2), 260)
      await wait(550)
      await moveToElement(badges.nth(3), 260)
      await wait(400)
      await moveTo(start.x, start.y, 320)
      await wait(150)
    },
  },
  {
    slug: 'input',
    story: 'components-inputs--segmented-card',
    viewport: { width: 780, height: 260 },
    css: '#storybook-root { zoom: 1.5; }',
    async run({ page, start, moveTo, moveToElement, click, wait, key }) {
      const number = page.getByPlaceholder('Card number')
      const expiry = page.getByPlaceholder('MM/YY')
      const cvc = page.getByPlaceholder('CVC')

      await moveToElement(number, 350)
      await wait(100)
      await click()
      await page.keyboard.type('4242 4242 4242 4242', { delay: 25 })
      await wait(180)
      await moveToElement(expiry, 300)
      await click()
      await page.keyboard.type('12/28', { delay: 30 })
      await wait(150)
      await moveToElement(cvc, 300)
      await click()
      await page.keyboard.type('424', { delay: 35 })
      await wait(550)

      for (const field of [number, expiry, cvc]) {
        await moveToElement(field, 220)
        await click()
        await key('Control+A')
        await key('Backspace')
        await wait(80)
      }
      await moveTo(start.x, start.y, 350)
      await wait(200)
    },
  },
  {
    slug: 'card',
    story: 'components-cards--profile-card',
    viewport: { width: 400, height: 320 },
    css: '#storybook-root { zoom: 1.35; }',
    async run({ page, start, moveTo, moveToElement, wait }) {
      const card = page.locator('#storybook-root .cyber-fx').first()
      await moveToElement(card, 650)
      await wait(1000)
      await moveTo(start.x, start.y, 500)
      await wait(250)
    },
  },
  {
    slug: 'modal',
    story: 'components-modals--standard',
    viewport: { width: 620, height: 430 },
    async run({ page, start, moveTo, moveToElement, click, wait }) {
      const trigger = page.getByRole('button', { name: 'Standard Modal' })
      await moveToElement(trigger, 450)
      await wait(200)
      await click()
      await wait(2050)
      const confirm = page.getByRole('button', { name: 'Initialize' })
      await moveToElement(confirm, 350)
      await wait(600)
      await click()
      await wait(450)
      await moveTo(start.x, start.y, 350)
      await wait(180)
    },
  },
  {
    slug: 'pagination',
    story: 'components-pagination--stepper',
    viewport: { width: 560, height: 220 },
    css: '#storybook-root { zoom: 1.4; }',
    async run({ page, start, moveTo, moveToElement, click, wait }) {
      const next = page.getByRole('button', { name: 'Next' })
      const prev = page.getByRole('button', { name: 'Prev' })
      await moveToElement(next, 400)
      await wait(150)
      await click()
      await wait(300)
      await click()
      await wait(350)
      await moveToElement(prev, 300)
      await wait(150)
      await click()
      await wait(300)
      await click()
      await wait(350)
      await moveTo(start.x, start.y, 300)
      await wait(150)
    },
  },
  {
    slug: 'skeleton',
    story: 'components-skeletons--all-variants',
    viewport: { width: 520, height: 300 },
    css: '#storybook-root { zoom: 2.2; }',
    cursor: false,
    async run({ wait }) {
      await wait(3300)
    },
  },
  {
    slug: 'slider',
    story: 'components-sliders--standard',
    viewport: { width: 580, height: 420 },
    async run({ page, start, moveTo, moveToElement, click, wait }) {
      const next = page.getByRole('button', { name: /Next/ })
      const prev = page.getByRole('button', { name: /Prev/ })
      await moveToElement(next, 400)
      await wait(120)
      await click()
      await wait(700)
      await click()
      await wait(700)
      await moveToElement(prev, 300)
      await wait(100)
      await click()
      await wait(700)
      await click()
      await wait(700)
      await moveTo(start.x, start.y, 300)
      await wait(150)
    },
  },
  {
    slug: 'radio',
    story: 'components-radio--cards',
    viewport: { width: 520, height: 430 },
    css: '#storybook-root { zoom: 1.4; }',
    async run({ page, start, moveTo, moveToElement, click, wait }) {
      const direct = page.locator('label').filter({ hasText: 'Direct_Link' })
      const proxy = page.locator('label').filter({ hasText: 'Proxy_Shield' })
      await moveToElement(direct, 550)
      await wait(200)
      await click()
      await wait(750)
      await moveToElement(proxy, 450)
      await wait(200)
      await click()
      await wait(750)
      await moveTo(start.x, start.y, 450)
      await wait(250)
    },
  },
  {
    slug: 'tooltip',
    story: 'components-tooltip--toolbar',
    viewport: { width: 560, height: 320 },
    css: '#storybook-root { zoom: 2; transform: translateY(60px); }',
    async run({ page, start, moveTo, moveToElement, wait }) {
      const comments = page.getByRole('button', { name: 'Comments' })
      const focus = page.getByRole('button', { name: 'Focus Mode' })
      const download = page.getByRole('button', { name: 'Download' })
      await moveToElement(comments, 550)
      await wait(750)
      await moveToElement(focus, 400)
      await wait(800)
      await moveToElement(download, 400)
      await wait(750)
      await moveTo(start.x, start.y, 500)
      await wait(350)
    },
  },
  {
    slug: 'progress',
    story: 'components-progress--live',
    viewport: { width: 680, height: 220 },
    css: '#storybook-root { zoom: 1.8; }',
    cursor: false,
    preRoll: 0,
    postRoll: 0,
    endHold: 0,
    init: () => {
      // Speed the story's 700ms tick up so a complete 0 -> 100 -> 0 cycle fits a short clip.
      const nativeSetInterval = window.setInterval.bind(window)
      window.setInterval = (fn, ms, ...rest) => nativeSetInterval(fn, ms === 700 ? 350 : ms, ...rest)
    },
    async before({ page }) {
      const valueIs = (value) =>
        page.waitForFunction(
          (expected) => document.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow') === String(expected),
          value,
          { timeout: 15000 },
        )
      await valueIs(100)
      await valueIs(0)
    },
    async run({ page }) {
      const valueIs = (value) =>
        page.waitForFunction(
          (expected) => document.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow') === String(expected),
          value,
          { timeout: 15000 },
        )
      await valueIs(100)
      await valueIs(0)
    },
  },
  {
    slug: 'sidebar',
    story: 'components-sidebar--overlay',
    viewport: { width: 460, height: 360 },
    async run({ page, start, moveTo, moveToElement, click, wait }) {
      const open = page.getByRole('button', { name: 'Open sidebar' })
      await moveToElement(open, 350)
      await wait(150)
      await click()
      await wait(650)
      const item = page.getByRole('button', { name: 'Canvas 2' })
      await moveToElement(item, 300)
      await wait(120)
      await click()
      await wait(450)
      await moveTo(420, 300, 300)
      await wait(100)
      await click()
      await wait(500)
      await moveTo(start.x, start.y, 300)
      await wait(150)
    },
  },
  {
    slug: 'navbar',
    story: 'components-navbar--standard',
    viewport: { width: 390, height: 300 },
    css: '#storybook-root > div { min-height: 0 !important; }',
    async run({ page, start, moveTo, moveToElement, click, wait }) {
      const open = page.getByRole('button', { name: 'Open menu' })
      await moveToElement(open, 350)
      await wait(150)
      await click()
      await wait(500)
      const services = page.getByRole('button', { name: /Services/ })
      await moveToElement(services, 280)
      await wait(300)
      const products = page.getByRole('button', { name: /Products/ })
      await moveToElement(products, 250)
      await wait(300)
      const close = page.getByRole('button', { name: 'Close menu' })
      await moveToElement(close, 280)
      await wait(120)
      await click()
      await wait(400)
      await moveTo(start.x, start.y, 280)
      await wait(150)
    },
  },
  {
    slug: 'table',
    story: 'components-table--invoices',
    viewport: { width: 800, height: 570 },
    async run({ page, start, moveTo, moveToElement, click, wait, key }) {
      const search = page.getByLabel('Search invoices')
      await moveToElement(search, 350)
      await wait(100)
      await click()
      await page.keyboard.type('Cascade', { delay: 25 })
      await wait(400)
      const expand = page.getByRole('button', { name: 'Expand row inv_1047' })
      await moveToElement(expand, 280)
      await wait(80)
      await click()
      await wait(450)
      const collapse = page.getByRole('button', { name: 'Collapse row inv_1047' })
      await moveToElement(collapse, 240)
      await wait(80)
      await click()
      await wait(280)
      await moveToElement(search, 240)
      await click()
      await key('Control+A')
      await key('Backspace')
      await wait(400)
      const pageTwo = page.getByRole('button', { name: '2', exact: true })
      await moveToElement(pageTwo, 260)
      await wait(80)
      await click()
      await wait(420)
      const pageOne = page.getByRole('button', { name: '1', exact: true })
      await moveToElement(pageOne, 240)
      await wait(80)
      await click()
      await wait(380)
      await moveTo(start.x, start.y, 280)
      await wait(150)
    },
  },
]

async function capture(browser, preview, rawDir) {
  const { viewport } = preview
  const context = await browser.newContext({
    viewport,
    recordVideo: { dir: rawDir, size: viewport },
  })
  if (preview.init) await context.addInitScript(preview.init)
  const page = await context.newPage()
  const tPage = Date.now()
  const video = page.video()
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))

  const url = new URL(`${STORYBOOK_URL}/iframe.html`)
  url.searchParams.set('id', preview.story)
  url.searchParams.set('viewMode', 'story')
  url.searchParams.set('globals', 'theme:dark')
  if (preview.args) {
    url.searchParams.set('args', Object.entries(preview.args).map(([key, value]) => `${key}:${value}`).join(';'))
  }

  await page.goto(url.toString(), { waitUntil: 'domcontentloaded', timeout: 45000 })
  await page.waitForSelector('#storybook-root > *', { timeout: 30000 })
  await page.evaluate(() => document.fonts.ready)
  await page
    .waitForFunction(() => document.documentElement.classList.contains('dark'), null, { timeout: 10000 })
    .catch(() => {})
  if (preview.css) await page.addStyleTag({ content: `html, body { background: #0a0b10 !important; }\n${preview.css}` })
  else await page.addStyleTag({ content: 'html, body { background: #0a0b10 !important; }' })
  await sleep(600)

  const start = { x: viewport.width - 30, y: viewport.height - 26 }
  let from = { ...start }

  if (preview.cursor !== false) {
    await page.evaluate(installCursor)
    await page.mouse.move(start.x, start.y)
    await sleep(350)
  }

  async function moveTo(x, y, duration = 450) {
    const steps = Math.max(1, Math.round(duration / 40))
    const fromPoint = from
    const startedAt = Date.now()
    for (let i = 1; i <= steps; i++) {
      const k = i / steps
      const eased = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2
      await page.mouse.move(fromPoint.x + (x - fromPoint.x) * eased, fromPoint.y + (y - fromPoint.y) * eased)
      const targetTime = startedAt + (duration * i) / steps
      const remaining = targetTime - Date.now()
      if (remaining > 0) await sleep(remaining)
    }
    from = { x, y }
  }

  async function moveToElement(locator, duration = 450) {
    await locator.scrollIntoViewIfNeeded().catch(() => {})
    const box = await locator.boundingBox()
    if (!box) throw new Error(`No bounding box for ${preview.slug}`)
    await moveTo(box.x + box.width / 2, box.y + box.height / 2, duration)
  }

  async function click() {
    await page.mouse.down()
    await sleep(90)
    await page.mouse.up()
    await sleep(60)
  }

  const key = async (combo) => {
    await page.keyboard.press(combo)
    await sleep(40)
  }

  const ctx = { page, start, moveTo, moveToElement, click, key, wait: sleep }

  if (preview.before) await preview.before(ctx)
  const actionStart = Date.now()
  await preview.run(ctx)
  await sleep(preview.endHold ?? 300)
  const actionEnd = Date.now()

  await page.close()
  await context.close()
  const rawPath = await video.path()

  if (errors.length) console.warn(`  page errors: ${errors.join(' | ')}`)

  const preRoll = preview.preRoll ?? 250
  const postRoll = preview.postRoll ?? 100
  const startSec = Math.max(0, (actionStart - tPage - preRoll) / 1000)
  const endSec = (actionEnd - tPage + postRoll) / 1000
  const durationSec = Math.max(0.1, endSec - startSec)
  return { rawPath, startSec, durationSec }
}

function encode(slug, rawPath, startSec, durationSec) {
  const mp4Path = path.join(OUT_DIR, `${slug}.mp4`)
  const gifPath = path.join(OUT_DIR, `${slug}.gif`)

  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-loglevel',
      'error',
      '-i',
      rawPath,
      '-ss',
      startSec.toFixed(3),
      '-t',
      durationSec.toFixed(3),
      '-an',
      '-c:v',
      'libx264',
      '-preset',
      'slow',
      '-crf',
      '20',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      mp4Path,
    ],
    { stdio: 'inherit' },
  )

  const gifFilter = [
    'fps=15',
    `scale=${GIF_WIDTH}:-2:flags=lanczos`,
    'split[s0][s1]',
    '[s0]palettegen=max_colors=128:stats_mode=diff[p]',
    '[s1][p]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle',
  ].join(',')

  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-loglevel',
      'error',
      '-i',
      rawPath,
      '-ss',
      startSec.toFixed(3),
      '-t',
      durationSec.toFixed(3),
      '-vf',
      gifFilter,
      '-loop',
      '0',
      gifPath,
    ],
    { stdio: 'inherit' },
  )

  return { mp4Path, gifPath }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const rawDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glixor-previews-'))
  const selected = previews.filter((preview) => !only || only.has(preview.slug))
  if (!selected.length) {
    console.error(`No previews matched --only=${onlyArg?.slice('--only='.length)}`)
    process.exit(1)
  }

  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    headless: true,
  })

  try {
    for (const preview of selected) {
      const started = Date.now()
      process.stdout.write(`capturing ${preview.slug}... `)
      const { rawPath, startSec, durationSec } = await capture(browser, preview, rawDir)
      const { mp4Path, gifPath } = encode(preview.slug, rawPath, startSec, durationSec)
      const mp4Kb = Math.round(fs.statSync(mp4Path).size / 1024)
      const gifKb = Math.round(fs.statSync(gifPath).size / 1024)
      console.log(`done in ${((Date.now() - started) / 1000).toFixed(1)}s (${durationSec.toFixed(1)}s clip, mp4 ${mp4Kb}KB, gif ${gifKb}KB)`)
    }
  } finally {
    await browser.close()
    fs.rmSync(rawDir, { recursive: true, force: true })
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
