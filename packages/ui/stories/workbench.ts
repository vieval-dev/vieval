import './styles/workbench.css'

// NOTICE:
// Histoire defaults to a fixed viewport even for stories with intrinsic content.
// The workbench has no project setting for this choice in 1.0.0-beta.7.
// Matches `moeru-ai/airi`'s `packages/stage-ui/stories/workbench.ts`.
// Removal condition: when Histoire supports autoFitContent in the project config.
const canvasKey = '_histoire-ui-canvas'
try {
  if (localStorage.getItem(canvasKey) === null)
    localStorage.setItem(canvasKey, JSON.stringify({ autoFitContent: true }))
}
catch {
  // Browsers that block storage keep Histoire's default viewport.
}
