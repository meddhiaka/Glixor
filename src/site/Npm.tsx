import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ACCENT } from './consts'
import { Container, PillButton, Reveal, SectionTitle, TechLogo } from './ui'

const PACKAGE = '@meddhiaka/glixor'
const NPM_URL = `https://www.npmjs.com/package/${PACKAGE}`

const MANAGERS = {
  npm: `npm install ${PACKAGE}`,
  pnpm: `pnpm add ${PACKAGE}`,
  yarn: `yarn add ${PACKAGE}`,
} as const
type Manager = keyof typeof MANAGERS

const PRESET_SNIPPET = `module.exports = {
  presets: [require('${PACKAGE}/tailwind-preset')],
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/${PACKAGE}/dist-lib/**/*.js',
  ],
}`

const STYLES_SNIPPET = `import '${PACKAGE}/styles.css'`

const USE_SNIPPET = `import { Button, Badge, Progress } from '${PACKAGE}'

<Button variant="primary">Execute</Button>
<Badge variant="success" dot>Online</Badge>
<Progress value={60} showValue />`

/** Latest published version, straight from the npm registry. Shows nothing if the request fails. */
function useLatestVersion() {
  const [version, setVersion] = useState<string | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://registry.npmjs.org/${PACKAGE}/latest`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { version?: string } | null) => d?.version && setVersion(d.version))
      .catch(() => undefined)
    return () => controller.abort()
  }, [])
  return version
}

/** A light code block: a small header (file name + copy button) above the code, so the button never covers it. */
function CodeBlock({ code, label, file }: { code: string; label: string; file: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable — the code is still selectable */
    }
  }
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">
      <div className="flex items-center justify-between border-b border-black/5 bg-[#fafbfd] px-4 py-2">
        <span className="font-mono text-xs text-[#64748b]">{file}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${label}`}
          className="rounded-full bg-[#f4f6fb] px-3.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-[#fdecec] hover:text-[#d90510] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90510]"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-slate-800">
        <code>{code}</code>
      </pre>
    </div>
  )
}

function Step({ n, title, hint, children }: { n: number; title: string; hint: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col rounded-[32px] bg-[#f4f6fb] p-6 sm:p-8">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-semibold text-white" style={{ background: ACCENT }}>
          {n}
        </span>
        <h3 className="text-xl font-semibold tracking-[-0.5px] text-black">{title}</h3>
      </div>
      <p className="mb-5 text-base leading-7 text-[#475569]">{hint}</p>
      <div className="mt-auto">{children}</div>
    </div>
  )
}

export function Npm() {
  const [pm, setPm] = useState<Manager>('npm')
  const version = useLatestVersion()

  return (
    <section className="py-14 md:py-20">
      <Container>
        <SectionTitle id="npm" title="Get it from npm">
          One package: every component, the Tailwind preset and the styles. Four steps and you are done.
        </SectionTitle>

        {/* package card */}
        <Reveal className="mx-auto mb-6 max-w-5xl">
          <div className="rounded-[32px] bg-[#f4f6fb] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-4">
                <a href={NPM_URL} target="_blank" rel="noopener noreferrer" aria-label="Glixor on npm" className="shrink-0 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d90510]">
                  <TechLogo name="npm" height={40} />
                </a>
                <div className="min-w-0">
                  <p className="break-all font-mono text-lg font-semibold text-black">{PACKAGE}</p>
                  <p className="mt-0.5 text-sm text-[#475569]">
                    {version ? (
                      <>
                        Latest <span className="font-mono font-semibold text-[#d90510]">v{version}</span> · Apache-2.0 · typed
                      </>
                    ) : (
                      'Apache-2.0 · typed · ESM and CJS'
                    )}
                  </p>
                </div>
              </div>
              <PillButton variant="primary" href={NPM_URL} icon={<TechLogo name="npm" height={16} decorative className="rounded-sm bg-white p-0.5" />}>
                View on npm
              </PillButton>
            </div>
          </div>
        </Reveal>

        {/* steps */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal className="min-w-0">
            <Step n={1} title="Install" hint="Add the package. React 19 and Tailwind CSS 3 are peer requirements of your app.">
              <div className="mb-3 flex w-fit rounded-full bg-white p-1.5 ring-1 ring-black/5" role="radiogroup" aria-label="Package manager">
                {(Object.keys(MANAGERS) as Manager[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="radio"
                    aria-checked={pm === k}
                    onClick={() => setPm(k)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${pm === k ? 'bg-[#d90510] text-white' : 'text-[#0a0b10] hover:bg-[#fdecec]'}`}
                  >
                    {k}
                  </button>
                ))}
              </div>
              <CodeBlock code={MANAGERS[pm]} label="install command" file="terminal" />
            </Step>
          </Reveal>
          <Reveal delay={90} className="min-w-0">
            <Step n={2} title="Add the Tailwind preset" hint="Brand colors, glow shadows and the glitch animations. Let Tailwind scan the package for its classes.">
              <CodeBlock code={PRESET_SNIPPET} label="Tailwind config" file="tailwind.config.js" />
            </Step>
          </Reveal>
          <Reveal className="min-w-0">
            <Step n={3} title="Import the styles" hint="The glitch engine, keyframes, chamfers and surface patterns — plain CSS, once at your entry point.">
              <CodeBlock code={STYLES_SNIPPET} label="styles import" file="main.tsx" />
            </Step>
          </Reveal>
          <Reveal delay={90} className="min-w-0">
            <Step n={4} title="Use the components" hint="Fourteen typed components. For dark mode, add class=&quot;dark&quot; to an ancestor such as <html>.">
              <CodeBlock code={USE_SNIPPET} label="usage example" file="App.tsx" />
            </Step>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
