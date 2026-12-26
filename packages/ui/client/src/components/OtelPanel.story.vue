<script setup lang="ts">
import type { RunSnapshot } from '../../../src/shared/contract'

import { shallowRef } from 'vue'

import OtelPanel from './OtelPanel.vue'

import { STORY_RUN_SNAPSHOT_ENDED, STORY_RUN_SNAPSHOT_LIVE } from '../../../stories/fixtures'

const refreshKey = shallowRef(1)

const errorSnapshot: RunSnapshot = {
  ...STORY_RUN_SNAPSHOT_ENDED,
  runKey: 'story-error',
}
</script>

<template>
  <Story
    title="OpenTelemetry Panel"
    group="logs"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
      <HstNumber v-model="refreshKey" title="Refresh key" :step="1" />
    </template>

    <Variant id="ended-run" title="Ended Run (Traces, Logs, Gauges & Raw OTLP)">
      <div :class="['w-[820px] max-w-full']">
        <OtelPanel
          :snapshot="STORY_RUN_SNAPSHOT_ENDED"
          :refresh-key="refreshKey"
        />
      </div>
    </Variant>

    <Variant id="live-run" title="Live Run Telemetry">
      <div :class="['w-[820px] max-w-full']">
        <OtelPanel
          :snapshot="STORY_RUN_SNAPSHOT_LIVE"
          :refresh-key="refreshKey"
        />
      </div>
    </Variant>

    <Variant id="error" title="Error State">
      <div :class="['w-[820px] max-w-full']">
        <OtelPanel
          :snapshot="errorSnapshot"
          :refresh-key="undefined"
        />
      </div>
    </Variant>
  </Story>
</template>
