<script setup lang="ts">
import ProgressPanel from './ProgressPanel.vue'

import { STORY_RUN_SNAPSHOT_ENDED, STORY_RUN_SNAPSHOT_LIVE } from '../../../stories/fixtures'

const receivedAt = Date.now()
</script>

<template>
  <Story
    title="Progress Panel"
    group="execution"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="live-connected" title="Live connected (running & waiting cases)">
      <div :class="['w-[820px] max-w-full']">
        <ProgressPanel
          connection="open"
          :received-at="receivedAt"
          :snapshot="STORY_RUN_SNAPSHOT_LIVE"
        />
      </div>
    </Variant>

    <Variant id="reconnecting" title="Reconnecting state">
      <div :class="['w-[820px] max-w-full']">
        <ProgressPanel
          connection="connecting"
          :received-at="receivedAt"
          :snapshot="STORY_RUN_SNAPSHOT_LIVE"
        />
      </div>
    </Variant>

    <Variant id="disconnected" title="Disconnected state">
      <div :class="['w-[820px] max-w-full']">
        <ProgressPanel
          connection="error"
          :received-at="receivedAt"
          :snapshot="STORY_RUN_SNAPSHOT_LIVE"
        />
      </div>
    </Variant>

    <Variant id="ended" title="Ended run">
      <div :class="['w-[820px] max-w-full']">
        <ProgressPanel
          connection="ended"
          :received-at="receivedAt"
          :snapshot="STORY_RUN_SNAPSHOT_ENDED"
        />
      </div>
    </Variant>
  </Story>
</template>
