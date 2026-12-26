import type {
  CaseCounts,
  CaseDetail,
  CaseNode,
  CaseScoring,
  HeadlineResult,
  ProgressResponse,
  RunListItem,
  RunProgress,
  RunSnapshot,
  ScoreDefinition,
  ScoreSummary,
  TaskNode,
  TimelineResponse,
} from '../../src/shared/contract'

/** Deterministic reference timestamp so stories render stable relative and formatted times. */
export const STORY_NOW_ISO = '2026-12-26T16:30:00.000Z'
export const STORY_NOW_MS = Date.parse(STORY_NOW_ISO)

export const STORY_SCORE_DEFINITIONS: ScoreDefinition[] = [
  {
    description: {
      'en': 'Exact match against ground-truth verifier after task completion.',
      'zh-Hans': '任务完成后与基准验证器进行精确比对得到的分数。',
    },
    grader: { id: 'verifier:exact', kind: 'rule', version: '2.1.0' },
    label: { 'en': 'Exact', 'zh-Hans': '精确匹配' },
    name: 'exact',
    primary: true,
    rank: 1,
  },
  {
    description: {
      'en': 'Rubric-graded reasoning and trajectory cleanliness scored by an LLM judge.',
      'zh-Hans': '由 LLM 评委按评分细则评估的推理与轨迹质量。',
    },
    grader: { id: 'judge:gpt-5.5', kind: 'model', model: 'gpt-5.5', version: '2026-11' },
    label: { 'en': 'Judge Quality', 'zh-Hans': '评委质量分' },
    name: 'judge_quality',
    rank: 2,
  },
  {
    description: {
      'en': 'Share of tool calls that advanced task state without redundant retries.',
      'zh-Hans': '有效推进任务状态、无冗余重试的工具调用占比。',
    },
    grader: { id: 'heuristic:efficiency', kind: 'rule', version: '1.0.0' },
    label: { 'en': 'Tool Efficiency', 'zh-Hans': '工具效率' },
    name: 'tool_efficiency',
    rank: 3,
  },
]

export function makeCaseScoring(
  exactMean: null | number,
  passed: number,
  total: number,
  errored = 0,
  judgeMean = exactMean == null ? null : Math.min(1, exactMean + 0.06),
): CaseScoring {
  const scored = Math.max(0, total - errored)
  const completionMean = total === 0 ? null : scored / total
  const unscored: Record<string, number> = errored > 0 ? { errored } : {}
  return {
    completion: makeScoreSummary('completion', completionMean, scored, total, unscored),
    passed: makeScoreSummary('passed', scored === 0 ? null : passed / scored, scored, total, unscored),
    primary: 'exact',
    scores: [
      makeScoreSummary('exact', exactMean, scored, total, unscored),
      makeScoreSummary('judge_quality', judgeMean, scored, total, unscored),
      makeScoreSummary('tool_efficiency', exactMean == null ? null : Math.max(0, exactMean - 0.05), scored, total, unscored),
    ],
  }
}

export function makeHeadline(
  mean: null | number,
  n: number,
  total = n,
  errored = 0,
): HeadlineResult {
  const unscored: Record<string, number> = errored > 0 ? { errored } : {}
  const score = makeScoreSummary('exact', mean, n, total, unscored)
  return {
    completion: makeScoreSummary('completion', total === 0 ? null : n / total, n, total, unscored),
    headline: { kind: 'score', score },
  }
}

export function makeScoreSummary(
  name: string,
  mean: null | number,
  n: number,
  total = n,
  unscored: Record<string, number> = {},
): ScoreSummary {
  return {
    mean,
    n,
    name,
    sum: mean == null ? 0 : Number((mean * n).toFixed(4)),
    total,
    unscored,
  }
}

export const STORY_COUNTS_MIXED: CaseCounts = {
  errored: 2,
  failed: 5,
  passed: 24,
  requeued: 1,
  running: 0,
  skipped: 1,
  timeout: 1,
  total: 34,
}

export const STORY_COUNTS_RUNNING: CaseCounts = {
  errored: 1,
  failed: 3,
  passed: 18,
  requeued: 2,
  running: 4,
  skipped: 0,
  timeout: 0,
  total: 28,
}

