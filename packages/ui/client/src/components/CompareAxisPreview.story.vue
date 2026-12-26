<script setup lang="ts">
import type { CompareAxis } from '../comparison'
import type { AxisPreviewRow } from './CompareAxisPreview.vue'

import { ref } from 'vue'

import CompareAxisPreview from './CompareAxisPreview.vue'

import {
  STORY_COMPARE_AXES,
  STORY_COMPARE_DELTAS,
  STORY_COMPARE_INTERVALS,
  STORY_COMPARISON_RESPONSE,
} from '../../../stories/fixtures'
import { columnDefinitions } from '../caseMetrics'
import { formatAxisDelta, formatAxisValue } from '../comparison'

const BASELINE_ID = 'col-gpt-5.5'
const showDescription = ref(true)

const definitions = columnDefinitions(
  STORY_COMPARISON_RESPONSE.metricDefinitions,
  STORY_COMPARISON_RESPONSE.scoreDefinitions,
)

const exactAxis = STORY_COMPARE_AXES.find(axis => axis.name === 'exact') ?? STORY_COMPARE_AXES[0]!
const durationAxis = STORY_COMPARE_AXES.find(axis => axis.name === 'duration') ?? STORY_COMPARE_AXES.at(-1)!
const tokensAxis = STORY_COMPARE_AXES.find(axis => axis.name === 'tokens_total') ?? STORY_COMPARE_AXES[1] ?? exactAxis

function rowsFor(axis: CompareAxis): AxisPreviewRow[] {
  const intervals = STORY_COMPARE_INTERVALS.get(axis.name)
  const deltas = STORY_COMPARE_DELTAS.get(axis.name)
  return STORY_COMPARISON_RESPONSE.columns.flatMap((column) => {
    const value = intervals?.get(column.id)
    if (value == null)
      return []
    return [{
      delta: column.id === BASELINE_ID ? undefined : deltas?.get(column.id),
      id: column.id,
      isBaseline: column.id === BASELINE_ID,
      label: column.label,
      value,
    }]
  })
}

const exactRows = rowsFor(exactAxis)
const durationRows = rowsFor(durationAxis)
const tokensRows = rowsFor(tokensAxis)
</script>

<template>
  <Story title="Compare Axis Preview" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstCheckbox v-model="showDescription" title="Show description" />
    </template>

    <Variant id="score-axis" title="Score Axis (Exact)">
      <div :class="['p-4']">
        <div :class="['floating p-3 inline-block']">
          <CompareAxisPreview
            :axis="exactAxis"
            :description="showDescription ? 'Exact match against ground-truth verifier after task completion.' : undefined"
            :rows="exactRows"
            :format-value="value => formatAxisValue(value, exactAxis, definitions)"
            :format-delta="value => formatAxisDelta(value, exactAxis, definitions)"
          />
        </div>
      </div>
    </Variant>

    <Variant id="duration-axis" title="Duration Axis (Lower Is Better)">
      <div :class="['p-4']">
        <div :class="['floating p-3 inline-block']">
          <CompareAxisPreview
            :axis="durationAxis"
            :description="showDescription ? 'End-to-end wall-clock case duration across shared tasks.' : undefined"
            :rows="durationRows"
            :format-value="value => formatAxisValue(value, durationAxis, definitions)"
            :format-delta="value => formatAxisDelta(value, durationAxis, definitions)"
          />
        </div>
      </div>
    </Variant>

    <Variant id="metric-axis" title="Metric Axis (Total Tokens)">
      <div :class="['p-4']">
        <div :class="['floating p-3 inline-block']">
          <CompareAxisPreview
            :axis="tokensAxis"
            :description="showDescription ? 'Total input and output tokens consumed across all model turns.' : undefined"
            :rows="tokensRows"
            :format-value="value => formatAxisValue(value, tokensAxis, definitions)"
            :format-delta="value => formatAxisDelta(value, tokensAxis, definitions)"
          />
        </div>
      </div>
    </Variant>
  </Story>
</template>
