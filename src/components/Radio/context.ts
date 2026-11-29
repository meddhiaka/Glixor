import { createContext, useContext } from 'react'

export type RadioSize = 'sm' | 'md' | 'lg'
export type RadioLook = 'dot' | 'card'
export type RadioShape = 'square' | 'round'
export type RadioFx = 'in' | 'out' | undefined

export interface RadioContextValue {
  name: string
  current: string | undefined
  previous: string | undefined
  select: (value: string) => void
  size: RadioSize
  look: RadioLook
  shape: RadioShape
  glitch: boolean
  disabled: boolean
  error: boolean
}

export const RadioContext = createContext<RadioContextValue | null>(null)

export function useRadioContext(): RadioContextValue {
  const ctx = useContext(RadioContext)
  if (!ctx) throw new Error('<Radio> must be rendered inside a <RadioGroup>')
  return ctx
}
