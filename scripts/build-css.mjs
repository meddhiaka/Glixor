// Builds dist-lib/styles.css: the glitch keyframes, .cyber-fx engine, chamfers and surface patterns.
// src/tailwind.css uses theme() calls, so it is run through Tailwind once here and ships as plain CSS.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const src = readFileSync('src/tailwind.css', 'utf8')
  .split('\n')
  .filter((line) => !line.startsWith('@tailwind'))
  .join('\n')

const dir = join(tmpdir(), `glixor-css-${process.pid}`)
mkdirSync(dir, { recursive: true })
const input = join(dir, 'input.css')
writeFileSync(input, src)

mkdirSync('dist-lib', { recursive: true })
execFileSync('npx', ['tailwindcss', '-c', 'tailwind.config.js', '-i', input, '-o', 'dist-lib/styles.css'], { stdio: 'inherit' })
rmSync(dir, { recursive: true, force: true })

const out = readFileSync('dist-lib/styles.css', 'utf8')
if (out.includes('theme(')) throw new Error('styles.css still contains unresolved theme() calls')
console.log(`dist-lib/styles.css written (${out.length} bytes)`)
