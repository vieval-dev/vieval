import type {
  ArtifactDescriptor,
  EvidenceLink,
  ExternalLogsResponse,
  FileTreeResponse,
  JsonlPage,
  LogsResponse,
  OtelLogsResponse,
  OtelMetricsResponse,
  OtelTracesResponse,
  ScreenshotTimeline,
} from '../../src/shared/contract'

import { SAMPLE_SCREENSHOT_FRAMES } from './media'
import { STORY_TASK_ID_PRIMARY, STORY_TASK_ID_SECONDARY } from './runs'

export const STORY_ARTIFACTS: ArtifactDescriptor[] = [
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'image/png',
    description: { 'en': 'Final spreadsheet screenshot captured right before grading.', 'zh-Hans': '评分前捕获的最终电子表格截图。' },
    label: { 'en': 'Final Screenshot', 'zh-Hans': '最终截图' },
    name: 'final-screen.png',
    path: 'calc/final-screen.png',
    previewKind: 'image',
    purpose: 'screenshot',
    roundIndex: 0,
    size: 48_320,
    source: 'event',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'image/svg+xml',
    label: { 'en': 'Step 1 Observation', 'zh-Hans': '步骤 1 观察' },
    name: 'step-01.svg',
    path: 'screenshots/step-01.svg',
    previewKind: 'image',
    purpose: 'screenshot',
    roundIndex: 0,
    size: 2_840,
    source: 'event',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'image/svg+xml',
    label: { 'en': 'Step 2 Action', 'zh-Hans': '步骤 2 执行' },
    name: 'step-02.svg',
    path: 'screenshots/step-02.svg',
    previewKind: 'image',
    purpose: 'screenshot',
    roundIndex: 0,
    size: 2_910,
    source: 'event',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'application/json',
    label: { 'en': 'Verifier Result', 'zh-Hans': '验证结果 JSON' },
    name: 'verifier-result.json',
    path: 'calc/verifier-result.json',
    previewKind: 'json',
    roundIndex: 0,
    size: 1_240,
    source: 'event',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'application/x-ndjson',
    label: { 'en': 'Agent Action Trace', 'zh-Hans': '智能体动作记录' },
    name: 'actions.jsonl',
    path: 'calc/actions.jsonl',
    previewKind: 'jsonl',
    roundIndex: 0,
    size: 14_200,
    source: 'event',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'text/yaml',
    name: 'agent-config.yaml',
    path: 'calc/agent-config.yaml',
    previewKind: 'yaml',
    roundIndex: 0,
    size: 620,
    source: 'directory',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'application/toml',
    name: 'runner.toml',
    path: 'calc/runner.toml',
    previewKind: 'toml',
    roundIndex: 0,
    size: 480,
    source: 'directory',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'text/plain',
    name: 'stdout.log',
    path: 'calc/stdout.log',
    previewKind: 'text',
    roundIndex: 0,
    size: 1_920,
    source: 'directory',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'text/html',
    name: 'report-preview.html',
    path: 'calc/report-preview.html',
    previewKind: 'html',
    roundIndex: 0,
    size: 1_120,
    source: 'directory',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'video/webm',
    name: 'episode-recording.webm',
    path: 'calc/episode-recording.webm',
    previewKind: 'video',
    roundIndex: 0,
    size: 28_400,
    source: 'event',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'audio/webm',
    name: 'voice-response.webm',
    path: 'calc/voice-response.webm',
    previewKind: 'audio',
    roundIndex: 0,
    size: 18_200,
    source: 'event',
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    caseId: '8:calc-sum-revenue',
    contentType: 'application/octet-stream',
    name: 'checkpoint.bin',
    path: 'calc/checkpoint.bin',
    previewKind: 'binary',
    roundIndex: 0,
    size: 65_536,
    source: 'directory',
    taskId: STORY_TASK_ID_SECONDARY,
  },
]

