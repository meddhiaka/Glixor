import type { ReactNode } from 'react'
import { ACCENT, PATHS } from './consts'


/* ------------------------------------------------------------------ icons */

export function Icon({ d, size = 24, stroke = 1.8, className = '' }: { d: string; size?: number; stroke?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  )
}


/* ------------------------------------------------------------------ brand */

export function Mark({ size = 32 }: { size?: number }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center rounded-full text-white" style={{ width: size, height: size, background: ACCENT }}>
      <svg viewBox="0 0 24 24" width={size * 0.55} height={size * 0.55} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 7l5 5-5 5M13 7l5 5-5 5" />
      </svg>
    </span>
  )
}

export function LogoPill({ onDark = false, size = 'md' }: { onDark?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const s = { sm: ['h-8 pr-4 text-lg', 24], md: ['h-10 pr-4 text-xl', 32], lg: ['h-12 pr-5 text-2xl', 40] }[size] as [string, number]
  return (
    <a href="#top" className={`inline-flex items-center gap-2 rounded-full bg-white pl-1 font-semibold tracking-tight text-black ring-1 ${onDark ? 'ring-white' : 'ring-black/10'} ${s[0]}`}>
      <Mark size={s[1]} />
      Glixor
    </a>
  )
}

/* ------------------------------------------------------------------ buttons */

export function PillButton({
  children,
  variant = 'black',
  onClick,
  className = '',
  href,
}: {
  children: ReactNode
  variant?: 'black' | 'white' | 'outline'
  onClick?: () => void
  className?: string
  href?: string
}) {
  const base = 'group inline-flex items-center gap-4 rounded-full text-base font-medium transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff007f]'
  const tone = {
    black: 'bg-[#0a0b10] py-1.5 pl-6 pr-1.5 text-white ring-2 ring-white/70',
    white: 'bg-white py-1.5 pl-6 pr-1.5 text-black ring-2 ring-[#0a0b10]/10',
    outline: 'justify-center border border-[#0a0b10] px-6 py-3 text-sm text-black hover:bg-[#0a0b10] hover:text-white',
  }[variant]
  const arrow =
    variant === 'outline' ? null : (
      <span className="flex h-9 w-9 items-center justify-center rounded-full" style={variant === 'black' ? { background: '#fff', color: '#000' } : { background: ACCENT, color: '#fff' }}>
        <Icon d={PATHS.arrow} size={16} stroke={2.4} />
      </span>
    )
  const cls = `${base} ${tone} ${className}`
  return href ? (
    <a href={href} className={cls}>
      {children}
      {arrow}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {children}
      {arrow}
    </button>
  )
}

/* ------------------------------------------------------------------ layout */

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-[60px] ${className}`}>{children}</div>
}

export function SectionTitle({ id, title, children }: { id?: string; title: string; children?: ReactNode }) {
  return (
    <div id={id} className="mx-auto mb-12 max-w-3xl scroll-mt-24 text-center md:mb-16">
      <h2 className="text-4xl font-bold leading-[1.05] tracking-[-1.2px] text-black md:text-[56px]">{title}</h2>
      {children && <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#475569] md:text-lg">{children}</p>}
    </div>
  )
}

export function GradientIcon({ d }: { d: string }) {
  return (
    <span className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-[0_6px_14px_rgba(255,0,127,0.25)]" style={{ background: `linear-gradient(135deg, #00f0ff, ${ACCENT})` }}>
      <Icon d={d} size={26} />
    </span>
  )
}
