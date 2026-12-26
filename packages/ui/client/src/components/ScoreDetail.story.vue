<script setup lang="ts">
import type { ScoreRecordedData } from 'vieval/events'

import type { ScoreDefinition } from '../../../src/shared/contract'

import ScoreDetail from './ScoreDetail.vue'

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
    combine: {
      inputs: [
        { name: 'exact', weight: 2 },
        { name: 'judge_quality', weight: 1 },
      ],
      kind: 'weighted',
    },
    description: {
      'en': 'Weighted combination of deterministic verification and judge rubric score.',
      'zh-Hans': '精确验证与评委质量分的加权综合得分。',
    },
    label: { 'en': 'Composite Quality', 'zh-Hans': '综合质量' },
    name: 'composite_quality',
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
    expectedRows: 14,
    matchedRows: 14,
    outputPath: '/tmp/report.csv',
  },
  name: 'exact',
  rationale: 'Exported CSV checksum and summed Q4 revenue (148,290.5) matched ground truth exactly.',
  value: 1,
}

const llmJudgeRecord: ScoreRecordedData = {
  grader: { id: 'judge:gpt-5.5', kind: 'model', model: 'gpt-5.5', reducer: 'median', version: '2026-11', votes: 3 },
  metadata: {
    promptHash: 'r4-9b1f2c',
    rubric: {
      completeness: 1,
      efficiency: 0.88,
      precision: 0.9,
    },
    votes: [0.9, 0.92, 0.95],
  },
  name: 'judge_quality',
  rationale: [
    'Step 1-3: The agent opened q4-revenue.ods and verified all 13 revenue rows in column B before entering the SUM formula.',
    'Step 4-6: Exported the sheet as UTF-8 CSV with comma delimiters and verified the generated file header.',
    'Minor deduction: Opened the export dialog twice before confirming UTF-8 encoding.',
  ].join('\n\n'),
  value: 0.92,
}

const derivedRecord: ScoreRecordedData = {
  derived: true,
  name: 'composite_quality',
  value: 0.973,
}

const unscoredRecord: ScoreRecordedData = {
  grader: { id: 'judge:gpt-5.5', kind: 'model', model: 'gpt-5.5', version: '2026-11' },
  metadata: {
    attempts: 2,
    httpStatus: 502,
    requestId: 'req_91a8f20411b2',
  },
  name: 'judge_quality',
  rationale: 'Upstream inference gateway returned 502 Bad Gateway before judge rubric JSON could be parsed.',
  unscored: { reason: 'grader_failed' },
}

const judgeCallsHref = '#/runs/run-ended-a8f3/tasks/evals%2Fosworld%2Foffice.eval.ts/cases/8%3Acalc-sum-revenue?tab=inference&grader=judge%3Agpt-5.5'
</script>

<template>
  <Story title="Score Detail" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="programmatic-verifier" title="Programmatic Score Detail">
      <div :class="['floating p-3 w-80 max-w-full']">
        <ScoreDetail
          name="exact"
          text="100.0%"
          :call-count="0"
          :definitions="definitions"
          :record="programmaticRecord"
        />
      </div>
    </Variant>

    <Variant id="llm-judge" title="LLM Judge with Rationale, Metadata & Calls Link">
      <div :class="['floating p-3 w-80 max-w-full']">
        <ScoreDetail
          name="judge_quality"
          text="92.0%"
          :call-count="3"
          :calls-href="judgeCallsHref"
          :definitions="definitions"
          :record="llmJudgeRecord"
        />
      </div>
    </Variant>

    <Variant id="derived-score" title="Derived Score with Formula & Input Graders">
      <div :class="['floating p-3 w-80 max-w-full']">
        <ScoreDetail
          name="composite_quality"
          text="97.3%"
          :call-count="0"
          :definitions="definitions"
          :record="derivedRecord"
        />
      </div>
    </Variant>

    <Variant id="unscored" title="Unscored Detail">
      <div :class="['floating p-3 w-80 max-w-full']">
        <ScoreDetail
          name="judge_quality"
          text="grader failed"
          :call-count="1"
          :calls-href="judgeCallsHref"
          :definitions="definitions"
          :record="unscoredRecord"
        />
      </div>
    </Variant>

    <Variant id="no-record" title="Not Recorded">
      <div :class="['floating p-3 w-80 max-w-full']">
        <ScoreDetail
          name="tool_efficiency"
          text="—"
          :call-count="0"
          :definitions="definitions"
        />
      </div>
    </Variant>
  </Story>
</template>
