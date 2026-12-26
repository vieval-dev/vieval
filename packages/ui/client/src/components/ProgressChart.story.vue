<script setup lang="ts">
import type { RunProgress } from '../../../src/shared/contract'

import ProgressChart from './ProgressChart.vue'

import { STORY_NOW_MS, STORY_PROGRESS_ENDED, STORY_PROGRESS_LIVE } from '../../../stories/fixtures'

const liveFinishAt = new Date(STORY_NOW_MS + (STORY_PROGRESS_LIVE.etaMs ?? 0)).toISOString()

const lowerBoundProgress: RunProgress = {
  ...STORY_PROGRESS_LIVE,
  lowerBound: true,
}

const unknownEtaProgress: RunProgress = {
  ...STORY_PROGRESS_LIVE,
  basis: 'unknown',
  cases: {
    ...STORY_PROGRESS_LIVE.cases,
    estimatedTotal: undefined,
    knownTotal: 0,
  },
  estimatedTotalMs: undefined,
  etaMs: undefined,
  ratio: undefined,
}

const longEtaProgress: RunProgress = {
  basis: 'cases',
  cases: {
    completed: 16,
    estimatedTotal: 96,
    knownTotal: 96,
    running: 4,
    waiting: 0,
  },
  elapsedMs: STORY_PROGRESS_LIVE.elapsedMs,
  estimatedTotalMs: STORY_PROGRESS_LIVE.elapsedMs * 6,
  etaMs: STORY_PROGRESS_LIVE.elapsedMs * 5,
  history: STORY_PROGRESS_LIVE.history,
  lowerBound: false,
  ratio: 16 / 96,
  tasks: { completed: 0, total: 2 },
}

const longEtaFinishAt = new Date(STORY_NOW_MS + (longEtaProgress.etaMs ?? 0)).toISOString()
</script>

<template>
  <Story
    title="Progress Chart"
    group="execution"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="live-eta" title="Live with ETA projection">
      <div :class="['w-[720px] max-w-full card p-4']">
        <ProgressChart
          :elapsed-ms="STORY_PROGRESS_LIVE.elapsedMs"
          :finish-at="liveFinishAt"
          :live="true"
          :progress="STORY_PROGRESS_LIVE"
        />
      </div>
    </Variant>

    <Variant id="live-lower-bound" title="Live with lowerBound (auto attempts)">
      <div :class="['w-[720px] max-w-full card p-4']">
        <ProgressChart
          :elapsed-ms="lowerBoundProgress.elapsedMs"
          :finish-at="liveFinishAt"
          :live="true"
          :progress="lowerBoundProgress"
        />
      </div>
    </Variant>

    <Variant id="ended" title="Ended run">
      <div :class="['w-[720px] max-w-full card p-4']">
        <ProgressChart
          :elapsed-ms="STORY_PROGRESS_ENDED.elapsedMs"
          :live="false"
          :progress="STORY_PROGRESS_ENDED"
        />
      </div>
    </Variant>

    <Variant id="unknown-eta" title="Unknown ETA">
      <div :class="['w-[720px] max-w-full card p-4']">
        <ProgressChart
          :elapsed-ms="unknownEtaProgress.elapsedMs"
          :live="true"
          :progress="unknownEtaProgress"
        />
      </div>
    </Variant>

    <Variant id="cut-projection" title="Long ETA (cut projection)">
      <div :class="['w-[720px] max-w-full card p-4']">
        <ProgressChart
          :elapsed-ms="longEtaProgress.elapsedMs"
          :finish-at="longEtaFinishAt"
          :live="true"
          :progress="longEtaProgress"
        />
      </div>
    </Variant>
  </Story>
</template>
