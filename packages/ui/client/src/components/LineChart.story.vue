<script setup lang="ts">
import type { LinePoint } from './LineChart.vue'

import LineChart from './LineChart.vue'

import { STORY_METRICS_RESPONSE } from '../../../stories/fixtures'
import { formatCompact, formatDuration, formatScore } from '../format'

function seriesPoints(name: string): LinePoint[] {
  const series = STORY_METRICS_RESPONSE.numeric.find(item => item.name === name)
  return (series?.points ?? []).map((point, index) => ({
    label: point.caseId ?? `case-${index + 1}`,
    x: index + 1,
    y: Number(point.value),
  }))
}

const latencyPoints = seriesPoints('latency_ms')
const tokenPoints = seriesPoints('tokens_total')
const stepPoints = seriesPoints('steps')
const costPoints = seriesPoints('cost_usd')

const accuracyTrendPoints: LinePoint[] = [
  { label: 'ckpt-01', x: 1, y: 0.56 },
  { label: 'ckpt-02', x: 2, y: 0.61 },
  { label: 'ckpt-03', x: 3, y: 0.64 },
  { label: 'ckpt-04', x: 4, y: 0.62 },
  { label: 'ckpt-05', x: 5, y: 0.7 },
  { label: 'ckpt-06', x: 6, y: 0.74 },
  { label: 'ckpt-07', x: 7, y: 0.78 },
  { label: 'ckpt-08', x: 8, y: 0.77 },
  { label: 'ckpt-09', x: 9, y: 0.82 },
  { label: 'ckpt-10', x: 10, y: 0.85 },
  { label: 'ckpt-11', x: 11, y: 0.87 },
  { label: 'ckpt-12', x: 12, y: 0.89 },
]

/** Out-of-order x values with a constant y value to verify sorting and the flat-series axis guard. */
const constantPoints: LinePoint[] = [
  { label: 'round-3', x: 3, y: 0 },
  { label: 'round-1', x: 1, y: 0 },
  { label: 'round-4', x: 4, y: 0 },
  { label: 'round-2', x: 2, y: 0 },
]

function formatTokens(value: number): string {
  return `${formatCompact(value)} tok`
}

function formatUsd(value: number): string {
  return `$${value.toFixed(3)}`
}
</script>

<template>
  <Story
    title="Line Chart"
    group="charts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="latency-over-cases" title="Latency Over Cases">
      <div :class="['w-[720px] max-w-full card p-4']">
        <LineChart
          name="Case latency (ms)"
          :points="latencyPoints"
          :format="formatDuration"
        />
      </div>
    </Variant>

    <Variant id="accuracy-trend-caption" title="Accuracy Trend with #caption Slot">
      <div :class="['w-[720px] max-w-full card p-4']">
        <LineChart
          name="Exact match accuracy"
          :points="accuracyTrendPoints"
          :format="formatScore"
          :height="150"
        >
          <template #caption>
            <div :class="['flex items-center justify-between gap-2 mb-1']">
              <span :class="['inline-flex items-center gap-1.5 text-xs font-semibold']">
                <span class="i-mingcute-trending-up-line text-primary-600 dark:text-primary-400" aria-hidden="true" />
                Exact match across checkpoints
              </span>
              <span :class="['badge state-passed mono text-[11px]']">+33.0 pt</span>
            </div>
          </template>
        </LineChart>
      </div>
    </Variant>

    <Variant id="custom-height-formatter" title="Custom Height & Compact Formatter">
      <div :class="['w-[720px] max-w-full flex flex-col gap-4']">
        <div :class="['card p-4']">
          <LineChart
            name="Total tokens per case (height=200)"
            :points="tokenPoints"
            :height="200"
            :format="formatTokens"
          />
        </div>

        <div :class="['grid grid-cols-1 sm:grid-cols-2 gap-4']">
          <div :class="['card p-4']">
            <LineChart
              name="Agent steps"
              :points="stepPoints"
              :height="100"
            />
          </div>
          <div :class="['card p-4']">
            <LineChart
              name="Estimated spend (USD)"
              :points="costPoints"
              :height="100"
              :format="formatUsd"
            />
          </div>
        </div>
      </div>
    </Variant>

    <Variant id="constant-series" title="Constant Series & Out-of-Order Points">
      <div :class="['w-[720px] max-w-full card p-4']">
        <LineChart
          name="Parse errors per round"
          :points="constantPoints"
          :height="110"
        />
      </div>
    </Variant>
  </Story>
</template>
