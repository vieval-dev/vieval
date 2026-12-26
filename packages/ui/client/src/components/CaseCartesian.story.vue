<script setup lang="ts">
import type { ScaleContinuousNumeric } from 'd3'

import type { CaseFilters, CaseRow } from '../caseMetrics'
import type { ParallelAxis } from './ParallelCoordinates.vue'

import { computed, shallowRef } from 'vue'

import CaseCartesian from './CaseCartesian.vue'

import { STORY_CASE_TABLE, STORY_COLUMN_DEFINITIONS } from '../../../stories/fixtures'
import { categoryValueLabel, matchesFilters, metricLabel, metricScale } from '../caseMetrics'
import { formatTick } from '../format'

const rows = STORY_CASE_TABLE.rows

/** Build d3 scales for every numeric metric in the fixture table (representatives and folded members). */
const scales: Record<string, ScaleContinuousNumeric<number, number>> = {}
for (const group of STORY_CASE_TABLE.groups) {
  for (const name of [group.representative, ...group.members.map(member => member.name)])
    scales[name] = metricScale(STORY_CASE_TABLE, name)
}

/** Collect category band order from `valueCounts`, plus explicit order for deduplicated axes like `app`. */
const categoryValues: Record<string, readonly string[]> = Object.fromEntries(
  Object.entries(STORY_CASE_TABLE.valueCounts).map(([name, counts]) => [name, [...counts.keys()]]),
)
for (const extra of ['app', 'difficulty']) {
  if (categoryValues[extra] != null)
    continue
  const counts = new Map<string, number>()
  for (const row of rows) {
    const value = row.categories[extra]
    if (value != null)
      counts.set(value, (counts.get(value) ?? 0) + 1)
  }
  categoryValues[extra] = [...counts].sort((a, b) => b[1] - a[1]).map(([value]) => value)
}

const KNOWN_MARK_STATES = new Set(['errored', 'failed', 'passed', 'running', 'skipped', 'timeout', 'unfinished'])

function colorOf(row: CaseRow): string {
  return KNOWN_MARK_STATES.has(row.state) ? `var(--mark-${row.state})` : 'var(--mark-errored)'
}

function labelOf(name: string): string {
  return metricLabel(name, STORY_COLUMN_DEFINITIONS)
}

function useCartesianDemo() {
  const filters = shallowRef<CaseFilters>({ box: null, categories: {}, ranges: {} })
  const hovered = shallowRef<CaseRow | null>(null)
  const pinned = shallowRef<CaseRow | null>(null)

  const selected = computed(() => new Set(rows.filter(row => matchesFilters(row, filters.value)).map(row => row.key)))
  const hasFilters = computed(() => (
    Object.keys(filters.value.ranges).length > 0
    || Object.values(filters.value.categories).some(set => set.size > 0)
  ))

  const activeRangeLabels = computed(() => Object.entries(filters.value.ranges).map(
    ([name, [low, high]]) => `${labelOf(name)}: ${formatTick(low)}–${formatTick(high)}`,
  ))

  const activeCategoryLabels = computed(() => Object.entries(filters.value.categories).flatMap(
    ([name, picked]) => [...picked].map(value => `${labelOf(name)}=${categoryValueLabel(name, value)}`),
  ))

  function onBrush(name: string, range: [number, number] | null): void {
    const ranges = { ...filters.value.ranges }
    if (range == null)
      delete ranges[name]
    else
      ranges[name] = range
    filters.value = { ...filters.value, ranges }
  }

  function onPick(name: string, value: string): void {
    const picked = new Set(filters.value.categories[name])
    if (picked.has(value))
      picked.delete(value)
    else
      picked.add(value)
    filters.value = { ...filters.value, categories: { ...filters.value.categories, [name]: picked } }
  }

  function onHover(row: CaseRow | null): void {
    hovered.value = row
  }

  function onPin(row: CaseRow | null): void {
    pinned.value = row
  }

  function reset(): void {
    filters.value = { box: null, categories: {}, ranges: {} }
    pinned.value = null
  }

  return {
    activeCategoryLabels,
    activeRangeLabels,
    filters,
    hasFilters,
    hovered,
    onBrush,
    onHover,
    onPick,
    onPin,
    pinned,
    reset,
    selected,
  }
}

