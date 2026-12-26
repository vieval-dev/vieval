import type {
  CaseDetail,
  ComparisonResponse,
  ExternalLogsResponse,
  FileTreeResponse,
  ImagePreview,
  JsonlPage,
  LogsResponse,
  MatrixResponse,
  MetricsResponse,
  OtelLogsResponse,
  OtelMetricsResponse,
  OtelTracesResponse,
  ProgressResponse,
  RunListItem,
  RunSnapshot,
  ScoresResponse,
  ScreenshotTimeline,
  TimelineResponse,
} from '../../src/shared/contract'

import { ApiError } from '../../client/src/apiError'
import {
  makeStoryJsonlPage,
  STORY_ARTIFACTS,
  STORY_EVIDENCE_LINKS,
  STORY_EVIDENCE_TREE,
  STORY_EXTERNAL_LOGS,
  STORY_LOGS,
  STORY_OTEL_LOGS,
  STORY_OTEL_METRICS,
  STORY_OTEL_TRACES,
  STORY_SCREENSHOT_TIMELINE,
  STORY_TEXT_FILES,
} from './artifacts'
import { STORY_COMPARISON_RESPONSE, STORY_MATRIX_RESPONSE } from './compare'
import {
  SAMPLE_BINARY_BYTES,
  SAMPLE_HTML_DATA_URL,
  SAMPLE_IMAGE_URL,
  SAMPLE_SCREENSHOT_FRAMES,
  SAMPLE_THUMBHASH,
  SAMPLE_VIDEO_URL,
} from './media'
import {
  STORY_CASES,
  STORY_INFERENCE_EVENTS,
  STORY_PROGRESS_RESPONSE,
  STORY_RUN_LIST,
  STORY_RUN_SNAPSHOT_ENDED,
  STORY_RUN_SNAPSHOT_LIVE,
  STORY_SCORE_DEFINITIONS,
  STORY_TIMELINE,
} from './runs'
import { STORY_METRIC_DEFINITIONS, STORY_METRICS_RESPONSE, STORY_SCORES_RESPONSE } from './scores'

export { ApiError } from '../../client/src/apiError'

/** Disables background polling timers in `useCatalog` during static Histoire previews. */
export const isPublishedReport = true

/** Ids of one case inside a run, matching `client/src/api.ts`. */
export interface CaseRef { caseId: string, taskId: string }

/** Location of one previewable artifact or evidence file, matching `client/src/api.ts`. */
export interface FileLocation {
  linkId?: string
  path: string
  runKey: string
}

const pendingForever = new Promise<never>(() => {})

function checkScenario(key: string): Promise<never> | undefined {
  if (key === 'story-loading')
    return pendingForever
  if (key === 'story-error')
    return Promise.reject(new ApiError(0, 'Cannot reach the viewer server. Simulated offline state for Histoire.'))
  return undefined
}

/**
 * In-memory fixture implementation of the viewer API used exclusively by Histoire
 * (resolved via the `vieval:histoire-mock-api` Vite plugin in `histoire.config.ts`).
 */
