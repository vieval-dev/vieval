<script setup lang="ts">
import type { ScoreDefinition, ScoreSummary } from '../../../src/shared/contract'

import MetricInfo from './MetricInfo.vue'

import {
  makeScoreSummary,
  STORY_CASE_TABLE,
  STORY_COLUMN_DEFINITIONS,
  STORY_METRICS_RESPONSE,
  STORY_SCORE_DEFINITIONS,
} from '../../../stories/fixtures'
import { metricDefinition, metricLabel } from '../caseMetrics'
import { scoreColumn } from '../scores'

const definitionOf = (name: string) => metricDefinition(name, STORY_COLUMN_DEFINITIONS)
const labelOf = (name: string) => metricLabel(name, STORY_COLUMN_DEFINITIONS)
const valuesOf = (name: string) => STORY_CASE_TABLE.rows.map(row => row.numbers[name] ?? row.categories[name])

const exactSummary: ScoreSummary = STORY_METRICS_RESPONSE.scores.find(series => series.name === 'exact')?.summary
  ?? makeScoreSummary('exact', 0.74, 13, 16, { errored: 2, timeout: 1 })
const judgeSummary: ScoreSummary = STORY_METRICS_RESPONSE.scores.find(series => series.name === 'judge_quality')?.summary
  ?? makeScoreSummary('judge_quality', 0.81, 13, 16, { errored: 2, timeout: 1 })
const completionSummary: ScoreSummary = makeScoreSummary('completion', 13 / 16, 13, 16, { errored: 2, timeout: 1 })

const derivedScoreDefinition: ScoreDefinition = {
  combine: {
    inputs: [
      { name: 'exact' },
      { atLeast: 0.75, name: 'judge_quality' },
    ],
    kind: 'all',
  },
  description: {
    'en': 'Passes only when exact verification succeeds and the LLM judge rates quality at or above 75%.',
    'zh-Hans': '仅在精确匹配通过且评委质量分不低于 75% 时判定通过。',
  },
  errors: 'zero',
  grader: { id: 'derived:overall', kind: 'rule', version: '1.0.0' },
  label: { 'en': 'Overall Pass', 'zh-Hans': '综合通过' },
  name: 'overall_pass',
  primary: true,
  rank: 1,
}
const derivedColumn = scoreColumn(derivedScoreDefinition, [...STORY_SCORE_DEFINITIONS, derivedScoreDefinition])
const derivedSummary = makeScoreSummary('overall_pass', 0.688, 11, 16, { errored: 2, grader_failed: 1, timeout: 1 })
const derivedValues = [1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0]
</script>

