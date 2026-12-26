<script setup lang="ts">
import RunEta from './RunEta.vue'

import { STORY_PROGRESS_LIVE, STORY_RUN_LIST } from '../../../stories/fixtures'

const liveRun = STORY_RUN_LIST[0]!
const startedAt = new Date(Date.now() - STORY_PROGRESS_LIVE.elapsedMs).toISOString()
</script>

<template>
  <Story
    title="Run ETA"
    group="execution"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="running-eta" title="Running ETA">
      <div :class="['w-80 max-w-full card p-4']">
        <RunEta
          :run-key="liveRun.runKey"
          :seq="liveRun.lastSeq"
          :started-at="startedAt"
        />
      </div>
    </Variant>

    <Variant id="loading" title="Loading state">
      <div :class="['w-80 max-w-full card p-4']">
        <RunEta
          run-key="story-loading"
          :seq="0"
        />
      </div>
    </Variant>
  </Story>
</template>
