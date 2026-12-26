<script setup lang="ts">
import type { ScaleContinuousNumeric } from 'd3'

import type { ParallelAxis } from './ParallelCoordinates.vue'

import { shallowRef } from 'vue'

import CaseCard from './CaseCard.vue'

import { STORY_CASE_TABLE, STORY_COLUMN_DEFINITIONS } from '../../../stories/fixtures'
import { formatColumnValue, metricDefinition, metricLabel, metricScale } from '../caseMetrics'

const numericNames = STORY_CASE_TABLE.groups.flatMap(group => [
  group.representative,
  ...group.members.map(member => member.name),
])

const scales: Record<string, ScaleContinuousNumeric<number, number>> = Object.fromEntries(
  numericNames.map(name => [name, metricScale(STORY_CASE_TABLE, name)]),
)

const axes: ParallelAxis[] = [
  ...STORY_CASE_TABLE.categories
    .filter(name => name !== 'state')
    .map(name => ({ kind: 'category' as const, name })),
  ...numericNames.map(name => ({ kind: 'numeric' as const, name })),
  { kind: 'category', name: 'state' },
]

const passedRow = STORY_CASE_TABLE.rows.find(row => row.state === 'passed') ?? STORY_CASE_TABLE.rows[0]!
const failedRow = STORY_CASE_TABLE.rows.find(row => row.state === 'failed') ?? STORY_CASE_TABLE.rows[0]!
const erroredRow = STORY_CASE_TABLE.rows.find(row => row.state === 'errored') ?? failedRow

const formatOf = (name: string, value: number) => formatColumnValue(value, metricDefinition(name, STORY_COLUMN_DEFINITIONS))
const labelOf = (name: string) => metricLabel(name, STORY_COLUMN_DEFINITIONS)

const passedPinned = shallowRef(true)
const failedPinned = shallowRef(true)
const drawerCase = shallowRef<'failed' | 'passed'>('failed')
const drawerPinned = shallowRef(true)
</script>

<template>
  <Story title="Case Card" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="popover-unpinned" title="Popover — Unpinned (Hover Preview)">
      <div :class="['p-4 flex flex-wrap items-start gap-4']">
        <div :class="['floating p-3 text-xs w-80 max-w-full']">
          <CaseCard
            active-axis="latency_ms"
            :axes="axes"
            :format-of="formatOf"
            href="#/runs/run-ended-a8f3"
            :label-of="labelOf"
            layout="popover"
            :pinned="false"
            :row="passedRow"
            :rows="STORY_CASE_TABLE.rows"
            :scales="scales"
            :value-counts="STORY_CASE_TABLE.valueCounts"
          />
        </div>
      </div>
    </Variant>

    <Variant id="popover-pinned-passed" title="Popover — Pinned (Passed Case)">
      <div :class="['p-4 flex flex-col items-start gap-3']">
        <div :class="['floating p-3 text-xs w-80 max-w-full']">
          <CaseCard
            active-axis="judge_quality"
            :axes="axes"
            :format-of="formatOf"
            href="#/runs/run-ended-a8f3"
            :label-of="labelOf"
            layout="popover"
            :pinned="passedPinned"
            :row="passedRow"
            :rows="STORY_CASE_TABLE.rows"
            :scales="scales"
            :value-counts="STORY_CASE_TABLE.valueCounts"
            @unpin="passedPinned = false"
          />
        </div>
        <button v-if="!passedPinned" type="button" :class="['btn text-xs']" @click="passedPinned = true">
          <span class="i-mingcute-pin-line" aria-hidden="true" />Re-pin card
        </button>
      </div>
    </Variant>

    <Variant id="popover-pinned-failed" title="Popover — Pinned (Failed & Errored Cases)">
      <div :class="['p-4 flex flex-wrap items-start gap-4']">
        <div :class="['flex flex-col items-start gap-2']">
          <div :class="['floating p-3 text-xs w-80 max-w-full']">
            <CaseCard
              active-axis="steps"
              :axes="axes"
              :format-of="formatOf"
              href="#/runs/run-ended-a8f3"
              :label-of="labelOf"
              layout="popover"
              :pinned="failedPinned"
              :row="failedRow"
              :rows="STORY_CASE_TABLE.rows"
              :scales="scales"
              :value-counts="STORY_CASE_TABLE.valueCounts"
              @unpin="failedPinned = false"
            />
          </div>
          <button v-if="!failedPinned" type="button" :class="['btn text-xs']" @click="failedPinned = true">
            <span class="i-mingcute-pin-line" aria-hidden="true" />Re-pin failed case
          </button>
        </div>

        <div :class="['floating p-3 text-xs w-80 max-w-full']">
          <CaseCard
            active-axis="duration_s"
            :axes="axes"
            :format-of="formatOf"
            href="#/runs/run-ended-a8f3"
            :label-of="labelOf"
            layout="popover"
            :pinned="true"
            :row="erroredRow"
            :rows="STORY_CASE_TABLE.rows"
            :scales="scales"
            :value-counts="STORY_CASE_TABLE.valueCounts"
          />
        </div>
      </div>
    </Variant>

    <Variant id="drawer-layout" title="Drawer Layout (Mobile)">
      <div :class="['p-4 flex flex-col items-start gap-3 w-[440px] max-w-full']">
        <div :class="['flex items-center gap-2']">
          <button
            type="button"
            :class="['btn text-xs', drawerCase === 'failed' && 'btn-active']"
            @click="drawerCase = 'failed'; drawerPinned = true"
          >
            Failed Case
          </button>
          <button
            type="button"
            :class="['btn text-xs', drawerCase === 'passed' && 'btn-active']"
            @click="drawerCase = 'passed'; drawerPinned = true"
          >
            Passed Case
          </button>
        </div>

        <div :class="['floating rounded-t-2xl p-4 text-xs w-full']">
          <div :class="['mx-auto mb-3 h-1.5 w-10 rounded-full bg-neutral-300 dark:bg-neutral-600']" aria-hidden="true" />
          <CaseCard
            :axes="axes"
            :format-of="formatOf"
            href="#/runs/run-ended-a8f3"
            :label-of="labelOf"
            layout="drawer"
            :pinned="drawerPinned"
            :row="drawerCase === 'failed' ? failedRow : passedRow"
            :rows="STORY_CASE_TABLE.rows"
            :scales="scales"
            :value-counts="STORY_CASE_TABLE.valueCounts"
            @unpin="drawerPinned = false"
          />
        </div>
      </div>
    </Variant>
  </Story>
</template>
