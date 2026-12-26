<script setup lang="ts">
import { ref } from 'vue'

import MarginBar from './MarginBar.vue'

const sequentialRows = [
  { label: 'chrome · easy', value: 0.96 },
  { label: 'vscode · easy', value: 0.84 },
  { label: 'calc · medium', value: 0.67 },
  { label: 'writer · hard', value: 0.42 },
  { label: 'gimp · hard', value: 0.15 },
]

const divergingRows = [
  { label: 'chrome · exact', value: 0.34 },
  { label: 'vscode · exact', value: 0.19 },
  { label: 'calc · exact', value: 0.05 },
  { label: 'writer · exact', value: 0 },
  { label: 'gimp · exact', value: -0.11 },
  { label: 'office · hard', value: -0.26 },
  { label: 'desktop · hard', value: -0.38 },
]

const verticalSequential = [
  { label: 'M1', value: 0.92 },
  { label: 'M2', value: 0.78 },
  { label: 'M3', value: 0.61 },
  { label: 'M4', value: 0.45 },
  { label: 'M5', value: 0.24 },
]

const verticalDiverging = [
  { label: 'R1', value: 0.32 },
  { label: 'R2', value: 0.16 },
  { label: 'R3', value: 0 },
  { label: 'R4', value: -0.14 },
  { label: 'R5', value: -0.35 },
]

const playgroundValue = ref(0.68)
const playgroundScale = ref(1)
const playgroundDiverging = ref(false)
const playgroundVertical = ref(false)

function formatSigned(value: number): string {
  const pct = (value * 100).toFixed(0)
  return value > 0 ? `+${pct}%` : `${pct}%`
}
</script>

<template>
  <Story title="Margin Bar" group="charts" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="sequential-horizontal" title="Sequential Horizontal">
      <div :class="['w-[420px] max-w-full card p-4 flex flex-col gap-2.5']">
        <div
          v-for="row in sequentialRows"
          :key="row.label"
          :class="['flex items-center justify-between gap-3 text-xs']"
        >
          <span :class="['muted truncate']">{{ row.label }}</span>
          <span :class="['inline-flex items-center gap-2 shrink-0']">
            <MarginBar :value="row.value" :scale="1" :diverging="false" />
            <span :class="['mono tabular-nums w-10 text-right']">{{ (row.value * 100).toFixed(0) }}%</span>
          </span>
        </div>
      </div>
    </Variant>

    <Variant id="diverging-horizontal" title="Diverging Horizontal (Positive & Negative)">
      <div :class="['w-[420px] max-w-full card p-4 flex flex-col gap-2.5']">
        <div
          v-for="row in divergingRows"
          :key="row.label"
          :class="['flex items-center justify-between gap-3 text-xs']"
        >
          <span :class="['muted truncate']">{{ row.label }}</span>
          <span :class="['inline-flex items-center gap-2 shrink-0']">
            <MarginBar :value="row.value" :scale="0.4" diverging />
            <span :class="['mono tabular-nums w-11 text-right']">{{ formatSigned(row.value) }}</span>
          </span>
        </div>
      </div>
    </Variant>

    <Variant id="vertical-mode" title="Vertical Mode">
      <div :class="['w-[540px] max-w-full card p-4 grid sm:grid-cols-2 gap-6']">
        <div :class="['flex flex-col gap-2']">
          <span :class="['text-xs font-semibold muted']">Sequential column means</span>
          <div :class="['flex items-end gap-4 pt-1']">
            <div
              v-for="col in verticalSequential"
              :key="col.label"
              :class="['flex flex-col items-center gap-1.5 text-xs']"
            >
              <MarginBar vertical :value="col.value" :scale="1" :diverging="false" />
              <span :class="['mono tabular-nums text-[11px]']">{{ (col.value * 100).toFixed(0) }}%</span>
              <span :class="['text-[11px] muted']">{{ col.label }}</span>
            </div>
          </div>
        </div>

        <div :class="['flex flex-col gap-2']">
          <span :class="['text-xs font-semibold muted']">Diverging column deltas</span>
          <div :class="['flex items-end gap-4 pt-1']">
            <div
              v-for="col in verticalDiverging"
              :key="col.label"
              :class="['flex flex-col items-center gap-1.5 text-xs']"
            >
              <MarginBar vertical diverging :value="col.value" :scale="0.4" />
              <span :class="['mono tabular-nums text-[11px]']">{{ formatSigned(col.value) }}</span>
              <span :class="['text-[11px] muted']">{{ col.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </Variant>

    <Variant id="playground" title="Interactive Playground">
      <template #controls>
        <ThemeColorsHueControl />
        <HstSlider v-model="playgroundValue" title="Value" :min="-1" :max="1" :step="0.02" />
        <HstSlider v-model="playgroundScale" title="Scale" :min="0.1" :max="2" :step="0.05" />
        <HstCheckbox v-model="playgroundDiverging" title="Diverging" />
        <HstCheckbox v-model="playgroundVertical" title="Vertical" />
      </template>

      <div :class="['w-[360px] max-w-full card p-5 flex items-center justify-between gap-4']">
        <div :class="['flex items-center justify-center min-w-20 min-h-12']">
          <MarginBar
            :value="playgroundValue"
            :scale="playgroundScale"
            :diverging="playgroundDiverging"
            :vertical="playgroundVertical"
          />
        </div>
        <div :class="['text-xs mono muted flex flex-col gap-0.5 text-right']">
          <span>value = {{ playgroundValue.toFixed(2) }}</span>
          <span>scale = {{ playgroundScale.toFixed(2) }}</span>
          <span>{{ playgroundDiverging ? 'diverging' : 'sequential' }} · {{ playgroundVertical ? 'vertical' : 'horizontal' }}</span>
        </div>
      </div>
    </Variant>
  </Story>
</template>
