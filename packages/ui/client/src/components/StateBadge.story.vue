<script setup lang="ts">
import { ref } from 'vue'

import StateBadge from './StateBadge.vue'

const allStates = [
  'passed',
  'failed',
  'errored',
  'timeout',
  'running',
  'requeued',
  'skipped',
  'unfinished',
  'ended',
  'interrupted',
  'stale',
  'unsupported',
  'retried',
  'queued',
] as const

const selectedState = ref<string>('running')
const iconOnly = ref(false)
const stateOptions = allStates.map(state => ({ label: state, value: state }))
</script>

<template>
  <Story title="State Badge" group="status" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstSelect v-model="selectedState" :options="stateOptions" title="State (Interactive)" />
      <HstCheckbox v-model="iconOnly" title="Icon Only (Interactive)" />
    </template>

    <Variant id="all-states" title="All States">
      <div :class="['w-[560px] max-w-full p-4 flex flex-wrap gap-2']">
        <StateBadge v-for="state in allStates" :key="state" :state="state" />
      </div>
    </Variant>

    <Variant id="icon-only" title="Icon Only">
      <div :class="['w-[560px] max-w-full p-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5']">
        <div
          v-for="state in allStates"
          :key="state"
          :class="['flex items-center gap-2 rounded-md px-2 py-1 bg-neutral-500/5']"
        >
          <StateBadge :state="state" icon-only />
          <span :class="['mono text-xs muted']">{{ state }}</span>
        </div>
      </div>
    </Variant>

    <Variant id="interactive" title="Interactive">
      <div :class="['p-4 flex items-center gap-3']">
        <StateBadge :state="selectedState" :icon-only="iconOnly" />
        <code :class="['mono text-xs muted']">state="{{ selectedState }}"</code>
      </div>
    </Variant>
  </Story>
</template>
