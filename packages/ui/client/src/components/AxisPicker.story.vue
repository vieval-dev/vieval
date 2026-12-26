<script setup lang="ts">
import { shallowRef } from 'vue'

import AxisPicker from './AxisPicker.vue'

import {
  STORY_CASE_TABLE,
  STORY_COLUMN_DEFINITIONS,
  STORY_METRIC_SEPARATION,
} from '../../../stories/fixtures'
import { metricDefinition, metricLabel } from '../caseMetrics'

const allRepresentatives = STORY_CASE_TABLE.groups.map(group => group.representative)

const defaultMetrics = shallowRef<string[]>(allRepresentatives.slice(0, 4))
const defaultCategories = shallowRef<string[]>(['group', 'state'])

const minimalMetrics = shallowRef<string[]>(allRepresentatives.slice(0, 1))
const minimalCategories = shallowRef<string[]>(['state'])

const allMetrics = shallowRef<string[]>([...allRepresentatives])
const allCategories = shallowRef<string[]>([...STORY_CASE_TABLE.categories])

const definitionOf = (name: string) => metricDefinition(name, STORY_COLUMN_DEFINITIONS)
const labelOf = (name: string) => metricLabel(name, STORY_COLUMN_DEFINITIONS)
const valuesOf = (name: string) => STORY_CASE_TABLE.rows.map(row => row.numbers[name] ?? row.categories[name])

function resetDefault(): void {
  defaultMetrics.value = allRepresentatives.slice(0, 4)
  defaultCategories.value = ['group', 'state']
}
</script>

<template>
  <Story title="Axis Picker" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="default" title="Default Selection">
      <div :class="['p-4 min-h-64 w-[760px] max-w-full flex flex-col items-start gap-3']">
        <div :class="['flex flex-wrap items-center gap-2']">
          <AxisPicker
            v-model:metrics="defaultMetrics"
            v-model:categories="defaultCategories"
            :definition-of="definitionOf"
            :label-of="labelOf"
            :separation="STORY_METRIC_SEPARATION"
            :table="STORY_CASE_TABLE"
            :values-of="valuesOf"
          />
          <button type="button" :class="['btn text-xs']" @click="resetDefault">
            <span class="i-mingcute-refresh-2-line" aria-hidden="true" />Reset
          </button>
        </div>

        <div :class="['card p-3 text-xs grid gap-1.5 w-full max-w-lg']">
          <div :class="['flex flex-wrap items-center gap-1.5']">
            <span :class="['muted font-medium']">Metrics ({{ defaultMetrics.length }}):</span>
            <span v-for="name in defaultMetrics" :key="name" :class="['badge state-neutral mono']">{{ labelOf(name) }}</span>
            <span v-if="defaultMetrics.length === 0" :class="['muted']">None</span>
          </div>
          <div :class="['flex flex-wrap items-center gap-1.5']">
            <span :class="['muted font-medium']">Categories ({{ defaultCategories.length }}):</span>
            <span v-for="name in defaultCategories" :key="name" :class="['badge state-neutral mono']">{{ labelOf(name) }}</span>
            <span v-if="defaultCategories.length === 0" :class="['muted']">None</span>
          </div>
        </div>
      </div>
    </Variant>

    <Variant id="minimal" title="Minimal Selection">
      <div :class="['p-4 min-h-64 w-[760px] max-w-full flex flex-col items-start gap-3']">
        <AxisPicker
          v-model:metrics="minimalMetrics"
          v-model:categories="minimalCategories"
          :definition-of="definitionOf"
          :label-of="labelOf"
          :separation="STORY_METRIC_SEPARATION"
          :table="STORY_CASE_TABLE"
          :values-of="valuesOf"
        />
        <p :class="['m-0 text-xs muted']">
          Active axes: <span :class="['mono']">{{ [...minimalCategories, ...minimalMetrics].map(labelOf).join(', ') }}</span>
        </p>
      </div>
    </Variant>

    <Variant id="all-selected" title="All Axes Active">
      <div :class="['p-4 min-h-64 w-[760px] max-w-full flex flex-col items-start gap-3']">
        <AxisPicker
          v-model:metrics="allMetrics"
          v-model:categories="allCategories"
          :definition-of="definitionOf"
          :label-of="labelOf"
          :separation="STORY_METRIC_SEPARATION"
          :table="STORY_CASE_TABLE"
          :values-of="valuesOf"
        />
        <p :class="['m-0 text-xs muted']">
          {{ allMetrics.length }} numeric metrics and {{ allCategories.length }} categories active on chart.
        </p>
      </div>
    </Variant>
  </Story>
</template>
