import { cloneElement, isValidElement, useEffect, useId, useRef, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'

export type TooltipSide = 'top' | 'bottom' | 'left' | 'right'
export type TooltipTone = 'default' | 'alert'

export interface TooltipProps {
  /** Tooltip text. */
  content: ReactNode
  /** Keyboard shortcut shown as a `<kbd>` chip next to the text. */
  shortcut?: string
  side?: TooltipSide
  tone?: TooltipTone
  /** Hover delay in ms before showing. Focus shows immediately. */
  delay?: number
  /** Plays the glitch-in each time the tooltip appears. */
  glitch?: boolean
  /** Forces the tooltip open (controlled) — useful for docs and screenshots. */
  open?: boolean
  className?: string
  /** The trigger — ideally a single focusable element (button, link, input). */
  children: ReactNode
}

const SIDE_CLASSES: Record<TooltipSide, string> = {
  top: 'bottom-full left-1/2 mb-2.5 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-2.5 -translate-x-1/2',
  left: 'right-full top-1/2 mr-2.5 -translate-y-1/2',
  right: 'left-full top-1/2 ml-2.5 -translate-y-1/2',
}

const PIP_CLASSES: Record<TooltipSide, string> = {
  top: '-bottom-[5px] left-1/2 -translate-x-1/2',
  bottom: '-top-[5px] left-1/2 -translate-x-1/2',
  left: '-right-[5px] top-1/2 -translate-y-1/2',
  right: '-left-[5px] top-1/2 -translate-y-1/2',
}

export function Tooltip({
  content,
  shortcut,
  side = 'top',
  tone = 'default',
  delay = 150,
  glitch = true,
  open: forcedOpen,
  className = '',
  children,
}: TooltipProps) {
  const id = useId()
  const [shown, setShown] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const visible = forcedOpen ?? shown

  useEffect(() => () => clearTimeout(timer.current), [])

  const show = (wait: number) => {
    clearTimeout(timer.current)
    if (wait <= 0) setShown(true)
    else timer.current = setTimeout(() => setShown(true), wait)
  }
  const hide = () => {
    clearTimeout(timer.current)
    setShown(false)
  }

  const alert = tone === 'alert'
  const accent = alert ? 'bg-brand-alert' : 'bg-brand-primary'

  const trigger = isValidElement(children)
    ? cloneElement(children as ReactElement<{ 'aria-describedby'?: string }>, { 'aria-describedby': visible ? id : undefined })
    : children

  return (
    <span
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => show(delay)}
      onMouseLeave={hide}
      onFocus={() => show(0)}
      onBlur={hide}
      onKeyDown={(e) => e.key === 'Escape' && hide()}
    >
      {trigger}
      {visible && (
        <span
          id={id}
          role="tooltip"
          className={`pointer-events-none absolute z-50 w-max max-w-[min(20rem,calc(100vw-2rem))] ${SIDE_CLASSES[side]}`}
        >
          <span className="relative block">
            {/* Frame — this layer glitches in; the text above it stays perfectly static */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 border-2 bg-slate-900 dark:bg-brand-darkSurface ${
                alert ? 'border-brand-alert' : 'border-slate-900 dark:border-brand-primary'
              } ${glitch ? 'animate-tooltip-frame' : ''} motion-reduce:!animate-none`}
            />
            {glitch && (
              <>
                <span aria-hidden="true" className="absolute -inset-0.5 bg-brand-primary opacity-0 animate-radio-slice-cyan motion-reduce:hidden" />
                <span aria-hidden="true" className="absolute -inset-0.5 bg-brand-secondary opacity-0 animate-radio-slice-magenta motion-reduce:hidden" />
              </>
            )}
            <span aria-hidden="true" className={`absolute -top-0.5 right-2 h-[3px] w-6 ${accent}`} />
            <span aria-hidden="true" className="absolute -bottom-0.5 left-2 h-[3px] w-6 bg-brand-secondary" />
            <span aria-hidden="true" className={`absolute h-2 w-2 rotate-45 border-slate-900 bg-slate-900 dark:bg-brand-darkSurface ${PIP_CLASSES[side]}`} />

            <span className="relative z-10 flex items-center gap-2 px-2.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white animate-tooltip-text motion-reduce:!animate-none">
              <span>{content}</span>
              {shortcut && (
                <kbd className={`border px-1 text-[10px] font-black leading-4 ${alert ? 'border-brand-alert text-brand-alert' : 'border-white/40 text-brand-primary'}`}>
                  {shortcut}
                </kbd>
              )}
            </span>
          </span>
        </span>
      )}
    </span>
  )
}
