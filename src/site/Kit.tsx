import { Children, cloneElement, useLayoutEffect, useRef, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card, CardDescription, CardFooter, CardTitle } from '../components/Card'
import { Input } from '../components/Input'
import { Modal } from '../components/Modal'
import { Navbar, NavbarItem, NavbarMenu, NavbarMenuLink } from '../components/Navbar'
import { Pagination } from '../components/Pagination'
import { Progress } from '../components/Progress'
import { Radio, RadioGroup } from '../components/Radio'
import { Sidebar, SidebarItem, SidebarToggle } from '../components/Sidebar'
import { Skeleton } from '../components/Skeleton'
import { Slider } from '../components/Slider'
import { Table } from '../components/Table'
import type { TableColumn } from '../components/Table'
import { Tooltip } from '../components/Tooltip'
import { ACCENT, NEW_TAB, PATHS, STORYBOOK_URL, storyCanvas, storyDocs } from './consts'
import { Container, Icon, Reveal, SectionTitle, TechLogo } from './ui'

/* ------------------------------------------------------------------ card shell */

interface KitCardProps {
  name: string
  role: string
  /** Storybook docs slug, e.g. `buttons` → /ui/?path=/docs/components-buttons--docs */
  slug: string
  /** First story id, e.g. `components-buttons--primary` → opens the canvas with controls. */
  story: string
  wide?: boolean
  /** Position in the grid — drives the reveal stagger. */
  index?: number
  /** Set by ShowMoreGrid while a card is still hidden behind the fade, so it cannot be tabbed to. */
  inert?: boolean
  children: ReactNode
}

function KitCard({ name, role, slug, story, wide = false, index = 0, inert, children }: KitCardProps) {
  return (
    <Reveal delay={(index % 3) * 90} inert={inert} className={`min-w-0 ${wide ? 'md:col-span-2 lg:col-span-3' : ''}`}>
    <article className="flex h-full flex-col overflow-hidden rounded-[40px] bg-[#e9edf5] p-3">
      <div className="flex min-h-[240px] flex-1 items-center justify-center px-4 py-8 sm:px-6">{children}</div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-5">
        <div>
          <h3 className="text-lg font-medium text-black">{name}</h3>
          <p className="mt-0.5 text-sm text-[#475569]">{role}</p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={storyCanvas(story)}
            {...NEW_TAB}
            className="rounded-full border border-[#0a0b10]/15 px-4 py-2.5 text-sm font-medium text-black transition-colors hover:border-[#d90510] hover:text-[#d90510] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90510]"
          >
            Playground
          </a>
          <a
            href={storyDocs(slug)}
            {...NEW_TAB}
            className="group flex items-center gap-3 rounded-full bg-[#d90510] py-1 pl-4 pr-1 text-sm font-medium text-white transition-transform hover:scale-[1.03] hover:bg-[#b00410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90510]"
          >
            Docs
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white" style={{ color: ACCENT }}>
              <Icon d={PATHS.arrow} size={14} stroke={2.4} />
            </span>
          </a>
        </div>
      </div>
    </article>
    </Reveal>
  )
}

/* ------------------------------------------------------------------ demo data */

