import { useEffect, useRef, useState } from 'react'
import { CyberFx } from '../CyberFx'

export interface SliderSlide {
  src: string
  alt: string
}

export type SliderTone = 'default' | 'hazard'

export interface SliderProps {
  slides: SliderSlide[]
  currentIndex: number
  onIndexChange: (index: number) => void
  /** 'hazard' swaps to the yellow/red override-terminal skin: floating overlay controls, diamond pips, always-dark surface. */
  tone?: SliderTone
  /** Header readout label. Defaults to a tone-appropriate value. */
  label?: string
  /** Wraps the frame in the shared .cyber-fx glitch engine. */
  glitch?: boolean
  className?: string
}

const TRANSITION_SWAP_MS = 150
const TRANSITION_SETTLE_MS = 400

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function ChevronIcon({ direction, className = '' }: { direction: 'left' | 'right'; className?: string }) {
  return (
    <svg className={`h-4 w-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="square" strokeWidth={2.5} d={direction === 'left' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

export function Slider({
  slides,
  currentIndex,
  onIndexChange,
  tone = 'default',
  label,
  glitch = true,
  className = '',
}: SliderProps) {
  const [displayedIndex, setDisplayedIndex] = useState(currentIndex)
  const [isGlitching, setIsGlitching] = useState(false)
  const displayedIndexRef = useRef(currentIndex)

  useEffect(() => {
    if (currentIndex === displayedIndexRef.current) return
    setIsGlitching(true)
    const swap = setTimeout(() => {
      displayedIndexRef.current = currentIndex
      setDisplayedIndex(currentIndex)
    }, TRANSITION_SWAP_MS)
    const settle = setTimeout(() => setIsGlitching(false), TRANSITION_SETTLE_MS)
    return () => {
      clearTimeout(swap)
      clearTimeout(settle)
    }
  }, [currentIndex])

  const total = slides.length
  const slide = slides[displayedIndex]
  const isHazard = tone === 'hazard'
  const readoutLabel = label ?? (isHazard ? '// OVERRIDE_PROTOCOL' : 'SYS_VISUALIZER')

  function go(index: number) {
    if (isGlitching || index === currentIndex) return
    onIndexChange((index + total) % total)
  }

  const glitchLayers = isGlitching && (
    <>
      <div
        aria-hidden="true"
        className={`animate-slice-cyan absolute inset-0 h-full w-full bg-cover bg-center opacity-60 mix-blend-screen ${
          isHazard ? 'drop-shadow-[-10px_0_0_theme(colors.brand.warning)]' : 'drop-shadow-[-8px_0_0_theme(colors.brand.primary)]'
        }`}
        style={{ backgroundImage: `url('${slide.src}')` }}
      />
      <div
        aria-hidden="true"
        className={`animate-slice-magenta absolute inset-0 h-full w-full bg-cover bg-center opacity-60 mix-blend-screen ${
          isHazard ? 'drop-shadow-[10px_0_0_theme(colors.brand.alert)]' : 'drop-shadow-[8px_0_0_theme(colors.brand.secondary)]'
        }`}
        style={{ backgroundImage: `url('${slide.src}')` }}
      />
    </>
  )

  const pips = (
    <>
      {slides.map((s, i) => (
        <button
          key={s.src}
          type="button"
          onClick={() => go(i)}
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === currentIndex ? 'true' : undefined}
          className={
            isHazard
              ? [
                  'h-2.5 w-2.5 rotate-45 border transition-all',
                  i === currentIndex
                    ? 'border-brand-warning bg-brand-warning shadow-[0_0_10px_theme(colors.brand.warning)]'
                    : 'border-brand-alert bg-transparent hover:bg-brand-alert',
                ].join(' ')
              : [
                  'h-1.5 w-6 transition-all',
                  i === currentIndex
                    ? 'bg-brand-primary shadow-[0_0_8px_theme(colors.brand.primary)]'
                    : 'bg-slate-300 hover:bg-brand-secondary dark:bg-slate-700',
                ].join(' ')
          }
        />
      ))}
    </>
  )

  const viewport = (
    <div
      className={
        isHazard
          ? 'relative h-[300px] w-full overflow-hidden border border-brand-alert/50 bg-black sm:h-[450px]'
          : 'relative h-[250px] w-full overflow-hidden border border-slate-800 bg-[#050608] sm:h-[380px]'
      }
    >
      <img
        src={slide.src}
        alt={slide.alt}
        className={[
          'absolute inset-0 h-full w-full object-cover transition-opacity duration-300',
          isHazard ? 'opacity-80 mix-blend-luminosity' : '',
          isGlitching ? 'opacity-80 grayscale contrast-150' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      />

      {glitchLayers}

      {isHazard ? (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-2">
            <div className="absolute left-0 top-0 h-8 w-8 border-l-4 border-t-4 border-brand-warning" />
            <div className="absolute bottom-0 right-0 h-8 w-8 border-b-4 border-r-4 border-brand-alert" />
          </div>

          <div className="absolute right-4 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-2">{pips}</div>

          <button
            type="button"
            onClick={() => go(currentIndex - 1)}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border-2 border-brand-alert bg-black/60 text-brand-alert backdrop-blur-sm transition-all hover:bg-brand-alert hover:text-black"
          >
            <ChevronIcon direction="left" />
          </button>
          <button
            type="button"
            onClick={() => go(currentIndex + 1)}
            aria-label="Next slide"
            className="absolute right-12 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border-2 border-brand-warning bg-black/60 text-brand-warning backdrop-blur-sm transition-all hover:bg-brand-warning hover:text-black"
          >
            <ChevronIcon direction="right" />
          </button>
        </>
      ) : (
        <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-brand-primary/20">
          <div className="absolute left-0 top-0 h-4 w-4 border-l border-t border-brand-primary/50" />
          <div className="absolute right-0 top-0 h-4 w-4 border-r border-t border-brand-primary/50" />
          <div className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-brand-primary/50" />
          <div className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-brand-primary/50" />
        </div>
      )}
    </div>
  )

  const frame = (
    <div
      className={[
        'relative z-10 flex w-full flex-col p-1 sm:p-2',
        isHazard
          ? 'clip-chamfer-lg border-2 border-brand-alert bg-brand-darkSurface shadow-[0_0_25px_theme(colors.brand.alert/0.15)]'
          : 'border-2 border-slate-900 bg-white shadow-2xl dark:border-white dark:bg-brand-darkSurface',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className={[
          'mb-1 flex items-center justify-between px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-widest sm:mb-2 sm:text-xs',
          isHazard
            ? 'bg-hazard border-b-2 border-brand-alert'
            : 'border-b-2 border-slate-900 text-slate-500 dark:border-white',
        ].join(' ')}
      >
        {isHazard ? (
          <span className="border border-brand-warning bg-black px-2 py-0.5 text-brand-warning">{readoutLabel}</span>
        ) : (
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse bg-brand-primary" aria-hidden="true" />
            {readoutLabel}
          </span>
        )}

        <span
          aria-live="polite"
          className={
            isHazard
              ? 'flex items-center gap-2 border border-brand-alert bg-black px-2 py-0.5 text-brand-alert'
              : 'text-brand-secondary'
          }
        >
          {isHazard && <span className="h-1.5 w-1.5 animate-ping bg-brand-alert" aria-hidden="true" />}
          {isHazard
            ? `FEED ${pad(currentIndex + 1)} / ${pad(total)}`
            : `DATA_STREAM: [ ${pad(currentIndex + 1)} / ${pad(total)} ]`}
        </span>
      </div>

      {viewport}

      {!isHazard && (
        <div className="mt-1 flex flex-col items-center justify-between gap-4 border-t-2 border-slate-900 bg-slate-50 px-2 py-3 dark:border-white dark:bg-black/50 sm:mt-2 sm:flex-row">
          <div className="flex items-center gap-1.5 px-2">{pips}</div>

          <div className="flex items-center gap-3 font-mono">
            <button
              type="button"
              onClick={() => go(currentIndex - 1)}
              className="clip-chamfer border-2 border-slate-900 px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-900 transition-colors hover:bg-slate-900 hover:text-brand-primary dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-slate-900"
            >
              &lt; Prev
            </button>
            <button
              type="button"
              onClick={() => go(currentIndex + 1)}
              className="clip-chamfer border-2 border-transparent bg-slate-900 px-4 py-2 text-xs font-black uppercase tracking-widest text-brand-primary transition-colors hover:bg-brand-primary hover:text-slate-950 dark:bg-white dark:text-slate-950"
            >
              Next &gt;
            </button>
          </div>
        </div>
      )}
    </div>
  )

  if (!glitch) return frame

  return (
    <CyberFx tone={isHazard ? 'hazard' : 'default'} className={`flex w-full ${className}`}>
      {frame}
    </CyberFx>
  )
}
