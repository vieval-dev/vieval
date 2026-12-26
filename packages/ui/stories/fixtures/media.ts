import sampleWebmUrl from '../../test/projects/showcase/fixtures/clip.webm'
import samplePngUrl from '../../test/projects/showcase/fixtures/image.png'

/** Real base64-encoded ThumbHash (from `LazyImage.test.ts`) for realistic blur-up previews. */
export const SAMPLE_THUMBHASH = '3/cNNIZ0gHB3d3doiIiQOKmfqw=='

/** Bundled PNG image from the showcase eval fixtures (320x200). */
export const SAMPLE_IMAGE_URL = samplePngUrl

/** Bundled WebM media clip with video + 440Hz audio from the showcase eval fixtures. */
export const SAMPLE_VIDEO_URL = sampleWebmUrl

/** Generates a deterministic SVG desktop screenshot data URL for OSWorld / ImageSequence stories. */
export function makeScreenshotDataUrl(step: number, caption: string, accent = '#e87930'): string {
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">`,
    `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#18181b"/><stop offset="100%" stop-color="#27272a"/></linearGradient></defs>`,
    `<rect width="640" height="400" fill="url(#bg)"/>`,
    `<rect x="0" y="0" width="640" height="32" fill="#09090b"/>`,
    `<circle cx="18" cy="16" r="5" fill="#ef4444"/><circle cx="36" cy="16" r="5" fill="#f59e0b"/><circle cx="54" cy="16" r="5" fill="#22c55e"/>`,
    `<text x="80" y="21" fill="#a1a1aa" font-family="monospace" font-size="12">osworld-desktop — step ${step}</text>`,
    `<rect x="32" y="56" width="576" height="304" rx="10" fill="#111113" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>`,
    `<rect x="48" y="76" width="180" height="24" rx="4" fill="${accent}" fill-opacity="0.2"/>`,
    `<text x="58" y="92" fill="${accent}" font-family="monospace" font-size="13" font-weight="600">STEP #${step}</text>`,
    `<text x="48" y="138" fill="#f4f4f5" font-family="sans-serif" font-size="20" font-weight="600">${caption}</text>`,
    `<rect x="48" y="168" width="544" height="16" rx="4" fill="#27272a"/>`,
    `<rect x="48" y="168" width="${Math.min(544, 110 * step)}" height="16" rx="4" fill="${accent}"/>`,
    `<rect x="48" y="206" width="260" height="120" rx="6" fill="#18181b" stroke="#3f3f46"/>`,
    `<text x="64" y="232" fill="#d4d4d8" font-family="monospace" font-size="12">$ agent-action --step ${step}</text>`,
    `<text x="64" y="256" fill="#4ade80" font-family="monospace" font-size="12">status: ok (elapsed ${step * 420}ms)</text>`,
    `<text x="64" y="280" fill="#a1a1aa" font-family="monospace" font-size="12">cursor: (${120 + step * 65}, ${180 + step * 22})</text>`,
    `<rect x="328" y="206" width="264" height="120" rx="6" fill="#18181b" stroke="#3f3f46"/>`,
    `<text x="344" y="232" fill="#a1a1aa" font-family="sans-serif" font-size="12">DOM / Accessibility snapshot</text>`,
    `<rect x="344" y="246" width="210" height="10" rx="3" fill="#3f3f46"/>`,
    `<rect x="344" y="266" width="165" height="10" rx="3" fill="#3f3f46"/>`,
    `<rect x="344" y="286" width="232" height="10" rx="3" fill="${accent}" fill-opacity="0.6"/>`,
    `</svg>`,
  ].join('')
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

/** Deterministic HTML preview data URL for sandboxed iframe rendering in `ArtifactViewer`. */
export const SAMPLE_HTML_DATA_URL = `data:text/html;charset=utf-8,${encodeURIComponent(
  `<!doctype html><html><body style="font-family:system-ui,sans-serif;padding:20px;color:#171717;background:#fafafa">`
  + `<h2 style="margin:0 0 8px">Evaluation Trace Summary</h2>`
  + `<p style="margin:0 0 12px;color:#525252">Rendered inside a sandboxed iframe (scripts and same-origin access disabled).</p>`
  + `<table style="border-collapse:collapse;width:100%;font-size:13px">`
  + `<tr><th style="text-align:left;padding:6px;border-bottom:1px solid #e5e5e5">Check</th><th style="text-align:left;padding:6px;border-bottom:1px solid #e5e5e5">Result</th></tr>`
  + `<tr><td style="padding:6px;border-bottom:1px solid #f0f0f0">File saved to /tmp/report.csv</td><td style="padding:6px;color:#15803d">PASS</td></tr>`
  + `<tr><td style="padding:6px">Row count matches expected (128)</td><td style="padding:6px;color:#15803d">PASS</td></tr>`
  + `</table></body></html>`,
)}`

/** Generates a tiny binary buffer for hex preview in `ArtifactViewer`. */
export const SAMPLE_BINARY_BYTES = new Uint8Array([
  0x89,
  0x50,
  0x4E,
  0x47,
  0x0D,
  0x0A,
  0x1A,
  0x0A,
  0x00,
  0x00,
  0x00,
  0x0D,
  0x49,
  0x48,
  0x44,
  0x52,
  0x00,
  0x00,
  0x01,
  0x40,
  0x00,
  0x00,
  0x00,
  0xC8,
  0x08,
  0x06,
  0x00,
  0x00,
  0x00,
  0x88,
  0x2F,
  0x1C,
  0x76,
  0x69,
  0x65,
  0x76,
  0x61,
  0x6C,
  0x2D,
  0x62,
  0x69,
  0x6E,
  0x61,
  0x72,
  0x79,
  0x2D,
  0x66,
  0x69,
  0x78,
  0x74,
  0x75,
  0x72,
  0x65,
  0x00,
  0x01,
  0x02,
  0x03,
  0x04,
  0x05,
  0x06,
  0x07,
  0x08,
  0x09,
  0x0A,
])

export const SAMPLE_SCREENSHOT_FRAMES = [
  { artifactId: 'frame-1', caption: 'Open LibreOffice Calc spreadsheet', path: 'screenshots/step-01.svg', purpose: 'observe', url: makeScreenshotDataUrl(1, 'Open LibreOffice Calc spreadsheet', '#e87930') },
  { artifactId: 'frame-2', caption: 'Select Q4 revenue column B2:B14', path: 'screenshots/step-02.svg', purpose: 'act', url: makeScreenshotDataUrl(2, 'Select Q4 revenue column B2:B14', '#3b82f6') },
  { artifactId: 'frame-3', caption: 'Insert SUM formula and format currency', path: 'screenshots/step-03.svg', purpose: 'act', url: makeScreenshotDataUrl(3, 'Insert SUM formula and format currency', '#10b981') },
  { artifactId: 'frame-4', caption: 'Export report.csv and verify checksum', path: 'screenshots/step-04.svg', purpose: 'verify', url: makeScreenshotDataUrl(4, 'Export report.csv and verify checksum', '#22c55e') },
] as const
