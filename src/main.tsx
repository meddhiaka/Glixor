import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './tailwind.css'
import './index.css'
import { GlixorSite } from './site'

// The marketing page lives at `/`; Storybook (component docs) is mounted under `/ui`.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlixorSite />
  </StrictMode>,
)
