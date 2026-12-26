import type { CrossWorkspaceGroup } from '../../client/src/composables/useCatalog'
import type {
  ComparisonCell,
  ComparisonResponse,
  MatrixCell,
  MatrixResponse,
} from '../../src/shared/contract'

import { columnIntervals, compareAxes, pairedDeltas } from '../../client/src/comparison'
import { buildGrid, chooseLayout, matrixAxes } from '../../client/src/matrixGrid'
import { makeCaseScoring, makeHeadline, STORY_RUN_LIST, STORY_SCORE_DEFINITIONS } from './runs'
import { STORY_METRIC_DEFINITIONS } from './scores'

const MODELS = [
  { id: 'col-gpt-5.5', label: 'gpt-5.5', latencyBase: 14_500, scoreBias: 0.82, tokensBase: 4_800 },
  { id: 'col-claude-4.5', label: 'claude-4.5-sonnet', latencyBase: 16_200, scoreBias: 0.86, tokensBase: 5_200 },
  { id: 'col-gemini-3', label: 'gemini-3-pro', latencyBase: 11_800, scoreBias: 0.79, tokensBase: 3_900 },
  { id: 'col-llama-4', label: 'llama-4-maverick', latencyBase: 8_600, scoreBias: 0.64, tokensBase: 3_100 },
] as const

const CASE_NAMES = [
  'chrome/download-invoice-pdf',
  'chrome/sort-bookmarks-by-date',
  'chrome/clear-site-cookies',
  'chrome/export-network-har',
  'vscode/format-settings-json',
  'vscode/install-eslint-extension',
  'vscode/interactive-git-rebase',
  'vscode/configure-launch-json',
  'calc/sum-q4-revenue',
  'calc/build-region-pivot',
  'calc/export-utf8-csv',
  'calc/apply-conditional-format',
  'writer/update-table-of-contents',
  'writer/run-mail-merge',
  'writer/accept-tracked-changes',
  'gimp/resize-and-crop-banner',
] as const

function buildComparisonResponse(): ComparisonResponse {
  const rows = CASE_NAMES.map((caseName, idx) => {
    const cells: Record<string, ComparisonCell> = {}
    const scores: number[] = []
    for (const [mIdx, model] of MODELS.entries()) {
      const wave = ((idx * 7 + mIdx * 3) % 11) / 11
      const passed = wave < model.scoreBias
      const exact = passed ? (wave < model.scoreBias - 0.15 ? 1 : 0.75) : 0
      const judge = passed ? Math.min(1, exact + 0.08) : 0.32 + (wave * 0.25)
      const durationMs = Math.round(model.latencyBase * (0.65 + ((idx + mIdx) % 5) * 0.18))
      const tokens = Math.round(model.tokensBase * (0.7 + ((idx * 2 + mIdx) % 4) * 0.22))
      const steps = 4 + ((idx + mIdx) % 9)
      scores.push(exact)
      cells[model.id] = {
        counted: { exact, judge_quality: Number(judge.toFixed(2)) },
        durationMs,
        metrics: {
          cost_usd: Number((tokens * 0.000014).toFixed(4)),
          latency_ms: durationMs,
          steps,
          tokens_total: tokens,
        },
        roundCount: passed ? 1 : 2,
        scores: { unscored: {}, values: { exact, judge_quality: Number(judge.toFixed(2)) } },
        state: passed ? 'passed' : 'failed',
      }
    }
    const changed = new Set(scores).size > 1
    return { caseName, cells, changed }
  })

  return {
    columns: MODELS.map((model, idx) => ({
      id: model.id,
      label: model.label,
      runs: [
        {
          attemptId: `attempt-2026-12-26T1${idx}-00-00Z`,
          counts: { errored: 0, failed: Math.round(16 * (1 - model.scoreBias)), passed: Math.round(16 * model.scoreBias), requeued: 0, running: 0, skipped: 0, timeout: 0, total: 16 },
          durationMs: model.latencyBase * 16,
          experimentId: `matrix-run-model-${model.label}`,
          headline: makeHeadline(model.scoreBias, 16, 16, 0),
          project: 'osworld',
          runKey: `run-${model.id}`,
          startedAt: `2026-12-26T1${idx}:00:00.000Z`,
          state: idx === 0 ? 'running' : 'ended',
          workspaceId: 'main-eval',
        },
      ],
      scoreGraders: {
        exact: [{ id: 'verifier:exact', kind: 'rule', version: '2.1.0' }],
      },
    })),
    metricDefinitions: STORY_METRIC_DEFINITIONS,
    primary: 'exact',
    rows,
    scoreDefinitions: STORY_SCORE_DEFINITIONS,
    summary: {
      changed: rows.filter(r => r.changed).length,
      rows: rows.length,
    },
    view: 'experiments',
  }
}

export const STORY_COMPARISON_RESPONSE: ComparisonResponse = buildComparisonResponse()
export const STORY_COMPARE_AXES = compareAxes(STORY_COMPARISON_RESPONSE)
export const STORY_COMPARE_INTERVALS = new Map(
  STORY_COMPARE_AXES.map(axis => [axis.name, columnIntervals(STORY_COMPARISON_RESPONSE, axis)]),
)
export const STORY_COMPARE_DELTAS = new Map(
  STORY_COMPARE_AXES.map(axis => [
    axis.name,
    new Map(pairedDeltas(STORY_COMPARISON_RESPONSE, axis, 'col-gpt-5.5').map(delta => [delta.columnId, delta])),
  ]),
)

