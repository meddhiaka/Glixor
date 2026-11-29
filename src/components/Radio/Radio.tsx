import { forwardRef } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { CyberFx } from '../CyberFx'
import { useRadioContext } from './context'
import type { RadioFx, RadioSize } from './context'

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'value' | 'name' | 'checked' | 'defaultChecked' | 'onChange'> {
  /** Unique value within the group. */
  value: string
  label: ReactNode
  /** Secondary line under the label. */
  description?: ReactNode
  /** Trailing slot (card look only) — e.g. a `[ACTIVATE]` tag. */
  trailing?: ReactNode
}

const MARK_SIZE: Record<RadioSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
}

const CORE_SIZE: Record<RadioSize, string> = {
  sm: 'h-1.5 w-1.5',
  md: 'h-2.5 w-2.5',
  lg: 'h-3 w-3',
}

const LABEL_SIZE: Record<RadioSize, string> = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
}

/** Cyan/magenta slices that flash once over the frame when its option is selected. */
function GlitchLayers({ round }: { round: boolean }) {
  const shape = round ? 'rounded-full' : ''
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-0.5 z-20 bg-brand-primary opacity-0 ${shape} group-data-[fx=in]/radio:animate-radio-slice-cyan motion-reduce:!animate-none`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-0.5 z-20 bg-brand-secondary opacity-0 ${shape} group-data-[fx=in]/radio:animate-radio-slice-magenta motion-reduce:!animate-none`}
      />
    </>
  )
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, label, description, trailing, disabled: ownDisabled, className = '', id, ...rest },
  ref,
) {
  const ctx = useRadioContext()
  const checked = ctx.current === value
  const disabled = ctx.disabled || Boolean(ownDisabled)
  const fx: RadioFx = !ctx.glitch ? undefined : checked && ctx.previous !== undefined ? 'in' : ctx.previous === value ? 'out' : undefined

  const input = (
    <input
      ref={ref}
      id={id}
      type="radio"
      name={ctx.name}
      value={value}
      checked={checked}
      disabled={disabled}
      onChange={() => ctx.select(value)}
      className="peer sr-only"
      {...rest}
    />
  )

  const core = (
    <span
      aria-hidden="true"
      className={[
        'block transition-colors',
        CORE_SIZE[ctx.size],
        ctx.shape === 'round' ? 'rounded-full' : '',
        checked ? 'bg-brand-primary opacity-100 shadow-glow-primary' : 'bg-brand-primary opacity-0',
        'group-data-[fx=in]/radio:animate-radio-in group-data-[fx=out]/radio:animate-radio-out motion-reduce:!animate-none',
      ].join(' ')}
    />
  )

  const markBorder = disabled
    ? 'border-slate-300 bg-striped dark:border-slate-700'
    : ctx.error
      ? 'border-brand-alert'
      : checked
        ? 'border-brand-primary'
        : 'border-slate-900 dark:border-white'

  const text = (
    <span className="min-w-0 font-mono">
      <span
        className={`block ${LABEL_SIZE[ctx.size]} font-black uppercase tracking-wider transition-colors ${
          disabled
            ? 'text-slate-400 dark:text-slate-600'
            : checked && ctx.look === 'card'
              ? 'text-slate-900 dark:text-brand-primary'
              : 'text-slate-900 dark:text-white'
        }`}
      >
        {label}
      </span>
      {description && (
        <span className="mt-0.5 block text-[10px] normal-case tracking-normal text-slate-500 dark:text-slate-400">
          {description}
        </span>
      )}
    </span>
  )

  const wrapperBase = `group/radio relative ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`

  if (ctx.look === 'card') {
    return (
      <label data-fx={fx} className={`${wrapperBase} block`}>
        <CyberFx disabled={disabled} tone={ctx.error ? 'alert' : 'default'} className="flex w-full">
          {input}
          <span
            className={`relative z-10 flex w-full items-center justify-between gap-3 border-2 p-4 transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-brand-dark ${
              disabled
                ? 'border-slate-300 bg-striped dark:border-slate-800'
                : ctx.error
                  ? 'border-brand-alert bg-red-500/10'
                  : checked
                    ? 'border-brand-primary bg-brand-primary/10 shadow-glow-primary'
                    : 'border-slate-900 bg-white dark:border-white dark:bg-brand-darkInput'
            }`}
          >
            <span className="flex items-center gap-3">
              <span className={`relative flex shrink-0 items-center justify-center border-2 ${MARK_SIZE[ctx.size]} ${ctx.shape === 'round' ? 'rounded-full' : ''} ${markBorder}`}>
                {core}
              </span>
              {text}
            </span>
            {trailing && (
              <span className={`font-mono text-[10px] font-bold ${checked ? 'text-brand-primary' : 'text-slate-400'}`}>{trailing}</span>
            )}
            <GlitchLayers round={false} />
          </span>
        </CyberFx>
      </label>
    )
  }

  return (
    <label data-fx={fx} className={`${wrapperBase} inline-flex items-start gap-3`}>
      {input}
      <span
        className={`relative mt-px flex shrink-0 items-center justify-center border-2 bg-transparent transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-brand-dark ${MARK_SIZE[ctx.size]} ${ctx.shape === 'round' ? 'rounded-full' : ''} ${markBorder}`}
      >
        {core}
        <GlitchLayers round={ctx.shape === 'round'} />
      </span>
      {text}
    </label>
  )
})
