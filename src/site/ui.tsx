import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ACCENT, LOGOS, PATHS } from './consts'


/* ------------------------------------------------------------------ icons */

export function Icon({ d, size = 24, stroke = 1.8, className = '' }: { d: string; size?: number; stroke?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  )
}


/* ------------------------------------------------------------------ brand */

/** The Glixor logo (public/logo.png): glitch "G" with the wordmark. Transparent, so it works on any background. */
export function LogoPill({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const h = { sm: 'h-14', md: 'h-[68px]', lg: 'h-24' }[size]
  return (
    <a href="#top" aria-label="Glixor — back to top" className="inline-flex shrink-0 items-center rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90510]">
      <img src="/logo.png" alt="Glixor" width={448} height={341} className={`${h} w-auto`} />
    </a>
  )
}

/* ------------------------------------------------------------------ buttons */

export function PillButton({
  children,
  variant = 'primary',
  onClick,
  className = '',
  href,
  icon,
}: {
  children: ReactNode
  variant?: 'primary' | 'white' | 'outline'
  onClick?: () => void
  className?: string
  href?: string
  /** Optional leading icon/logo before the label. */
  icon?: ReactNode
}) {
  const base = 'group inline-flex items-center gap-4 rounded-full text-base font-medium transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d90510]'
  const tone = {
    primary: 'bg-[#d90510] py-1.5 pl-6 pr-1.5 text-white ring-2 ring-[#d90510]/20 hover:bg-[#b00410]',
    white: 'bg-white py-1.5 pl-6 pr-1.5 text-black ring-2 ring-[#d90510]/15',
    outline: 'justify-center border border-[#d90510] px-6 py-3 text-sm text-[#d90510] hover:bg-[#d90510] hover:text-white',
  }[variant]
  const arrow =
    variant === 'outline' ? null : (
      <span className="flex h-9 w-9 items-center justify-center rounded-full" style={variant === 'primary' ? { background: '#fff', color: ACCENT } : { background: ACCENT, color: '#fff' }}>
        <Icon d={PATHS.arrow} size={16} stroke={2.4} />
      </span>
    )
  const cls = `${base} ${tone} ${className}`
  return href ? (
    <a href={href} className={cls}>
      {icon}
      {children}
      {arrow}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {icon}
      {children}
      {arrow}
    </button>
  )
}

/** One of the brand logos from public/assets. Decorative by default (the link text already names it). */
export function TechLogo({ name, height = 24, className = '', decorative = false }: { name: keyof typeof LOGOS; height?: number; className?: string; decorative?: boolean }) {
  const l = LOGOS[name]
  return (
    <img
      src={l.src}
      alt={decorative ? '' : l.alt}
      width={Math.round((l.width / l.height) * height)}
      height={height}
      loading="lazy"
      className={`w-auto shrink-0 ${className}`}
      style={{ height }}
    />
  )
}

/* ------------------------------------------------------------------ scroll reveal */

type RevealState = 'hidden' | 'shown' | 'done'

/**
 * Blur-in on scroll: content starts blurred, transparent and slightly low, and sharpens as it enters the viewport.
 * - Content already scrolled past (anchor jumps, reloads mid-page) appears instantly instead of staying blurred.
 * - Once the transition ends every effect class is dropped, so the element keeps no filter/transform
 *   (which would otherwise trap tooltips and absolutely positioned panels inside a new stacking context).
 * - Reduced-motion users never see the hidden state.
 */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<RevealState>('hidden')

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setState('done')
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('shown')
          io.disconnect()
        } else if (entry.boundingClientRect.top < 0) {
          setState('done')
          io.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)

    // An anchor jump or a restored scroll position can take an element from "below the viewport" to "above it"
    // without it ever intersecting, and IntersectionObserver reports nothing for that — so check on scroll too.
    const onScroll = () => {
      if (el.getBoundingClientRect().bottom < 0) {
        setState('done')
        io.disconnect()
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const effect =
    state === 'hidden'
      ? 'translate-y-8 opacity-0 blur-[14px]'
      : state === 'shown'
        ? 'translate-y-0 opacity-100 blur-0 transition-[opacity,filter,transform] duration-[800ms] ease-out'
        : ''

  return (
    <div
      ref={ref}
      style={state === 'shown' && delay ? { transitionDelay: `${delay}ms` } : undefined}
      onTransitionEnd={(e) => {
        if (state === 'shown' && e.target === e.currentTarget && e.propertyName === 'opacity') setState('done')
      }}
      className={`${effect} motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!blur-none motion-reduce:!transition-none ${className}`}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ layout */

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-[60px] ${className}`}>{children}</div>
}

export function SectionTitle({ id, title, children }: { id?: string; title: string; children?: ReactNode }) {
  return (
    <div id={id} className="mx-auto mb-12 max-w-3xl scroll-mt-24 text-center md:mb-16">
      <Reveal>
        <h2 className="text-4xl font-bold leading-[1.05] tracking-[-1.2px] text-black md:text-[56px]">{title}</h2>
        {children && <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#475569] md:text-lg">{children}</p>}
      </Reveal>
    </div>
  )
}

export function GradientIcon({ d }: { d: string }) {
  return (
    <span className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-[0_6px_14px_rgba(217,5,16,0.25)]" style={{ background: `linear-gradient(135deg, #f0525c, ${ACCENT})` }}>
      <Icon d={d} size={26} />
    </span>
  )
}