export const STORY_TEXT_FILES: Record<string, string> = {
  'calc/agent-config.yaml': [
    'agent:',
    '  name: osworld-desktop-agent',
    '  model: gpt-5.5',
    '  maxSteps: 20',
    '  screenshotFormat: webp',
    'verifier:',
    '  mode: exact',
    '  timeoutMs: 60000',
  ].join('\n'),
  'calc/report-preview.html': '<!doctype html><html><body><h2>Sandboxed HTML preview</h2><p>Scripts are disabled.</p></body></html>',
  'calc/runner.toml': [
    '[runner]',
    'concurrency = 4',
    'auto_retry = 2',
    'auto_attempt = 2',
    '',
    '[sandbox]',
    'image = "osworld/ubuntu-24.04:v2"',
    'resolution = "1920x1080"',
  ].join('\n'),
  'calc/stdout.log': [
    '2026-12-26T16:14:00.120Z [runner] starting case calc/sum-q4-revenue (round 0)',
    '2026-12-26T16:14:01.840Z [agent]  click(214, 128) -> LibreOffice Calc cell B15',
    '2026-12-26T16:14:03.210Z [agent]  type("=SUM(B2:B14)<Enter>") -> 148290.50',
    '2026-12-26T16:14:05.900Z [verify] exported /home/user/report.csv (14 rows)',
    '2026-12-26T16:14:06.100Z [score]  exact=1.00 judge_quality=0.95 (PASS)',
  ].join('\n'),
  'calc/verifier-result.json': JSON.stringify({
    caseId: '8:calc-sum-revenue',
    checks: [
      { actual: 148290.5, expected: 148290.5, name: 'q4_total', passed: true },
      { actual: 'UTF-8', expected: 'UTF-8', name: 'csv_encoding', passed: true },
    ],
    durationMs: 16_700,
    score: 1,
    status: 'passed',
  }, null, 2),
  'result.json': JSON.stringify({
    agent: {
      model: 'gpt-5.5',
      steps: [
        {
          arguments: JSON.stringify({ command_id: 'desktop.click', inputs: { button: 'left', x: 214, y: 128 }, target: { window: 'LibreOffice Calc' } }),
          output: JSON.stringify({ status: 'ok', summary: 'Opened Q4 spreadsheet in Calc' }),
          runId: 'auv-run-1',
          tool: 'auv_run',
        },
        {
          arguments: JSON.stringify({ command_id: 'sheet.select_range', inputs: { range: 'B2:B14' }, target: { sheet: 'Q4 Revenue' } }),
          output: JSON.stringify({ status: 'ok', summary: 'Selected Q4 revenue range' }),
          runId: 'auv-run-2',
          tool: 'auv_run',
        },
        {
          arguments: JSON.stringify({ command_id: 'keyboard.type', inputs: { text: '=SUM(B2:B14)' }, target: { cell: 'B15' } }),
          output: JSON.stringify({ status: 'ok', summary: 'Entered SUM formula and formatted USD' }),
          runId: 'auv-run-3',
          tool: 'auv_run',
        },
        {
          arguments: JSON.stringify({ command_id: 'file.export_csv', inputs: { encoding: 'utf-8', path: '/tmp/report.csv' } }),
          output: JSON.stringify({ rows: 14, status: 'ok' }),
          runId: 'auv-run-4',
          tool: 'auv_run',
        },
      ],
    },
    podName: 'osworld-vm-pod-04',
    score: 1,
    status: 'passed',
  }, null, 2),
}

export const STORY_JSONL_ROWS = Array.from({ length: 48 }, (_, index) => ({
  action: ['observe', 'mouse_click', 'keyboard_type', 'wait', 'verify'][index % 5],
  durationMs: 180 + (index % 7) * 95,
  ok: index !== 11 && index !== 29,
  record: {
    step: index + 1,
    type: index % 4 === 0 ? 'screenshot' : 'tool_call',
  },
  timestamp: new Date(Date.parse('2026-12-26T16:14:00.000Z') + index * 350).toISOString(),
}))

