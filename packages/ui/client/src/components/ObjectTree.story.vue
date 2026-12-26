<script setup lang="ts">
import { shallowRef } from 'vue'

import ObjectTree from './ObjectTree.vue'

import { STORY_NOW_ISO } from '../../../stories/fixtures'

const nestedPayload = {
  caseId: '8:calc-sum-revenue',
  checks: [
    { actual: 148_290.5, expected: 148_290.5, name: 'q4_total', passed: true },
    { actual: 'UTF-8', expected: 'UTF-8', name: 'csv_encoding', passed: true },
  ],
  completedAt: new Date(STORY_NOW_ISO),
  error: null,
  inference: {
    model: 'gpt-5.5',
    provider: 'openai',
    usage: {
      inputTokens: 2_480,
      outputTokens: 164,
      totalTokens: 2_644,
    },
  },
  passed: true,
  score: 1,
}

const largeArray = Array.from({ length: 450 }, (_, index) => ({
  action: ['observe', 'mouse_click', 'keyboard_type', 'wait', 'verify'][index % 5],
  durationMs: 120 + (index % 9) * 45,
  ok: index % 17 !== 0,
  step: index + 1,
}))

const primitiveSamples = [
  { label: 'String', value: 'osworld/ubuntu-24.04:v2' },
  { label: 'Number', value: 148_290.5 },
  { label: 'Boolean (true)', value: true },
  { label: 'Boolean (false)', value: false },
  { label: 'Null', value: null },
  { label: 'Undefined', value: undefined },
  { label: 'Date', value: new Date(STORY_NOW_ISO) },
]

const depth = shallowRef(2)
const depthOptions = [0, 1, 2, 3, 4]
</script>

<template>
  <Story title="Object Tree" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="nested-json" title="Nested JSON Object">
      <div :class="['card p-3 w-[640px] max-w-full']">
        <ObjectTree :value="nestedPayload" />
      </div>
    </Variant>

    <Variant id="large-array" title="Large Array (Paged at 200 Items)">
      <div :class="['card p-3 w-[640px] max-w-full max-h-[380px] overflow-y-auto']">
        <ObjectTree :value="largeArray" :expand-depth="1" />
      </div>
    </Variant>

    <Variant id="primitives" title="Primitive Values">
      <div :class="['card p-3 w-[520px] max-w-full flex flex-col gap-2']">
        <div
          v-for="sample in primitiveSamples"
          :key="sample.label"
          :class="['flex items-center gap-3 text-xs']"
        >
          <span :class="['w-28 shrink-0 muted']">{{ sample.label }}</span>
          <ObjectTree :value="sample.value" />
        </div>
      </div>
    </Variant>

    <Variant id="expand-depth" title="Expand Depth Variants">
      <div :class="['w-[640px] max-w-full flex flex-col gap-3']">
        <div :class="['flex items-center gap-2 text-xs']">
          <span :class="['muted']">expandDepth:</span>
          <button
            v-for="level in depthOptions"
            :key="level"
            type="button"
            :class="['btn px-2! py-0.5! text-xs! mono', depth === level && 'btn-active']"
            @click="depth = level"
          >
            {{ level }}
          </button>
        </div>
        <div :class="['card p-3']">
          <ObjectTree :key="depth" :value="nestedPayload" :expand-depth="depth" />
        </div>
      </div>
    </Variant>
  </Story>
</template>
