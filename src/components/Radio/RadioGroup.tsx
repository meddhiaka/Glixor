import { useId, useState } from 'react'
import type { ReactNode } from 'react'

import { RadioContext } from './context'
import type { RadioLook, RadioShape, RadioSize } from './context'

export interface RadioGroupProps {
  /** Group heading, also used as the accessible name. */
  label?: ReactNode
  /** Controlled value. */
  value?: string
  /** Initial value when uncontrolled. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Native `name` shared by every radio — generated when omitted. */
  name?: string
  size?: RadioSize
  /** `dot` is a compact marker + label; `card` is a full-width HUD row wrapped in the glitch engine. */
  look?: RadioLook
  shape?: RadioShape
  /** Plays a one-shot glitch on the newly selected option and a glitch-out on the previous one. */
  glitch?: boolean
  disabled?: boolean
  /** Presence puts the group in its error state and shows this message below it. */
  error?: string
  /** Helper text shown below the group when there's no error. */
  hint?: string
  /** Shows a "// REQUIRED" marker next to the label. */
  required?: boolean
  orientation?: 'vertical' | 'horizontal'
  className?: string
  children: ReactNode
}

export function RadioGroup({
  label,
  value,
  defaultValue,
  onValueChange,
  name,
  size = 'md',
  look = 'dot',
  shape = 'square',
  glitch = true,
  disabled = false,
  error,
  hint,
  required = false,
  orientation = 'vertical',
  className = '',
  children,
}: RadioGroupProps) {
  const generatedName = useId()
  const labelId = useId()
  const [inner, setInner] = useState(defaultValue)
  const current = value !== undefined ? value : inner

  // Remember what was selected before the latest change (user or controlled) so it can play the glitch-out.
  const [seen, setSeen] = useState(current)
  const [previous, setPrevious] = useState<string | undefined>(undefined)
  if (seen !== current) {
    setPrevious(seen)
    setSeen(current)
  }

  const select = (next: string) => {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  return (
    <RadioContext.Provider
      value={{
        name: name ?? generatedName,
        current,
        previous,
        select,
        size,
        look,
        shape,
        glitch,
        disabled,
        error: Boolean(error),
      }}
    >
      <div
        role="radiogroup"
        aria-labelledby={label ? labelId : undefined}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        className={className}
      >
        {label && (
          <div
            id={labelId}
            className="mb-3 flex items-center justify-between text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white"
          >
            <span>{label}</span>
            {required && <span className="font-mono text-[9px] font-bold text-brand-alert">// REQUIRED</span>}
          </div>
        )}

        <div className={orientation === 'horizontal' ? 'flex flex-wrap gap-x-6 gap-y-3' : 'flex flex-col gap-3'}>
          {children}
        </div>

        {error ? (
          <p className="mt-2 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-brand-alert">
            <span className="bg-brand-alert px-1 text-[9px] text-white">ERR</span>
            <span>{error}</span>
          </p>
        ) : hint ? (
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{hint}</p>
        ) : null}
      </div>
    </RadioContext.Provider>
  )
}
