<script setup lang="ts">
import ScoreBar from './ScoreBar.vue'

const bimodalScores: number[] = [
  ...Array.from<number>({ length: 44 }).fill(1),
  ...Array.from<number>({ length: 23 }).fill(0),
]

const continuousScores: number[] = [
  0.08,
  0.14,
  0.22,
  0.29,
  0.35,
  0.41,
  0.48,
  0.53,
  0.59,
  0.64,
  0.68,
  0.72,
  0.75,
  0.79,
  0.82,
  0.86,
  0.88,
  0.91,
  0.93,
  0.95,
  0.97,
  0.99,
]

const mixedWithNulls: (null | number | undefined)[] = [
  0,
  0,
  0.333,
  0.333,
  0.333,
  0.667,
  0.667,
  0.667,
  0.667,
  1,
  1,
  1,
  1,
  1,
  null,
  null,
  undefined,
]

const allPerfect: number[] = Array.from<number>({ length: 24 }).fill(1)
const emptyScores: (null | number | undefined)[] = []
const onlyNulls: (null | number | undefined)[] = [null, undefined, null]
</script>

<template>
  <Story title="Score Bar" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="bimodal-spread" title="Bimodal 0 / 1 Spread">
      <div :class="['card p-4 w-80 max-w-full flex flex-col gap-2']">
        <div :class="['flex items-baseline justify-between text-xs']">
          <span :class="['font-semibold']">Exact Match (65.7% mean)</span>
          <span :class="['muted tabular-nums']">44 × 1, 23 × 0</span>
        </div>
        <ScoreBar :class="['w-full']" :scores="bimodalScores" />
      </div>
    </Variant>

    <Variant id="continuous-distribution" title="Continuous 0..1 Distribution">
      <div :class="['card p-4 w-80 max-w-full flex flex-col gap-2']">
        <div :class="['flex items-baseline justify-between text-xs']">
          <span :class="['font-semibold']">Judge Quality (5 equal bins)</span>
          <span :class="['muted tabular-nums']">22 cases</span>
        </div>
        <ScoreBar :class="['w-full']" :scores="continuousScores" />
      </div>
    </Variant>

    <Variant id="mixed-with-nulls" title="Mixed Discrete Scores with Nulls">
      <div :class="['card p-4 w-80 max-w-full flex flex-col gap-2']">
        <div :class="['flex items-baseline justify-between text-xs']">
          <span :class="['font-semibold']">3-Vote Discrete (3 unscored omitted)</span>
          <span :class="['muted tabular-nums']">14 / 17 scored</span>
        </div>
        <ScoreBar :class="['w-full']" :scores="mixedWithNulls" />
      </div>
    </Variant>

    <Variant id="all-perfect" title="All 1.0">
      <div :class="['card p-4 w-80 max-w-full flex flex-col gap-2']">
        <div :class="['flex items-baseline justify-between text-xs']">
          <span :class="['font-semibold']">Perfect Score</span>
          <span :class="['muted tabular-nums']">24 × 1.0</span>
        </div>
        <ScoreBar :class="['w-full']" :scores="allPerfect" />
      </div>
    </Variant>

    <Variant id="empty" title="Empty & Null-Only">
      <div :class="['card p-4 w-80 max-w-full flex flex-col gap-2 text-xs muted']">
        <div>Empty array (renders nothing below):</div>
        <div :class="['min-h-4 rounded border border-dashed border-neutral-300 dark:border-neutral-700 flex items-center px-2']">
          <ScoreBar :class="['w-full']" :scores="emptyScores" />
        </div>
        <div>Null / undefined entries only (renders nothing below):</div>
        <div :class="['min-h-4 rounded border border-dashed border-neutral-300 dark:border-neutral-700 flex items-center px-2']">
          <ScoreBar :class="['w-full']" :scores="onlyNulls" />
        </div>
      </div>
    </Variant>
  </Story>
</template>
