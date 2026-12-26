import type {
  MetricDefinition,
  MetricEntry,
  MetricsResponse,
  ScoresResponse,
} from '../../src/shared/contract'

import { buildCaseTable, columnDefinitions, separationOf } from '../../client/src/caseMetrics'
import { makeCaseScoring, makeHeadline, STORY_CASES, STORY_NOW_MS, STORY_SCORE_DEFINITIONS, STORY_TASK_ID_PRIMARY, STORY_TASK_ID_SECONDARY, STORY_TASKS } from './runs'

export const STORY_METRIC_DEFINITIONS: MetricDefinition[] = [
  {
    better: 'lower',
    description: { 'en': 'End-to-end wall-clock latency for the case.', 'zh-Hans': '单个用例的端到端耗时。' },
    label: { 'en': 'Latency', 'zh-Hans': '耗时' },
    name: 'latency_ms',
    unit: 'ms',
  },
  {
    better: 'lower',
    description: { 'en': 'Total input and output tokens consumed across all model turns.', 'zh-Hans': '所有模型轮次消耗的总 Token 数。' },
    label: { 'en': 'Total Tokens', 'zh-Hans': '总 Token 数' },
    name: 'tokens_total',
    unit: 'tokens',
  },
  {
    better: 'lower',
    description: { 'en': 'Number of agent environment interaction steps taken.', 'zh-Hans': '智能体与环境交互的步骤数。' },
    label: { 'en': 'Agent Steps', 'zh-Hans': '交互步数' },
    name: 'steps',
  },
  {
    better: 'lower',
    description: { 'en': 'Estimated inference API spend for the case.', 'zh-Hans': '单个用例的预估推理成本。' },
    label: { 'en': 'Cost', 'zh-Hans': '成本' },
    name: 'cost_usd',
    unit: 'USD',
  },
  {
    description: { 'en': 'Primary desktop application targeted by the task.', 'zh-Hans': '任务涉及的主要桌面应用。' },
    label: { 'en': 'Application', 'zh-Hans': '应用分类' },
    name: 'app',
  },
  {
    description: { 'en': 'Difficulty tier from the benchmark split.', 'zh-Hans': '基准数据集的难度等级。' },
    label: { 'en': 'Difficulty', 'zh-Hans': '难度' },
    name: 'difficulty',
  },
]

