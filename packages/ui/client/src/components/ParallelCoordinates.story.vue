<script setup lang="ts">
import type { ScaleContinuousNumeric } from 'd3'

import type { CaseFilters, CaseRow } from '../caseMetrics'
import type { ParallelAxis } from './ParallelCoordinates.vue'

import { computed, shallowRef } from 'vue'

import ParallelCoordinates from './ParallelCoordinates.vue'

import { STORY_CASE_TABLE, STORY_COLUMN_DEFINITIONS } from '../../../stories/fixtures'
import { matchesFilters, metricLabel, metricScale } from '../caseMetrics'

const numericMetrics = ['exact', 'judge_quality', 'steps', 'tokens_total', 'latency_ms', 'cost_usd'] as const

const scales: Record<string, ScaleContinuousNumeric<number, number>> = Object.fromEntries(
  numericMetrics.map(name => [name, metricScale(STORY_CASE_TABLE, name)]),
)

function buildCategoryValues(names: readonly string[]): Record<string, string[]> {
  return Object.fromEntries(
    names.map((name) => {
      const fromTable = STORY_CASE_TABLE.valueCounts[name]
      if (fromTable != null)
        return [name, [...fromTable.keys()]]
      const seen = new Set<string>()
      for (const row of STORY_CASE_TABLE.rows) {
        const value = row.categories[name]
        if (value != null)
          seen.add(value)
      }
      return [name, [...seen]]
    }),
  )
}

const categoryValues = buildCategoryValues(['app', 'difficulty', 'state'])
const labelOf = (name: string) => metricLabel(name, STORY_COLUMN_DEFINITIONS)
const colorByState = (row: CaseRow) => `var(--mark-${row.state}, var(--mark-skipped))`

// Variant 1: Interactive brushing, picking, reordering, hover, and pin
const defaultAxes: ParallelAxis[] = [
  { kind: 'category', name: 'app' },
  { kind: 'numeric', name: 'exact' },
  { kind: 'numeric', name: 'judge_quality' },
  { kind: 'numeric', name: 'steps' },
  { kind: 'numeric', name: 'latency_ms' },
  { kind: 'category', name: 'state' },
]
const interactiveAxes = shallowRef<ParallelAxis[]>([...defaultAxes])
const interactiveFilters = shallowRef<CaseFilters>({ box: null, categories: {}, ranges: {} })
const interactiveHovered = shallowRef<string>()
const interactivePinned = shallowRef<string>()

const interactiveSelected = computed(() => new Set(
  STORY_CASE_TABLE.rows.filter(row => matchesFilters(row, interactiveFilters.value)).map(row => row.key),
))

function withBrush(current: CaseFilters, name: string, range: [number, number] | null): CaseFilters {
  const ranges = { ...current.ranges }
  if (range == null)
    delete ranges[name]
  else
    ranges[name] = range
  return { ...current, ranges }
}

function withPick(current: CaseFilters, name: string, value: string): CaseFilters {
  const picked = new Set(current.categories[name])
  if (picked.has(value))
    picked.delete(value)
  else
    picked.add(value)
  return { ...current, categories: { ...current.categories, [name]: picked } }
}

function reorderAxes(current: readonly ParallelAxis[], names: readonly string[]): ParallelAxis[] {
  const byName = new Map(current.map(axis => [axis.name, axis]))
  return names.flatMap((name) => {
    const axis = byName.get(name)
    return axis == null ? [] : [axis]
  })
}

function resetInteractive(): void {
  interactiveAxes.value = [...defaultAxes]
  interactiveFilters.value = { box: null, categories: {}, ranges: {} }
  interactivePinned.value = undefined
}

// Variant 2: Sequential metric bands with draggable cut lines
const defaultCutsAxes: ParallelAxis[] = [
  { kind: 'category', name: 'difficulty' },
  { kind: 'numeric', name: 'exact' },
  { kind: 'numeric', name: 'steps' },
  { kind: 'numeric', name: 'tokens_total' },
  { kind: 'numeric', name: 'latency_ms' },
  { kind: 'category', name: 'state' },
]
const cutsAxes = shallowRef<ParallelAxis[]>([...defaultCutsAxes])
const cutsFilters = shallowRef<CaseFilters>({ box: null, categories: {}, ranges: {} })
const stepCuts = shallowRef<number[]>([10, 16])

const cutsConfig = computed(() => ({ name: 'steps', values: stepCuts.value }))
const cutsSelected = computed(() => new Set(
  STORY_CASE_TABLE.rows.filter(row => matchesFilters(row, cutsFilters.value)).map(row => row.key),
))