export function makeStoryJsonlPage(offset: number, limit: number): JsonlPage {
  return {
    limit,
    offset,
    partialTail: false,
    rows: STORY_JSONL_ROWS.slice(offset, offset + limit),
    totalLines: STORY_JSONL_ROWS.length,
  }
}

export const STORY_EVIDENCE_LINKS: EvidenceLink[] = [
  {
    adapter: 'osworld',
    allowed: true,
    caseId: '8:calc-sum-revenue',
    exists: true,
    id: 'ev-osworld-calc',
    kind: 'directory',
    metricName: 'osworld.evidence',
    path: '.vieval/episodes/calc-sum-revenue',
    roundIndex: 0,
    summary: {
      agentSteps: 4,
      api: 'responses',
      domain: 'libreoffice_calc',
      episodeId: 'ep-calc-008',
      finishedAt: '2026-12-26T16:14:16.700Z',
      model: 'gpt-5.5',
      podName: 'osworld-vm-pod-04',
      score: 1,
      startedAt: '2026-12-26T16:14:00.000Z',
      status: 'passed',
    },
    taskId: STORY_TASK_ID_SECONDARY,
  },
  {
    adapter: 'generic',
    allowed: false,
    caseId: '8:calc-sum-revenue',
    exists: false,
    id: 'ev-blocked',
    kind: 'missing',
    metricName: 'external.trace',
    path: '/var/data/restricted/trace.tar.gz',
    reason: 'Path is outside the allowed evidence roots. Pass --evidence-root to allow it.',
    roundIndex: 0,
    taskId: STORY_TASK_ID_SECONDARY,
  },
]

export const STORY_EVIDENCE_TREE: FileTreeResponse = {
  entries: [
    { contentType: 'application/json', kind: 'file', path: 'result.json', previewKind: 'json', size: 1_120 },
    { contentType: 'application/x-ndjson', kind: 'file', path: 'auv-runs/records.jsonl', previewKind: 'jsonl', size: 14_200 },
    ...SAMPLE_SCREENSHOT_FRAMES.map(frame => ({
      contentType: 'image/svg+xml',
      kind: 'file' as const,
      path: frame.path,
      previewKind: 'image' as const,
      size: 2_890,
    })),
    { contentType: 'text/plain', kind: 'file', path: 'calc/stdout.log', previewKind: 'text', size: 1_920 },
  ],
  truncated: false,
}

export const STORY_SCREENSHOT_TIMELINE: ScreenshotTimeline = {
  frames: SAMPLE_SCREENSHOT_FRAMES.map((frame, index) => ({
    artifactId: frame.artifactId,
    contentType: 'image/svg+xml',
    occurredAt: new Date(Date.parse('2026-12-26T16:14:00.000Z') + index * 3_500).toISOString(),
    path: frame.path,
    purpose: frame.purpose,
    runId: `auv-run-${index + 1}`,
  })),
}

