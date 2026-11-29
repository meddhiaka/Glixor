import { useId } from 'react'
import type { HTMLAttributes, ReactNode } from 'react'

export type ProgressSize = 'sm' | 'md' | 'lg'
export type ProgressTone = 'primary' | 'secondary' | 'success' | 'warning' | 'alert'
export type ProgressVariant = 'bar' | 'segmented'

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Current value, 0–`max`. Ignored when `indeterminate`. */
  value?: number
  max?: number
  /** Unknown duration — a glitching block sweeps the track instead of filling it. */
  indeterminate?: boolean
  label?: ReactNode
  /** Shows the `42%` readout next to the label. */
  showValue?: boolean
  size?: ProgressSize
  tone?: ProgressTone
  /** `segmented` renders the fill as stepped 8-bit cells. */
  variant?: ProgressVariant
  /** Glitch treatment: jittering chromatic head, laser sweep, and a one-shot tear on completion. */
  glitch?: boolean
}

const SIZE_CLASSES: Record<ProgressSize, string> = {
  sm: 'h-2',
  md: 'h-3.5',
  lg: 'h-5',
}

const FILL_CLASSES: Record<ProgressTone, string> = {
  primary: 'bg-brand-primary',
  secondary: 'bg-brand-secondary',
  success: 'bg-brand-success',
  warning: 'bg-brand-warning',
  alert: 'bg-brand-alert',
}

const GLOW_CLASSES: Record<ProgressTone, string> = {
  primary: 'shadow-glow-primary',
  secondary: 'shadow-glow-secondary',
  success: 'shadow-[0_0_15px_theme(colors.brand.success/0.4)]',
  warning: 'shadow-[0_0_15px_theme(colors.brand.warning/0.4)]',
  alert: 'shadow-glow-alert',
}

const SEGMENT_MASK = '[mask-image:repeating-linear-gradient(90deg,#000_0_8px,transparent_8px_11px)]'

export function Progress({
  value = 0,
  max = 100,
  indeterminate = false,
  label,
  showValue = false,
  size = 'md',
  tone = 'primary',
  variant = 'bar',
  glitch = true,
  className = '',
  ...rest
}: ProgressProps) {
  const labelId = useId()
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const complete = !indeterminate && pct >= 100
  const running = glitch && !complete
  const segmented = variant === 'segmented'

  const trackClasses = [
    'relative w-full overflow-hidden border-2 border-slate-900 bg-white dark:border-white dark:bg-brand-darkInput',
    SIZE_CLASSES[size],
    complete && glitch ? 'animate-progress-done motion-reduce:!animate-none' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const fillBase = [FILL_CLASSES[tone], segmented ? SEGMENT_MASK : '', GLOW_CLASSES[tone]].filter(Boolean).join(' ')

  return (
    <div className={className} {...rest}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-3 font-mono text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
          <span id={labelId}>{label}</span>
          {showValue && !indeterminate && (
            <span className={complete ? 'text-brand-success' : 'text-slate-500 dark:text-slate-400'}>{Math.round(pct)}%</span>
          )}
        </div>
      )}

      <div
        role="progressbar"
        aria-labelledby={label ? labelId : undefined}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : Math.min(max, Math.max(0, value))}
        aria-busy={indeterminate || undefined}
        className={trackClasses}
      >
        {indeterminate ? (
          <div
            className={`absolute inset-y-0 left-0 w-1/3 ${fillBase} ${glitch ? 'animate-progress-indeterminate' : 'animate-progress-indeterminate-slow'} motion-reduce:!animate-none`}
          />
        ) : (
          <div
            className={`absolute inset-y-0 left-0 overflow-hidden transition-[width] duration-300 ease-linear ${fillBase}`}
            style={{ width: `${pct}%` }}
          >
            {running && pct > 0 && (
              <>
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-progress-sweep motion-reduce:hidden" />
                <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1.5 bg-brand-primary mix-blend-screen animate-glitch-jitter" />
                <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1.5 bg-brand-secondary mix-blend-screen animate-glitch-jitter [animation-direction:reverse]" />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
