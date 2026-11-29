import { useEffect, useState } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Progress } from '../components/Progress'
import { Radio, RadioGroup } from '../components/Radio'
import { ACCENT, PATHS, REPO_URL, STORYBOOK_URL } from './consts'
import { Kit } from './Kit'
import { Container, GradientIcon, Icon, LogoPill, PillButton, SectionTitle } from './ui'

/* ------------------------------------------------------------------ navbar */

/** Same order as the page, top to bottom. */
const LINKS = [
  ['Components', 'kit'],
  ['Features', 'features'],
  ['Install', 'install'],
  ['FAQ', 'faq'],
] as const

/** Which section is under the navbar — drives the active link. */
function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 160) current = id
      }
      setActive(current)
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])
  return { active, scrolled }
}

function SiteNav() {
  const [open, setOpen] = useState(false)
  const { active, scrolled } = useScrollSpy(LINKS.map(([, id]) => id))

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const link = (id: string) =>
    `rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff007f] ${
      active === id ? 'bg-[#0a0b10] text-white' : 'text-[#0a0b10] hover:bg-[#e9edf5]'
    }`

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${scrolled ? 'bg-white/80 shadow-[0_1px_0_rgba(10,11,16,0.08)] backdrop-blur-md' : ''}`}>
      <Container className={`flex items-center justify-between gap-4 transition-all duration-200 ${scrolled ? 'py-3' : 'py-4 md:py-5'}`}>
        <LogoPill size="md" onDark={!scrolled} />

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-white/90 p-1.5 ring-1 ring-black/5 md:flex">
          {LINKS.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={link(id)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full px-3 py-2 text-[15px] font-medium text-[#0a0b10] hover:bg-white/70">
            <Icon d={PATHS.code} size={18} /> GitHub
          </a>
          <PillButton variant="black" href={STORYBOOK_URL}>Open Storybook</PillButton>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a0b10] ring-1 ring-black/5 md:hidden"
        >
          <Icon d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} size={20} stroke={2.2} />
        </button>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-black/5 bg-white md:hidden">
          <Container className="py-3">
            <ul>
              {LINKS.map(([label, id]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined} className={`block rounded-2xl px-4 py-3.5 text-lg ${active === id ? 'bg-[#e9edf5] font-semibold' : ''} text-[#0a0b10]`}>
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href={STORYBOOK_URL} className="mt-2 flex items-center justify-between rounded-2xl bg-[#0a0b10] px-4 py-3.5 text-lg font-medium text-white">
                  Open Storybook <Icon d={PATHS.arrow} size={18} stroke={2.4} />
                </a>
              </li>
              <li>
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="block rounded-2xl px-4 py-3.5 text-lg text-[#0a0b10]">
                  GitHub
                </a>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  )
}

/* ------------------------------------------------------------------ hero */

const FACTS = ['14 components', '5 neon tokens', 'Light & dark', 'Apache-2.0'] as const

function Dunes() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 360" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[220px] w-full">
      <path d="M0 140C90 90 190 120 270 200L330 360H0Z" fill="#ff9fcf" />
      <path d="M0 220C80 170 170 190 240 250L300 360H0Z" fill="#ffc2e0" />
      <path d="M1440 120C1330 80 1230 110 1150 190L1090 360H1440Z" fill="#7df9ff" />
      <path d="M1440 210C1360 170 1280 190 1210 250L1150 360H1440Z" fill="#b8fcff" />
    </svg>
  )
}

