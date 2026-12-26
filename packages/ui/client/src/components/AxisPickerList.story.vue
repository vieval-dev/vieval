<script setup lang="ts">
import type { CaseTable } from '../caseMetrics'

import { DrawerRoot } from 'vaul-vue'
import { shallowRef } from 'vue'

import AxisPickerList from './AxisPickerList.vue'

import {
  STORY_CASE_TABLE,
  STORY_COLUMN_DEFINITIONS,
  STORY_METRIC_SEPARATION,
} from '../../../stories/fixtures'
import { metricDefinition, metricLabel } from '../caseMetrics'

const allRepresentatives = STORY_CASE_TABLE.groups.map(group => group.representative)

const hoverMetrics = shallowRef<string[]>(allRepresentatives.slice(0, 3))
const hoverCategories = shallowRef<string[]>(['group', 'state'])

const drawerMetrics = shallowRef<string[]>(allRepresentatives.slice(0, 3))
const drawerCategories = shallowRef<string[]>(['app', 'state'])

const richMetrics = shallowRef<string[]>(allRepresentatives.slice(0, 2))
const richCategories = shallowRef<string[]>(['state'])

/** Augmented table that also exercises folded correlated repeats, constants, and duplicate categories. */
const richTable: CaseTable = {
  ...STORY_CASE_TABLE,
  constants: [
    ...STORY_CASE_TABLE.constants,
    { name: 'max_steps_limit', value: 30 },
  ],
  duplicates: [
    ...STORY_CASE_TABLE.duplicates,
    { name: 'passed_flag', of: 'state' },
  ],
  groups: STORY_CASE_TABLE.groups.map((group, index) => (
    index === 0 && group.members.length === 0
      ? { ...group, members: [{ name: 'tokens_input_est', r: 0.98 }] }
      : group
  )),
}

const definitionOf = (name: string) => metricDefinition(name, STORY_COLUMN_DEFINITIONS)
const labelOf = (name: string) => metricLabel(name, STORY_COLUMN_DEFINITIONS)
const valuesOf = (name: string) => STORY_CASE_TABLE.rows.map(row => row.numbers[name] ?? row.categories[name])
</script>

<template>
  <Story title="Axis Picker List" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="hover-details" title="Desktop Popover (Hover Details)">
      <div :class="['p-4 w-[760px] max-w-full flex flex-col gap-3']">
        <div :class="['flex items-start gap-6']">
          <div :class="['floating w-[26rem] max-w-full max-h-[30rem] flex flex-col text-sm overflow-hidden']">
            <AxisPickerList
              v-model:metrics="hoverMetrics"
              v-model:categories="hoverCategories"
              details="hover"
              :definition-of="definitionOf"
              :label-of="labelOf"
              :separation="STORY_METRIC_SEPARATION"
              :table="STORY_CASE_TABLE"
              :values-of="valuesOf"
            />
          </div>
        </div>
        <p :class="['m-0 text-xs muted']">
          Hover or focus any row to inspect its distribution card to the right. Selected:
          <span :class="['mono']">{{ [...hoverCategories, ...hoverMetrics].map(labelOf).join(', ') }}</span>
        </p>
      </div>
    </Variant>

    <Variant id="drawer-details" title="Mobile Drawer (Nested Details)">
      <div :class="['p-4 w-[440px] max-w-full flex flex-col gap-3']">
        <DrawerRoot>
          <div :class="['floating w-full max-h-[32rem] flex flex-col rounded-t-2xl text-sm overflow-hidden']">
            <div :class="['mx-auto mt-2.5 mb-1 h-1.5 w-10 rounded-full bg-neutral-300 dark:bg-neutral-600']" aria-hidden="true" />
            <AxisPickerList
              v-model:metrics="drawerMetrics"
              v-model:categories="drawerCategories"
              details="drawer"
              :definition-of="definitionOf"
              :label-of="labelOf"
              :separation="STORY_METRIC_SEPARATION"
              :table="STORY_CASE_TABLE"
              :values-of="valuesOf"
            />
          </div>
        </DrawerRoot>
        <p :class="['m-0 text-xs muted']">
          Click the info button on any row to open its nested detail drawer. Selected:
          <span :class="['mono']">{{ [...drawerCategories, ...drawerMetrics].map(labelOf).join(', ') }}</span>
        </p>
      </div>
    </Variant>

    <Variant id="repeats-and-hidden" title="With Correlated Repeats & Hidden Axes">
      <div :class="['p-4 w-[760px] max-w-full flex flex-col gap-3']">
        <div :class="['floating w-[26rem] max-w-full max-h-[32rem] flex flex-col text-sm overflow-hidden']">
          <AxisPickerList
            v-model:metrics="richMetrics"
            v-model:categories="richCategories"
            details="hover"
            :definition-of="definitionOf"
            :label-of="labelOf"
            :separation="STORY_METRIC_SEPARATION"
            :table="richTable"
            :values-of="valuesOf"
          />
        </div>
      </div>
    </Variant>
  </Story>
</template>
