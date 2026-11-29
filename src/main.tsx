// The dev server has no app of its own — Storybook is the UI, so send visitors there.
window.location.replace(import.meta.env.VITE_STORYBOOK_URL ?? `${window.location.protocol}//${window.location.hostname}:6006`)