export const STORY_EXTERNAL_LOGS: ExternalLogsResponse = {
  correlation: {
    keys: ['8:calc-sum-revenue', 'calc/sum-q4-revenue'],
    podNames: ['osworld-vm-pod-04'],
    window: { from: '2026-12-26T16:14:00.000Z', to: '2026-12-26T16:14:17.000Z' },
  },
  files: [{ matched: 4, path: '.vieval/logs/osworld-runner.jsonl' }],
  lines: [
    { file: '.vieval/logs/osworld-runner.jsonl', line: 104, record: { command: 'pod.allocate', level: 'info', message: 'Allocated VM pod osworld-vm-pod-04', pod: 'osworld-vm-pod-04', scope: 'runner', time: '2026-12-26T16:14:00.120Z' } },
    { file: '.vieval/logs/osworld-runner.jsonl', line: 109, record: { command: 'desktop.click', level: 'info', message: 'Captured step-01 observation (1920x1080)', pod: 'osworld-vm-pod-04', scope: 'auv', time: '2026-12-26T16:14:03.500Z' } },
    { file: '.vieval/logs/osworld-runner.jsonl', line: 118, record: { command: 'keyboard.type', level: 'warn', message: 'Retrying clipboard sync after 120ms', pod: 'osworld-vm-pod-04', scope: 'auv', time: '2026-12-26T16:14:07.220Z' } },
    { file: '.vieval/logs/osworld-runner.jsonl', line: 126, record: { command: 'file.export_csv', level: 'info', message: 'Verifier exited with status 0 (score=1.0)', pod: 'osworld-vm-pod-04', scope: 'verifier', time: '2026-12-26T16:14:16.500Z' } },
  ],
  nextOffset: null,
  total: 4,
}

export const STORY_LOGS: LogsResponse = {
  lines: [
    { caseId: '0:chrome-download-pdf', roundIndex: 0, seq: 12, stream: 'stdout', taskId: STORY_TASK_ID_PRIMARY, text: '\u001B[32m✓\u001B[0m Connected to sandbox Chromium CDP on port 9222', time: '2026-12-26T16:10:02.100Z' },
    { caseId: '0:chrome-download-pdf', roundIndex: 0, seq: 15, stream: 'stdout', taskId: STORY_TASK_ID_PRIMARY, text: 'Downloaded invoice-2026-12.pdf (142 KiB) in 840ms', time: '2026-12-26T16:10:04.510Z' },
    { caseId: '1:chrome-bookmarks-sort', roundIndex: 0, seq: 24, stream: 'stderr', taskId: STORY_TASK_ID_PRIMARY, text: '\u001B[33mWARN\u001B[0m Rate limit 429 from inference gateway; backing off 400ms (retry 1/2)', time: '2026-12-26T16:11:04.120Z' },
    { caseId: '3:chrome-export-har', roundIndex: 0, seq: 39, stream: 'stderr', taskId: STORY_TASK_ID_PRIMARY, text: '\u001B[31mFAIL\u001B[0m AssertionError: Expected 12 HAR entries, received 4', time: '2026-12-26T16:12:31.400Z' },
    { caseId: '8:calc-sum-revenue', roundIndex: 0, seq: 61, stream: 'stdout', taskId: STORY_TASK_ID_SECONDARY, text: '\u001B[36mINFO\u001B[0m LibreOffice Calc formula =SUM(B2:B14) evaluated to 148290.50', time: '2026-12-26T16:14:04.900Z' },
    { caseId: '11:calc-conditional-fmt', roundIndex: 0, seq: 88, stream: 'stderr', taskId: STORY_TASK_ID_SECONDARY, text: '\u001B[31mTIMEOUT\u001B[0m Case exceeded 60000ms budget while awaiting Save dialog', time: '2026-12-26T16:18:00.000Z' },
  ],
  nextOffset: null,
  total: 6,
}