export const STORY_COUNTS_ALL_PASSED: CaseCounts = {
  errored: 0,
  failed: 0,
  passed: 32,
  requeued: 0,
  running: 0,
  skipped: 0,
  timeout: 0,
  total: 32,
}

export const STORY_RUN_LIST: RunListItem[] = [
  {
    attemptId: 'attempt-2026-12-26T16-10-00Z',
    caseTotal: 36,
    counts: STORY_COUNTS_RUNNING,
    evalMatrix: { suite: ['desktop', 'office'] },
    experimentId: 'matrix-run-model-gpt-5.5-repeat-1--repeat-3',
    headline: makeHeadline(0.82, 21, 22, 1),
    headlineDefinitions: STORY_SCORE_DEFINITIONS,
    lastEventAt: '2026-12-26T16:29:48.000Z',
    lastSeq: 184,
    matrix: { model: ['gpt-5.5'], repeat: ['1', '2', '3'] },
    projectIds: ['osworld'],
    projectSegment: 'osworld',
    reportPath: 'main-eval/osworld/matrix-run-model-gpt-5.5-repeat-1--repeat-3/attempt-2026-12-26T16-10-00Z/run-live-7f3a',
    reportRoot: '/workspace/.vieval/reports',
    runId: 'run-live-7f3a',
    runKey: 'run-live-7f3a',
    source: 'live-bus',
    startedAt: '2026-12-26T16:10:00.000Z',
    state: 'running',
    workspaceId: 'main-eval',
  },
  {
    attemptId: 'attempt-2026-12-26T14-00-00Z',
    caseTotal: 34,
    counts: STORY_COUNTS_MIXED,
    endedAt: '2026-12-26T14:24:15.000Z',
    evalMatrix: { suite: ['desktop', 'office'] },
    experimentId: 'matrix-run-model-gpt-5.5-repeat-1--repeat-3',
    headline: makeHeadline(0.794, 30, 33, 3),
    headlineDefinitions: STORY_SCORE_DEFINITIONS,
    lastEventAt: '2026-12-26T14:24:15.000Z',
    lastSeq: 412,
    matrix: { model: ['gpt-5.5'], repeat: ['1', '2', '3'] },
    projectIds: ['osworld'],
    projectSegment: 'osworld',
    reportPath: 'main-eval/osworld/matrix-run-model-gpt-5.5-repeat-1--repeat-3/attempt-2026-12-26T14-00-00Z/run-ended-a8f3',
    reportRoot: '/workspace/.vieval/reports',
    runId: 'run-ended-a8f3',
    runKey: 'run-ended-a8f3',
    source: 'offline',
    startedAt: '2026-12-26T14:00:00.000Z',
    state: 'ended',
    workspaceId: 'main-eval',
  },
  {
    attemptId: 'attempt-2026-12-25T19-30-00Z',
    caseTotal: 34,
    counts: { errored: 0, failed: 6, passed: 28, requeued: 0, running: 0, skipped: 0, timeout: 0, total: 34 },
    endedAt: '2026-12-25T19:58:12.000Z',
    evalMatrix: { suite: ['desktop', 'office'] },
    experimentId: 'matrix-run-model-claude-4.5-sonnet-repeat-1--repeat-3',
    headline: makeHeadline(0.842, 34, 34, 0),
    headlineDefinitions: STORY_SCORE_DEFINITIONS,
    lastEventAt: '2026-12-25T19:58:12.000Z',
    lastSeq: 398,
    matrix: { model: ['claude-4.5-sonnet'], repeat: ['1', '2', '3'] },
    projectIds: ['osworld'],
    projectSegment: 'osworld',
    reportPath: 'main-eval/osworld/matrix-run-model-claude-4.5-sonnet-repeat-1--repeat-3/attempt-2026-12-25T19-30-00Z/run-claude-c219',
    reportRoot: '/workspace/.vieval/reports',
    runId: 'run-claude-c219',
    runKey: 'run-claude-c219',
    source: 'offline',
    startedAt: '2026-12-25T19:30:00.000Z',
    state: 'ended',
    workspaceId: 'main-eval',
  },
  {
    attemptId: 'attempt-2026-12-24T11-00-00Z',
    caseTotal: 34,
    counts: { errored: 4, failed: 9, passed: 12, requeued: 0, running: 0, skipped: 0, timeout: 2, total: 27 },
    endedAt: '2026-12-24T11:19:40.000Z',
    evalMatrix: { suite: ['desktop'] },
    experimentId: 'baseline-vision-only',
    headline: makeHeadline(0.571, 21, 27, 6),
    headlineDefinitions: STORY_SCORE_DEFINITIONS,
    lastEventAt: '2026-12-24T11:19:40.000Z',
    lastSeq: 221,
    matrix: { model: ['gpt-5.5'], prompt: ['zero-shot'] },
    projectIds: ['osworld'],
    projectSegment: 'osworld',
    reportPath: 'main-eval/osworld/baseline-vision-only/attempt-2026-12-24T11-00-00Z/run-int-99d1',
    reportRoot: '/workspace/.vieval/reports',
    runId: 'run-int-99d1',
    runKey: 'run-int-99d1',
    source: 'offline',
    startedAt: '2026-12-24T11:00:00.000Z',
    state: 'interrupted',
    workspaceId: 'main-eval',
  },
  {
    attemptId: 'attempt-2026-12-26T12-15-00Z',
    caseTotal: 32,
    counts: STORY_COUNTS_ALL_PASSED,
    endedAt: '2026-12-26T12:28:00.000Z',
    evalMatrix: { language: ['ts', 'py'] },
    experimentId: 'matrix-run-model-gpt-5.5-repeat-1--repeat-3',
    headline: makeHeadline(0.938, 32, 32, 0),
    headlineDefinitions: STORY_SCORE_DEFINITIONS,
    lastEventAt: '2026-12-26T12:28:00.000Z',
    lastSeq: 304,
    matrix: { model: ['gpt-5.5'], repeat: ['1', '2', '3'] },
    projectIds: ['code-bench'],
    projectSegment: 'code-bench',
    reportPath: 'staging-eval/code-bench/matrix-run-model-gpt-5.5-repeat-1--repeat-3/attempt-2026-12-26T12-15-00Z/run-staging-e44b',
    reportRoot: '/workspace/.vieval/reports',
    runId: 'run-staging-e44b',
    runKey: 'run-staging-e44b',
    source: 'offline',
    startedAt: '2026-12-26T12:15:00.000Z',
    state: 'ended',
    workspaceId: 'staging-eval',
  },
  {
    attemptId: 'attempt-2026-12-26T13-00-00Z',
    caseTotal: 34,
    counts: { errored: 1, failed: 4, passed: 29, requeued: 0, running: 0, skipped: 0, timeout: 0, total: 34 },
    endedAt: '2026-12-26T13:22:00.000Z',
    evalMatrix: { suite: ['desktop', 'office'] },
    experimentId: 'matrix-run-model-gpt-5.5-repeat-1--repeat-3',
    headline: makeHeadline(0.879, 33, 34, 1),
    headlineDefinitions: STORY_SCORE_DEFINITIONS,
    lastEventAt: '2026-12-26T13:22:00.000Z',
    lastSeq: 410,
    matrix: { model: ['gpt-5.5'], repeat: ['1', '2', '3'] },
    projectIds: ['osworld'],
    projectSegment: 'osworld',
    reportPath: 'staging-eval/osworld/matrix-run-model-gpt-5.5-repeat-1--repeat-3/attempt-2026-12-26T13-00-00Z/run-staging-osw-11a2',
    reportRoot: '/workspace/.vieval/reports',
    runId: 'run-staging-osw-11a2',
    runKey: 'run-staging-osw-11a2',
    source: 'offline',
    startedAt: '2026-12-26T13:00:00.000Z',
    state: 'ended',
    workspaceId: 'staging-eval',
  },
]