function buildMetricsResponse(): MetricsResponse {
  const latencyPoints: MetricEntry[] = []
  const tokenPoints: MetricEntry[] = []
  const stepPoints: MetricEntry[] = []
  const costPoints: MetricEntry[] = []
  const appValues: MetricEntry[] = []
  const difficultyValues: MetricEntry[] = []
  const exactPoints: MetricsResponse['scores'][number]['points'] = []
  const judgePoints: MetricsResponse['scores'][number]['points'] = []

  const apps = ['chrome', 'chrome', 'chrome', 'chrome', 'vscode', 'vscode', 'vscode', 'vscode', 'calc', 'calc', 'calc', 'calc', 'writer', 'writer', 'writer', 'gimp', 'gimp', 'gimp']
  const diffs = ['easy', 'medium', 'easy', 'hard', 'easy', 'medium', 'hard', 'hard', 'easy', 'hard', 'easy', 'hard', 'medium', 'hard', 'medium', 'medium', 'medium', 'hard']

  STORY_CASES.forEach((node, idx) => {
    const time = new Date(STORY_NOW_MS - (18 - idx) * 30_000).toISOString()
    const failed = node.state === 'failed' || node.state === 'errored' || node.state === 'timeout'
    const steps = failed ? 14 + (idx % 6) * 2 : 5 + (idx % 5) * 2
    const tokens = steps * 620 + (idx % 4) * 240
    const latency = node.durationMs ?? (steps * 1850)
    const cost = Number((tokens * 0.000015).toFixed(4))

    latencyPoints.push({ caseId: node.caseId, name: 'latency_ms', roundIndex: 0, seq: 100 + idx, taskId: node.taskId, time, value: latency })
    tokenPoints.push({ caseId: node.caseId, name: 'tokens_total', roundIndex: 0, seq: 120 + idx, taskId: node.taskId, time, value: tokens })
    stepPoints.push({ caseId: node.caseId, name: 'steps', roundIndex: 0, seq: 140 + idx, taskId: node.taskId, time, value: steps })
    costPoints.push({ caseId: node.caseId, name: 'cost_usd', roundIndex: 0, seq: 160 + idx, taskId: node.taskId, time, value: cost })
    appValues.push({ caseId: node.caseId, name: 'app', roundIndex: 0, seq: 180 + idx, taskId: node.taskId, time, value: apps[idx] ?? 'desktop' })
    difficultyValues.push({ caseId: node.caseId, name: 'difficulty', roundIndex: 0, seq: 200 + idx, taskId: node.taskId, time, value: diffs[idx] ?? 'medium' })

    if (node.scores.values.exact != null)
      exactPoints.push({ caseId: node.caseId, roundIndex: 0, taskId: node.taskId, value: node.scores.values.exact })
    if (node.scores.values.judge_quality != null)
      judgePoints.push({ caseId: node.caseId, roundIndex: 0, taskId: node.taskId, value: node.scores.values.judge_quality })
  })

  const exactMean = exactPoints.reduce((s, p) => s + p.value, 0) / Math.max(1, exactPoints.length)
  const judgeMean = judgePoints.reduce((s, p) => s + p.value, 0) / Math.max(1, judgePoints.length)

  return {
    definitions: STORY_METRIC_DEFINITIONS,
    inference: {
      failed: 2,
      requests: 44,
      responses: 42,
      totals: { inputTokens: 84_210, outputTokens: 12_940, totalTokens: 97_150 },
    },
    nonNumeric: [
      { name: 'app', values: appValues },
      { name: 'difficulty', values: difficultyValues },
    ],
    numeric: [
      summarizeNumeric('latency_ms', latencyPoints),
      summarizeNumeric('tokens_total', tokenPoints),
      summarizeNumeric('steps', stepPoints),
      summarizeNumeric('cost_usd', costPoints),
    ],
    scoreDefinitions: STORY_SCORE_DEFINITIONS,
    scores: [
      {
        name: 'exact',
        points: exactPoints,
        summary: { mean: exactMean, n: exactPoints.length, name: 'exact', sum: exactMean * exactPoints.length, total: 16, unscored: { errored: 2, timeout: 1 } },
      },
      {
        name: 'judge_quality',
        points: judgePoints,
        summary: { mean: judgeMean, n: judgePoints.length, name: 'judge_quality', sum: judgeMean * judgePoints.length, total: 16, unscored: { errored: 2, timeout: 1 } },
      },
    ],
  }
}

function summarizeNumeric(name: string, points: MetricEntry[]): MetricsResponse['numeric'][number] {
  const nums = points.map(p => Number(p.value))
  const sum = nums.reduce((acc, v) => acc + v, 0)
  return {
    name,
    points,
    summary: {
      avg: nums.length ? sum / nums.length : 0,
      count: nums.length,
      max: nums.length ? Math.max(...nums) : 0,
      min: nums.length ? Math.min(...nums) : 0,
      sum,
    },
  }
}

export const STORY_METRICS_RESPONSE: MetricsResponse = buildMetricsResponse()

export const STORY_SCORES_RESPONSE: ScoresResponse = {
  byRound: [
    { roundIndex: 0, scoring: makeCaseScoring(0.625, 4, 8, 1, 0.72), taskId: STORY_TASK_ID_PRIMARY },
    { roundIndex: 1, scoring: makeCaseScoring(0.693, 5, 8, 1, 0.78), taskId: STORY_TASK_ID_PRIMARY },
    { roundIndex: 0, scoring: makeCaseScoring(0.787, 5, 8, 2, 0.84), taskId: STORY_TASK_ID_SECONDARY },
  ],
  byTask: STORY_TASKS.map(task => ({
    displayName: task.displayName,
    matrix: task.matrix,
    scoring: task.scoring,
    taskId: task.id,
  })),
  cases: STORY_CASES.map(node => ({
    caseId: node.caseId,
    name: node.name,
    scores: node.scores,
    state: node.state,
    taskId: node.taskId,
  })),
  definitions: STORY_SCORE_DEFINITIONS,
  overall: {
    headline: makeHeadline(0.74, 13, 16, 3),
    scores: makeCaseScoring(0.74, 10, 16, 3, 0.81).scores,
  },
  summary: makeHeadline(0.74, 13, 16, 3),
}

export const STORY_CASE_TABLE = buildCaseTable(STORY_CASES, STORY_METRICS_RESPONSE)
export const STORY_COLUMN_DEFINITIONS = columnDefinitions(STORY_METRIC_DEFINITIONS, STORY_SCORE_DEFINITIONS)
export const STORY_METRIC_SEPARATION = separationOf(STORY_CASE_TABLE)