const stripAxes: ParallelAxis[] = [
  { kind: 'numeric', name: 'duration_s' },
]

const scatterAxes: ParallelAxis[] = [
  { kind: 'numeric', name: 'tokens_total' },
  { kind: 'numeric', name: 'judge_quality' },
]

const metricCategoryAxes: ParallelAxis[] = [
  { kind: 'numeric', name: 'latency_ms' },
  { kind: 'category', name: 'app' },
]

const categoryGridAxes: ParallelAxis[] = [
  { kind: 'category', name: 'difficulty' },
  { kind: 'category', name: 'app' },
]

const stripDemo = useCartesianDemo()
const scatterDemo = useCartesianDemo()
const metricCategoryDemo = useCartesianDemo()
const categoryGridDemo = useCartesianDemo()
</script>

<template>
  <Story
    title="Case Cartesian"
    group="charts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="strip-1d" title="1D Dot Strip (Duration)">
      <div :class="['w-[760px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <div :class="['flex flex-wrap items-center gap-2']">
            <span :class="['badge state-neutral mono']">
              {{ stripDemo.selected.value.size }} / {{ rows.length }} selected
            </span>
            <span v-if="stripDemo.hovered.value" :class="['muted mono']">
              Hover: {{ stripDemo.hovered.value.name }}
            </span>
            <span v-if="stripDemo.pinned.value" :class="['badge state-running mono']">
              Pinned: {{ stripDemo.pinned.value.name }}
            </span>
            <span v-for="chip in stripDemo.activeRangeLabels.value" :key="chip" :class="['badge state-neutral mono']">
              {{ chip }}
            </span>
          </div>
          <button
            v-if="stripDemo.hasFilters.value || stripDemo.pinned.value"
            type="button"
            :class="['btn text-xs']"
            @click="stripDemo.reset()"
          >
            Reset
          </button>
        </div>
        <CaseCartesian
          :axes="stripAxes"
          :category-values="categoryValues"
          :color-of="colorOf"
          :filters="stripDemo.filters.value"
          :label-of="labelOf"
          :pinned-key="stripDemo.pinned.value?.key"
          :rows="rows"
          :scales="scales"
          :selected="stripDemo.selected.value"
          @brush="stripDemo.onBrush"
          @hover="stripDemo.onHover"
          @pick="stripDemo.onPick"
          @pin="stripDemo.onPin"
        />
      </div>
    </Variant>

    <Variant id="scatter-2d" title="2D Metric × Metric Scatter">
      <div :class="['w-[760px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <div :class="['flex flex-wrap items-center gap-2']">
            <span :class="['badge state-neutral mono']">
              {{ scatterDemo.selected.value.size }} / {{ rows.length }} selected
            </span>
            <span v-if="scatterDemo.hovered.value" :class="['muted mono']">
              Hover: {{ scatterDemo.hovered.value.name }}
            </span>
            <span v-if="scatterDemo.pinned.value" :class="['badge state-running mono']">
              Pinned: {{ scatterDemo.pinned.value.name }}
            </span>
            <span v-for="chip in scatterDemo.activeRangeLabels.value" :key="chip" :class="['badge state-neutral mono']">
              {{ chip }}
            </span>
          </div>
          <button
            v-if="scatterDemo.hasFilters.value || scatterDemo.pinned.value"
            type="button"
            :class="['btn text-xs']"
            @click="scatterDemo.reset()"
          >
            Reset
          </button>
        </div>
        <CaseCartesian
          :axes="scatterAxes"
          :category-values="categoryValues"
          :color-of="colorOf"
          :filters="scatterDemo.filters.value"
          :label-of="labelOf"
          :pinned-key="scatterDemo.pinned.value?.key"
          :rows="rows"
          :scales="scales"
          :selected="scatterDemo.selected.value"
          @brush="scatterDemo.onBrush"
          @hover="scatterDemo.onHover"
          @pick="scatterDemo.onPick"
          @pin="scatterDemo.onPin"
        />
      </div>
    </Variant>

    <Variant id="metric-by-category" title="Metric × Category Bands">
      <div :class="['w-[760px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <div :class="['flex flex-wrap items-center gap-2']">
            <span :class="['badge state-neutral mono']">
              {{ metricCategoryDemo.selected.value.size }} / {{ rows.length }} selected
            </span>
            <span v-if="metricCategoryDemo.hovered.value" :class="['muted mono']">
              Hover: {{ metricCategoryDemo.hovered.value.name }}
            </span>
            <span v-if="metricCategoryDemo.pinned.value" :class="['badge state-running mono']">
              Pinned: {{ metricCategoryDemo.pinned.value.name }}
            </span>
            <span v-for="chip in metricCategoryDemo.activeRangeLabels.value" :key="chip" :class="['badge state-neutral mono']">
              {{ chip }}
            </span>
            <span v-for="chip in metricCategoryDemo.activeCategoryLabels.value" :key="chip" :class="['badge state-passed mono']">
              {{ chip }}
            </span>
          </div>
          <button
            v-if="metricCategoryDemo.hasFilters.value || metricCategoryDemo.pinned.value"
            type="button"
            :class="['btn text-xs']"
            @click="metricCategoryDemo.reset()"
          >
            Reset
          </button>
        </div>
        <CaseCartesian
          :axes="metricCategoryAxes"
          :category-values="categoryValues"
          :color-of="colorOf"
          :filters="metricCategoryDemo.filters.value"
          :label-of="labelOf"
          :pinned-key="metricCategoryDemo.pinned.value?.key"
          :rows="rows"
          :scales="scales"
          :selected="metricCategoryDemo.selected.value"
          @brush="metricCategoryDemo.onBrush"
          @hover="metricCategoryDemo.onHover"
          @pick="metricCategoryDemo.onPick"
          @pin="metricCategoryDemo.onPin"
        />
      </div>
    </Variant>

    <Variant id="category-grid" title="Category × Category Grid">
      <div :class="['w-[760px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <div :class="['flex flex-wrap items-center gap-2']">
            <span :class="['badge state-neutral mono']">
              {{ categoryGridDemo.selected.value.size }} / {{ rows.length }} selected
            </span>
            <span v-if="categoryGridDemo.hovered.value" :class="['muted mono']">
              Hover: {{ categoryGridDemo.hovered.value.name }}
            </span>
            <span v-if="categoryGridDemo.pinned.value" :class="['badge state-running mono']">
              Pinned: {{ categoryGridDemo.pinned.value.name }}
            </span>
            <span v-for="chip in categoryGridDemo.activeCategoryLabels.value" :key="chip" :class="['badge state-passed mono']">
              {{ chip }}
            </span>
          </div>
          <button
            v-if="categoryGridDemo.hasFilters.value || categoryGridDemo.pinned.value"
            type="button"
            :class="['btn text-xs']"
            @click="categoryGridDemo.reset()"
          >
            Reset
          </button>
        </div>
        <CaseCartesian
          :axes="categoryGridAxes"
          :category-values="categoryValues"
          :color-of="colorOf"
          :filters="categoryGridDemo.filters.value"
          :label-of="labelOf"
          :pinned-key="categoryGridDemo.pinned.value?.key"
          :rows="rows"
          :scales="scales"
          :selected="categoryGridDemo.selected.value"
          @brush="categoryGridDemo.onBrush"
          @hover="categoryGridDemo.onHover"
          @pick="categoryGridDemo.onPick"
          @pin="categoryGridDemo.onPin"
        />
      </div>
    </Variant>
  </Story>
</template>
