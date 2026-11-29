import type { InputHTMLAttributes } from 'react'

export interface TableCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Dash instead of a check — "some, but not all". */
  indeterminate?: boolean
}

/** Square HUD checkbox used for row selection. Native input underneath, so keyboard and screen readers just work. */
export function TableCheckbox({ indeterminate = false, checked = false, className = '', ...rest }: TableCheckboxProps) {
  const on = checked || indeterminate
  return (
    <span className={`relative inline-flex h-5 w-5 shrink-0 ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        aria-checked={indeterminate ? 'mixed' : checked}
        className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        {...rest}
      />
      <span
        aria-hidden="true"
        className={`flex h-full w-full items-center justify-center border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary peer-focus-visible:ring-offset-2 peer-disabled:bg-striped dark:peer-focus-visible:ring-offset-brand-dark ${
          on
            ? 'border-brand-primary bg-brand-primary text-slate-950 shadow-glow-primary'
            : 'border-slate-900 bg-white dark:border-white dark:bg-brand-darkInput'
        }`}
      >
        {on && (
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" strokeLinejoin="miter" className="animate-radio-in">
            <path d={indeterminate ? 'M5 12h14' : 'M4 12l5 5L20 6'} />
          </svg>
        )}
      </span>
    </span>
  )
}