export const STORY_CROSS_WORKSPACE_GROUP: CrossWorkspaceGroup = {
  experimentId: 'matrix-run-model-gpt-5.5-repeat-1--repeat-3',
  runs: [STORY_RUN_LIST[4]!, STORY_RUN_LIST[5]!, STORY_RUN_LIST[1]!],
}

function buildMatrixResponse(): MatrixResponse {
  const models = ['gpt-5.5', 'claude-4.5-sonnet', 'gemini-3-pro']
  const prompts = ['default', 'cot', 'minimal']
  const repeats = ['1', '2']
  const baseScores: Record<string, number> = {
    'claude-4.5-sonnet:cot': 0.88,
    'claude-4.5-sonnet:default': 0.84,
    'claude-4.5-sonnet:minimal': 0.76,
    'gemini-3-pro:cot': 0.81,
    'gemini-3-pro:default': 0.77,
    'gemini-3-pro:minimal': 0.69,
    'gpt-5.5:cot': 0.85,
    'gpt-5.5:default': 0.80,
    'gpt-5.5:minimal': 0.72,
  }

  const cells: MatrixCell[] = []
  for (const model of models) {
    for (const prompt of prompts) {
      for (const repeat of repeats) {
        const mean = Math.min(0.98, Math.max(0.45, (baseScores[`${model}:${prompt}`] ?? 0.75) + (repeat === '2' ? 0.02 : -0.01)))
        const isPartial = model === 'gemini-3-pro' && prompt === 'minimal' && repeat === '2'
        const isRunning = model === 'gpt-5.5' && prompt === 'cot' && repeat === '2'
        const total = isPartial ? 10 : isRunning ? 14 : 20
        const passed = Math.round(total * mean)
        const failed = total - passed
        const caseScores = Array.from({ length: total }, (_, i) => (i < passed ? 1 : 0))
        const runKey = `run-${model}-${prompt}-r${repeat}`

        cells.push({
          caseCount: 20,
          entryId: 'evals/osworld/desktop.eval.ts',
          eval: { prompt },
          evalRowId: `prompt=${prompt}`,
          history: [
            { attemptId: 'attempt-2026-12-24', completion: 1, counts: { errored: 0, failed: Math.min(20, failed + 2), passed: Math.max(0, passed - 2), requeued: 0, running: 0, skipped: 0, timeout: 0, total: 20 }, coverage: 'full', runKey: `${runKey}-old`, score: Math.max(0.3, mean - 0.06), startedAt: '2026-12-24T10:00:00.000Z', state: 'ended' },
            { attemptId: 'attempt-2026-12-25', completion: 1, counts: { errored: 0, failed: Math.min(20, failed + 1), passed: Math.max(0, passed - 1), requeued: 0, running: 0, skipped: 0, timeout: 0, total: 20 }, coverage: 'full', runKey: `${runKey}-mid`, score: Math.max(0.35, mean - 0.03), startedAt: '2026-12-25T10:00:00.000Z', state: 'ended' },
            { attemptId: 'attempt-2026-12-26', completion: 1, counts: { errored: 0, failed, passed, requeued: 0, running: isRunning ? 2 : 0, skipped: 0, timeout: 0, total }, coverage: isPartial || isRunning ? 'partial' : 'full', runKey, score: mean, startedAt: '2026-12-26T14:00:00.000Z', state: isRunning ? 'running' : 'ended' },
          ],
          latest: {
            attemptId: 'attempt-2026-12-26',
            caseScores,
            caseTotal: 20,
            counts: { errored: 0, failed, passed, requeued: 0, running: isRunning ? 2 : 0, skipped: 0, timeout: 0, total },
            coverage: isPartial || isRunning ? 'partial' : 'full',
            experimentId: `matrix-run-model-${model}`,
            runKey,
            scoring: makeCaseScoring(mean, passed, total, 0),
            startedAt: '2026-12-26T14:00:00.000Z',
            state: isRunning ? 'running' : failed === 0 ? 'passed' : 'failed',
            taskId: `evals/osworld/desktop.eval.ts::${model}::run=model=${model},repeat=${repeat}::eval=prompt=${prompt}`,
          },
          run: { model, repeat },
          runRowId: `model=${model},repeat=${repeat}`,
          superseded: false,
        })
      }
    }
  }

  return {
    axes: [
      { kind: 'run', name: 'model', values: models },
      { kind: 'run', name: 'repeat', values: repeats },
      { kind: 'eval', name: 'prompt', values: prompts },
    ],
    cells,
    runCount: 6,
    scoreDefinitions: STORY_SCORE_DEFINITIONS,
  }
}

export const STORY_MATRIX_RESPONSE: MatrixResponse = buildMatrixResponse()
export const STORY_MATRIX_AXES = matrixAxes(STORY_MATRIX_RESPONSE.cells, STORY_MATRIX_RESPONSE).varying
export const STORY_MATRIX_LAYOUT = chooseLayout(STORY_MATRIX_AXES, ['run.repeat'], { available: 960, cellWidth: 112, textWidth: text => text.length * 7.5 }).layout
export const STORY_MATRIX_GRID = buildGrid(STORY_MATRIX_RESPONSE.cells, STORY_MATRIX_AXES, STORY_MATRIX_LAYOUT)
