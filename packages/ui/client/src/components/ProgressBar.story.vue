<script setup lang="ts">
import type { ProgressBarSegment } from './ProgressBar.vue'

import { computed, ref } from 'vue'

import ProgressBar from './ProgressBar.vue'

const completedPercent = ref(64)
const active = ref(true)

const activeSegments = computed<ProgressBarSegment[]>(() => {
  const running = Math.min(14, Math.max(0, 100 - completedPercent.value))
  return [
    { class: 'bg-primary-500 dark:bg-primary-400', percent: completedPercent.value, title: `${completedPercent.value}% done` },
    ...(active.value && running > 0
      ? [{ class: '[background-color:color-mix(in_oklab,var(--mark-running)_50%,transparent)]', percent: running, title: `${running}% running` }]
      : []),
  ]
})

const completedSegments: ProgressBarSegment[] = [
  { class: 'bg-primary-500 dark:bg-primary-400', percent: 100, title: '20 cases done' },
]

const outcomeSegments: ProgressBarSegment[] = [
  { class: '[background-color:var(--mark-passed)]', percent: 56, title: '56% passed' },
  { class: '[background-color:var(--mark-failed)]', percent: 15, title: '15% failed' },
  { class: '[background-color:var(--mark-errored)] vv-hatch', percent: 9, title: '9% no result' },
  { class: '[background-color:var(--mark-running)]', percent: 12, title: '12% running' },
]

const tinySegments: ProgressBarSegment[] = [
  { class: 'bg-primary-500 dark:bg-primary-400', percent: 1, title: '1% done' },
]
</script>

<template>
  <Story title="Progress Bar" group="status" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstSlider v-model="completedPercent" :min="0" :max="100" :step="1" title="Completed (%)" />
      <HstCheckbox v-model="active" title="Active (shine)" />
    </template>

    <Variant id="active-running" title="Active Running (Shine)">
      <div :class="['w-[520px] max-w-full p-4 flex flex-col gap-2']">
        <div :class="['flex items-center justify-between text-xs muted tabular-nums']">
          <span>Run progress</span>
          <span>{{ completedPercent }}%</span>
        </div>
        <ProgressBar
          label="Run progress"
          :active="active"
          :value="completedPercent"
          :segments="activeSegments"
        />
      </div>
    </Variant>

    <Variant id="completed" title="Completed">
      <div :class="['w-[520px] max-w-full p-4 flex flex-col gap-2']">
        <div :class="['flex items-center justify-between text-xs muted tabular-nums']">
          <span>Run finished</span>
          <span>100%</span>
        </div>
        <ProgressBar
          label="Completed run progress"
          :active="false"
          :value="100"
          :segments="completedSegments"
        />
      </div>
    </Variant>

    <Variant id="multi-segment-outcomes" title="Multi-Segment Outcomes">
      <div :class="['w-[520px] max-w-full p-4 flex flex-col gap-3']">
        <ProgressBar
          label="Case outcomes"
          active
          :value="80"
          :segments="outcomeSegments"
        />
        <div :class="['flex items-center gap-3 flex-wrap text-xs muted tabular-nums']">
          <span>56% passed</span>
          <span>15% failed</span>
          <span>9% no result</span>
          <span>12% running</span>
          <span>8% remaining</span>
        </div>
      </div>
    </Variant>

    <Variant id="sizes-sm-vs-md" title="Sizes (sm vs md)">
      <div :class="['w-[520px] max-w-full p-4 flex flex-col gap-5']">
        <div :class="['flex flex-col gap-1.5']">
          <span :class="['mono text-xs muted']">size="md" (default — run page)</span>
          <ProgressBar label="Medium progress bar" active :value="64" :segments="activeSegments" size="md" />
        </div>
        <div :class="['flex flex-col gap-1.5']">
          <span :class="['mono text-xs muted']">size="sm" (cards)</span>
          <ProgressBar label="Small progress bar" active :value="64" :segments="activeSegments" size="sm" />
        </div>
        <div :class="['flex flex-col gap-1.5']">
          <span :class="['mono text-xs muted']">tiny value (1% keeps round dot min-width)</span>
          <div :class="['flex flex-col gap-2']">
            <ProgressBar label="Tiny medium progress bar" :value="1" :segments="tinySegments" size="md" />
            <ProgressBar label="Tiny small progress bar" :value="1" :segments="tinySegments" size="sm" />
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>