export const STORY_OTEL_TRACES: OtelTracesResponse = {
  source: 'events',
  spans: [
    { attributes: { 'vieval.run.id': 'run-ended-a8f3', 'vieval.workspace': 'main-eval' }, endTime: '2026-12-26T14:24:15.000Z', kind: 'run', name: 'run:run-ended-a8f3', spanId: 'sp-run', startTime: '2026-12-26T14:00:00.000Z', status: 'ok' },
    { attributes: { 'vieval.project.id': 'osworld' }, endTime: '2026-12-26T14:24:15.000Z', kind: 'project', name: 'project:osworld', parentSpanId: 'sp-run', spanId: 'sp-proj', startTime: '2026-12-26T14:00:00.200Z', status: 'ok' },
    { attributes: { 'matrix.model': 'gpt-5.5', 'matrix.suite': 'desktop' }, endTime: '2026-12-26T14:12:00.000Z', kind: 'task', name: 'task:desktop (gpt-5.5)', parentSpanId: 'sp-proj', spanId: 'sp-task-1', startTime: '2026-12-26T14:00:00.500Z', status: 'error' },
    { attributes: { 'vieval.round': 0 }, endTime: '2026-12-26T14:06:00.000Z', kind: 'round', name: 'round #1', parentSpanId: 'sp-task-1', spanId: 'sp-round-1', startTime: '2026-12-26T14:00:00.800Z', status: 'ok' },
    { attributes: { 'vieval.case.name': 'chrome/download-invoice-pdf', 'vieval.score.exact': 1 }, endTime: '2026-12-26T14:00:15.000Z', kind: 'case', name: 'chrome/download-invoice-pdf', parentSpanId: 'sp-round-1', spanId: 'sp-case-1', startTime: '2026-12-26T14:00:00.900Z', status: 'ok' },
    { attributes: { 'vieval.case.name': 'chrome/export-network-har', 'vieval.score.exact': 0 }, endTime: '2026-12-26T14:01:02.000Z', kind: 'case', name: 'chrome/export-network-har', parentSpanId: 'sp-round-1', spanId: 'sp-case-2', startTime: '2026-12-26T14:00:30.600Z', status: 'error' },
    { attributes: { 'vieval.retry': 1 }, endTime: '2026-12-26T14:01:01.900Z', kind: 'try', name: 'try #2', parentSpanId: 'sp-case-2', spanId: 'sp-try-2', startTime: '2026-12-26T14:00:48.000Z', status: 'error' },
    { attributes: { 'matrix.model': 'gpt-5.5', 'matrix.suite': 'office' }, endTime: '2026-12-26T14:24:14.000Z', kind: 'task', name: 'task:office (gpt-5.5)', parentSpanId: 'sp-proj', spanId: 'sp-task-2', startTime: '2026-12-26T14:12:01.000Z', status: 'ok' },
  ],
  traceId: '4bf92f3577b34da6a3ce929d0e0e4736',
}

export const STORY_OTEL_LOGS: OtelLogsResponse = {
  records: [
    { attributes: { caseId: '0:chrome-download-pdf' }, body: 'Case passed with exact=1.00 in 14.2s', severity: 'INFO', spanId: 'sp-case-1', time: '2026-12-26T14:00:15.000Z' },
    { attributes: { caseId: '1:chrome-bookmarks-sort' }, body: 'Upstream 429 rate limit; scheduled automatic retry #1', severity: 'WARN', spanId: 'sp-round-1', time: '2026-12-26T14:00:24.100Z' },
    { attributes: { caseId: '3:chrome-export-har' }, body: 'AssertionError: Expected 12 HAR entries, received 4', severity: 'ERROR', spanId: 'sp-case-2', time: '2026-12-26T14:01:02.000Z' },
  ],
  source: 'events',
}

export const STORY_OTEL_METRICS: OtelMetricsResponse = {
  metrics: [
    {
      dataPoints: [
        { attributes: { case: 'chrome/download-invoice-pdf' }, time: '2026-12-26T14:00:15.000Z', value: 14_200 },
        { attributes: { case: 'chrome/export-network-har' }, time: '2026-12-26T14:01:02.000Z', value: 31_400 },
        { attributes: { case: 'calc/sum-q4-revenue' }, time: '2026-12-26T14:14:16.000Z', value: 16_700 },
      ],
      name: 'vieval.case.duration_ms',
      type: 'gauge',
    },
    {
      dataPoints: [
        { attributes: { task: 'desktop' }, time: '2026-12-26T14:12:00.000Z', value: 0.693 },
        { attributes: { task: 'office' }, time: '2026-12-26T14:24:14.000Z', value: 0.787 },
      ],
      name: 'vieval.score.exact',
      type: 'gauge',
    },
  ],
  source: 'events',
}
