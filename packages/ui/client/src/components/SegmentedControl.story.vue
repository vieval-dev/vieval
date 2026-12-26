<script setup lang="ts">
import type { Segment } from './SegmentedControl.vue'

import { shallowRef } from 'vue'

import SegmentedControl from './SegmentedControl.vue'

type StateFilter = 'all' | 'errored' | 'failed' | 'passed'
type ChartMode = 'distribution' | 'scatter' | 'table'
type LogStream = 'all' | 'stderr' | 'stdout'

const stateItems: Segment<StateFilter>[] = [
  { label: 'All', value: 'all' },
  { label: 'Passed', value: 'passed' },
  { label: 'Failed', value: 'failed' },
  { label: 'Errored', value: 'errored' },
]

const modeItems: Segment<ChartMode>[] = [
  { label: 'Distribution', value: 'distribution' },
  { label: 'Scatter', value: 'scatter' },
  { label: 'Table', value: 'table' },
]

const iconCountItems: Segment<StateFilter>[] = [
  { icon: 'i-mingcute-list-check-2-line', label: 'All (34)', value: 'all' },
  { icon: 'i-mingcute-check-circle-line', label: 'Passed (24)', value: 'passed' },
  { icon: 'i-mingcute-close-circle-line', label: 'Failed (5)', value: 'failed' },
  { icon: 'i-mingcute-alert-line', label: 'Errored (2)', value: 'errored' },
]

const streamItems: Segment<LogStream>[] = [
  { icon: 'i-mingcute-terminal-box-line', label: 'All (6)', value: 'all' },
  { icon: 'i-mingcute-output-line', label: 'stdout (3)', value: 'stdout' },
  { icon: 'i-mingcute-warning-line', label: 'stderr (3)', value: 'stderr' },
]

const smallValue = shallowRef<StateFilter>('all')
const mediumValue = shallowRef<ChartMode>('distribution')
const iconValue = shallowRef<StateFilter>('failed')
const streamValue = shallowRef<LogStream>('all')
</script>

<template>
  <Story title="Segmented Control" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="small-default" title="Small (sm, Default)">
      <div :class="['p-4 flex flex-wrap items-center gap-3']">
        <SegmentedControl v-model="smallValue" :items="stateItems" label="Case state filter" size="sm" />
        <span :class="['badge state-neutral mono']">
          selected: {{ smallValue }}
        </span>
      </div>
    </Variant>

    <Variant id="medium-toolbar" title="Medium (md) Toolbar Size">
      <div :class="['p-4 flex flex-wrap items-center gap-3']">
        <SegmentedControl v-model="mediumValue" :items="modeItems" label="Metric chart view" size="md" />
        <span :class="['badge state-neutral mono']">
          mode: {{ mediumValue }}
        </span>
      </div>
    </Variant>

    <Variant id="icons-and-counts" title="With Icons & Counts">
      <div :class="['p-4 flex flex-col items-start gap-4']">
        <div :class="['flex flex-wrap items-center gap-3']">
          <SegmentedControl v-model="iconValue" :items="iconCountItems" label="Filter by outcome" size="sm" />
          <span :class="['badge state-neutral mono']">
            outcome: {{ iconValue }}
          </span>
        </div>
        <div :class="['flex flex-wrap items-center gap-3']">
          <SegmentedControl v-model="streamValue" :items="streamItems" label="Log stream" size="md" />
          <span :class="['badge state-neutral mono']">
            stream: {{ streamValue }}
          </span>
        </div>
      </div>
    </Variant>
  </Story>
</template>
