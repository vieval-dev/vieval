<script setup lang="ts">
import type { CompareAxis } from '../comparison'
import type { DeltaRow } from './CompareDelta.vue'

import { computed, ref } from 'vue'

import CompareDelta from './CompareDelta.vue'

import {
  STORY_COMPARE_AXES,
  STORY_COMPARE_DELTAS,
  STORY_COMPARE_INTERVALS,
  STORY_COMPARISON_RESPONSE,
} from '../../../stories/fixtures'
import { columnDefinitions } from '../caseMetrics'
import { formatAxisDelta, formatAxisValue, rowKey } from '../comparison'
import { href } from '../router'

const BASELINE_ID = 'col-gpt-5.5'
const hideOutlier = ref(false)

const definitions = columnDefinitions(
  STORY_COMPARISON_RESPONSE.metricDefinitions,
  STORY_COMPARISON_RESPONSE.scoreDefinitions,
)

const caseLabels = new Map(
  STORY_COMPARISON_RESPONSE.rows.map(row => [rowKey(row), row.caseName]),
)

const exactAxis = STORY_COMPARE_AXES.find(axis => axis.name === 'exact') ?? STORY_COMPARE_AXES[0]!
const durationAxis = STORY_COMPARE_AXES.find(axis => axis.name === 'duration') ?? STORY_COMPARE_AXES.at(-1)!

const baselineColumn = STORY_COMPARISON_RESPONSE.columns.find(column => column.id === BASELINE_ID) ?? STORY_COMPARISON_RESPONSE.columns[0]!

function baselineFor(axis: CompareAxis) {
  const interval = STORY_COMPARE_INTERVALS.get(axis.name)?.get(baselineColumn.id) ?? { high: 0, low: 0, mean: 0, n: 0 }
  return {
    href: baselineColumn.runs[0] ? href({ name: 'run', runKey: baselineColumn.runs[0].runKey }) : undefined,
    label: baselineColumn.label,
    running: baselineColumn.runs.some(run => run.state === 'running'),
    value: interval,
  }
}

function rowsFor(axis: CompareAxis, hiddenId?: string): DeltaRow[] {
  const intervals = STORY_COMPARE_INTERVALS.get(axis.name)
  const deltas = STORY_COMPARE_DELTAS.get(axis.name)
  return STORY_COMPARISON_RESPONSE.columns.flatMap((column) => {
    if (column.id === baselineColumn.id)
      return []
    const value = intervals?.get(column.id)
    const delta = deltas?.get(column.id)
    if (value == null || delta == null)
      return []
    return [{
      delta,
      hidden: hiddenId != null && column.id === hiddenId,
      href: column.runs[0] ? href({ name: 'run', runKey: column.runs[0].runKey }) : undefined,
      label: column.label,
      running: column.runs.some(run => run.state === 'running'),
      value,
    }]
  })
}

const exactBaseline = baselineFor(exactAxis)
const durationBaseline = baselineFor(durationAxis)

const exactRows = computed(() => rowsFor(exactAxis, hideOutlier.value ? 'col-llama-4' : undefined))
const durationRows = computed(() => rowsFor(durationAxis, hideOutlier.value ? 'col-llama-4' : undefined))
const narrowHiddenRows = rowsFor(exactAxis, 'col-llama-4')
</script>

<template>
  <Story title="Compare Delta" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstCheckbox v-model="hideOutlier" title="Hide llama-4-maverick" />
    </template>

    <Variant id="score-exact" title="Exact Score vs gpt-5.5">
      <div :class="['card p-4 w-[900px] max-w-full']">
        <CompareDelta
          :axis="exactAxis"
          :baseline="exactBaseline"
          :case-labels="caseLabels"
          :rows="exactRows"
          :format-value="value => formatAxisValue(value, exactAxis, definitions)"
          :format-delta="value => formatAxisDelta(value, exactAxis, definitions)"
        />
      </div>
    </Variant>

    <Variant id="duration" title="Duration vs gpt-5.5 (Lower Is Better)">
      <div :class="['card p-4 w-[900px] max-w-full']">
        <CompareDelta
          :axis="durationAxis"
          :baseline="durationBaseline"
          :case-labels="caseLabels"
          :rows="durationRows"
          :format-value="value => formatAxisValue(value, durationAxis, definitions)"
          :format-delta="value => formatAxisDelta(value, durationAxis, definitions)"
        />
      </div>
    </Variant>

    <Variant id="compact-hidden" title="Compact Width & Hidden Outlier">
      <div :class="['card p-4 w-[520px] max-w-full']">
        <CompareDelta
          :axis="exactAxis"
          :baseline="exactBaseline"
          :case-labels="caseLabels"
          :rows="narrowHiddenRows"
          :format-value="value => formatAxisValue(value, exactAxis, definitions)"
          :format-delta="value => formatAxisDelta(value, exactAxis, definitions)"
        />
      </div>
    </Variant>
  </Story>
</template>