const colorByStepCuts = computed(() => {
  const [low, high] = scales.steps!.domain() as [number, number]
  const edges = [low, ...stepCuts.value.filter(cut => cut > low && cut < high), high]
  const bandCount = Math.max(1, edges.length - 1)
  return (row: CaseRow) => {
    const value = row.numbers.steps
    if (value == null)
      return 'var(--chart-grid)'
    let band = 0
    for (let index = 0; index < bandCount; index++) {
      if (value >= edges[index]!)
        band = index
    }
    const slot = bandCount <= 1 ? 5 : Math.round(1 + (band * 4) / (bandCount - 1))
    return `var(--seq-${slot})`
  }
})

// Variant 3: Pre-filtered selection with a pinned case
const presetFilters = shallowRef<CaseFilters>({
  box: null,
  categories: { state: new Set(['passed']) },
  ranges: { steps: [4, 14] },
})
const presetPinned = shallowRef<string | undefined>(STORY_CASE_TABLE.rows[1]?.key)
const presetSelected = computed(() => new Set(
  STORY_CASE_TABLE.rows.filter(row => matchesFilters(row, presetFilters.value)).map(row => row.key),
))
</script>

<template>
  <Story title="Parallel Coordinates" group="charts" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="interactive" title="Interactive Brushing & Reordering">
      <div :class="['w-[880px] max-w-full card p-4 flex flex-col gap-3']">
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
            <span v-else>Drag any numeric axis to brush, click category labels to filter, or drag axis titles to reorder.</span>
          </div>
          <button type="button" :class="['btn text-xs px-2! py-0.5!']" @click="resetInteractive">
            Reset
          </button>
        </div>

        <ParallelCoordinates
          :axes="interactiveAxes"
          :category-values="categoryValues"
          :color-of="colorByState"
          :filters="interactiveFilters"
          :label-of="labelOf"
          :pinned-key="interactivePinned"
          :rows="STORY_CASE_TABLE.rows"
          :scales="scales"
          :selected="interactiveSelected"
          @brush="(name, range) => interactiveFilters = withBrush(interactiveFilters, name, range)"
          @hover="row => interactiveHovered = row?.name"
          @pick="(name, value) => interactiveFilters = withPick(interactiveFilters, name, value)"
          @pin="row => interactivePinned = row?.key"
          @reorder="names => interactiveAxes = reorderAxes(interactiveAxes, names)"
        />
      </div>
    </Variant>

    <Variant id="with-cuts" title="Draggable Cut Lines (Band Coloring)">
      <div :class="['w-[880px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <div :class="['flex flex-wrap items-center gap-3 muted']">
            <span>
              Colored by <b :class="['text-neutral-900 dark:text-neutral-100']">{{ labelOf('steps') }}</b>
              · Cuts:
              <b :class="['mono text-neutral-900 dark:text-neutral-100']">
                {{ stepCuts.length > 0 ? stepCuts.join(', ') : 'none' }}
              </b>
            </span>
            <span>Drag the dashed handles on Agent Steps (drag past top/bottom to remove).</span>
          </div>
          <button
            type="button"
            :class="['btn text-xs px-2! py-0.5!']"
            @click="stepCuts = [10, 16]"
          >
            Reset cuts
          </button>
        </div>

        <ParallelCoordinates
          :axes="cutsAxes"
          :category-values="categoryValues"
          :color-of="colorByStepCuts"
          :cuts="cutsConfig"
          :filters="cutsFilters"
          :label-of="labelOf"
          :rows="STORY_CASE_TABLE.rows"
          :scales="scales"
          :selected="cutsSelected"
          @brush="(name, range) => cutsFilters = withBrush(cutsFilters, name, range)"
          @cuts="(_name, values) => stepCuts = values"
          @pick="(name, value) => cutsFilters = withPick(cutsFilters, name, value)"
          @reorder="names => cutsAxes = reorderAxes(cutsAxes, names)"
        />
      </div>
    </Variant>

    <Variant id="pre-filtered-pinned" title="Pre-filtered Selection & Pinned Case">
      <div :class="['w-[880px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <span :class="['muted']">
            Showing <b :class="['mono text-neutral-900 dark:text-neutral-100']">{{ presetSelected.size }}</b> / {{ STORY_CASE_TABLE.rows.length }} matching cases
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

        <ParallelCoordinates
          :axes="defaultAxes"
          :category-values="categoryValues"
          :color-of="colorByState"
          :filters="presetFilters"
          :label-of="labelOf"
          :pinned-key="presetPinned"
          :rows="STORY_CASE_TABLE.rows"
          :scales="scales"
          :selected="presetSelected"
          @brush="(name, range) => presetFilters = withBrush(presetFilters, name, range)"
          @pick="(name, value) => presetFilters = withPick(presetFilters, name, value)"
          @pin="row => presetPinned = row?.key"
        />
      </div>
    </Variant>
  </Story>
</template>