function Hero() {
  const [value, setValue] = useState(18)
  const [mode, setMode] = useState('daily')
  useEffect(() => {
    const t = setInterval(() => setValue((v) => (v >= 100 ? 12 : Math.min(100, v + 9))), 900)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-44">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#7df9ff] via-[#c4fbff] to-[#f4f6fb]" />
      <Dunes />
      <Container className="relative text-center">
        <h1 className="mx-auto max-w-[1000px] text-[40px] font-bold leading-[1.05] tracking-[-1.2px] text-[#0a0b10] sm:text-6xl md:text-[72px] md:leading-[80px]">
          Glitch-Ready Interfaces Assembled Instantly
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-700 md:text-xl">
          Glixor is a neo-brutalist React component kit with a built-in glitch engine — hard geometry, neon tokens, light and dark.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <PillButton variant="black" href="#kit">Browse components</PillButton>
          <PillButton variant="white" href={STORYBOOK_URL}>Open Storybook</PillButton>
        </div>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-700">
          {FACTS.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: ACCENT }} />
              {f}
            </li>
          ))}
        </ul>

        {/* Live components, not a screenshot */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-8 rounded-[40px] bg-white/85 p-8 text-left shadow-[0_30px_80px_rgba(10,11,16,0.12)] backdrop-blur md:grid-cols-3 md:p-10">
          <div className="space-y-5">
            <p className="font-mono text-[10px] font-black uppercase tracking-widest text-slate-500">// Buttons &amp; badges</p>
            <div className="flex flex-wrap gap-3">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="secondary">Secondary</Button>
              <Button size="sm" variant="outline" chamfer="chamfer">Outline</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="success" look="outline" dot>Online</Badge>
              <Badge variant="alert" look="outline" dot pulse>Alert</Badge>
              <Badge variant="primary" look="solid">New</Badge>
            </div>
          </div>
          <div className="space-y-5">
            <p className="font-mono text-[10px] font-black uppercase tracking-widest text-slate-500">// Progress</p>
            <Progress value={value} label="hang tight" showValue tone={value >= 100 ? 'success' : 'primary'} />
            <Progress value={64} variant="segmented" tone="secondary" size="sm" />
          </div>
          <div>
            <RadioGroup label="Email me" value={mode} onValueChange={setMode} size="sm">
              <Radio value="instantly" label="Instantly" />
              <Radio value="daily" label="Once a day" />
              <Radio value="never" label="Never" />
            </RadioGroup>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ features */

const FEATURES = [
  { icon: PATHS.wand, title: 'Token-driven theming', body: 'Colors, glow and motion come from one Tailwind config — change a value once, everything follows.' },
  { icon: PATHS.bolt, title: 'Zero runtime cost', body: 'No UI runtime beyond React. Effects are plain CSS keyframes.' },
  { icon: PATHS.sync, title: 'Storybook native', body: 'Every component ships with live controls, stories and docs.' },
  { icon: PATHS.chart, title: 'Accessible by default', body: 'Native inputs, focus rings, keyboard support and ARIA roles built in.' },
  { icon: PATHS.branch, title: 'Copy-paste ready', body: 'Small typed components you can read, own and change — no black boxes.' },
  { icon: PATHS.phone, title: 'Respects motion settings', body: 'Every glitch has an off switch, and reduced-motion users get static versions.' },
]

function Features() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionTitle id="features" title="Why Glixor">
          One design system underneath, so every new component looks like it was always there.
        </SectionTitle>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-[32px] bg-[#f4f6fb] p-8">
              <GradientIcon d={f.icon} />
              <h3 className="mb-2 mt-6 text-xl font-semibold tracking-[-0.5px] text-black">{f.title}</h3>
              <p className="text-base leading-7 text-[#475569]">{f.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ install */

const MANAGERS = {
  npm: { install: 'npm install', run: 'npm run storybook' },
  pnpm: { install: 'pnpm install', run: 'pnpm storybook' },
  yarn: { install: 'yarn', run: 'yarn storybook' },
} as const
type Manager = keyof typeof MANAGERS

function Install() {
  const [pm, setPm] = useState<Manager>('npm')
  const [copied, setCopied] = useState(false)
  const lines = ['git clone git@github.com:meddhiaka/Glixor.git', 'cd Glixor', MANAGERS[pm].install, MANAGERS[pm].run]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable — the commands are still visible to copy by hand */
    }
  }

  return (
    <section className="bg-[#f4f6fb] py-20 md:py-28">
      <Container>
        <SectionTitle id="install" title="Run it locally">
          Glixor is open source (Apache-2.0). Clone it and Storybook is your playground.
        </SectionTitle>
        <div className="mx-auto max-w-2xl">
          <div className="mb-5 flex w-fit rounded-full bg-white p-1.5 ring-1 ring-black/5" role="radiogroup" aria-label="Package manager">
            {(Object.keys(MANAGERS) as Manager[]).map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={pm === k}
                onClick={() => setPm(k)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${pm === k ? 'bg-[#0a0b10] text-white' : 'text-[#0a0b10] hover:bg-[#e9edf5]'}`}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="relative rounded-3xl bg-[#0a0b10] p-6 pr-24 font-mono text-sm text-slate-200">
            <pre className="overflow-x-auto">
              {lines.map((l) => (
                <div key={l}>
                  <span style={{ color: '#ff007f' }}>$ </span>
                  {l}
                </div>
              ))}
            </pre>
            <button
              type="button"
              onClick={copy}
              className="absolute right-4 top-4 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <PillButton variant="black" href={STORYBOOK_URL}>Open Storybook</PillButton>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center rounded-full border border-[#0a0b10] px-6 py-3 text-base font-medium text-[#0a0b10] transition-colors hover:bg-[#0a0b10] hover:text-white">
              View on GitHub
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ faq */

const FAQ = [
  ['Is Glixor free to use?', 'Yes. Glixor is open source under Apache-2.0 — use it, fork it, theme it for your own products.'],
  ['Can I turn the glitch effects off?', 'Every component takes a glitch prop, and visitors with reduced motion enabled get static versions automatically.'],
  ['Does it support light and dark themes?', 'Both. Dark is class-based (a .dark ancestor) and light is the default canvas — every component is designed for each.'],
  ['What do I need to use it?', 'React 19, Tailwind CSS 3 and the shared config. Storybook documents every component with live controls.'],
]

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionTitle id="faq" title="Questions" />
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQ.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div key={q} className="rounded-[28px] bg-[#f4f6fb] px-6 py-5">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="flex w-full items-center justify-between gap-4 text-left text-lg font-medium text-black">
                  {q}
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isOpen ? 'text-white' : 'text-black'}`} style={isOpen ? { background: ACCENT } : undefined}>
                    <Icon d={isOpen ? PATHS.minus : PATHS.plus} size={16} stroke={2.6} />
                  </span>
                </button>
                {isOpen && <p className="mt-3 max-w-2xl text-base leading-7 text-[#475569]">{a}</p>}
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ footer */

function Footer() {
  const l = 'block py-1.5 text-sm text-slate-400 transition-colors hover:text-white'
  return (
    <footer className="bg-[#0a0b10] text-white">
      <Container className="py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-xs">
            <LogoPill size="sm" />
            <p className="mt-4 text-sm leading-6 text-slate-400">A neo-brutalist, glitch-driven React component library.</p>
          </div>
          <div className="flex gap-16">
            <div>
              <p className="mb-2 text-sm font-semibold">Explore</p>
              {LINKS.map(([label, id]) => (
                <a key={id} className={l} href={`#${id}`}>{label}</a>
              ))}
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold">Project</p>
              <a className={l} href={STORYBOOK_URL}>Storybook</a>
              <a className={l} href={REPO_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-500">© 2026 Glixor · Apache-2.0 · Built by Dhia Kassab</p>
      </Container>
    </footer>
  )
}

/* ------------------------------------------------------------------ page */

export function GlixorSite() {
  return (
    <div className="min-h-screen bg-white font-sans text-black antialiased">
      <SiteNav />
      <main>
        <Hero />
        <Kit />
        <Features />
        <Install />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