export const STORY_TASK_ID_PRIMARY = 'evals/osworld/desktop.eval.ts::openai::run=model=gpt-5.5,repeat=1::eval=suite=desktop'
export const STORY_TASK_ID_SECONDARY = 'evals/osworld/office.eval.ts::openai::run=model=gpt-5.5,repeat=1::eval=suite=office'

function makeCaseNode(params: {
  artifactCount?: number
  caseId: string
  durationMs?: number
  errorMessage?: string
  errorName?: string
  evidenceLinkCount?: number
  exact?: number
  index: number
  judge?: number
  name: string
  requeued?: boolean
  retried?: boolean
  state: CaseNode['state']
  taskId: string
}): CaseNode {
  const startedAt = new Date(STORY_NOW_MS - (20 - params.index) * 45_000).toISOString()
  const endedAt = params.state === 'running' || params.state === 'requeued'
    ? undefined
    : new Date(Date.parse(startedAt) + (params.durationMs ?? 12_400)).toISOString()
  const values: Record<string, number> = {}
  const unscored: Record<string, string> = {}
  if (params.exact != null)
    values.exact = params.exact
  else if (params.state === 'errored' || params.state === 'timeout')
    unscored.exact = params.state
  if (params.judge != null)
    values.judge_quality = params.judge

  const tries: CaseNode['rounds'][number]['tries'] = params.retried
    ? [
        {
          autoRetry: 2,
          endedAt: new Date(Date.parse(startedAt) + 4_100).toISOString(),
          errorMessage: 'HTTP 429 rate limit exceeded from upstream inference gateway',
          requeueIndex: 0,
          retryIndex: 0,
          startedAt,
          state: 'retried',
        },
        {
          autoRetry: 2,
          endedAt,
          requeueIndex: 0,
          retryIndex: 1,
          startedAt: new Date(Date.parse(startedAt) + 4_500).toISOString(),
          state: params.state,
        },
      ]
    : [
        {
          autoRetry: 0,
          endedAt,
          errorMessage: params.requeued ? 'Sandbox VM reset required after VNC disconnect' : undefined,
          requeueIndex: params.requeued ? 1 : 0,
          retryIndex: 0,
          startedAt,
          state: params.state,
        },
      ]

  return {
    artifactCount: params.artifactCount ?? 3,
    caseId: params.caseId,
    durationMs: params.durationMs,
    endedAt,
    errorMessage: params.errorMessage,
    errorName: params.errorName,
    evidenceLinkCount: params.evidenceLinkCount ?? 1,
    identity: params.name,
    index: params.index,
    key: `${params.taskId}\u0000${params.caseId}`,
    logLineCount: 24,
    metricCount: 6,
    name: params.name,
    projectId: 'osworld',
    rounds: [
      {
        endedAt,
        errorMessage: params.errorMessage,
        errorName: params.errorName,
        requeue: params.requeued ? 3 : undefined,
        requeuedAt: params.requeued ? new Date(STORY_NOW_MS - 12_000).toISOString() : undefined,
        requeueDelayMs: params.requeued ? 15_000 : undefined,
        roundIndex: 0,
        roundIndexInferred: false,
        scores: { unscored, values },
        startedAt,
        state: params.state,
        tries,
      },
    ],
    scores: { unscored, values },
    startedAt,
    state: params.state,
    taskId: params.taskId,
  }
}

