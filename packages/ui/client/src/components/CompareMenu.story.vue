<script setup lang="ts">
import CompareMenu from './CompareMenu.vue'

import { STORY_RUN_LIST } from '../../../stories/fixtures'

const primaryRun = STORY_RUN_LIST[0]!
</script>

<template>
  <Story title="Compare Menu" group="navigation" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="root-scope" title="Root Scope">
      <div :class="['p-4 min-h-56 flex items-start gap-3']">
        <CompareMenu />
        <div :class="['text-xs muted pt-1.5']">
          Root scope — menu shows only <span :class="['font-medium text-neutral-700 dark:text-neutral-300']">All comparisons</span>.
        </div>
      </div>
    </Variant>

    <Variant id="project-scope" title="Project Scope">
      <div :class="['p-4 min-h-56 flex items-start gap-3']">
        <CompareMenu
          :workspace="primaryRun.workspaceId"
          :project="primaryRun.projectSegment"
        />
        <div :class="['text-xs muted pt-1.5']">
          Project scope (<code class="mono">{{ primaryRun.workspaceId }}/{{ primaryRun.projectSegment }}</code>) — adds <span :class="['font-medium text-neutral-700 dark:text-neutral-300']">Compare experiments</span>.
        </div>
      </div>
    </Variant>

    <Variant id="experiment-and-run-scope" title="Experiment + Run Scope">
      <div :class="['p-4 min-h-64 flex items-start gap-3']">
        <CompareMenu
          :workspace="primaryRun.workspaceId"
          :project="primaryRun.projectSegment"
          :experiment="primaryRun.experimentId"
          :run-key="primaryRun.runKey"
        />
        <div :class="['text-xs muted pt-1.5']">
          Experiment &amp; run scope (<code class="mono">{{ primaryRun.runKey }}</code>) — shows experiments, attempts, matrix, and all comparisons.
        </div>
      </div>
    </Variant>
  </Story>
</template>
