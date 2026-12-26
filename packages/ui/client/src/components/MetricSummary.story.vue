<script setup lang="ts">
import type { ScoreDefinition, ScoreSummary } from '../../../src/shared/contract'
import type { ColumnDefinition } from '../scores'

import { ref } from 'vue'

import MetricSummary from './MetricSummary.vue'

import { makeScoreSummary, STORY_METRICS_RESPONSE } from '../../../stories/fixtures'
import { scoreColumn } from '../scores'

const currentLatency = ref(26_100)

const latencyDefinition: ColumnDefinition = {
  better: 'lower',
  description: {
    'en': 'End-to-end wall-clock latency from case start to verifier completion.',
    'zh-Hans': '从用例开始到验证器结束的端到端耗时。',
  },
  label: { 'en': 'Latency', 'zh-Hans': '耗时' },
  name: 'latency_ms',
  unit: 'ms',
}

const latencyValues = STORY_METRICS_RESPONSE.numeric[0]!.points.map(point => point.value)

const appDefinition: ColumnDefinition = {
  description: {
    'en': 'Primary desktop application targeted by each benchmark case.',
    'zh-Hans': '每个基准用例涉及的主要桌面应用。',
  },
  label: { 'en': 'Application', 'zh-Hans': '应用分类' },
  name: 'app',
}

const appValues = [
  'chrome',
  'chrome',
  'chrome',
  'chrome',
  'chrome',
  'vscode',
  'vscode',
  'vscode',
  'vscode',
  'calc',
  'calc',
  'calc',
  'writer',
  'writer',
  'writer',
  'gimp',
  'gimp',
  'thunderbird',
  'vlc',
  'terminal',
]

const scoreDefinitions: ScoreDefinition[] = [
  {
    description: {
      'en': 'Exact match against ground-truth verifier after task completion.',
      'zh-Hans': '任务完成后与基准验证器进行精确比对得到的分数。',
    },
    errors: 'zero',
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
      'en': 'Weighted blend of deterministic exact verification and LLM rubric score.',
      'zh-Hans': '精确验证与评委质量分的加权综合得分。',
    },
    label: { 'en': 'Composite Quality', 'zh-Hans': '综合质量' },
    name: 'composite_quality',
  },
]

const exactColumn = scoreColumn(scoreDefinitions[0]!, scoreDefinitions)
const exactSummary: ScoreSummary = makeScoreSummary('exact', 0.74, 13, 16, { errored: 2, timeout: 1 })
const completionSummary: ScoreSummary = makeScoreSummary('completion', 13 / 16, 13, 16, { errored: 2, timeout: 1 })
const exactValues = [1, 1, 1, 0, 1, 0.85, 0, undefined, 1, 0.72, 1, undefined, 1, 0, 1, undefined]

const derivedColumn = scoreColumn(scoreDefinitions[2]!, scoreDefinitions)
const derivedSummary: ScoreSummary = makeScoreSummary('composite_quality', 0.812, 13, 16, { input_unscored: 3 })
const derivedValues = [0.98, 0.96, 0.97, 0.14, 0.99, 0.86, 0.12, undefined, 0.98, 0.74, 0.97, undefined, 0.97, 0.17, 0.96, undefined]
</script>

<template>
  <Story title="Metric Summary" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstSlider
        v-model="currentLatency"
        title="Current latency (ms)"
        :min="9000"
        :max="60000"
        :step="500"
      />
    </template>

    <Variant id="numeric-distribution" title="Numeric Metric with Distribution & Current Value">
      <div :class="['floating p-3 inline-block']">
        <MetricSummary
          name="latency_ms"
          :definition="latencyDefinition"
          :values="latencyValues"
          :current="currentLatency"
        />
      </div>
    </Variant>

    <Variant id="categorical-breakdown" title="Categorical Metric Breakdown">
      <div :class="['floating p-3 inline-block']">
        <MetricSummary
          name="app"
          :definition="appDefinition"
          :values="appValues"
          current="vscode"
        />
      </div>
    </Variant>

    <Variant id="score-with-completion" title="Score Summary with Completion">
      <div :class="['floating p-3 inline-block']">
        <MetricSummary
          name="exact"
          :definition="exactColumn"
          :values="exactValues"
          :summary="exactSummary"
          :completion="completionSummary"
          :current="0.85"
        />
      </div>
    </Variant>

    <Variant id="derived-score-formula" title="Derived Score with Formula">
      <div :class="['floating p-3 inline-block']">
        <MetricSummary
          name="composite_quality"
          :definition="derivedColumn"
          :values="derivedValues"
          :summary="derivedSummary"
          :completion="completionSummary"
        />
      </div>
    </Variant>
  </Story>
</template>
