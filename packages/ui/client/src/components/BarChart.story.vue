<script setup lang="ts">
import type { BarDatum } from './BarChart.vue'

import BarChart from './BarChart.vue'

import { STORY_SCORES_RESPONSE } from '../../../stories/fixtures'
import { formatCompact, formatDuration } from '../format'

const modelComparisonSeries = ['gpt-5.5', 'claude-4.5-sonnet', 'gemini-3-pro']

const modelComparisonData: BarDatum[] = [
  { href: '#chrome', label: 'desktop · chrome', values: [0.82, 0.88, 0.76] },
  { href: '#vscode', label: 'desktop · vscode', values: [0.79, 0.84, 0.72] },
  { label: 'office · calc', values: [0.74, 0.81, 0.69] },
  { label: 'office · writer', values: [0.86, 0.91, 0.83] },
  { label: 'desktop · gimp', values: [0.64, null, 0.58] },
]

const singleSeriesData: BarDatum[] = STORY_SCORES_RESPONSE.byTask.map(task => ({
  label: task.displayName,
  values: [task.scoring.scores.find(summary => summary.name === 'exact')?.mean ?? null],
}))

const latencySeries = ['Mean', 'P95']

const latencyData: BarDatum[] = [
  { label: 'chrome', values: [18_475, 31_400] },
  { label: 'vscode', values: [33_775, 55_000] },
  { label: 'calc', values: [32_000, 60_000] },
  { label: 'writer', values: [29_600, 47_100] },
  { label: 'gimp', values: [28_600, 41_200] },
]

const tokenSeries = ['Input tokens', 'Output tokens']

const tokenData: BarDatum[] = [
  { label: 'gpt-5.5', values: [8_420, 1_940] },
  { label: 'claude-4.5-sonnet', values: [9_180, 2_310] },
  { label: 'gemini-3-pro', values: [6_740, 1_480] },
]

function formatTokens(value: number): string {
  return `${formatCompact(value)} tok`
}
</script>

<template>
  <Story
    title="Bar Chart"
    group="charts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="multi-series" title="Multi-Series Model Comparison">
      <div :class="['w-[720px] max-w-full card p-4']">
        <BarChart
          :data="modelComparisonData"
          :series="modelComparisonSeries"
        />
      </div>
    </Variant>

    <Variant id="single-series" title="Single Series (Task Scores)">
      <div :class="['w-[720px] max-w-full card p-4']">
        <BarChart
          :data="singleSeriesData"
          :series="['Exact']"
        />
      </div>
    </Variant>

    <Variant id="custom-formatter" title="Custom Value Formatter & Scale">
      <div :class="['w-[720px] max-w-full flex flex-col gap-4']">
        <div :class="['card p-4 flex flex-col gap-2']">
          <div :class="['text-xs font-medium muted']">
            Latency per application (ms → duration)
          </div>
          <BarChart
            :data="latencyData"
            :series="latencySeries"
            :max="60_000"
            :format="formatDuration"
          />
        </div>

        <div :class="['card p-4 flex flex-col gap-2']">
          <div :class="['text-xs font-medium muted']">
            Average token budget per case (compact unit formatter)
          </div>
          <BarChart
            :data="tokenData"
            :series="tokenSeries"
            :max="10_000"
            :format="formatTokens"
          />
        </div>
      </div>
    </Variant>
  </Story>
</template>
