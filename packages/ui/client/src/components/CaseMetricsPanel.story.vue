<script setup lang="ts">
import { shallowRef } from 'vue'

import CaseMetricsPanel from './CaseMetricsPanel.vue'

import { STORY_CASES, STORY_TASK_ID_PRIMARY } from '../../../stories/fixtures'

const runSelection = shallowRef<ReadonlySet<string>>()
const taskSelection = shallowRef<ReadonlySet<string>>()
const primaryTaskCases = STORY_CASES.filter(item => item.taskId === STORY_TASK_ID_PRIMARY)
</script>

<template>
  <Story title="Case Metrics Panel" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="run-wide" title="Run-Wide (Interactive)">
      <div :class="['p-4 w-[1080px] max-w-full grid gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs px-1']">
          <span :class="['muted']">
            Parent selection model:
            <b :class="['mono text-neutral-900 dark:text-neutral-100']">
              {{ runSelection ? `${runSelection.size} / ${STORY_CASES.length} filtered` : `All ${STORY_CASES.length} cases` }}
            </b>
          </span>
          <button v-if="runSelection" type="button" :class="['btn text-xs']" @click="runSelection = undefined">
            <span class="i-mingcute-close-line" aria-hidden="true" />Clear from parent
          </button>
        </div>

        <CaseMetricsPanel
          v-model:selection="runSelection"
          :cases="STORY_CASES"
          :refresh-key="0"
          run-key="run-ended-a8f3"
        />
      </div>
    </Variant>

    <Variant id="single-task" title="Single Task Scoped">
      <div :class="['p-4 w-[1080px] max-w-full grid gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs px-1']">
          <span :class="['muted']">
            Task selection model:
            <b :class="['mono text-neutral-900 dark:text-neutral-100']">
              {{ taskSelection ? `${taskSelection.size} / ${primaryTaskCases.length} filtered` : `All ${primaryTaskCases.length} cases` }}
            </b>
          </span>
          <button v-if="taskSelection" type="button" :class="['btn text-xs']" @click="taskSelection = undefined">
            <span class="i-mingcute-close-line" aria-hidden="true" />Clear from parent
          </button>
        </div>

        <CaseMetricsPanel
          v-model:selection="taskSelection"
          :cases="primaryTaskCases"
          :refresh-key="0"
          run-key="run-ended-a8f3"
          :task-id="STORY_TASK_ID_PRIMARY"
        />
      </div>
    </Variant>

    <Variant id="empty" title="Empty">
      <div :class="['p-4 w-[960px] max-w-full']">
        <CaseMetricsPanel
          :cases="[]"
          :refresh-key="0"
          run-key="story-empty"
        />
      </div>
    </Variant>

    <Variant id="loading" title="Loading">
      <div :class="['p-4 w-[960px] max-w-full']">
        <CaseMetricsPanel
          :cases="[]"
          :refresh-key="0"
          run-key="story-loading"
        />
      </div>
    </Variant>

    <Variant id="error" title="Error">
      <div :class="['p-4 w-[960px] max-w-full']">
        <CaseMetricsPanel
          :cases="STORY_CASES"
          :refresh-key="0"
          run-key="story-error"
        />
      </div>
    </Variant>
  </Story>
</template>
