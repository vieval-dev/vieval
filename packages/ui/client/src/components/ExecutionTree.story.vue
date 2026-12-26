<script setup lang="ts">
import ExecutionTree from './ExecutionTree.vue'

import { STORY_RUN_SNAPSHOT_ENDED, STORY_RUN_SNAPSHOT_LIVE } from '../../../stories/fixtures'
</script>

<template>
  <Story
    title="Execution Tree"
    group="execution"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="live-running" title="Live running tree">
      <div :class="['w-[820px] max-w-full']">
        <ExecutionTree :snapshot="STORY_RUN_SNAPSHOT_LIVE" />
      </div>
    </Variant>

    <Variant id="completed" title="Completed tree">
      <div :class="['w-[820px] max-w-full']">
        <ExecutionTree :snapshot="STORY_RUN_SNAPSHOT_ENDED" />
      </div>
    </Variant>
  </Story>
</template>
