// Story collection needs the same installed plugins as the browser preview.
export { setupVue3 } from './setup'

// NOTICE:
// Matches `moeru-ai/airi`'s `stories/setup.server.ts`: clears Node's `globalThis.CSS`
// during story collection so browser-targeted CSS helpers do not misfire in Node.
;(globalThis as { CSS?: unknown }).CSS = undefined
