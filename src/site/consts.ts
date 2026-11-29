/** Main accent — the red of the Glixor logo (measured from public/logo.png: the artwork averages #d90510). */
export const ACCENT = '#d90510'
/** Secondary accent — the blue chromatic fringe of the logo's glitch effect. */
export const FRINGE_BLUE = '#3e9aca'
/** The pink fringe of the same glitch. */
export const FRINGE_PINK = '#e836b0'

/** Spread onto any link that leaves the page: it opens in a new tab and cannot touch this one. */
export const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' } as const

export const REPO_URL = 'https://github.com/meddhiaka/Glixor'
export const CREATOR_URL = 'https://www.linkedin.com/in/meddhiaka/'
/** The creator's LinkedIn handle, shown as the link text so it reads as a person's profile. */
export const CREATOR_HANDLE = 'meddhiaka'
export const CONTACT_EMAIL = 'mohameddhiakb@gmail.com'
/** Storybook is mounted under /ui (static build in dist/ui; redirected to the dev server while developing). */
export const STORYBOOK_URL = '/ui/?path=/docs/foundations-colors--docs'
export const storyDocs = (slug: string) => `/ui/?path=/docs/components-${slug}--docs`

export const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export const PATHS = {
  arrow: 'M9 6l6 6-6 6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  chevronDown: 'M6 9l6 6 6-6',
  wand: 'M5 19L15 9M14 4l1.5 2.5L18 8l-2.5 1.5L14 12l-1.5-2.5L10 8l2.5-1.5zM19 14l.8 1.2L21 16l-1.2.8L19 18l-.8-1.2L17 16l1.2-.8z',
  bolt: 'M13 3L5 13h6l-1 8 8-10h-6z',
  sync: 'M7 17a4 4 0 010-8 5 5 0 019.6-1A4.5 4.5 0 0117 17M12 11v6m0 0l-2-2m2 2l2-2',
  chart: 'M5 20V12M10 20V6M15 20v-9M20 20V9',
  branch: 'M6 4v10a3 3 0 003 3h6M6 4a2 2 0 100 .01M18 17a2 2 0 100 .01M6 9h6a3 3 0 013 3v2',
  phone: 'M8 3h8a2 2 0 012 2v14a2 2 0 01-2 2H8a2 2 0 01-2-2V5a2 2 0 012-2zM11 18h2',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16.5 16.5L21 21',
  bell: 'M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20a2 2 0 004 0',
  dots: 'M12 6v.01M12 12v.01M12 18v.01',
  github: 'M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 00-1.300-3.200 4.200 4.200 0 00-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 00-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 00-.1 3.200A4.600 4.600 0 004 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21',
  link: 'M10 14a4 4 0 005.700 0l3-3a4 4 0 00-5.700-5.700l-1 1M14 10a4 4 0 00-5.700 0l-3 3a4 4 0 005.700 5.700l1-1',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  code: 'M9 8l-4 4 4 4M15 8l4 4-4 4M13 6l-2 12',
  palette: 'M12 3a9 9 0 100 18c1.200 0 1.800-.8 1.500-1.800-.4-1.200.3-2.200 1.500-2.200H17a4 4 0 004-4c0-5-4-10-9-10zM7.500 11a1 1 0 100 .01M10 7.500a1 1 0 100 .01M15 7.500a1 1 0 100 .01',
}
/** Deep link to a story's canvas (first story of a component). */
export const storyCanvas = (id: string) => `/ui/?path=/story/${id}`

/** Logos in public/assets, with intrinsic sizes so images reserve their space (no layout shift). */
export const LOGOS = {
  /** The tile of InBug-White.png without the registered mark: a white square with a transparent "in", so it needs a LinkedIn-blue background behind it. */
  linkedin: { src: '/assets/linkedin-bug.png', alt: 'LinkedIn', width: 778, height: 778 },
  github: { src: '/assets/GitHub_Invertocat_Black.png', alt: 'GitHub', width: 294, height: 288 },
  npm: { src: '/assets/Npm_idTOrUuxMp_0.png', alt: 'npm', width: 820, height: 319 },
  react: { src: '/assets/React_Logo_1.png', alt: 'React', width: 800, height: 720 },
  storybook: { src: '/assets/Storybook_iduDCZNNAs_1.png', alt: 'Storybook', width: 800, height: 160 },
  /** The pink book icon on its own (cropped from the Storybook logo) — for buttons, where the dark wordmark would not read. */
  storybookMark: { src: '/assets/storybook-mark.png', alt: 'Storybook', width: 128, height: 128 },
} as const