export const STORY_CASES: CaseNode[] = [
  makeCaseNode({ caseId: '0:chrome-download-pdf', durationMs: 14_200, exact: 1, index: 0, judge: 0.96, name: 'chrome/download-invoice-pdf', state: 'passed', taskId: STORY_TASK_ID_PRIMARY }),
  makeCaseNode({ caseId: '1:chrome-bookmarks-sort', durationMs: 18_500, exact: 1, index: 1, judge: 0.91, name: 'chrome/sort-bookmarks-by-date', retried: true, state: 'passed', taskId: STORY_TASK_ID_PRIMARY }),
  makeCaseNode({ caseId: '2:chrome-clear-cookies', durationMs: 9_800, exact: 1, index: 2, judge: 0.94, name: 'chrome/clear-site-cookies', state: 'passed', taskId: STORY_TASK_ID_PRIMARY }),
  makeCaseNode({ caseId: '3:chrome-export-har', durationMs: 31_400, errorMessage: 'Expected HAR file at /home/user/Downloads/trace.har to contain 12 entries, received 4', errorName: 'AssertionError', exact: 0, index: 3, judge: 0.42, name: 'chrome/export-network-har', state: 'failed', taskId: STORY_TASK_ID_PRIMARY }),
  makeCaseNode({ caseId: '4:vscode-format-json', durationMs: 11_200, exact: 1, index: 4, judge: 0.98, name: 'vscode/format-settings-json', state: 'passed', taskId: STORY_TASK_ID_PRIMARY }),
  makeCaseNode({ caseId: '5:vscode-install-ext', durationMs: 26_100, exact: 0.85, index: 5, judge: 0.88, name: 'vscode/install-eslint-extension', state: 'passed', taskId: STORY_TASK_ID_PRIMARY }),
  makeCaseNode({ caseId: '6:vscode-git-rebase', durationMs: 42_800, errorMessage: 'Expected git branch main to be clean after interactive rebase, found 2 conflicted files', errorName: 'AssertionError', exact: 0, index: 6, judge: 0.35, name: 'vscode/interactive-git-rebase', state: 'failed', taskId: STORY_TASK_ID_PRIMARY }),
  makeCaseNode({ caseId: '7:vscode-debug-launch', durationMs: 55_000, errorMessage: 'APICallError: upstream gateway 502 Bad Gateway on request id req_91a8f20411b2', errorName: 'APICallError', index: 7, name: 'vscode/configure-launch-json', state: 'errored', taskId: STORY_TASK_ID_PRIMARY }),
  makeCaseNode({ caseId: '8:calc-sum-revenue', durationMs: 16_700, exact: 1, index: 8, judge: 0.95, name: 'calc/sum-q4-revenue', state: 'passed', taskId: STORY_TASK_ID_SECONDARY }),
  makeCaseNode({ caseId: '9:calc-pivot-table', durationMs: 38_400, exact: 0.72, index: 9, judge: 0.78, name: 'calc/build-region-pivot', state: 'passed', taskId: STORY_TASK_ID_SECONDARY }),
  makeCaseNode({ caseId: '10:calc-export-csv', durationMs: 12_900, exact: 1, index: 10, judge: 0.92, name: 'calc/export-utf8-csv', state: 'passed', taskId: STORY_TASK_ID_SECONDARY }),
  makeCaseNode({ caseId: '11:calc-conditional-fmt', durationMs: 60_000, errorMessage: 'Case timed out after 60000ms waiting for LibreOffice save dialog (pid 48219)', errorName: 'TimeoutError', index: 11, name: 'calc/apply-conditional-format', state: 'timeout', taskId: STORY_TASK_ID_SECONDARY }),
  makeCaseNode({ caseId: '12:writer-toc-update', durationMs: 22_300, exact: 1, index: 12, judge: 0.93, name: 'writer/update-table-of-contents', state: 'passed', taskId: STORY_TASK_ID_SECONDARY }),
  makeCaseNode({ caseId: '13:writer-mail-merge', durationMs: 47_100, errorMessage: 'Expected 15 merged PDF pages, received 14 (missing recipient #11)', errorName: 'AssertionError', exact: 0, index: 13, judge: 0.51, name: 'writer/run-mail-merge', state: 'failed', taskId: STORY_TASK_ID_SECONDARY }),
  makeCaseNode({ caseId: '14:writer-track-changes', durationMs: 19_400, exact: 1, index: 14, judge: 0.89, name: 'writer/accept-tracked-changes', state: 'passed', taskId: STORY_TASK_ID_SECONDARY }),
  makeCaseNode({ caseId: '15:gimp-resize-crop', durationMs: 28_600, errorMessage: 'APICallError: upstream gateway 502 Bad Gateway on request id req_77e4b91042c8', errorName: 'APICallError', index: 15, name: 'gimp/resize-and-crop-banner', state: 'errored', taskId: STORY_TASK_ID_SECONDARY }),
  makeCaseNode({ caseId: '16:gimp-export-webp', exact: undefined, index: 16, name: 'gimp/export-lossless-webp', state: 'running', taskId: STORY_TASK_ID_SECONDARY }),
  makeCaseNode({ caseId: '17:gimp-color-balance', exact: undefined, index: 17, name: 'gimp/adjust-white-balance', requeued: true, state: 'requeued', taskId: STORY_TASK_ID_SECONDARY }),
]

