<script setup lang="ts">
import type { ScaleContinuousNumeric } from 'd3'

import type { CaseFilters, CaseRow } from '../caseMetrics'

import { computed, shallowRef } from 'vue'

import ScatterMatrix from './ScatterMatrix.vue'

import { STORY_CASE_TABLE, STORY_COLUMN_DEFINITIONS } from '../../../stories/fixtures'
import { matchesFilters, metricLabel, metricScale } from '../caseMetrics'

const matrixMetrics = ['exact', 'judge_quality', 'steps', 'latency_ms'] as const

const scales: Record<string, ScaleContinuousNumeric<number, number>> = Object.fromEntries(
  matrixMetrics.map(name => [name, metricScale(STORY_CASE_TABLE, name)]),
)

const appColors: Record<string, string> = {
  calc: 'var(--series-3)',
  chrome: 'var(--series-1)',
  gimp: 'var(--series-5)',
  vscode: 'var(--series-2)',
  writer: 'var(--series-4)',
}

const labelOf = (name: string) => metricLabel(name, STORY_COLUMN_DEFINITIONS)
const colorByState = (row: CaseRow) => `var(--mark-${row.state}, var(--mark-skipped))`
const colorByApp = (row: CaseRow) => appColors[row.categories.app ?? ''] ?? 'var(--chart-text)'

// Variant 1: Interactive 4x4 matrix with box brush and pin
const interactiveFilters = shallowRef<CaseFilters>({ box: null, categories: {}, ranges: {} })
const interactivePinned = shallowRef<string>()
const interactiveHovered = shallowRef<string>()
const interactiveSelected = computed(() => new Set(
  STORY_CASE_TABLE.rows.filter(row => matchesFilters(row, interactiveFilters.value)).map(row => row.key),
))

// Variant 2: Pre-drawn box selection & pre-pinned failed case
const presetFilters = shallowRef<CaseFilters>({
  box: { x: 'steps', x0: 4, x1: 14, y: 'latency_ms', y0: 8_000, y1: 30_000 },
  categories: {},
  ranges: {},
})
const presetPinned = shallowRef<string | undefined>(STORY_CASE_TABLE.rows[3]?.key)
const presetSelected = computed(() => new Set(
  STORY_CASE_TABLE.rows.filter(row => matchesFilters(row, presetFilters.value)).map(row => row.key),
))

// Variant 3: Colored by application category
const appFilters = shallowRef<CaseFilters>({ box: null, categories: {}, ranges: {} })
const appPinned = shallowRef<string>()
const appSelected = computed(() => new Set(
  STORY_CASE_TABLE.rows.filter(row => matchesFilters(row, appFilters.value)).map(row => row.key),
))
</script>

<template>
  <Story title="Scatter Matrix" group="charts" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="interactive" title="Interactive 4×4 Matrix (Box Selection & Pin)">
      <div :class="['w-[820px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <div :class="['flex flex-wrap items-center gap-3 muted']">
            <span>
              Selected:
              <b :class="['mono text-neutral-900 dark:text-neutral-100']">{{ interactiveSelected.size }}</b>
              / {{ STORY_CASE_TABLE.rows.length }}
            </span>
            <span v-if="interactivePinned">
              Pinned: <b :class="['mono text-neutral-900 dark:text-neutral-100']">{{ STORY_CASE_TABLE.rows.find(row => row.key === interactivePinned)?.name }}</b>
            </span>
            <span v-else-if="interactiveHovered">
              Hover: <b :class="['mono text-neutral-900 dark:text-neutral-100']">{{ interactiveHovered }}</b>
            </span>
            <span v-else>Drag inside any lower-triangle cell to brush a rectangle; click a dot to pin it across all cells.</span>
          </div>
          <div :class="['flex items-center gap-1.5']">
            <button
              v-if="interactiveFilters.box"
              type="button"
              :class="['btn text-xs px-2! py-0.5!']"
              @click="interactiveFilters = { ...interactiveFilters, box: null }"
            >
              Clear box
            </button>
            <button
              v-if="interactivePinned"
              type="button"
              :class="['btn text-xs px-2! py-0.5!']"
              @click="interactivePinned = undefined"
            >
              Unpin
            </button>
          </div>
        </div>

        <ScatterMatrix
          :color-of="colorByState"
          :filters="interactiveFilters"
          :label-of="labelOf"
          :metrics="matrixMetrics"
          :pinned-key="interactivePinned"
          :rows="STORY_CASE_TABLE.rows"
          :scales="scales"
          :selected="interactiveSelected"
          @box="box => interactiveFilters = { ...interactiveFilters, box }"
          @hover="row => interactiveHovered = row?.name"
          @pin="row => interactivePinned = row?.key"
        />
      </div>
    </Variant>

    <Variant id="pre-boxed-pinned" title="Pre-selected Box & Pinned Case">
      <div :class="['w-[820px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <span :class="['muted']">
            Selected in box:
            <b :class="['mono text-neutral-900 dark:text-neutral-100']">{{ presetSelected.size }}</b>
            / {{ STORY_CASE_TABLE.rows.length }}
            <template v-if="presetPinned">
              · Pinned: <b :class="['mono text-neutral-900 dark:text-neutral-100']">{{ STORY_CASE_TABLE.rows.find(row => row.key === presetPinned)?.name }}</b>
            </template>
          </span>
          <button
            v-if="presetPinned"
            type="button"
            :class="['btn text-xs px-2! py-0.5!']"
            @click="presetPinned = undefined"
          >
            Unpin
          </button>
        </div>

        <ScatterMatrix
          :color-of="colorByState"
          :filters="presetFilters"
          :label-of="labelOf"
          :metrics="matrixMetrics"
          :pinned-key="presetPinned"
          :rows="STORY_CASE_TABLE.rows"
          :scales="scales"
          :selected="presetSelected"
          @box="box => presetFilters = { ...presetFilters, box }"
          @pin="row => presetPinned = row?.key"
        />
      </div>
    </Variant>

    <Variant id="colored-by-app" title="Colored by Application">
      <div :class="['w-[820px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center gap-3 text-xs muted']">
          <span
            v-for="(color, app) in appColors"
            :key="app"
            :class="['inline-flex items-center gap-1']"
          >
            <span :class="['inline-block w-2.5 h-2.5 rounded-full']" :style="{ background: color }" />
            {{ app }}
          </span>
        </div>

        <ScatterMatrix
          :color-of="colorByApp"
          :filters="appFilters"
          :label-of="labelOf"
          :metrics="matrixMetrics"
          :pinned-key="appPinned"
          :rows="STORY_CASE_TABLE.rows"
          :scales="scales"
          :selected="appSelected"
          @box="box => appFilters = { ...appFilters, box }"
          @pin="row => appPinned = row?.key"
        />
      </div>
    </Variant>
  </Story>
</template>
