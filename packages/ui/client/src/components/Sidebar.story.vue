<script setup lang="ts">
import Sidebar from './Sidebar.vue'

import { STORY_RUN_LIST } from '../../../stories/fixtures'

const primaryRun = STORY_RUN_LIST[0]!

const activeRun = {
  attempt: primaryRun.attemptId,
  experiment: primaryRun.experimentId,
  project: primaryRun.projectSegment,
  runKey: primaryRun.runKey,
  workspace: primaryRun.workspaceId,
}
</script>

<template>
  <Story title="Sidebar" group="navigation" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="with-active-run" title="With Active Run">
      <aside :class="['w-72 h-[540px] card p-3 overflow-y-auto']">
        <Sidebar :active-run="activeRun" />
      </aside>
    </Variant>

    <Variant id="without-active-run" title="Without Active Run">
      <aside :class="['w-72 h-[540px] card p-3 overflow-y-auto']">
        <Sidebar />
      </aside>
    </Variant>
  </Story>
</template>
