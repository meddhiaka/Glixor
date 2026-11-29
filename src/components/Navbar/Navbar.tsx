import { Children, createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from 'react'

interface NavbarContextValue {
  openId: string | null
  setOpenId: (id: string | null) => void
  glitch: boolean
}

const NavbarContext = createContext<NavbarContextValue | null>(null)

function useNavbar(): NavbarContextValue {
  const ctx = useContext(NavbarContext)
  if (!ctx) throw new Error('Navbar parts must be rendered inside <Navbar>')
  return ctx
}

export interface NavbarProps {
  /** Left slot — logo / wordmark. */
  brand?: ReactNode
  /** Right slot — buttons, theme toggle, avatar. */
  actions?: ReactNode
  /** Glitches in on mount, and each mega-menu panel glitches in when it opens. */
  glitch?: boolean
  sticky?: boolean
  /** Accessible name of the `<nav>` landmark — keep it unique if the page has more than one. */
  'aria-label'?: string
  className?: string
  /** `NavbarItem`s. */
  children: ReactNode
}

export function Navbar({ brand, actions, glitch = true, sticky = false, 'aria-label': ariaLabel = 'Main', className = '', children }: NavbarProps) {
  const [openId, setOpenId] = useState<string | null>(null)
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!openId) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenId(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [openId])

  return (
    <NavbarContext.Provider value={{ openId, setOpenId, glitch }}>
      <header
        ref={rootRef}
        className={`relative z-40 w-full ${sticky ? 'sticky top-0' : ''} ${className}`}
        onMouseLeave={() => setOpenId(null)}
        onBlur={(e) => {
          if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setOpenId(null)
        }}
      >
        <div className={`relative ${glitch ? 'animate-navbar-in' : ''} motion-reduce:!animate-none`}>
          <span aria-hidden="true" className="pointer-events-none absolute -top-0.5 right-8 z-10 h-[3px] w-16 bg-brand-primary" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-0.5 left-8 z-10 h-[3px] w-24 bg-brand-secondary" />

          <nav
            aria-label={ariaLabel}
            className="flex items-center justify-between gap-6 border-2 border-slate-900 bg-white px-6 py-3 dark:border-white dark:bg-brand-darkSurface"
          >
            <div className="flex min-w-0 flex-1 items-center">{brand}</div>
            <ul className="flex items-center gap-1">{children}</ul>
            <div className="flex min-w-0 flex-1 items-center justify-end gap-2">{actions}</div>
          </nav>
        </div>
      </header>
    </NavbarContext.Provider>
  )
}

export interface NavbarItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  label: ReactNode
  /** Mega-menu content shown in a full-width panel under the bar (hover, focus or click). Omit for a plain link. */
  menu?: ReactNode
  active?: boolean
}

const ITEM_CLASSES =
  'relative flex items-center gap-1.5 px-3 py-2 font-mono text-xs font-black uppercase tracking-wider transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary'

export function NavbarItem({ label, menu, active = false, className = '', ...rest }: NavbarItemProps) {
  const { openId, setOpenId, glitch } = useNavbar()
  const id = useId()
  const panelId = `${id}-panel`
  const open = openId === id

  const stateClasses = open || active ? 'text-brand-primary' : 'text-slate-900 hover:text-brand-primary dark:text-white'
  const underline = (
    <span
      aria-hidden="true"
      className={`absolute inset-x-3 -bottom-0.5 h-[3px] bg-brand-primary transition-transform duration-150 origin-left ${open || active ? 'scale-x-100' : 'scale-x-0'}`}
    />
  )

  if (!menu) {
    return (
      <li onMouseEnter={() => setOpenId(null)}>
        <a aria-current={active ? 'page' : undefined} className={`${ITEM_CLASSES} ${stateClasses} ${className}`} {...rest}>
          {label}
          {underline}
        </a>
      </li>
    )
  }

  return (
    <li onMouseEnter={() => setOpenId(id)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpenId(open ? null : id)}
        className={`${ITEM_CLASSES} ${stateClasses}`}
      >
        {label}
        <span aria-hidden="true" className={`text-[10px] transition-transform ${open ? 'rotate-180' : ''}`}>[v]</span>
        {underline}
      </button>

      {open && (
        // Positioned against <header>, so the panel spans the full navbar width. The top padding bridges the hover gap.
        <div id={panelId} className="absolute inset-x-0 top-full pt-2">
          <div
            className={`relative border-2 border-slate-900 bg-white p-6 dark:border-white dark:bg-brand-darkSurface ${glitch ? 'animate-navbar-panel' : ''} motion-reduce:!animate-none`}
          >
            <span aria-hidden="true" className="pointer-events-none absolute -top-0.5 left-8 h-[3px] w-12 bg-brand-secondary" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-0.5 right-8 h-[3px] w-20 bg-brand-primary" />
            {menu}
          </div>
        </div>
      )}
    </li>
  )
}

export interface NavbarMenuProps {
  columns?: 1 | 2 | 3
  children: ReactNode
}

/** Grid for `NavbarMenuLink`s; entries glitch in with a short stagger. */
export function NavbarMenu({ columns = 2, children }: NavbarMenuProps) {
  const cols = { 1: 'grid-cols-1', 2: 'grid-cols-1 md:grid-cols-2', 3: 'grid-cols-1 md:grid-cols-3' }[columns]
  return (
    <div className={`grid gap-4 ${cols}`}>
      {Children.toArray(children).map((child, i) => (
        <div
          key={i}
          style={{ '--i': i } as CSSProperties}
          className="animate-sidebar-item [animation-delay:calc(var(--i)*60ms)] motion-reduce:!animate-none"
        >
          {child}
        </div>
      ))}
    </div>
  )
}

export interface NavbarMenuLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title' | 'media'> {
  title: ReactNode
  description?: ReactNode
  /** Thumbnail / icon at the start of the entry. */
  media?: ReactNode
}

export function NavbarMenuLink({ title, description, media, className = '', ...rest }: NavbarMenuLinkProps) {
  return (
    <a
      className={`group/link flex gap-4 border-l-4 border-transparent p-3 transition-colors hover:border-brand-secondary hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary dark:hover:bg-brand-darkSurfaceSub ${className}`}
      {...rest}
    >
      {media && <span className="block h-24 w-32 shrink-0 overflow-hidden border-2 border-slate-900 bg-slate-100 dark:border-white dark:bg-brand-darkSurfaceSub">{media}</span>}
      <span className="min-w-0">
        <span className="block font-mono text-sm font-black uppercase tracking-wider text-slate-900 group-hover/link:text-brand-primary dark:text-white">{title}</span>
        {description && <span className="mt-1 block text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400">{description}</span>}
      </span>
    </a>
  )
}
