<script setup lang="ts">
import type { SparklineCoverage } from './Sparkline.vue'

import { ref } from 'vue'

import Sparkline from './Sparkline.vue'

const upwardValues = [0.52, 0.58, 0.63, 0.69, 0.74, 0.79, 0.85, 0.91]
const upwardTitles = upwardValues.map((value, index) => `Run #${index + 1}: ${(value * 100).toFixed(0)}%`)

const volatileValues: (null | number)[] = [0.76, 0.61, 0.84, 0.48, 0.88, null, 0.72, 0.55, 0.81, 0.79]
const volatileCoverage: SparklineCoverage[] = ['full', 'full', 'partial', 'full', 'other', 'none', 'full', 'partial', 'full', 'full']
const volatileTitles = volatileValues.map((value, index) => {
  const cov = volatileCoverage[index]
  return value == null
    ? `Run #${index + 1}: no result (${cov})`
    : `Run #${index + 1}: ${(value * 100).toFixed(0)}% (${cov})`
})

const sparseValues: (null | number)[] = [0.64, 0.71, null, null, 0.58, 0.66, 0.74, null, 0.82, 0.86]
const sparseTitles = sparseValues.map((value, index) =>
  value == null ? `Run #${index + 1}: unscored` : `Run #${index + 1}: ${(value * 100).toFixed(0)}%`,
)

const customWidth = ref(160)
const customHeight = ref(36)
</script>

<template>
  <Story title="Sparkline" group="charts" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="upward-trend" title="Upward Trend">
      <div :class="['w-[460px] max-w-full card p-4 flex flex-col gap-4']">
        <div :class="['flex items-center justify-between gap-4']">
          <div :class="['flex flex-col']">
            <span :class="['text-xs font-semibold']">osworld · gpt-5.5</span>
            <span :class="['text-xs muted']">Exact match across 8 runs (hover points for tooltips)</span>
          </div>
          <div :class="['inline-flex items-center gap-2.5']">
            <Sparkline
              :values="upwardValues"
              :titles="upwardTitles"
              label="Exact match trend across 8 runs"
            />
            <span :class="['mono text-sm font-semibold tabular-nums']">91%</span>
          </div>
        </div>
      </div>
    </Variant>

    <Variant id="volatile-coverage" title="Volatile with Partial & None Coverage Rings">
      <div :class="['w-[520px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex items-center justify-between gap-4']">
          <div :class="['flex flex-col']">
            <span :class="['text-xs font-semibold']">Mixed run coverage</span>
            <span :class="['text-xs muted']">Only full runs connect the line; partial/other &amp; missing runs draw rings.</span>
          </div>
          <Sparkline
            :values="volatileValues"
            :coverage="volatileCoverage"
            :titles="volatileTitles"
            :width="140"
            :height="32"
            label="Volatile score trend with partial and missing coverage"
          />
        </div>
        <div :class="['flex flex-wrap items-center gap-4 text-[11px] muted border-t border-neutral-200/70 dark:border-neutral-800/70 pt-2.5']">
          <span :class="['inline-flex items-center gap-1.5']">
            <span :class="['inline-block w-2 h-2 rounded-full']" :style="{ background: 'var(--series-1)' }" />
            Full coverage (connected)
          </span>
          <span :class="['inline-flex items-center gap-1.5']">
            <span :class="['inline-block w-2.5 h-2.5 rounded-full border border-dashed']" :style="{ borderColor: 'var(--series-1)' }" />
            Partial / other cases (dashed ring)
          </span>
          <span :class="['inline-flex items-center gap-1.5']">
            <span :class="['inline-block w-2.5 h-2.5 rounded-full border']" :style="{ borderColor: 'var(--mark-errored)' }" />
            No result (amber floor ring)
          </span>
        </div>
      </div>
    </Variant>

    <Variant id="sparse-null" title="Sparse & Null Points">
      <div :class="['w-[480px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex items-center justify-between gap-4 text-xs']">
          <span :class="['muted']">Null gaps break the stroke into disjoint segments</span>
          <Sparkline
            :values="sparseValues"
            :titles="sparseTitles"
            :width="120"
            :height="28"
            label="Sparse trend with null score gaps"
          />
        </div>
        <div :class="['flex items-center justify-between gap-4 text-xs border-t border-neutral-200/70 dark:border-neutral-800/70 pt-2.5']">
          <span :class="['muted']">Fewer than 2 points (renders nothing)</span>
          <span :class="['inline-flex items-center gap-2 mono muted']">
            <Sparkline :values="[0.82]" label="Single point trend" />
            <span>—</span>
          </span>
        </div>
      </div>
    </Variant>

    <Variant id="custom-dimensions" title="Larger Custom Width & Height">
      <template #controls>
        <ThemeColorsHueControl />
        <HstSlider v-model="customWidth" title="Width (px)" :min="48" :max="320" :step="4" />
        <HstSlider v-model="customHeight" title="Height (px)" :min="14" :max="80" :step="2" />
      </template>

      <div :class="['w-[560px] max-w-full card p-4 flex flex-col gap-4']">
        <div :class="['flex flex-wrap items-center gap-6']">
          <div :class="['flex flex-col gap-1']">
            <span :class="['text-[11px] mono muted']">72 × 20 (default)</span>
            <Sparkline :values="upwardValues" :titles="upwardTitles" label="Default size trend" />
          </div>
          <div :class="['flex flex-col gap-1']">
            <span :class="['text-[11px] mono muted']">140 × 32 (header)</span>
            <Sparkline :values="upwardValues" :titles="upwardTitles" :width="140" :height="32" label="Header size trend" />
          </div>
          <div :class="['flex flex-col gap-1']">
            <span :class="['text-[11px] mono muted']">240 × 48 (expanded)</span>
            <Sparkline :values="volatileValues" :coverage="volatileCoverage" :titles="volatileTitles" :width="240" :height="48" label="Expanded trend" />
          </div>
        </div>

        <div :class="['border-t border-neutral-200/70 dark:border-neutral-800/70 pt-3 flex items-center justify-between gap-4']">
          <span :class="['text-xs mono muted']">Interactive: {{ customWidth }} × {{ customHeight }}</span>
          <Sparkline
            :values="volatileValues"
            :coverage="volatileCoverage"
            :titles="volatileTitles"
            :width="customWidth"
            :height="customHeight"
            label="Custom dimension interactive sparkline"
          />
        </div>
      </div>
    </Variant>
  </Story>
</template>
