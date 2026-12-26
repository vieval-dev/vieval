<script setup lang="ts">
import type { PointAxisReading } from './ComparePointCard.vue'

import { ref } from 'vue'

import ComparePointCard from './ComparePointCard.vue'

import {
  STORY_COMPARE_AXES,
  STORY_COMPARE_DELTAS,
  STORY_COMPARE_INTERVALS,
  STORY_COMPARISON_RESPONSE,
} from '../../../stories/fixtures'
import { columnDefinitions } from '../caseMetrics'
import { formatAxisDelta, formatAxisValue } from '../comparison'
import { href } from '../router'

const definitions = columnDefinitions(
  STORY_COMPARISON_RESPONSE.metricDefinitions,
  STORY_COMPARISON_RESPONSE.scoreDefinitions,
)

const exactAxis = STORY_COMPARE_AXES.find(axis => axis.name === 'exact') ?? STORY_COMPARE_AXES[0]!
const durationAxis = STORY_COMPARE_AXES.find(axis => axis.name === 'duration') ?? STORY_COMPARE_AXES.at(-1)!

const lastAction = ref<string>('None')
const pinned = ref(true)

function readingsFor(columnId: string, includeDelta: boolean): PointAxisReading[] {
  return [exactAxis, durationAxis].flatMap((axis) => {
    const value = STORY_COMPARE_INTERVALS.get(axis.name)?.get(columnId)
    if (value == null)
      return []
    return [{
      axis,
      delta: includeDelta ? STORY_COMPARE_DELTAS.get(axis.name)?.get(columnId) : undefined,
      formatDelta: number => formatAxisDelta(number, axis, definitions),
      formatValue: number => formatAxisValue(number, axis, definitions),
      value,
    }]
  })
}

const claudeReadings = readingsFor('col-claude-4.5', true)
const baselineReadings = readingsFor('col-gpt-5.5', false)
const geminiReadings = readingsFor('col-gemini-3', true)
const llamaReadings = readingsFor('col-llama-4', true)
</script>

<template>
  <Story title="Compare Point Card" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstCheckbox v-model="pinned" title="Pinned actions" />
    </template>

    <Variant id="non-baseline-pinned" title="Non-Baseline Pinned Card">
      <div :class="['flex flex-col items-start gap-3 p-4 min-h-48']">
        <div :class="['floating p-3 w-76 max-w-full']">
          <ComparePointCard
            label="claude-4.5-sonnet"
            baseline-label="gpt-5.5"
            :href="href({ name: 'run', runKey: 'run-col-claude-4.5' })"
            :is-baseline="false"
            :pinned="pinned"
            :readings="claudeReadings"
            @baseline="lastAction = 'useAsBaseline(claude-4.5-sonnet)'"
            @hide="lastAction = 'hide(claude-4.5-sonnet)'"
            @unpin="lastAction = 'unpin(claude-4.5-sonnet)'"
          />
        </div>
        <span :class="['text-xs muted mono']">Last action: {{ lastAction }}</span>
      </div>
    </Variant>

    <Variant id="baseline-card" title="Baseline Card">
      <div :class="['p-4 min-h-48']">
        <div :class="['floating p-3 w-76 max-w-full']">
          <ComparePointCard
            label="gpt-5.5"
            :href="href({ name: 'run', runKey: 'run-col-gpt-5.5' })"
            :is-baseline="true"
            :pinned="pinned"
            :readings="baselineReadings"
            @unpin="lastAction = 'unpin(gpt-5.5)'"
          />
        </div>
      </div>
    </Variant>

    <Variant id="running-column" title="Running Column Card">
      <div :class="['p-4 min-h-48']">
        <div :class="['floating p-3 w-76 max-w-full']">
          <ComparePointCard
            label="gemini-3-pro"
            baseline-label="gpt-5.5"
            :href="href({ name: 'run', runKey: 'run-col-gemini-3' })"
            :is-baseline="false"
            :pinned="pinned"
            :running="true"
            :readings="geminiReadings"
            @baseline="lastAction = 'useAsBaseline(gemini-3-pro)'"
            @hide="lastAction = 'hide(gemini-3-pro)'"
            @unpin="lastAction = 'unpin(gemini-3-pro)'"
          />
        </div>
      </div>
    </Variant>

    <Variant id="tradeoff-column" title="Score vs Latency Trade-Off (Pinned)">
      <div :class="['p-4 min-h-48']">
        <div :class="['floating p-3 w-76 max-w-full']">
          <ComparePointCard
            label="llama-4-maverick"
            baseline-label="gpt-5.5"
            :href="href({ name: 'run', runKey: 'run-col-llama-4' })"
            :is-baseline="false"
            :pinned="true"
            :readings="llamaReadings"
          />
        </div>
      </div>
    </Variant>
  </Story>
</template>