export const STORY_TASKS: TaskNode[] = [
  {
    autoAttemptMax: 2,
    caseCounts: { errored: 1, failed: 2, passed: 5, requeued: 0, running: 0, skipped: 0, timeout: 0, total: 8 },
    cases: STORY_CASES.slice(0, 8),
    caseTotal: 8,
    displayName: 'desktop · model=gpt-5.5 · repeat=1',
    endedAt: '2026-12-26T16:22:00.000Z',
    entryId: 'evals/osworld/desktop.eval.ts',
    id: STORY_TASK_ID_PRIMARY,
    inferenceExecutorId: 'openai',
    matrix: {
      eval: { suite: 'desktop' },
      evalRowId: 'suite=desktop',
      run: { model: 'gpt-5.5', repeat: '1' },
      runRowId: 'model=gpt-5.5,repeat=1',
    },
    projectId: 'osworld',
    roundCount: 2,
    scoreGraders: {
      exact: [{ id: 'verifier:exact', kind: 'rule', version: '2.1.0' }],
      judge_quality: [{ id: 'judge:gpt-5.5', kind: 'model', model: 'gpt-5.5', version: '2026-11' }],
    },
    scoring: makeCaseScoring(0.693, 5, 8, 1, 0.78),
    startedAt: '2026-12-26T16:10:00.000Z',
    state: 'failed',
  },
  {
    autoAttemptMax: 1,
    caseCounts: { errored: 1, failed: 1, passed: 5, requeued: 1, running: 1, skipped: 0, timeout: 1, total: 10 },
    cases: STORY_CASES.slice(8),
    caseTotal: 12,
    displayName: 'office · model=gpt-5.5 · repeat=1',
    entryId: 'evals/osworld/office.eval.ts',
    id: STORY_TASK_ID_SECONDARY,
    inferenceExecutorId: 'openai',
    matrix: {
      eval: { suite: 'office' },
      evalRowId: 'suite=office',
      run: { model: 'gpt-5.5', repeat: '1' },
      runRowId: 'model=gpt-5.5,repeat=1',
    },
    projectId: 'osworld',
    roundCount: 1,
    scoreGraders: {
      exact: [{ id: 'verifier:exact', kind: 'rule', version: '2.1.0' }],
      judge_quality: [{ id: 'judge:gpt-5.5', kind: 'model', model: 'gpt-5.5', version: '2026-11' }],
    },
    scoring: makeCaseScoring(0.787, 5, 8, 2, 0.84),
    startedAt: '2026-12-26T16:15:00.000Z',
    state: 'running',
  },
]

