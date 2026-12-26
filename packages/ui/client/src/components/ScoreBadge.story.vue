<script setup lang="ts">
import type { ScoreRecordedData } from 'vieval/events'

import type { ScoreDefinition } from '../../../src/shared/contract'

import ScoreBadge from './ScoreBadge.vue'

const definitions: ScoreDefinition[] = [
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
    grader: { id: 'judge:gpt-5.5', kind: 'model', model: 'gpt-5.5', reducer: 'median', version: '2026-11', votes: 3 },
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

const programmaticRecord: ScoreRecordedData = {
  grader: { id: 'verifier:exact', kind: 'rule', version: '2.1.0' },
  metadata: {
    checksum: 'sha256:8f31c9a0d2e4',
    expectedTotal: 148_290.5,
    receivedTotal: 148_290.5,
  },
  name: 'exact',
  rationale: 'Exported CSV checksum and summed Q4 total matched ground truth exactly.',
  value: 1,
}

const llmJudgeRecord: ScoreRecordedData = {
  grader: { id: 'judge:gpt-5.5', kind: 'model', model: 'gpt-5.5', reducer: 'median', version: '2026-11', votes: 3 },
  metadata: {
    rubricVersion: 'v4',
    subscores: { completeness: 1, efficiency: 0.88, precision: 0.9 },
    votes: [0.9, 0.92, 0.95],
  },
  name: 'judge_quality',
  rationale: 'The agent located q4-revenue.ods, verified the SUM(B2:B14) formula range, and exported a valid UTF-8 CSV in 6 steps without redundant retries.',
  value: 0.92,
}

const unscoredRecord: ScoreRecordedData = {
  grader: { id: 'judge:gpt-5.5', kind: 'model', model: 'gpt-5.5', version: '2026-11' },
  name: 'judge_quality',
  rationale: 'Judge returned truncated JSON after 2 retries (HTTP 502 from upstream gateway).',
  unscored: { reason: 'grader_failed' },
}

const efficiencyRecord: ScoreRecordedData = {
  grader: { id: 'heuristic:efficiency', kind: 'rule', version: '1.0.0' },
  name: 'tool_efficiency',
  rationale: '6 of 7 tool invocations directly advanced document state.',
  value: 0.857,
}

const judgeCallsHref = '#/runs/run-ended-a8f3/tasks/evals%2Fosworld%2Foffice.eval.ts/cases/8%3Acalc-sum-revenue?tab=inference&grader=judge%3Agpt-5.5'
</script>

<template>
  <Story title="Score Badge" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="programmatic-verifier" title="Programmatic Verifier Score">
      <div :class="['p-4 min-h-64 w-[440px] max-w-full flex flex-col items-end gap-2']">
        <p :class="['text-xs muted self-start m-0']">
          Click the badge to open its verifier rationale and metadata popover.
        </p>
        <ScoreBadge
          name="exact"
          text="100.0%"
          :call-count="0"
          :definitions="definitions"
          :record="programmaticRecord"
        />
      </div>
    </Variant>

    <Variant id="llm-judge" title="LLM Judge Score with Rationale & Calls Link">
      <div :class="['p-4 min-h-72 w-[440px] max-w-full flex flex-col items-end gap-2']">
        <p :class="['text-xs muted self-start m-0']">
          Click the badge to inspect the LLM judge rationale, votes metadata, and inference calls link.
        </p>
        <ScoreBadge
          name="judge_quality"
          text="92.0%"
          :call-count="3"
          :calls-href="judgeCallsHref"
          :definitions="definitions"
          :record="llmJudgeRecord"
        />
      </div>
    </Variant>

    <Variant id="unscored" title="Unscored Badge">
      <div :class="['p-4 min-h-64 w-[440px] max-w-full flex flex-col items-end gap-2']">
        <p :class="['text-xs muted self-start m-0']">
          Unscored records render in the interrupted amber style and surface the failure reason.
        </p>
        <ScoreBadge
          name="judge_quality"
          text="grader failed"
          :call-count="1"
          :calls-href="judgeCallsHref"
          :definitions="definitions"
          :record="unscoredRecord"
        />
      </div>
    </Variant>

    <Variant id="case-badge-row" title="Case Header Score Row">
      <div :class="['p-4 min-h-72 w-[560px] max-w-full flex flex-wrap items-start justify-end gap-2']">
        <ScoreBadge
          name="exact"
          text="100.0%"
          :call-count="0"
          :definitions="definitions"
          :record="programmaticRecord"
        />
        <ScoreBadge
          name="judge_quality"
          text="92.0%"
          :call-count="3"
          :calls-href="judgeCallsHref"
          :definitions="definitions"
          :record="llmJudgeRecord"
        />
        <ScoreBadge
          name="tool_efficiency"
          text="85.7%"
          :call-count="0"
          :definitions="definitions"
          :record="efficiencyRecord"
        />
        <ScoreBadge
          name="judge_quality"
          text="grader failed"
          :call-count="1"
          :calls-href="judgeCallsHref"
          :definitions="definitions"
          :record="unscoredRecord"
        />
      </div>
    </Variant>
  </Story>
</template>
