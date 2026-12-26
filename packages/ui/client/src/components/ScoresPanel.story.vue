<script setup lang="ts">
import type { RunSnapshot } from '../../../src/shared/contract'

import { shallowRef } from 'vue'

import ScoresPanel from './ScoresPanel.vue'

import { STORY_RUN_SNAPSHOT_ENDED, STORY_RUN_SNAPSHOT_LIVE } from '../../../stories/fixtures'

const liveRefreshKey = shallowRef(184)

const loadingSnapshot: RunSnapshot = {
  ...STORY_RUN_SNAPSHOT_ENDED,
  runKey: 'story-loading',
}

const errorSnapshot: RunSnapshot = {
  ...STORY_RUN_SNAPSHOT_ENDED,
  runKey: 'story-error',
}
</script>

<template>
  <Story title="Scores Panel" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="ended-run" title="Ended Run">
      <div :class="['w-[1040px] max-w-full']">
        <ScoresPanel :snapshot="STORY_RUN_SNAPSHOT_ENDED" :refresh-key="undefined" />
      </div>
    </Variant>

    <Variant id="live-run" title="Live Running Run">
      <div :class="['w-[1040px] max-w-full flex flex-col gap-3']">
        <div :class="['flex items-center gap-2 text-xs muted']">
          <button
            type="button"
            :class="['btn text-xs']"
            @click="liveRefreshKey += 1"
          >
            <span class="i-mingcute-refresh-2-line" aria-hidden="true" />
            Simulate live tick
          </button>
          <span :class="['mono']">refreshKey={{ liveRefreshKey }}</span>
        </div>
        <ScoresPanel :snapshot="STORY_RUN_SNAPSHOT_LIVE" :refresh-key="liveRefreshKey" />
      </div>
    </Variant>

    <Variant id="loading-state" title="Loading Skeleton">
      <div :class="['w-[1040px] max-w-full']">
        <ScoresPanel :snapshot="loadingSnapshot" :refresh-key="undefined" />
      </div>
    </Variant>

    <Variant id="error-state" title="API Error">
      <div :class="['w-[1040px] max-w-full']">
        <ScoresPanel :snapshot="errorSnapshot" :refresh-key="undefined" />
      </div>
    </Variant>
  </Story>
</template>
