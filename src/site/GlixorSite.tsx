import { useEffect, useState } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Progress } from '../components/Progress'
import { Radio, RadioGroup } from '../components/Radio'
import { ACCENT, PATHS, REPO_URL, STORYBOOK_URL } from './consts'
import { Kit } from './Kit'
import { Npm } from './Npm'
import { Container, Icon, LogoPill, PillButton, Reveal, SectionTitle, TechLogo } from './ui'

/* ------------------------------------------------------------------ navbar */

/** Same order as the page, top to bottom. */
const LINKS = [
  ['Components', 'kit'],
  ['npm', 'npm'],
  ['Run locally', 'install'],
  ['FAQ', 'faq'],
] as const

/** Which section is under the navbar — drives the active link. */
function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      // The active section is the last one whose heading has passed 45% of the viewport height...
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = id
      }
      // ...and at the very bottom the last section wins, even if its heading never climbed that high (the FAQ).
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      if (atBottom && ids.length) current = ids[ids.length - 1]
      setActive(current)
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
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
    `rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90510] ${
      active === id ? 'bg-[#d90510] text-white' : 'text-[#0a0b10] hover:bg-[#fdecec]'
    }`

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${scrolled ? 'bg-white/80 shadow-[0_1px_0_rgba(10,11,16,0.08)] backdrop-blur-md' : ''}`}>
      <Container className={`flex items-center justify-between gap-4 transition-all duration-200 ${scrolled ? 'py-3' : 'py-4 md:py-5'}`}>
        <LogoPill size="md" />

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-white/90 p-1.5 ring-1 ring-black/5 lg:flex">
          {LINKS.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={link(id)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full px-3 py-2 text-[15px] font-medium text-[#0a0b10] hover:bg-white/70">
            <TechLogo name="github" height={20} decorative /> GitHub
          </a>
          <PillButton variant="primary" href={STORYBOOK_URL} icon={SB_CHIP}>Open Storybook</PillButton>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0a0b10] ring-1 ring-black/5 lg:hidden"
        >
          <Icon d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} size={20} stroke={2.2} />
        </button>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-black/5 bg-white lg:hidden">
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
                <a href={STORYBOOK_URL} className="mt-2 flex items-center gap-3 rounded-2xl bg-[#d90510] px-4 py-3.5 text-lg font-medium text-white">
                  {SB_CHIP} Open Storybook <Icon d={PATHS.arrow} size={18} stroke={2.4} className="ml-auto" />
                </a>
              </li>
              <li>
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl px-4 py-3.5 text-lg text-[#0a0b10]">
                  <TechLogo name="github" height={22} decorative /> GitHub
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

/** The Storybook mark on a white chip — the pink icon would vanish directly on a red button. */
const SB_CHIP = (
  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white">
    <TechLogo name="storybookMark" height={18} decorative />
  </span>
)

const TOOLS = [
  { name: 'react', label: 'React', href: 'https://react.dev', external: true, height: 42 },
  { name: 'storybook', label: 'Storybook — Glixor component docs', href: STORYBOOK_URL, external: false, height: 36 },
  { name: 'npm', label: 'npm', href: 'https://www.npmjs.com', external: true, height: 32 },
  { name: 'github', label: 'Glixor on GitHub', href: REPO_URL, external: true, height: 42 },
] as const

function Dunes() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 360" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[220px] w-full">
      <path d="M0 140C90 90 190 120 270 200L330 360H0Z" fill="#f4a3a8" />
      <path d="M0 220C80 170 170 190 240 250L300 360H0Z" fill="#f9c9cc" />
      <path d="M1440 120C1330 80 1230 110 1150 190L1090 360H1440Z" fill="#9fcde6" />
      <path d="M1440 210C1360 170 1280 190 1210 250L1150 360H1440Z" fill="#cfe6f3" />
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
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#ffd3d6] via-[#ffe9ea] to-[#f4f6fb]" />
      <Dunes />
      <Container className="relative text-center">
        <Reveal>
        <h1 className="mx-auto max-w-[1000px] text-[40px] font-bold leading-[1.05] tracking-[-1.2px] text-[#0a0b10] sm:text-6xl md:text-[72px] md:leading-[80px]">
          Glitch-Ready Interfaces Assembled Instantly
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-700 md:text-xl">
          Glixor is a neo-brutalist React component kit with a built-in glitch engine — hard geometry, neon tokens, light and dark.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <PillButton variant="primary" href="#kit">Browse components</PillButton>
          <PillButton variant="white" href={STORYBOOK_URL} icon={<TechLogo name="storybookMark" height={22} decorative />}>Open Storybook</PillButton>
        </div>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-700">
          {FACTS.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: ACCENT }} />
              {f}
            </li>
          ))}
        </ul>

        </Reveal>

        {/* Live components, not a screenshot */}
        <Reveal delay={150}>
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 rounded-[40px] bg-white/85 p-8 text-left shadow-[0_30px_80px_rgba(10,11,16,0.12)] backdrop-blur md:grid-cols-3 md:p-10">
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
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-14 text-sm font-medium text-slate-600">Built on tools you already use</p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {TOOLS.map((t) => (
              <li key={t.name}>
                <a href={t.href} {...(t.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} aria-label={t.label} className="block opacity-80 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d90510]">
                  <TechLogo name={t.name} height={t.height} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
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
    <section className="bg-[#f4f6fb] py-14 md:py-20">
      <Container>
        <SectionTitle id="install" title="Run it locally">
          Glixor is open source (Apache-2.0). Clone it and Storybook is your playground.
        </SectionTitle>
        <Reveal className="mx-auto max-w-2xl">
          <div className="mb-5 flex w-fit rounded-full bg-white p-1.5 ring-1 ring-black/5" role="radiogroup" aria-label="Package manager">
            {(Object.keys(MANAGERS) as Manager[]).map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={pm === k}
                onClick={() => setPm(k)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${pm === k ? 'bg-[#d90510] text-white' : 'text-[#0a0b10] hover:bg-[#fdecec]'}`}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="relative rounded-3xl bg-white p-6 pr-24 font-mono text-sm text-slate-800 ring-1 ring-black/10">
            <pre className="overflow-x-auto">
              {lines.map((l) => (
                <div key={l}>
                  <span style={{ color: '#d90510' }}>$ </span>
                  {l}
                </div>
              ))}
            </pre>
            <button
              type="button"
              onClick={copy}
              className="absolute right-4 top-4 rounded-full bg-[#f4f6fb] px-4 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-[#fdecec] hover:text-[#d90510]"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <PillButton variant="primary" href={STORYBOOK_URL} icon={SB_CHIP}>Open Storybook</PillButton>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 rounded-full border border-[#d90510] px-6 py-3 text-base font-medium text-[#d90510] transition-colors hover:bg-[#d90510] hover:text-white">
              <TechLogo name="github" height={20} decorative className="transition group-hover:invert" /> View on GitHub
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ faq */

const FAQ_GROUPS = [
  {
    id: 'users',
    label: 'For users',
    items: [
      ['Will the glitch make text hard to read?', 'No — that is the one rule. Glitches live on borders, frames and overlays; labels, values and body text never move, shake or split into colour channels. The effect decorates the container, not the content.'],
      ['I get motion sick. Can I turn the effects off?', 'Yes, twice over. If your device is set to reduce motion, every glitch becomes a static state automatically — no setting to find. And developers can switch any component\'s effect off with a single prop, glitch={false}.'],
      ['Can I use it with a keyboard and a screen reader?', 'That is the aim. Radios, table checkboxes and inputs are real native elements underneath, so arrow keys, focus and labels work by default; the navbar menus, sidebar, modal and progress bars add ARIA roles and focus handling on top. It is not formally audited, and the neon accents on white need care for contrast.'],
    ],
  },
  {
    id: 'business',
    label: 'For business',
    items: [
      ['Can we ship Glixor in a commercial product?', 'Yes. It is Apache-2.0: free for commercial use, no fee, no UI attribution banner. You keep the licence and notice files when you redistribute the code, and the licence includes a patent grant — the part legal teams usually ask about.'],
      ['What happens if the project stops being maintained?', 'You are not locked in. Every component is a short, typed file you can read, copy into your own repo and keep changing; there is no runtime service and no hidden dependency beyond React. Worst case you fork it — which the licence allows.'],
      ['Can it look like our brand instead of neon cyan?', 'Yes. Colours, glow shadows and animations come from one Tailwind preset, so a brand colour is a one-line change that reaches every component. The hard geometry and the glitch engine are the part you keep; the palette is yours.'],
      ['Is there support or an SLA?', 'No — and it is better to know that up front. Glixor is open source, built by one developer, with issues and pull requests on GitHub. If you need guarantees, vendor the code and own it, which is why the components are small enough to read.'],
    ],
  },
  {
    id: 'curious',
    label: 'Curious',
    items: [
      ['Why glitch? Isn\'t that a gimmick?', 'It is feedback with a personality. Every effect is tied to something that happened: a selection, a hover, a modal opening, content loading. A radio that tears as you pick it tells you the choice registered, and effects can be turned off per component.'],
      ['How heavy is it?', 'Light. The whole library is about 15 kB of gzipped JavaScript plus about 18 kB of CSS, with no UI runtime. The effects are plain CSS keyframes on transforms and clip-paths — there is no JavaScript animation loop running in the background.'],
      ['What is missing today?', 'Form controls: textarea, dropdown, checkbox and switch are next on the roadmap, after the fourteen components that exist now. Table already carries a small checkbox of its own until the real one lands.'],
    ],
  },
] as const

function Faq() {
  const [group, setGroup] = useState<(typeof FAQ_GROUPS)[number]['id']>('users')
  const [open, setOpen] = useState(0)
  const current = FAQ_GROUPS.find((g) => g.id === group) ?? FAQ_GROUPS[0]

  return (
    <section className="py-14 md:py-20">
      <Container>
        <SectionTitle id="faq" title="Questions">
          For the people who use it, the people who pay for it, and the ones who just wonder.
        </SectionTitle>

        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex w-fit max-w-full flex-wrap gap-1 rounded-full bg-[#f4f6fb] p-1.5" role="tablist" aria-label="Question groups">
            {FAQ_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={group === g.id}
                onClick={() => {
                  setGroup(g.id)
                  setOpen(0)
                }}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90510] ${group === g.id ? 'bg-[#d90510] text-white' : 'text-[#0a0b10] hover:bg-white'}`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="space-y-3">
            {current.items.map(([q, a], i) => {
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
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ footer */

function Footer() {
  const l = 'block py-1.5 text-sm text-[#475569] transition-colors hover:text-[#d90510]'
  return (
    <footer className="border-t border-black/5 bg-[#f4f6fb] text-[#0a0b10]">
      <Container className="py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-xs">
            <LogoPill size="sm" />
            <p className="mt-4 text-sm leading-6 text-[#475569]">A neo-brutalist, glitch-driven React component library.</p>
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
              <a className={`${l} flex items-center gap-2`} href={REPO_URL} target="_blank" rel="noopener noreferrer">
                <TechLogo name="github" height={16} decorative /> GitHub
              </a>
            </div>
          </div>
        </div>
        <p className="mt-12 border-t border-black/10 pt-6 text-sm text-[#64748b]">© 2026 Glixor · Apache-2.0 · Built by Dhia Kassab</p>
      </Container>
    </footer>
  )
}

/* ------------------------------------------------------------------ page */

export function GlixorSite() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-black antialiased">
      <SiteNav />
      <main>
        <Hero />
        <Kit />
        <Npm />
        <Install />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