export const STORY_PROGRESS_LIVE: RunProgress = {
  basis: 'cases',
  cases: {
    completed: 16,
    estimatedTotal: 20,
    knownTotal: 20,
    running: 2,
    waiting: 1,
  },
  elapsedMs: 1_180_000,
  estimatedTotalMs: 1_475_000,
  etaMs: 295_000,
  history: [
    { completed: 1, elapsedMs: 65_000 },
    { completed: 3, elapsedMs: 190_000 },
    { completed: 5, elapsedMs: 340_000 },
    { completed: 8, elapsedMs: 520_000 },
    { completed: 10, elapsedMs: 710_000 },
    { completed: 13, elapsedMs: 930_000 },
    { completed: 16, elapsedMs: 1_180_000 },
  ],
  lowerBound: false,
  ratio: 0.8,
  tasks: { completed: 1, total: 2 },
}

export const STORY_PROGRESS_ENDED: RunProgress = {
  basis: 'ended',
  cases: {
    completed: 20,
    estimatedTotal: 20,
    knownTotal: 20,
    running: 0,
    waiting: 0,
  },
  elapsedMs: 1_455_000,
  estimatedTotalMs: 1_455_000,
  etaMs: 0,
  history: [
    ...STORY_PROGRESS_LIVE.history,
    { completed: 18, elapsedMs: 1_310_000 },
    { completed: 20, elapsedMs: 1_455_000 },
  ],
  lowerBound: false,
  ratio: 1,
  tasks: { completed: 2, total: 2 },
}