export const api = {
  case: async (runKey: string, ref: CaseRef): Promise<CaseDetail> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    const found = STORY_CASES.find(item => item.caseId === ref.caseId) ?? STORY_CASES[0]!
    return {
      ...found,
      artifacts: STORY_ARTIFACTS,
      evidence: STORY_EVIDENCE_LINKS,
      inference: STORY_INFERENCE_EVENTS,
      input: { instruction: 'Sum Q4 revenue in column B and export UTF-8 CSV.', spreadsheet: 'q4-revenue.ods' },
      metricDefinitions: STORY_METRIC_DEFINITIONS,
      metrics: STORY_METRICS_RESPONSE.numeric.flatMap(series => series.points.filter(p => p.caseId === found.caseId)),
      output: { csvPath: '/tmp/report.csv', total: 148_290.5 },
      scoreDefinitions: STORY_SCORE_DEFINITIONS,
      scoreRecords: [
        {
          record: {
            grader: STORY_SCORE_DEFINITIONS[0]!.grader,
            name: 'exact',
            rationale: 'Exported CSV checksum and summed Q4 total matched ground truth exactly.',
            value: 1,
          },
          roundIndex: 0,
          seq: 52,
        },
      ],
      taskDisplayName: 'office · model=gpt-5.5 · repeat=1',
    }
  },
  compare: async (_view: 'attempts' | 'experiments' | 'runs', query: Record<string, string | undefined>): Promise<ComparisonResponse> => {
    const scenario = checkScenario(query.workspace ?? query.runs ?? '')
    if (scenario)
      return scenario
    return STORY_COMPARISON_RESPONSE
  },
  evidenceTimeline: async (runKey: string, _linkId: string): Promise<ScreenshotTimeline> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    return STORY_SCREENSHOT_TIMELINE
  },
  evidenceTree: async (runKey: string, _linkId: string): Promise<FileTreeResponse> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    return STORY_EVIDENCE_TREE
  },
  externalLogs: async (runKey: string, _ref: CaseRef, offset: number, limit: number): Promise<ExternalLogsResponse> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    const slice = STORY_EXTERNAL_LOGS.lines.slice(offset, offset + limit)
    return {
      ...STORY_EXTERNAL_LOGS,
      lines: slice,
      nextOffset: offset + slice.length < STORY_EXTERNAL_LOGS.total ? offset + slice.length : null,
    }
  },
  logs: async (runKey: string, query: Partial<CaseRef> & { limit: number, offset: number, stream?: string }): Promise<LogsResponse> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    const filtered = STORY_LOGS.lines.filter(line => !query.stream || line.stream === query.stream)
    const slice = filtered.slice(query.offset, query.offset + query.limit)
    return {
      lines: slice,
      nextOffset: query.offset + slice.length < filtered.length ? query.offset + slice.length : null,
      total: filtered.length,
    }
  },
  matrix: async (scope: { experiment?: string, project?: string, workspace?: string }): Promise<MatrixResponse> => {
    const scenario = checkScenario(scope.workspace ?? scope.project ?? '')
    if (scenario)
      return scenario
    if (scope.workspace === 'story-empty' || scope.project === 'story-empty')
      return { axes: [], cells: [], runCount: 0, scoreDefinitions: [] }
    return STORY_MATRIX_RESPONSE
  },
  metrics: async (runKey: string, _ref: Partial<CaseRef> = {}): Promise<MetricsResponse> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    if (runKey === 'story-empty')
      return { definitions: [], inference: { failed: 0, requests: 0, responses: 0, totals: {} }, nonNumeric: [], numeric: [], scoreDefinitions: [], scores: [] }
    return STORY_METRICS_RESPONSE
  },
  otelLogs: async (runKey: string): Promise<OtelLogsResponse> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    return STORY_OTEL_LOGS
  },
  otelMetrics: async (runKey: string): Promise<OtelMetricsResponse> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    return STORY_OTEL_METRICS
  },
  otelRaw: async (runKey: string, signal: 'logs' | 'metrics' | 'traces'): Promise<unknown> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    if (signal === 'logs')
      return { resourceLogs: [{ scopeLogs: [{ logRecords: STORY_OTEL_LOGS.records }] }] }
    if (signal === 'metrics')
      return { resourceMetrics: [{ scopeMetrics: [{ metrics: STORY_OTEL_METRICS.metrics }] }] }
    return { resourceSpans: [{ scopeSpans: [{ spans: STORY_OTEL_TRACES.spans }] }] }
  },
  otelTraces: async (runKey: string): Promise<OtelTracesResponse> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    return STORY_OTEL_TRACES
  },
  progress: async (runKey: string): Promise<ProgressResponse> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    return { ...STORY_PROGRESS_RESPONSE, runKey }
  },
  run: async (runKey: string): Promise<RunListItem> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    return STORY_RUN_LIST.find(item => item.runKey === runKey) ?? STORY_RUN_LIST[0]!
  },
  runs: async (): Promise<RunListItem[]> => STORY_RUN_LIST,
  scores: async (runKey: string): Promise<ScoresResponse> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    return STORY_SCORES_RESPONSE
  },
  snapshot: async (runKey: string): Promise<RunSnapshot> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    return runKey === 'run-live-7f3a' ? STORY_RUN_SNAPSHOT_LIVE : STORY_RUN_SNAPSHOT_ENDED
  },
  timeline: async (runKey: string, _ref: Partial<CaseRef>): Promise<TimelineResponse> => {
    const scenario = checkScenario(runKey)
    if (scenario)
      return scenario
    return STORY_TIMELINE
  },
}

export async function imagePreview(location: FileLocation): Promise<ImagePreview> {
  const scenario = checkScenario(location.runKey)
  if (scenario)
    return scenario
  if (location.path.includes('no-preview'))
    throw new ApiError(415, 'Image preview unavailable for this fixture.')
  if (location.path.endsWith('.svg'))
    return { height: 400, thumbhash: SAMPLE_THUMBHASH, width: 640 }
  return { height: 200, thumbhash: SAMPLE_THUMBHASH, width: 320 }
}

export async function jsonlPage(location: FileLocation, offset: number, limit: number): Promise<JsonlPage> {
  const scenario = checkScenario(location.runKey)
  if (scenario)
    return scenario
  return makeStoryJsonlPage(offset, limit)
}

export function openRunStream(_runKey: string, _after: number): EventSource {
  throw new ApiError(501, 'SSE streams are disabled in static Histoire stories.')
}

export function rawUrl(location: FileLocation, _download = false): string {
  const frame = SAMPLE_SCREENSHOT_FRAMES.find(item => item.path === location.path)
  if (frame)
    return frame.url
  if (location.path.endsWith('.png') || location.path.endsWith('.webp') || location.path.endsWith('.jpg'))
    return SAMPLE_IMAGE_URL
  if (location.path.endsWith('.webm') || location.path.endsWith('.mp4') || location.path.endsWith('.wav'))
    return SAMPLE_VIDEO_URL
  if (location.path.endsWith('.html'))
    return SAMPLE_HTML_DATA_URL
  if (location.path.endsWith('.bin')) {
    const binary = Array.from(SAMPLE_BINARY_BYTES, byte => String.fromCharCode(byte)).join('')
    return `data:application/octet-stream;base64,${btoa(binary)}`
  }
  const text = STORY_TEXT_FILES[location.path] ?? `Mock file contents for ${location.path}\n`
  return `data:text/plain;charset=utf-8,${encodeURIComponent(text)}`
}

export async function readText(location: FileLocation, maxBytes: number): Promise<{ text: string, total: number, truncated: boolean }> {
  const scenario = checkScenario(location.runKey)
  if (scenario)
    return scenario
  if (location.path.includes('empty'))
    return { text: '', total: 0, truncated: false }
  if (location.path.includes('invalid-json'))
    return { text: '{ "broken": true, ', total: 18, truncated: false }
  const full = STORY_TEXT_FILES[location.path] ?? `Mock text content for ${location.path}\nLine 2: status=ok\n`
  const truncated = full.length > maxBytes
  return {
    text: truncated ? full.slice(0, maxBytes) : full,
    total: full.length,
    truncated,
  }
}
