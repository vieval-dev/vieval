<script setup lang="ts">
import TimeAgo from './TimeAgo.vue'

const now = Date.now()
const secondsAgo = new Date(now - 35_000)
const minutesAgo = new Date(now - 7 * 60_000)
const threeHoursAgo = new Date(now - 3 * 3_600_000)
const fourteenHoursAgo = new Date(now - 14 * 3_600_000)
const twoDaysAgo = new Date(now - 2 * 86_400_000)
const twelveDaysAgo = new Date(now - 12 * 86_400_000).toISOString()
</script>

<template>
  <Story title="Time Ago" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="recent" title="Recent (Seconds & Minutes Ago)">
      <div :class="['p-4 flex flex-col gap-2 text-sm']">
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">35s ago:</span>
          <TimeAgo :time="secondsAgo" />
        </div>
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">7m ago:</span>
          <TimeAgo :time="minutesAgo" />
        </div>
      </div>
    </Variant>

    <Variant id="hours-ago" title="Hours Ago">
      <div :class="['p-4 flex flex-col gap-2 text-sm']">
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">3 hours ago:</span>
          <TimeAgo :time="threeHoursAgo" />
        </div>
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">14 hours ago:</span>
          <TimeAgo :time="fourteenHoursAgo" />
        </div>
      </div>
    </Variant>

    <Variant id="days-ago" title="Days Ago (Date & ISO String)">
      <div :class="['p-4 flex flex-col gap-2 text-sm']">
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">2 days (Date):</span>
          <TimeAgo :time="twoDaysAgo" />
        </div>
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">12 days (ISO):</span>
          <TimeAgo :time="twelveDaysAgo" />
        </div>
      </div>
    </Variant>

    <Variant id="relative-only" title="Relative Only">
      <div :class="['p-4 flex flex-col gap-2 text-sm']">
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">Recent:</span>
          <TimeAgo :time="minutesAgo" relative-only />
        </div>
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">Hours ago:</span>
          <TimeAgo :time="threeHoursAgo" relative-only />
        </div>
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">Days ago:</span>
          <TimeAgo :time="twoDaysAgo" relative-only />
        </div>
      </div>
    </Variant>

    <Variant id="undefined" title="Undefined & Invalid Time">
      <div :class="['p-4 flex flex-col gap-2 text-sm']">
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">undefined:</span>
          <TimeAgo :time="undefined" />
        </div>
        <div :class="['flex items-center gap-3']">
          <span :class="['w-28 text-xs muted']">invalid string:</span>
          <TimeAgo time="not-a-timestamp" />
        </div>
      </div>
    </Variant>
  </Story>
</template>
