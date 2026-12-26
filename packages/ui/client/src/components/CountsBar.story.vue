<script setup lang="ts">
import type { CaseCounts } from '../../../src/shared/contract'

import { ref } from 'vue'

import CountsBar from './CountsBar.vue'

import {
  STORY_COUNTS_ALL_PASSED,
  STORY_COUNTS_MIXED,
  STORY_COUNTS_RUNNING,
} from '../../../stories/fixtures'

const labelMode = ref<'hover' | 'none' | 'tooltip'>('tooltip')

const labelModeOptions = [
  { label: 'tooltip', value: 'tooltip' },
  { label: 'hover', value: 'hover' },
  { label: 'none', value: 'none' },
]

const largeCounts: CaseCounts = {
  errored: 14_200,
  failed: 467_913,
  passed: 517_887,
  requeued: 0,
  running: 0,
  skipped: 0,
  timeout: 0,
  total: 1_000_000,
}

const queuedHeavyCounts: CaseCounts = {
  errored: 2,
  failed: 1,
  passed: 8,
  requeued: 6,
  running: 5,
  skipped: 0,
  timeout: 1,
  total: 32,
}
</script>

<template>
  <Story title="Counts Bar" group="status" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstSelect v-model="labelMode" :options="labelModeOptions" title="Labels Mode" />
    </template>

    <Variant id="mixed-counts" title="Mixed Counts">
      <div :class="['w-80 max-w-full px-4 pt-9 pb-4 flex flex-col gap-2']">
        <CountsBar :counts="STORY_COUNTS_MIXED" :labels="labelMode" />
        <p :class="['text-xs muted tabular-nums']">
          24 passed · 5 failed · 3 no result · 2 not run (1 waiting) / 34 total
        </p>
      </div>
    </Variant>

    <Variant id="all-passed" title="All Passed">
      <div :class="['w-80 max-w-full px-4 pt-9 pb-4 flex flex-col gap-2']">
        <CountsBar :counts="STORY_COUNTS_ALL_PASSED" :labels="labelMode" />
        <p :class="['text-xs muted tabular-nums']">
          32 passed / 32 total
        </p>
      </div>
    </Variant>

    <Variant id="running-and-requeued" title="Running & Requeued">
      <div :class="['w-96 max-w-full px-4 pt-9 pb-4 flex flex-col gap-6']">
        <div :class="['flex flex-col gap-1.5']">
          <span :class="['text-xs font-medium']">Active run (18 passed · 3 failed · 1 errored · 4 running · 2 waiting)</span>
          <CountsBar :counts="STORY_COUNTS_RUNNING" :labels="labelMode" />
        </div>
        <div :class="['flex flex-col gap-1.5']">
          <span :class="['text-xs font-medium']">Heavy queue (8 passed · 1 failed · 3 no result · 5 running · 6 waiting / 32)</span>
          <CountsBar :counts="queuedHeavyCounts" :labels="labelMode" />
        </div>
      </div>
    </Variant>

    <Variant id="label-modes" title="Tooltip vs Hover vs None">
      <div :class="['w-96 max-w-full p-4 flex flex-col gap-5']">
        <div :class="['card p-3 flex flex-col gap-2']">
          <div :class="['text-xs muted']">
            <code class="mono">labels="tooltip"</code> — hover or focus bar for exact breakdown tooltip
          </div>
          <CountsBar :counts="STORY_COUNTS_MIXED" labels="tooltip" />
        </div>

        <div :class="['card p-3 pt-7 flex flex-col gap-2']">
          <div :class="['text-xs muted mb-1']">
            <code class="mono">labels="hover"</code> — hover or focus bar to reveal floating segment counts
          </div>
          <CountsBar :counts="STORY_COUNTS_MIXED" labels="hover" />
        </div>

        <div :class="['card p-3 flex flex-col gap-2']">
          <div :class="['text-xs muted']">
            <code class="mono">labels="none"</code> — bar only with accessible summary (used in switchers)
          </div>
          <CountsBar :counts="STORY_COUNTS_MIXED" labels="none" />
        </div>
      </div>
    </Variant>

    <Variant id="narrow-vs-wide" title="Narrow vs Wide Widths">
      <div :class="['w-[560px] max-w-full px-4 pt-9 pb-4 flex flex-col gap-6']">
        <div :class="['flex flex-col gap-1.5']">
          <span :class="['mono text-xs muted']">w-24 (96px) — table cell</span>
          <div :class="['w-24']">
            <CountsBar :counts="STORY_COUNTS_MIXED" labels="tooltip" />
          </div>
        </div>

        <div :class="['flex flex-col gap-1.5']">
          <span :class="['mono text-xs muted']">w-40 (160px) — 1M cases with compact hover counts</span>
          <div :class="['w-40 pt-5']">
            <CountsBar :counts="largeCounts" labels="hover" />
          </div>
        </div>

        <div :class="['flex flex-col gap-1.5']">
          <span :class="['mono text-xs muted']">w-full (528px) — summary banner</span>
          <div :class="['w-full pt-5']">
            <CountsBar :counts="STORY_COUNTS_RUNNING" labels="hover" />
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>
