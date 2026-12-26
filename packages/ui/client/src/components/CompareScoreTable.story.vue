<script setup lang="ts">
import type { CompareAxis, PairedDelta } from '../comparison'

import { ref } from 'vue'

import CompareScoreTable from './CompareScoreTable.vue'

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

const columns = STORY_COMPARISON_RESPONSE.columns.map(column => ({
  href: column.runs[0] ? href({ name: 'run', runKey: column.runs[0].runKey }) : undefined,
  id: column.id,
  label: column.label,
  running: column.runs.some(run => run.state === 'running'),
}))

const sortBy = ref('exact')
const hidden = ref<Set<string>>(new Set())

const sortByHidden = ref('exact')
const preHidden = ref<Set<string>>(new Set(['col-llama-4']))

const sortByRaw = ref('exact')
const emptyDeltas = new Map<string, Map<string, PairedDelta>>()

function updateHidden(current: ReadonlySet<string>, id: string, hide: boolean): Set<string> {
  const next = new Set(current)
  if (hide)
    next.add(id)
  else
    next.delete(id)
  return next
}

const formatValue = (value: number, axis: CompareAxis) => formatAxisValue(value, axis, definitions)
const formatDelta = (value: number, axis: CompareAxis) => formatAxisDelta(value, axis, definitions)
</script>

<template>
  <Story title="Compare Score Table" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="default" title="Full Score & Metric Heat Table">
      <div :class="['flex flex-col gap-2 w-[860px] max-w-full']">
        <div :class="['flex items-center gap-3 text-xs muted px-1']">
          <span>Sorted by: <strong :class="['text-neutral-900 dark:text-neutral-100 mono']">{{ sortBy }}</strong></span>
          <span v-if="hidden.size > 0">· Hidden: {{ [...hidden].join(', ') }}</span>
          <span v-else>· Hover any row to hide/show an outlier, or click a column header to sort.</span>
        </div>
        <div :class="['card p-4 min-h-[260px]']">
          <CompareScoreTable
            v-model:sort-by="sortBy"
            :axes="STORY_COMPARE_AXES"
            baseline="col-gpt-5.5"
            :columns="columns"
            :deltas="STORY_COMPARE_DELTAS"
            :intervals="STORY_COMPARE_INTERVALS"
            :hidden="hidden"
            :format-value="formatValue"
            :format-delta="formatDelta"
            @hide="(id, hide) => { hidden = updateHidden(hidden, id, hide) }"
          />
        </div>
      </div>
    </Variant>

    <Variant id="with-hidden-column" title="With Hidden Outlier Column">
      <div :class="['card p-4 w-[860px] max-w-full min-h-[260px]']">
        <CompareScoreTable
          v-model:sort-by="sortByHidden"
          :axes="STORY_COMPARE_AXES"
          baseline="col-gpt-5.5"
          :columns="columns"
          :deltas="STORY_COMPARE_DELTAS"
          :intervals="STORY_COMPARE_INTERVALS"
          :hidden="preHidden"
          :format-value="formatValue"
          :format-delta="formatDelta"
          @hide="(id, hide) => { preHidden = updateHidden(preHidden, id, hide) }"
        />
      </div>
    </Variant>

    <Variant id="no-baseline" title="Without Baseline (Raw Means)">
      <div :class="['card p-4 w-[860px] max-w-full min-h-[240px]']">
        <CompareScoreTable
          v-model:sort-by="sortByRaw"
          :axes="STORY_COMPARE_AXES"
          :columns="columns"
          :deltas="emptyDeltas"
          :intervals="STORY_COMPARE_INTERVALS"
          :format-value="formatValue"
          :format-delta="formatDelta"
        />
      </div>
    </Variant>
  </Story>
</template>
