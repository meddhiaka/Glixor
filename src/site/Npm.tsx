import { useEffect, useId, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { Container, PillButton, Reveal, SectionTitle, TechLogo } from './ui'

const PACKAGE = '@meddhiaka/glixor'
const NPM_URL = `https://www.npmjs.com/package/${PACKAGE}`

const MANAGERS = {
  npm: `npm install ${PACKAGE}`,
  pnpm: `pnpm add ${PACKAGE}`,
  yarn: `yarn add ${PACKAGE}`,
} as const
type Manager = keyof typeof MANAGERS

const PRESET = `module.exports = {
  presets: [require('${PACKAGE}/tailwind-preset')],
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/${PACKAGE}/dist-lib/**/*.js',
  ],
}`

const STYLES = `import '${PACKAGE}/styles.css'`

const USE = `import { Button, Badge } from '${PACKAGE}'

export function App() {
  return (
    <>
      <Button variant="primary">Execute</Button>
      <Badge variant="success" dot>Online</Badge>
    </>
  )
}`

type StepId = 'install' | 'preset' | 'styles' | 'use'

const STEPS: { id: StepId; title: string; hint: string; file: string }[] = [
  { id: 'install', title: 'Install', hint: 'Add the package from npm.', file: 'terminal' },
  { id: 'preset', title: 'Tailwind preset', hint: 'Brand colors, shadows and animations.', file: 'tailwind.config.js' },
  { id: 'styles', title: 'Styles', hint: 'The glitch engine, once at your entry.', file: 'main.tsx' },
  { id: 'use', title: 'Use the components', hint: 'Import and render any of the fourteen.', file: 'App.tsx' },
]

/** Latest published version, straight from the npm registry. Renders nothing extra if the request fails. */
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

/** Minimal syntax colouring — enough to read like real docs, no highlighter dependency. */
const TOKEN = /(\/\/.*$|'[^']*'|"[^"]*"|\b(?:import|from|export|function|return|module|exports|require)\b|<\/?[A-Z][A-Za-z]*)/gm
function Highlighted({ code }: { code: string }) {
  const out: ReactNode[] = []
  let last = 0
  for (const m of code.matchAll(TOKEN)) {
    const i = m.index ?? 0
    if (i > last) out.push(code.slice(last, i))
    const t = m[0]
    const cls = t.startsWith('//')
      ? 'text-[#94a3b8]'
      : t.startsWith("'") || t.startsWith('"')
        ? 'text-[#1d6b94]'
        : t.startsWith('<')
          ? 'text-[#d90510]'
          : 'text-[#b00410] font-medium'
    out.push(
      <span key={i} className={cls}>
        {t}
      </span>,
    )
    last = i + t.length
  }
  out.push(code.slice(last))
  return <>{out}</>
}

export function Npm() {
  const [pm, setPm] = useState<Manager>('npm')
  const [step, setStep] = useState<StepId>('install')
  const [copied, setCopied] = useState(false)
  const version = useLatestVersion()
  const uid = useId()

  const active = STEPS.find((s) => s.id === step) ?? STEPS[0]
  const code = step === 'install' ? MANAGERS[pm] : step === 'preset' ? PRESET : step === 'styles' ? STYLES : USE

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable — the code is still selectable */
    }
  }

  const onKey = (e: KeyboardEvent) => {
    const i = STEPS.findIndex((s) => s.id === step)
    const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? i - 1 : null
    if (next === null) return
    e.preventDefault()
    const n = STEPS[(next + STEPS.length) % STEPS.length]
    setStep(n.id)
    document.getElementById(`${uid}-${n.id}`)?.focus()
  }

  return (
    <section className="py-14 md:py-20">
      <Container>
        <SectionTitle id="npm" title="Get it from npm">
          One package: every component, the Tailwind preset and the styles.
        </SectionTitle>

        <Reveal className="mx-auto max-w-5xl">
          <div className="grid gap-6 rounded-[40px] bg-[#f4f6fb] p-5 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
            {/* left: what it is + the four steps */}
            <div className="min-w-0">
              <div className="mb-6 flex items-center gap-4">
                <a href={NPM_URL} target="_blank" rel="noopener noreferrer" aria-label="Glixor on npm" className="shrink-0 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d90510]">
                  <TechLogo name="npm" height={34} />
                </a>
                <div className="min-w-0">
                  <p className="break-all font-mono text-base font-semibold leading-tight text-black">{PACKAGE}</p>
                  <p className="mt-1 text-sm text-[#475569]">
                    {version ? (
                      <>
                        <span className="font-mono font-semibold text-[#d90510]">v{version}</span> · Apache-2.0
                      </>
                    ) : (
                      'Apache-2.0 · typed'
                    )}
                  </p>
                </div>
              </div>

              <div role="tablist" aria-label="Setup steps" aria-orientation="vertical" onKeyDown={onKey} className="space-y-1.5">
                {STEPS.map((s, i) => {
                  const on = s.id === step
                  return (
                    <button
                      key={s.id}
                      id={`${uid}-${s.id}`}
                      role="tab"
                      type="button"
                      aria-selected={on}
                      aria-controls={`${uid}-panel`}
                      tabIndex={on ? 0 : -1}
                      onClick={() => setStep(s.id)}
                      className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90510] ${on ? 'bg-white shadow-[0_1px_0_rgba(10,11,16,0.06)]' : 'hover:bg-white/60'}`}
                    >
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${on ? 'bg-[#d90510] text-white' : 'bg-white text-[#64748b] ring-1 ring-black/10'}`}>{i + 1}</span>
                      <span className="min-w-0">
                        <span className={`block text-base font-semibold leading-tight ${on ? 'text-black' : 'text-[#334155]'}`}>{s.title}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-[#64748b]">{s.hint}</span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <PillButton variant="primary" href={NPM_URL} icon={<TechLogo name="npm" height={16} decorative className="rounded-sm bg-white p-0.5" />}>
                  View on npm
                </PillButton>
                <p className="text-sm text-[#64748b]">Needs React 19 and Tailwind CSS 3.</p>
              </div>
            </div>

            {/* right: one code panel, switches with the step */}
            <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-${step}`} className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-black/10">
              <div className="flex items-center justify-between gap-3 border-b border-black/5 bg-[#fafbfd] px-4 py-2.5">
                <span className="truncate font-mono text-xs text-[#64748b]">{active.file}</span>
                <div className="flex shrink-0 items-center gap-2">
                  {step === 'install' && (
                    <div className="flex rounded-full bg-[#f4f6fb] p-1" role="radiogroup" aria-label="Package manager">
                      {(Object.keys(MANAGERS) as Manager[]).map((k) => (
                        <button
                          key={k}
                          type="button"
                          role="radio"
                          aria-checked={pm === k}
                          onClick={() => setPm(k)}
                          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${pm === k ? 'bg-[#d90510] text-white' : 'text-[#475569] hover:text-[#d90510]'}`}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={copy}
                    aria-label={`Copy ${active.file} snippet`}
                    className="rounded-full bg-[#f4f6fb] px-3.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-[#fdecec] hover:text-[#d90510] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90510]"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
              {/* wraps instead of scrolling sideways; min height keeps the panel from jumping between steps */}
              <pre className="min-h-[248px] flex-1 whitespace-pre-wrap p-5 font-mono text-[13px] leading-6 text-slate-800 [overflow-wrap:anywhere]">
                <code>
                  {step === 'install' && <span className="select-none text-[#d90510]">$ </span>}
                  <Highlighted code={code} />
                </code>
              </pre>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