export const STORY_RUN_SNAPSHOT_LIVE: RunSnapshot = {
  current: {
    lastEvent: {
      event: 'case.started',
      seq: 184,
      time: '2026-12-26T16:29:48.000Z',
    },
    running: [
      {
        caseId: '16:gimp-export-webp',
        elapsedMs: 18_400,
        name: 'gimp/export-lossless-webp',
        projectId: 'osworld',
        retryIndex: 0,
        roundIndex: 0,
        startedAt: '2026-12-26T16:29:41.000Z',
        taskDisplayName: 'office · model=gpt-5.5 · repeat=1',
        taskId: STORY_TASK_ID_SECONDARY,
      },
    ],
    waiting: [
      {
        caseId: '17:gimp-color-balance',
        delayMs: 15_000,
        name: 'gimp/adjust-white-balance',
        projectId: 'osworld',
        requeue: 3,
        requeuedAt: '2026-12-26T16:29:48.000Z',
        requeueIndex: 1,
        taskDisplayName: 'office · model=gpt-5.5 · repeat=1',
        taskId: STORY_TASK_ID_SECONDARY,
      },
    ],
  },
  eventCounts: { 'case.ended': 16, 'case.started': 18, 'metric.recorded': 96, 'score.recorded': 45 },
  headline: makeHeadline(0.75, 13, 16, 3),
  identity: {
    attemptId: 'attempt-2026-12-26T16-10-00Z',
    experimentId: 'matrix-run-model-gpt-5.5-repeat-1--repeat-3',
    runId: 'run-live-7f3a',
    workspaceId: 'main-eval',
  },
  parseErrors: 0,
  progress: STORY_PROGRESS_LIVE,
  projects: [
    {
      id: 'osworld',
      startedAt: '2026-12-26T16:10:00.000Z',
      state: 'running',
      taskCount: 2,
      taskIds: [STORY_TASK_ID_PRIMARY, STORY_TASK_ID_SECONDARY],
    },
  ],
  runKey: 'run-live-7f3a',
  scoreDefinitions: STORY_SCORE_DEFINITIONS,
  seq: 184,
  seqGaps: 0,
  source: 'live-bus',
  startedAt: '2026-12-26T16:10:00.000Z',
  state: 'running',
  tasks: STORY_TASKS,
}

export const STORY_RUN_SNAPSHOT_ENDED: RunSnapshot = {
  ...STORY_RUN_SNAPSHOT_LIVE,
  current: { running: [], waiting: [] },
  endedAt: '2026-12-26T14:24:15.000Z',
  identity: {
    attemptId: 'attempt-2026-12-26T14-00-00Z',
    experimentId: 'matrix-run-model-gpt-5.5-repeat-1--repeat-3',
    runId: 'run-ended-a8f3',
    workspaceId: 'main-eval',
  },
  progress: STORY_PROGRESS_ENDED,
  runKey: 'run-ended-a8f3',
  source: 'offline',
  startedAt: '2026-12-26T14:00:00.000Z',
  state: 'ended',
}

export const STORY_PROGRESS_RESPONSE: ProgressResponse = {
  current: STORY_RUN_SNAPSHOT_LIVE.current,
  progress: STORY_PROGRESS_LIVE,
  runKey: 'run-live-7f3a',
  seq: 184,
  state: 'running',
}

