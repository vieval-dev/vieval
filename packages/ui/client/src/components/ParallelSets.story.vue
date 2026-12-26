<script setup lang="ts">
import type { CaseFilters, CaseRow } from '../caseMetrics'

import { computed, shallowRef } from 'vue'

import ParallelSets from './ParallelSets.vue'

import { STORY_CASE_TABLE, STORY_COLUMN_DEFINITIONS } from '../../../stories/fixtures'
import { matchesFilters, metricLabel } from '../caseMetrics'

const defaultAxes = ['state', 'app', 'difficulty'] as const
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

function withPick(current: CaseFilters, name: string, value: string): CaseFilters {
  const picked = new Set(current.categories[name])
  if (picked.has(value))
    picked.delete(value)
  else
    picked.add(value)
  return { ...current, categories: { ...current.categories, [name]: picked } }
}

// Variant 1: Interactive selection and axis reordering
const interactiveAxes = shallowRef<string[]>([...defaultAxes])
const interactiveFilters = shallowRef<CaseFilters>({ box: null, categories: {}, ranges: {} })
const interactiveSelected = computed(() => new Set(
  STORY_CASE_TABLE.rows.filter(row => matchesFilters(row, interactiveFilters.value)).map(row => row.key),
))
const interactivePickSummary = computed(() =>
  Object.entries(interactiveFilters.value.categories)
    .filter(([, set]) => set.size > 0)
    .map(([axis, set]) => `${labelOf(axis)}=${[...set].join(',')}`)
    .join(' · '),
)

function resetInteractive(): void {
  interactiveAxes.value = [...defaultAxes]
  interactiveFilters.value = { box: null, categories: {}, ranges: {} }
}

// Variant 2: Pre-selected category filter
const filteredAxes = shallowRef<string[]>([...defaultAxes])
const filteredState = shallowRef<CaseFilters>({
  box: null,
  categories: { difficulty: new Set(['hard']) },
  ranges: {},
})
const filteredSelected = computed(() => new Set(
  STORY_CASE_TABLE.rows.filter(row => matchesFilters(row, filteredState.value)).map(row => row.key),
))

// Variant 3: Counts-only (no score prop), colored by app
const countsAxes = shallowRef<string[]>(['app', 'difficulty', 'state'])
const countsFilters = shallowRef<CaseFilters>({ box: null, categories: {}, ranges: {} })
const countsSelected = computed(() => new Set(
  STORY_CASE_TABLE.rows.filter(row => matchesFilters(row, countsFilters.value)).map(row => row.key),
))
</script>

<template>
  <Story title="Parallel Sets" group="charts" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="interactive" title="Interactive Selection & Reordering">
      <div :class="['w-[820px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <div :class="['flex flex-wrap items-center gap-3 muted']">
            <span>
              Selected:
              <b :class="['mono text-neutral-900 dark:text-neutral-100']">{{ interactiveSelected.size }}</b>
              / {{ STORY_CASE_TABLE.rows.length }}
            </span>
            <span v-if="interactivePickSummary" :class="['mono text-neutral-900 dark:text-neutral-100']">
              {{ interactivePickSummary }}
            </span>
            <span v-else>Click any block to filter cases, or drag axis titles to reorder columns.</span>
          </div>
          <button type="button" :class="['btn text-xs px-2! py-0.5!']" @click="resetInteractive">
            Reset
          </button>
        </div>

        <ParallelSets
          :axes="interactiveAxes"
          :color-of="colorByState"
          :filters="interactiveFilters"
          :label-of="labelOf"
          :rows="STORY_CASE_TABLE.rows"
          :score="STORY_CASE_TABLE.primary"
          :selected="interactiveSelected"
          @pick="(name, value) => interactiveFilters = withPick(interactiveFilters, name, value)"
          @reorder="names => interactiveAxes = names"
        />
      </div>
    </Variant>

    <Variant id="pre-selected" title="Filtered Selection (Hard Difficulty)">
      <div :class="['w-[820px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <span :class="['muted']">
            Active selection: <b :class="['mono text-neutral-900 dark:text-neutral-100']">{{ filteredSelected.size }}</b> / {{ STORY_CASE_TABLE.rows.length }} cases (block scores reflect selected subset)
          </span>
          <button
            v-if="filteredSelected.size < STORY_CASE_TABLE.rows.length"
            type="button"
            :class="['btn text-xs px-2! py-0.5!']"
            @click="filteredState = { box: null, categories: {}, ranges: {} }"
          >
            Clear filter
          </button>
        </div>

        <ParallelSets
          :axes="filteredAxes"
          :color-of="colorByState"
          :filters="filteredState"
          :label-of="labelOf"
          :rows="STORY_CASE_TABLE.rows"
          :score="STORY_CASE_TABLE.primary"
          :selected="filteredSelected"
          @pick="(name, value) => filteredState = withPick(filteredState, name, value)"
          @reorder="names => filteredAxes = names"
        />
      </div>
    </Variant>

    <Variant id="counts-only" title="Counts Only (Colored by App)">
      <div :class="['w-[820px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center gap-3 text-xs muted']">
          <span>No primary score prop; ribbons use the categorical series palette by application.</span>
          <span
            v-for="(color, app) in appColors"
            :key="app"
            :class="['inline-flex items-center gap-1']"
          >
            <span :class="['inline-block w-2.5 h-2.5 rounded-sm']" :style="{ background: color }" />
            {{ app }}
          </span>
        </div>

        <ParallelSets
          :axes="countsAxes"
          :color-of="colorByApp"
          :filters="countsFilters"
          :label-of="labelOf"
          :rows="STORY_CASE_TABLE.rows"
          :selected="countsSelected"
          @pick="(name, value) => countsFilters = withPick(countsFilters, name, value)"
          @reorder="names => countsAxes = names"
        />
      </div>
    </Variant>
  </Story>
</template>
