<script setup lang="ts">
import type { CaseFilters, CaseRow } from '../caseMetrics'

import { computed, shallowRef } from 'vue'

import GroupBars from './GroupBars.vue'

import { STORY_CASE_TABLE, STORY_COLUMN_DEFINITIONS } from '../../../stories/fixtures'
import { metricDefinition, metricLabel } from '../caseMetrics'

const rows = STORY_CASE_TABLE.rows

const KNOWN_MARK_STATES = new Set(['errored', 'failed', 'passed', 'running', 'skipped', 'timeout', 'unfinished'])
const stateLegendColors = [
  'var(--mark-passed)',
  'var(--mark-failed)',
  'var(--mark-errored)',
  'var(--mark-timeout)',
  'var(--mark-running)',
  'var(--mark-skipped)',
]

const sequentialLegendColors = [
  'var(--seq-5)',
  'var(--seq-4)',
  'var(--seq-3)',
  'var(--seq-2)',
  'var(--seq-1)',
]

function stateColorOf(row: CaseRow): string {
  return KNOWN_MARK_STATES.has(row.state) ? `var(--mark-${row.state})` : 'var(--mark-errored)'
}

function scoreColorOf(row: CaseRow): string {
  const score = row.numbers.judge_quality
  if (score == null)
    return 'var(--chart-grid)'
  if (score < 0.45)
    return 'var(--seq-5)'
  if (score < 0.65)
    return 'var(--seq-4)'
  if (score < 0.8)
    return 'var(--seq-3)'
  if (score < 0.92)
    return 'var(--seq-2)'
  return 'var(--seq-1)'
}

function labelOf(name: string): string {
  return metricLabel(name, STORY_COLUMN_DEFINITIONS)
}

function definitionOf(name: string) {
  return metricDefinition(name, STORY_COLUMN_DEFINITIONS)
}

function valuesOf(name: string): readonly unknown[] {
  return rows.map(row => row.numbers[name] ?? row.categories[name])
}

function useFilterDemo() {
  const filters = shallowRef<CaseFilters>({ box: null, categories: {}, ranges: {} })

  const activePicks = computed(() => Object.entries(filters.value.categories).flatMap(
    ([name, picked]) => [...picked].map(value => ({ label: `${labelOf(name)}: ${value}`, name, value })),
  ))

  function onPick(name: string, value: string): void {
    const picked = new Set(filters.value.categories[name])
    if (picked.has(value))
      picked.delete(value)
    else
      picked.add(value)
    filters.value = { ...filters.value, categories: { ...filters.value.categories, [name]: picked } }
  }

  function clear(): void {
    filters.value = { box: null, categories: {}, ranges: {} }
  }

  return { activePicks, clear, filters, onPick }
}

const byAppDemo = useFilterDemo()
const byDifficultyDemo = useFilterDemo()
const sequentialDemo = useFilterDemo()
</script>

<template>
  <Story
    title="Group Bars"
    group="charts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="by-app" title="Grouped by App (Mean Exact Score)">
      <div :class="['w-[720px] max-w-full min-h-64 card p-4 flex flex-col gap-3']">
        <div v-if="byAppDemo.activePicks.value.length > 0" :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <div :class="['flex flex-wrap items-center gap-1.5']">
            <span :class="['muted']">Picked filter:</span>
            <span v-for="item in byAppDemo.activePicks.value" :key="item.label" :class="['badge state-running mono']">
              {{ item.label }}
            </span>
          </div>
          <button type="button" :class="['btn text-xs']" @click="byAppDemo.clear()">
            Clear
          </button>
        </div>
        <GroupBars
          :categories="['app', 'difficulty', 'state']"
          :color-of="stateColorOf"
          :definition-of="definitionOf"
          :filters="byAppDemo.filters.value"
          :label-of="labelOf"
          :legend-colors="stateLegendColors"
          :rows="rows"
          score="exact"
          :values-of="valuesOf"
          @pick="byAppDemo.onPick"
        />
      </div>
    </Variant>

    <Variant id="by-difficulty" title="Grouped by Difficulty (Pass Rate)">
      <div :class="['w-[720px] max-w-full min-h-64 card p-4 flex flex-col gap-3']">
        <div v-if="byDifficultyDemo.activePicks.value.length > 0" :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <div :class="['flex flex-wrap items-center gap-1.5']">
            <span :class="['muted']">Picked filter:</span>
            <span v-for="item in byDifficultyDemo.activePicks.value" :key="item.label" :class="['badge state-running mono']">
              {{ item.label }}
            </span>
          </div>
          <button type="button" :class="['btn text-xs']" @click="byDifficultyDemo.clear()">
            Clear
          </button>
        </div>
        <GroupBars
          :categories="['difficulty', 'app', 'state']"
          :color-of="stateColorOf"
          :definition-of="definitionOf"
          :filters="byDifficultyDemo.filters.value"
          :label-of="labelOf"
          :legend-colors="stateLegendColors"
          :rows="rows"
          :values-of="valuesOf"
          @pick="byDifficultyDemo.onPick"
        />
      </div>
    </Variant>

    <Variant id="sequential-score-colors" title="Sequential Score Segments (Judge Quality)">
      <div :class="['w-[720px] max-w-full min-h-64 card p-4 flex flex-col gap-3']">
        <div v-if="sequentialDemo.activePicks.value.length > 0" :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <div :class="['flex flex-wrap items-center gap-1.5']">
            <span :class="['muted']">Picked filter:</span>
            <span v-for="item in sequentialDemo.activePicks.value" :key="item.label" :class="['badge state-running mono']">
              {{ item.label }}
            </span>
          </div>
          <button type="button" :class="['btn text-xs']" @click="sequentialDemo.clear()">
            Clear
          </button>
        </div>
        <GroupBars
          :categories="['app', 'difficulty']"
          :color-of="scoreColorOf"
          :definition-of="definitionOf"
          :filters="sequentialDemo.filters.value"
          :label-of="labelOf"
          :legend-colors="sequentialLegendColors"
          :rows="rows"
          score="judge_quality"
          :values-of="valuesOf"
          @pick="sequentialDemo.onPick"
        />
      </div>
    </Variant>
  </Story>
</template>
