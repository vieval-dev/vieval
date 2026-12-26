<script setup lang="ts">
import type { StripDot } from './DotStrip.vue'

import { computed, shallowRef } from 'vue'

import DotStrip from './DotStrip.vue'

const tightClusterDots: StripDot[] = [
  { key: 'repeat-1', position: 0.71 },
  { key: 'repeat-2', position: 0.74 },
  { key: 'repeat-3', position: 0.76 },
  { key: 'repeat-4', position: 0.78 },
]

const bimodalSpreadDots: StripDot[] = [
  { key: 'zero-shot-a', position: 0.08 },
  { key: 'zero-shot-b', position: 0.14 },
  { key: 'zero-shot-c', position: 0.19 },
  { key: 'cot-a', position: 0.81 },
  { key: 'cot-b', position: 0.88 },
  { key: 'cot-c', position: 0.94 },
]

const candidateModels = [
  { key: 'gpt-5.5', label: 'gpt-5.5', position: 0.68 },
  { key: 'claude-4.5-sonnet', label: 'claude-4.5-sonnet', position: 0.91 },
  { key: 'gemini-3-pro', label: 'gemini-3-pro', position: 0.54 },
  { key: 'llama-4-maverick', label: 'llama-4-maverick', position: 0.16 },
]

const baselineKey = shallowRef('gpt-5.5')

const interactiveReferenceDots = computed<StripDot[]>(() => candidateModels.map(model => ({
  hollow: model.key === baselineKey.value,
  key: model.key,
  position: model.position,
})))

const menuRows: Array<{ dots: StripDot[], label: string, spread: string }> = [
  {
    dots: [
      { hollow: true, key: 'base', position: 0.62 },
      { key: 'a', position: 0.88 },
      { key: 'b', position: 0.45 },
      { key: 'c', position: 0.18 },
    ],
    label: 'Exact match',
    spread: 'wide',
  },
  {
    dots: [
      { hollow: true, key: 'base', position: 0.51 },
      { key: 'a', position: 0.55 },
      { key: 'b', position: 0.48 },
      { key: 'c', position: 0.53 },
    ],
    label: 'Tool efficiency',
    spread: 'tight',
  },
  {
    dots: [
      { hollow: true, key: 'base', position: 0.35 },
      { key: 'a', position: 0.12 },
      { key: 'b', position: 0.78 },
      { key: 'c', position: 0.92 },
    ],
    label: 'Latency (ms)',
    spread: 'wide',
  },
]
</script>

<template>
  <Story
    title="Dot Strip"
    group="charts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="tight-cluster" title="Tight Cluster">
      <div :class="['w-[360px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex items-center justify-between gap-3 text-sm']">
          <span :class="['font-medium']">repeat (low spread)</span>
          <DotStrip :dots="tightClusterDots" />
        </div>
        <p :class="['text-xs muted']">
          Clumped values (0.71–0.78) indicate an axis that adds little variance when averaged across runs.
        </p>
      </div>
    </Variant>

    <Variant id="bimodal-spread" title="Bimodal Spread">
      <div :class="['w-[360px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex items-center justify-between gap-3 text-sm']">
          <span :class="['font-medium']">prompt strategy (high spread)</span>
          <DotStrip :dots="bimodalSpreadDots" />
        </div>
        <p :class="['text-xs muted']">
          Two separated clusters (0.08–0.19 vs. 0.81–0.94) highlight an axis that strongly separates outcomes.
        </p>
      </div>
    </Variant>

    <Variant id="with-baseline-reference" title="With Highlighted & Baseline Reference Dots">
      <div :class="['w-[420px] max-w-full card p-4 flex flex-col gap-4']">
        <div :class="['flex flex-col gap-2']">
          <div :class="['flex items-center justify-between gap-3 text-sm']">
            <span :class="['font-medium']">Pick hollow baseline reference</span>
            <DotStrip :dots="interactiveReferenceDots" />
          </div>
          <div :class="['flex flex-wrap gap-1.5']">
            <button
              v-for="model in candidateModels"
              :key="model.key"
              type="button"
              :class="[
                'btn text-xs mono',
                baselineKey === model.key && 'selected',
              ]"
              @click="baselineKey = model.key"
            >
              {{ model.label }}
            </button>
          </div>
        </div>

        <div :class="['border-t border-neutral-200 dark:border-neutral-800 pt-3 flex flex-col gap-1.5']">
          <div :class="['text-xs muted mb-1']">
            Axis picker preview (hollow dot = baseline)
          </div>
          <div
            v-for="row in menuRows"
            :key="row.label"
            :class="['flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm bg-neutral-500/5']"
          >
            <span :class="['truncate']">{{ row.label }}</span>
            <div :class="['flex items-center gap-2 shrink-0']">
              <span :class="['text-[11px] mono muted']">{{ row.spread }}</span>
              <DotStrip :dots="row.dots" />
            </div>
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>
