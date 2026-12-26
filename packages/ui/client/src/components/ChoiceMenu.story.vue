<script setup lang="ts">
import type { Choice } from './ChoiceMenu.vue'

import { shallowRef } from 'vue'

import ChoiceMenu from './ChoiceMenu.vue'

import { STORY_METRIC_DEFINITIONS, STORY_SCORE_DEFINITIONS } from '../../../stories/fixtures'
import { localize } from '../localize'

const metricChoices: Choice[] = [
  { group: 'Scores', label: 'Exact', value: 'exact' },
  { group: 'Scores', label: 'Judge Quality', value: 'judge_quality' },
  { group: 'Scores', label: 'Tool Efficiency', value: 'tool_efficiency' },
  { group: 'Metrics', label: 'Latency', value: 'latency_ms' },
  { group: 'Metrics', label: 'Total Tokens', value: 'tokens_total' },
  { group: 'Metrics', label: 'Agent Steps', value: 'steps' },
  { group: 'Metrics', label: 'Cost', value: 'cost_usd' },
]

const baselineChoices: Choice[] = [
  { label: 'gpt-5.5 · repeat=1', value: 'gpt-5.5-r1' },
  { label: 'gpt-5.5 · repeat=2', value: 'gpt-5.5-r2' },
  { label: 'claude-4.5-sonnet · repeat=1', value: 'claude-4.5-r1' },
  { label: 'baseline-vision-only', value: 'baseline-vision' },
]

const suffixMap: Record<string, string> = {
  cost_usd: 'USD',
  exact: 'primary',
  judge_quality: 'LLM',
  latency_ms: 'ms',
  steps: 'count',
  tokens_total: 'tokens',
  tool_efficiency: 'ratio',
}

interface MetricDetailInfo {
  description: string
  meta: string
  title: string
}

const detailsMap: Record<string, MetricDetailInfo> = {
  ...Object.fromEntries(STORY_SCORE_DEFINITIONS.map(def => [
    def.name,
    {
      description: localize(def.description) ?? '',
      meta: `grader: ${def.grader?.id ?? 'unknown'} (${def.grader?.kind ?? 'score'})`,
      title: localize(def.label) ?? def.name,
    },
  ])),
  ...Object.fromEntries(STORY_METRIC_DEFINITIONS.map(def => [
    def.name,
    {
      description: localize(def.description) ?? '',
      meta: [def.unit ? `unit: ${def.unit}` : '', def.better ? `${def.better} is better` : ''].filter(Boolean).join(' · '),
      title: localize(def.label) ?? def.name,
    },
  ])),
}

const selectedDefault = shallowRef('exact')
const selectedCompact = shallowRef('gpt-5.5-r1')
const selectedSuffix = shallowRef('latency_ms')
const selectedDetails = shallowRef('judge_quality')
</script>

<template>
  <Story title="Choice Menu" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="default-md" title="Default (md) with Groups">
      <div :class="['p-4 min-h-64 flex flex-wrap items-center gap-3']">
        <ChoiceMenu v-model="selectedDefault" label="Color by" :choices="metricChoices" />
        <span :class="['badge state-neutral mono']">
          model: {{ selectedDefault }}
        </span>
      </div>
    </Variant>

    <Variant id="compact-sm" title="Compact (sm) Trigger">
      <div :class="['p-4 min-h-56 w-[520px] max-w-full']">
        <div :class="['card']">
          <div :class="['card-title justify-between']">
            <span>Score Comparison</span>
            <ChoiceMenu v-model="selectedCompact" label="Baseline" size="sm" :choices="baselineChoices" />
          </div>
          <div :class="['p-3 text-xs muted']">
            Active baseline: <span :class="['mono text-neutral-900 dark:text-neutral-100']">{{ selectedCompact }}</span>
          </div>
        </div>
      </div>
    </Variant>

    <Variant id="with-suffix" title="With #suffix Slot">
      <div :class="['p-4 min-h-64 flex flex-wrap items-center gap-3']">
        <ChoiceMenu v-model="selectedSuffix" label="Y Axis" :choices="metricChoices">
          <template #suffix="{ choice }">
            {{ suffixMap[choice.value] ?? '' }}
          </template>
        </ChoiceMenu>
        <span :class="['badge state-neutral mono']">
          selected: {{ selectedSuffix }}
        </span>
      </div>
    </Variant>

    <Variant id="with-details" title="With #suffix & #details Hover Card">
      <div :class="['p-4 min-h-72 flex flex-wrap items-center gap-3']">
        <ChoiceMenu v-model="selectedDetails" label="Metric" :choices="metricChoices">
          <template #suffix="{ choice }">
            {{ suffixMap[choice.value] ?? '' }}
          </template>
          <template #details="{ value }">
            <div :class="['w-64 flex flex-col gap-1.5']">
              <div :class="['font-semibold text-neutral-900 dark:text-neutral-100']">
                {{ detailsMap[value]?.title ?? value }}
              </div>
              <p :class="['muted leading-relaxed']">
                {{ detailsMap[value]?.description ?? 'No description available.' }}
              </p>
              <div v-if="detailsMap[value]?.meta" :class="['mono text-[11px] muted pt-1 border-t border-neutral-200/50 dark:border-neutral-800/50']">
                {{ detailsMap[value]?.meta }}
              </div>
            </div>
          </template>
        </ChoiceMenu>
        <span :class="['badge state-neutral mono']">
          selected: {{ selectedDetails }}
        </span>
      </div>
    </Variant>
  </Story>
</template>