<template>
  <Story title="Metric Info" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="numeric-metric" title="Numeric Metric Triggers">
      <div :class="['p-6 min-h-64 flex flex-wrap items-start gap-3']">
        <MetricInfo
          name="latency_ms"
          :definition="definitionOf('latency_ms')"
          :values="valuesOf('latency_ms')"
          :current="31_400"
        >
          <button type="button" :class="['option-trigger cursor-help']">
            <span :class="['muted']">{{ labelOf('latency_ms') }}</span>
            <span :class="['mono font-medium']">31.4s</span>
          </button>
        </MetricInfo>

        <MetricInfo
          name="tokens_total"
          :definition="definitionOf('tokens_total')"
          :values="valuesOf('tokens_total')"
        >
          <button type="button" :class="['option-trigger cursor-help']">
            <span :class="['muted']">{{ labelOf('tokens_total') }}</span>
            <span :class="['mono font-medium']">97.2K</span>
          </button>
        </MetricInfo>

        <MetricInfo
          name="steps"
          :definition="definitionOf('steps')"
          :values="valuesOf('steps')"
          :current="16"
        >
          <button type="button" :class="['option-trigger cursor-help']">
            <span :class="['muted']">{{ labelOf('steps') }}</span>
            <span :class="['mono font-medium']">16</span>
          </button>
        </MetricInfo>

        <MetricInfo
          name="cost_usd"
          :definition="definitionOf('cost_usd')"
          :values="valuesOf('cost_usd')"
        >
          <button type="button" :class="['option-trigger cursor-help']">
            <span :class="['muted']">{{ labelOf('cost_usd') }}</span>
            <span :class="['mono font-medium']">$0.14</span>
          </button>
        </MetricInfo>
      </div>
    </Variant>

    <Variant id="categorical-metric" title="Categorical Metric Triggers">
      <div :class="['p-6 min-h-64 flex flex-wrap items-start gap-3']">
        <MetricInfo
          name="app"
          :definition="definitionOf('app')"
          :values="valuesOf('app')"
          current="vscode"
        >
          <button type="button" :class="['option-trigger cursor-help']">
            <span :class="['muted']">{{ labelOf('app') }}</span>
            <span :class="['mono font-medium']">vscode</span>
          </button>
        </MetricInfo>

        <MetricInfo
          name="difficulty"
          :definition="definitionOf('difficulty')"
          :values="valuesOf('difficulty')"
          current="hard"
        >
          <button type="button" :class="['option-trigger cursor-help']">
            <span :class="['muted']">{{ labelOf('difficulty') }}</span>
            <span :class="['mono font-medium']">hard</span>
          </button>
        </MetricInfo>
      </div>
    </Variant>

    <Variant id="score-with-summary" title="Score with Summary & Completion">
      <div :class="['p-6 min-h-72 flex flex-wrap items-start gap-4']">
        <MetricInfo
          name="exact"
          :definition="definitionOf('exact')"
          :values="valuesOf('exact')"
          :summary="exactSummary"
          :completion="completionSummary"
        >
          <span :class="['card px-3 py-2 inline-flex items-baseline gap-2 cursor-help']">
            <span :class="['text-lg font-semibold tabular-nums']">74.0%</span>
            <span :class="['text-xs muted']">{{ labelOf('exact') }}</span>
          </span>
        </MetricInfo>

        <MetricInfo
          name="judge_quality"
          :definition="definitionOf('judge_quality')"
          :values="valuesOf('judge_quality')"
          :summary="judgeSummary"
          :completion="completionSummary"
        >
          <span :class="['card px-3 py-2 inline-flex items-baseline gap-2 cursor-help']">
            <span :class="['text-lg font-semibold tabular-nums']">81.0%</span>
            <span :class="['text-xs muted']">{{ labelOf('judge_quality') }}</span>
          </span>
        </MetricInfo>

        <MetricInfo
          name="overall_pass"
          :definition="derivedColumn"
          :values="derivedValues"
          :summary="derivedSummary"
          :completion="completionSummary"
        >
          <span :class="['card px-3 py-2 inline-flex items-baseline gap-2 cursor-help']">
            <span :class="['text-lg font-semibold tabular-nums']">68.8%</span>
            <span :class="['text-xs muted']">Overall Pass (Derived)</span>
          </span>
        </MetricInfo>
      </div>
    </Variant>

    <Variant id="combined-overview" title="Combined Triggers Row">
      <div :class="['p-6 min-h-64 flex flex-col gap-3']">
        <p :class="['m-0 text-xs muted']">
          Hover any chip to inspect its hover card (score summary, numeric histogram, or category breakdown).
        </p>
        <div :class="['flex flex-wrap items-center gap-2']">
          <MetricInfo
            name="exact"
            :definition="definitionOf('exact')"
            :values="valuesOf('exact')"
            :summary="exactSummary"
            :completion="completionSummary"
          >
            <span :class="['badge state-passed cursor-help inline-flex items-center gap-1']">
              <span class="i-mingcute-award-line" aria-hidden="true" />Exact 74.0%
            </span>
          </MetricInfo>

          <MetricInfo
            name="latency_ms"
            :definition="definitionOf('latency_ms')"
            :values="valuesOf('latency_ms')"
            :current="18_500"
          >
            <span :class="['badge state-neutral cursor-help inline-flex items-center gap-1']">
              <span class="i-mingcute-time-line" aria-hidden="true" />Latency 18.5s
            </span>
          </MetricInfo>

          <MetricInfo
            name="app"
            :definition="definitionOf('app')"
            :values="valuesOf('app')"
            current="chrome"
          >
            <span :class="['badge state-neutral cursor-help inline-flex items-center gap-1']">
              <span class="i-mingcute-appstore-line" aria-hidden="true" />App: chrome
            </span>
          </MetricInfo>
        </div>
      </div>
    </Variant>
  </Story>
</template>