const slide = (from: string, to: string, text: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="800" height="400" fill="url(#g)"/><text x="50%" y="52%" text-anchor="middle" font-family="monospace" font-size="42" font-weight="900" fill="#fff">${text}</text></svg>`,
  )}`

const SLIDES = [
  { src: slide('#7a0008', '#d90510', 'NODE_01'), alt: 'Red gradient slide' },
  { src: slide('#1d4e6b', '#3e9aca', 'NODE_02'), alt: 'Blue gradient slide' },
  { src: slide('#6b1253', '#e836b0', 'NODE_03'), alt: 'Pink gradient slide' },
]

interface Row {
  id: string
  name: string
  plan: string
  status: 'Paid' | 'Pending' | 'Overdue'
}

const ROWS: Row[] = [
  { id: '1', name: 'Northwind Labs', plan: 'Pro Annual', status: 'Paid' },
  { id: '2', name: 'Studio Meridian', plan: 'Teams', status: 'Pending' },
  { id: '3', name: 'Orbit Systems', plan: 'Pro Lifetime', status: 'Paid' },
  { id: '4', name: 'Cascade AI', plan: 'Pro Annual', status: 'Overdue' },
  { id: '5', name: 'Fjord Digital', plan: 'Pro Annual', status: 'Paid' },
]

const STATUS = { Paid: 'success', Pending: 'warning', Overdue: 'alert' } as const

const COLUMNS: TableColumn<Row>[] = [
  { key: 'name', header: 'Customer', sortable: true },
  { key: 'plan', header: 'Plan', sortable: true },
  {
    key: 'status',
    header: 'Status',
    cell: (r) => (
      <Badge look="outline" size="xs" variant={STATUS[r.status]} dot>
        {r.status}
      </Badge>
    ),
  },
]

/* ------------------------------------------------------------------ stateful previews */

function ModalPreview() {
  const [open, setOpen] = useState(false)
  return (
    <div className="text-center">
      <p className="mx-auto mb-5 max-w-[240px] text-sm leading-6 text-[#475569]">Glitch intro, focus trap, Escape to close.</p>
      <Button size="sm" variant="alert" onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Delete project?"
        tone="alert"
        size="sm"
        footer={
          <>
            <Button size="sm" variant="ghost" glitch={false} onClick={() => setOpen(false)}>Cancel</Button>
            <Button size="sm" variant="alert" glitch={false} onClick={() => setOpen(false)}>Delete</Button>
          </>
        }
      >
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">This cannot be undone.</p>
      </Modal>
    </div>
  )
}

function RadioPreview() {
  const [v, setV] = useState('daily')
  return (
    <RadioGroup label="Email me" value={v} onValueChange={setV}>
      <Radio value="instantly" label="Instantly" />
      <Radio value="daily" label="Once a day" />
      <Radio value="weekly" label="Once a week" />
      <Radio value="never" label="Never" />
    </RadioGroup>
  )
}

function PaginationPreview() {
  const [page, setPage] = useState(2)
  return <Pagination currentPage={page} totalPages={5} onPageChange={setPage} className="w-full !p-3" />
}

function SidebarPreview() {
  const [i, setI] = useState(0)
  return (
    <div className="h-64 w-56">
      <Sidebar title="Canvases" className="w-full" actions={<SidebarToggle onClick={() => undefined} />}>
        {[1, 2, 3, 4].map((n, idx) => (
          <SidebarItem key={n} active={i === idx} onClick={() => setI(idx)}>
            Canvas {n}
          </SidebarItem>
        ))}
      </Sidebar>
    </div>
  )
}

function SliderPreview() {
  const [i, setI] = useState(0)
  return (
    <div className="w-full">
      <Slider slides={SLIDES} currentIndex={i} onIndexChange={setI} label="Feed" />
    </div>
  )
}

/* ------------------------------------------------------------------ show more */

/**
 * Shows the first `limit` cards plus a faded peek of the next row. A floating pill on the fade reveals the rest:
 * the container animates open and the newly visible cards blur in (they were clipped, so their reveal had not fired).
 * Cards hidden behind the fade are `inert` so keyboard users cannot land on something they cannot see.
 */
function ShowMoreGrid({ limit, peek = 150, noun, children }: { limit: number; peek?: number; noun: string; children: ReactElement<{ inert?: boolean }>[] }) {
  const items = Children.toArray(children) as ReactElement<{ inert?: boolean }>[]
  const hidden = items.length - limit
  const [expanded, setExpanded] = useState(false)
  const [height, setHeight] = useState<number | 'auto'>('auto')
  const wrapRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const collapsedHeight = () => {
    const card = gridRef.current?.children[limit] as HTMLElement | undefined
    return card ? card.offsetTop + peek : null
  }

  // Clip to "first rows + peek" before paint, and keep it right when the layout changes (resize, breakpoint).
  useLayoutEffect(() => {
    if (expanded) return
    const apply = () => {
      const h = collapsedHeight()
      if (h) setHeight(h)
    }
    apply()
    const ro = new ResizeObserver(apply)
    if (gridRef.current) ro.observe(gridRef.current)
    return () => ro.disconnect()
  })

  const expand = () => {
    setExpanded(true)
    setHeight(gridRef.current?.scrollHeight ?? 'auto')
  }

  const collapse = () => {
    setHeight(gridRef.current?.scrollHeight ?? 'auto') // from `auto` to a number so the close can animate
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setExpanded(false)
        wrapRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
      }),
    )
  }

  return (
    <div ref={wrapRef} className="scroll-mt-24">
      <div className="relative">
        <div
          style={{ height }}
          onTransitionEnd={(e) => {
            if (expanded && e.target === e.currentTarget && e.propertyName === 'height') setHeight('auto')
          }}
          className={`${expanded && height === 'auto' ? '' : 'overflow-hidden'} transition-[height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`}
        >
          <div ref={gridRef} className="relative grid grid-flow-dense grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => cloneElement(item, { inert: !expanded && i >= limit }))}
          </div>
        </div>

        {!expanded && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-64 bg-gradient-to-t from-white via-white/95 to-transparent" />
            <div className="absolute inset-x-0 bottom-4 z-30 flex justify-center">
              <button
                type="button"
                onClick={expand}
                aria-expanded={false}
                className="group inline-flex items-center gap-4 rounded-full bg-[#d90510] py-1.5 pl-6 pr-1.5 text-base font-medium text-white shadow-[0_18px_40px_rgba(217,5,16,0.35)] ring-2 ring-[#d90510]/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#b00410] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d90510]"
              >
                Show {hidden} more {noun}
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#d90510]">
                  <Icon d={PATHS.chevronDown} size={18} stroke={2.6} className="transition-transform duration-200 group-hover:translate-y-0.5" />
                </span>
              </button>
            </div>
          </>
        )}
      </div>

      {expanded && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={collapse}
            aria-expanded
            className="rounded-full border border-[#d90510] px-6 py-3 text-sm font-medium text-[#d90510] transition-colors hover:bg-[#d90510] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d90510]"
          >
            Show fewer {noun}
          </button>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ section */

export function Kit() {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <SectionTitle id="kit" title="Components">
          Fourteen components, live in their own cards. Try them here, then open any one in Storybook.
        </SectionTitle>
        <div className="-mt-6 mb-12 flex items-center justify-center gap-3 text-sm text-[#475569] md:-mt-10">
          Documented with
          <a href={STORYBOOK_URL} {...NEW_TAB} aria-label="Storybook" className="transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d90510]">
            <TechLogo name="storybook" height={22} />
          </a>
        </div>

        <ShowMoreGrid limit={6} noun="components">
          <KitCard name="Buttons" role="Actions" slug="buttons" story="components-buttons--primary" index={0}>
            <div className="flex max-w-xs flex-wrap justify-center gap-3">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="secondary">Secondary</Button>
              <Button size="sm" variant="outline" chamfer="chamfer">Outline</Button>
              <Button size="sm" variant="ghost">Ghost</Button>
              <Button size="sm" variant="alert" chamfer="chamfer-tl-br">Alert</Button>
              <Button size="sm" loading>Loading</Button>
            </div>
          </KitCard>

          <KitCard name="Badges" role="Status" slug="badges" story="components-badges--status-active" index={1}>
            <div className="flex max-w-xs flex-wrap justify-center gap-2.5">
              <Badge variant="success" look="outline" dot>Online</Badge>
              <Badge variant="warning" look="solid">Beta</Badge>
              <Badge variant="alert" look="outline" dot pulse>Alert</Badge>
              <Badge variant="primary" look="solid">New</Badge>
              <Badge variant="secondary" look="micro">v0</Badge>
              <Badge variant="primary" bracket>PRO</Badge>
              <Badge look="pill" variant="success" dot>Operational</Badge>
            </div>
          </KitCard>

          <KitCard name="Inputs" role="Forms" slug="inputs" story="components-inputs--standard" index={2}>
            <div className="w-full max-w-xs space-y-5">
              <Input label="Email" type="email" placeholder="you@glixor.dev" size="sm" hint="We never share it." />
              <Input label="Access token" placeholder="paste token" size="sm" error="Invalid token" required />
            </div>
          </KitCard>

          <KitCard name="Cards" role="Surfaces" slug="cards" story="components-cards--profile-card" index={3}>
            <div className="w-full max-w-xs">
              <Card surface="default" rounded="lg" padding="sm">
                <CardTitle size="sm">Neon Cyan theme</CardTitle>
                <CardDescription>Five tokens, four surfaces. Hover me for the glitch border.</CardDescription>
                <CardFooter>
                  <Button size="xs" glitch={false}>Apply</Button>
                  <Button size="xs" variant="ghost" glitch={false}>Preview</Button>
                </CardFooter>
              </Card>
            </div>
          </KitCard>

          <KitCard name="Modals" role="Overlays" slug="modals" story="components-modals--standard" index={4}>
            <ModalPreview />
          </KitCard>

          <KitCard name="Navbar" role="Navigation" slug="navbar" story="components-navbar--standard" index={5}>
            <div className="w-full self-start pt-4">
              <Navbar aria-label="Navbar demo" brand={<span className="font-mono text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">GLIXOR_</span>}>
                <NavbarItem
                  label="Menu"
                  menu={
                    <NavbarMenu columns={1}>
                      <NavbarMenuLink href="#kit" title="Components" description="Fourteen glitch-ready parts." onClick={(e) => e.preventDefault()} />
                      <NavbarMenuLink href="#kit" title="Foundations" description="Tokens and the glitch engine." onClick={(e) => e.preventDefault()} />
                    </NavbarMenu>
                  }
                />
                <NavbarItem label="Docs" href="#kit" onClick={(e) => e.preventDefault()} />
              </Navbar>
              <p className="mt-24 text-center text-xs text-[#475569]">Hover or tap “Menu” to open the panel</p>
            </div>
          </KitCard>

          <KitCard name="Pagination" role="Navigation" slug="pagination" story="components-pagination--standard" index={6}>
            <PaginationPreview />
          </KitCard>

          <KitCard name="Progress" role="Feedback" slug="progress" story="components-progress--standard" index={7}>
            <div className="w-full max-w-xs space-y-5">
              <Progress value={72} label="hang tight" showValue />
              <Progress value={45} variant="segmented" tone="secondary" size="sm" showValue />
              <Progress indeterminate size="sm" tone="warning" />
              <Progress value={100} tone="success" size="sm" />
            </div>
          </KitCard>

          <KitCard name="Radio" role="Forms" slug="radio" story="components-radio--standard" index={8}>
            <RadioPreview />
          </KitCard>

          <KitCard name="Sidebar" role="Navigation" slug="sidebar" story="components-sidebar--standard" index={9}>
            <SidebarPreview />
          </KitCard>

          <KitCard name="Skeletons" role="Loading" slug="skeletons" story="components-skeletons--laser" index={10}>
            <div className="w-full max-w-xs space-y-3">
              <Skeleton variant="laser" className="h-4 w-full" />
              <Skeleton variant="bitmap" className="h-4 w-4/5" />
              <Skeleton variant="stripes" className="h-4 w-3/5" />
              <Skeleton variant="hazard" className="h-4 w-2/5" />
            </div>
          </KitCard>

          <KitCard name="Tooltips" role="Feedback" slug="tooltip" story="components-tooltip--standard" index={11}>
            <div className="flex flex-wrap justify-center gap-4 pt-10">
              <Tooltip content="Focus Mode" shortcut="F">
                <Button variant="outline" size="sm" glitch={false}>Hover me</Button>
              </Tooltip>
              <Tooltip content="Delete node" shortcut="⌫" tone="alert" side="bottom">
                <Button variant="alert" size="sm" glitch={false}>Danger</Button>
              </Tooltip>
            </div>
          </KitCard>

          <KitCard name="Table" role="Data" slug="table" story="components-table--invoices" wide index={12}>
            <div className="w-full">
              <Table<Row> title="Recent invoices" columns={COLUMNS} rows={ROWS} getRowId={(r) => r.id} searchable searchPlaceholder="Search invoices" selectable pageSize={3} />
            </div>
          </KitCard>

          <KitCard name="Sliders" role="Media" slug="sliders" story="components-sliders--standard" wide index={13}>
            <SliderPreview />
          </KitCard>
        </ShowMoreGrid>
      </Container>
    </section>
  )
}