export const STORY_TIMELINE: TimelineResponse = {
  entries: [
    {
      caseId: '1:chrome-bookmarks-sort',
      durationMs: 4_100,
      endedAt: '2026-12-26T16:11:04.100Z',
      errorMessage: 'HTTP 429 rate limit exceeded from upstream inference gateway',
      name: 'chrome/sort-bookmarks-by-date',
      requeueIndex: 0,
      retryIndex: 0,
      roundIndex: 0,
      roundIndexInferred: false,
      startedAt: '2026-12-26T16:11:00.000Z',
      state: 'retried',
      taskId: STORY_TASK_ID_PRIMARY,
    },
    {
      caseId: '1:chrome-bookmarks-sort',
      durationMs: 14_200,
      endedAt: '2026-12-26T16:11:18.700Z',
      name: 'chrome/sort-bookmarks-by-date',
      requeueIndex: 0,
      retryIndex: 1,
      roundIndex: 0,
      roundIndexInferred: false,
      startedAt: '2026-12-26T16:11:04.500Z',
      state: 'failed',
      taskId: STORY_TASK_ID_PRIMARY,
    },
    {
      caseId: '1:chrome-bookmarks-sort',
      durationMs: 11_800,
      endedAt: '2026-12-26T16:14:11.800Z',
      name: 'chrome/sort-bookmarks-by-date',
      requeueIndex: 0,
      retryIndex: 0,
      roundIndex: 1,
      roundIndexInferred: false,
      startedAt: '2026-12-26T16:14:00.000Z',
      state: 'passed',
      taskId: STORY_TASK_ID_PRIMARY,
    },
  ],
  rounds: [
    {
      rounds: [
        { endedAt: '2026-12-26T16:13:20.000Z', errored: 1, failed: 3, passed: 4, roundIndex: 0, running: 0, startedAt: '2026-12-26T16:10:00.000Z' },
        { endedAt: '2026-12-26T16:22:00.000Z', errored: 1, failed: 2, passed: 5, roundIndex: 1, running: 0, startedAt: '2026-12-26T16:13:45.000Z' },
      ],
      taskId: STORY_TASK_ID_PRIMARY,
    },
  ],
}

export const STORY_INFERENCE_EVENTS: CaseDetail['inference'] = [
  {
    data: {
      data: { api: 'responses', step: 1 },
      provider: { id: 'openai', model: 'gpt-5.5' },
    },
    event: 'inference.requested',
    roundIndex: 0,
    seq: 41,
    time: '2026-12-26T16:14:00.100Z',
  },
  {
    data: {
      metering: {
        dimensions: { input_tokens: 2_480, output_tokens: 164, total_tokens: 2_644 },
        latency_ms: 1_840,
      },
      provider: { id: 'openai', model: 'gpt-5.5' },
      toolCalls: [
        { args: { x: 214, y: 128 }, id: 'tc-1', name: 'mouse_click' },
        { args: { text: '=SUM(B2:B14)' }, id: 'tc-2', name: 'keyboard_type' },
      ],
    },
    event: 'inference.responded',
    roundIndex: 0,
    seq: 42,
    time: '2026-12-26T16:14:01.940Z',
  },
  {
    data: {
      data: { api: 'responses', step: 2 },
      provider: { id: 'openai', model: 'gpt-5.5' },
    },
    event: 'inference.requested',
    roundIndex: 0,
    seq: 45,
    time: '2026-12-26T16:14:03.000Z',
  },
  {
    data: {
      metering: {
        dimensions: { input_tokens: 3_120, output_tokens: 98, total_tokens: 3_218 },
        latency_ms: 1_210,
      },
      provider: { id: 'openai', model: 'gpt-5.5' },
      toolCalls: [],
    },
    event: 'inference.responded',
    roundIndex: 0,
    seq: 46,
    time: '2026-12-26T16:14:04.210Z',
  },
  {
    data: {
      data: { role: 'judge:gpt-5.5' },
      provider: { id: 'judge:gpt-5.5', model: 'gpt-5.5' },
    },
    event: 'inference.requested',
    roundIndex: 0,
    seq: 50,
    time: '2026-12-26T16:14:06.000Z',
  },
  {
    data: {
      metering: {
        dimensions: { input_tokens: 1_640, output_tokens: 215, total_tokens: 1_855 },
        latency_ms: 920,
      },
      provider: { id: 'judge:gpt-5.5', model: 'gpt-5.5' },
      toolCalls: [],
    },
    event: 'inference.responded',
    roundIndex: 0,
    seq: 51,
    time: '2026-12-26T16:14:06.920Z',
  },
]
