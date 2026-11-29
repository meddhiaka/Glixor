import { Children, useEffect, useState } from 'react'
import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react'

export type SidebarSide = 'left' | 'right'

export interface SidebarProps {
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  side?: SidebarSide
  /** Heading shown at the start of the header row. */
  title?: ReactNode
  /** Buttons at the end of the header row (add, close, …). */
  actions?: ReactNode
  /** Pinned to the bottom of the panel. */
  footer?: ReactNode
  /** Floats over the page with a backdrop; Escape and backdrop click close it. Default is an inline panel you place in your own layout. */
  overlay?: boolean
  /** Glitch-in on open, glitch-out on close, and staggered item entrance. */
  glitch?: boolean
  /** Tailwind width/height classes for the panel. */
  className?: string
  children: ReactNode
}

const CLOSE_MS = 280

export function Sidebar({
  open,
  defaultOpen = true,
  onOpenChange,
  side = 'left',
  title,
  actions,
  footer,
  overlay = false,
  glitch = true,
  className = 'w-64',
  children,
}: SidebarProps) {
  const [inner] = useState(defaultOpen)
  const isOpen = open !== undefined ? open : inner
  const [phase, setPhase] = useState<'open' | 'closing' | 'closed'>(isOpen ? 'open' : 'closed')

  // Derive the exit sequence from the open flag so the panel can glitch out before unmounting.
  if (isOpen && phase !== 'open') setPhase('open')
  if (!isOpen && phase === 'open') setPhase(glitch ? 'closing' : 'closed')

  useEffect(() => {
    if (phase !== 'closing') return
    const t = setTimeout(() => setPhase('closed'), CLOSE_MS)
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (!overlay || !isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onOpenChange?.(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [overlay, isOpen, onOpenChange])

  if (phase === 'closed') return null

  const closing = phase === 'closing'
  const style = { '--dir': side === 'left' ? 1 : -1 } as CSSProperties

  const panel = (
    <aside
      data-state={closing ? 'closing' : 'open'}
      style={style}
      className={[
        'relative flex flex-col border-2 border-slate-900 bg-white dark:border-white dark:bg-brand-darkSurface',
        overlay ? `fixed inset-y-0 z-50 max-w-[85vw] ${side === 'left' ? 'left-0' : 'right-0'}` : 'h-full',
        glitch ? (closing ? 'animate-sidebar-out' : 'animate-sidebar-in') : '',
        'motion-reduce:!animate-none',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span aria-hidden="true" className="pointer-events-none absolute -top-0.5 right-4 h-[3px] w-12 bg-brand-primary" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-0.5 left-4 h-[3px] w-16 bg-brand-secondary" />

      {(title || actions) && (
        <div className="flex items-center justify-between gap-2 border-b-2 border-slate-900 px-4 py-3 dark:border-white">
          <span className="font-mono text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">{title}</span>
          <div className="flex items-center gap-1">{actions}</div>
        </div>
      )}

      <div className="cyber-scroll min-h-0 flex-1 overflow-y-auto p-3">{children}</div>

      {footer && <div className="border-t-2 border-slate-900 p-3 dark:border-white">{footer}</div>}
    </aside>
  )

  if (!overlay) return panel

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => onOpenChange?.(false)}
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm animate-backdrop-enter motion-reduce:!animate-none"
      />
      {panel}
    </>
  )
}

export interface SidebarSectionProps {
  label?: ReactNode
  children: ReactNode
}

export function SidebarSection({ label, children }: SidebarSectionProps) {
  return (
    <div className="mb-4 last:mb-0">
      {label && (
        <p className="mb-1.5 px-2 font-mono text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          // {label}
        </p>
      )}
      <SidebarNav>{children}</SidebarNav>
    </div>
  )
}

/** Wraps items so each one glitches in with a short stagger. */
export function SidebarNav({ children }: { children: ReactNode }) {
  return (
    <nav className="flex flex-col gap-1">
      {Children.toArray(children).map((child, i) => (
        <div
          key={i}
          style={{ '--i': i } as CSSProperties}
          className="animate-sidebar-item [animation-delay:calc(var(--i)*45ms)] motion-reduce:!animate-none"
        >
          {child}
        </div>
      ))}
    </nav>
  )
}

export interface SidebarItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  active?: boolean
  icon?: ReactNode
  /** Trailing slot — a count badge, a shortcut, a status pip. */
  trailing?: ReactNode
  children: ReactNode
}

export function SidebarItem({ active = false, icon, trailing, type = 'button', className = '', children, ...rest }: SidebarItemProps) {
  return (
    <button
      type={type}
      aria-current={active ? 'page' : undefined}
      className={[
        'group/item relative flex w-full items-center gap-3 border-l-4 px-3 py-2.5 text-left font-mono text-xs uppercase tracking-wider transition-colors',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-primary',
        'disabled:cursor-not-allowed disabled:bg-striped disabled:text-slate-400 dark:disabled:text-slate-600',
        active
          ? 'border-brand-primary bg-brand-primary/10 font-black text-slate-900 dark:text-white'
          : 'border-transparent font-bold text-slate-500 hover:border-brand-secondary hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-brand-darkSurfaceSub dark:hover:text-white',
        className,
      ].join(' ')}
      {...rest}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {active && <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-brand-primary shadow-glow-primary" />}
      {trailing && <span className="shrink-0 text-[10px]">{trailing}</span>}
    </button>
  )
}

export interface SidebarToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  open?: boolean
}

/** Square icon button for header actions — the panel-toggle glyph by default. */
export function SidebarToggle({ open = true, type = 'button', className = '', ...rest }: SidebarToggleProps) {
  return (
    <button
      type={type}
      aria-label={open ? 'Close sidebar' : 'Open sidebar'}
      aria-expanded={open}
      className={`flex h-8 w-8 items-center justify-center border-2 border-transparent text-slate-900 transition-colors hover:border-brand-primary hover:text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary dark:text-white ${className}`}
      {...rest}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
        <path d="M3 4h18v16H3zM9 4v16" />
      </svg>
    </button>
  )
}
