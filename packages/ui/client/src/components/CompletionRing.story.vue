<script setup lang="ts">
import type { CellCompletion } from '../matrixGrid'

import { ref } from 'vue'

import CompletionRing from './CompletionRing.vue'

const size = ref(20)

const complete: CellCompletion = {
  errored: 0,
  expected: 32,
  failed: 0,
  running: false,
  scored: 32,
}

const partialWithErrors: CellCompletion = {
  errored: 3,
  expected: 32,
  failed: 4,
  running: false,
  scored: 20,
}

const failedShareModerate: CellCompletion = {
  errored: 0,
  expected: 34,
  failed: 12,
  running: false,
  scored: 34,
}

const failedShareHeavy: CellCompletion = {
  errored: 2,
  expected: 34,
  failed: 26,
  running: false,
  scored: 32,
}

const running: CellCompletion = {
  errored: 1,
  expected: 32,
  failed: 3,
  running: true,
  scored: 18,
}

const sizes = [10, 12, 16, 24, 32, 48]
</script>

<template>
  <Story title="Completion Ring" group="status" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstSlider v-model="size" :min="10" :max="48" :step="2" title="Ring Size (px)" />
    </template>

    <Variant id="complete" title="Complete">
      <div :class="['flex items-center gap-3 p-3']">
        <CompletionRing :completion="complete" :size="size" />
        <div :class="['text-sm tabular-nums']">
          <span :class="['font-medium']">32 / 32</span>
          <span :class="['muted ml-1.5']">all passed</span>
        </div>
      </div>
    </Variant>

    <Variant id="partial-with-errors" title="Partial With Errors">
      <div :class="['flex items-center gap-3 p-3']">
        <CompletionRing :completion="partialWithErrors" :size="size" />
        <div :class="['text-sm tabular-nums']">
          <span :class="['font-medium']">20 / 32</span>
          <span :class="['muted ml-1.5']">16 passed · 4 failed · 3 errored · 9 missing</span>
        </div>
      </div>
    </Variant>

    <Variant id="failed-share" title="Failed Share">
      <div :class="['flex flex-col gap-3 p-3']">
        <div :class="['flex items-center gap-3']">
          <CompletionRing :completion="failedShareModerate" :size="size" />
          <span :class="['text-sm tabular-nums']">22 passed · 12 failed (34 / 34)</span>
        </div>
        <div :class="['flex items-center gap-3']">
          <CompletionRing :completion="failedShareHeavy" :size="size" />
          <span :class="['text-sm tabular-nums']">6 passed · 26 failed · 2 errored (34 / 34)</span>
        </div>
      </div>
    </Variant>

    <Variant id="running" title="Running">
      <div :class="['flex items-center gap-3 p-3']">
        <CompletionRing :completion="running" :size="size" />
        <div :class="['text-sm tabular-nums']">
          <span :class="['font-medium']">18 / 32</span>
          <span :class="['muted ml-1.5']">running (pulsing)</span>
        </div>
      </div>
    </Variant>

    <Variant id="sizes" title="Different Sizes">
      <div :class="['flex items-end gap-5 p-4 flex-wrap']">
        <div v-for="px in sizes" :key="px" :class="['flex flex-col items-center gap-2']">
          <CompletionRing :completion="partialWithErrors" :size="px" />
          <span :class="['mono text-xs muted']">{{ px }}px</span>
        </div>
      </div>
    </Variant>
  </Story>
</template>
