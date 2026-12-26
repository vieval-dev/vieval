<script setup lang="ts">
import type { TaskNode } from '../../../src/shared/contract'

import ErrorGroupsPanel from './ErrorGroupsPanel.vue'

import { STORY_CASES, STORY_TASKS } from '../../../stories/fixtures'
import { href } from '../router'

function caseHref(target: { caseId: string, taskId: string }): string {
  return href({
    caseId: target.caseId,
    name: 'case',
    runKey: 'run-live-7f3a',
    taskId: target.taskId,
  })
}

const singleGroupTasks: Pick<TaskNode, 'cases'>[] = [
  {
    cases: [
      {
        ...STORY_CASES[7]!,
        caseId: '7:vscode-debug-launch',
        errorMessage: 'Remote sent 429 response: {"request_id":"9f2c4e11ab03d7e5","ts":1792391786006}',
        errorName: 'APICallError',
        name: 'vscode/configure-launch-json',
        state: 'errored',
      },
      {
        ...STORY_CASES[15]!,
        caseId: '15:gimp-resize-crop',
        errorMessage: 'Remote sent 429 response: {"request_id":"4a8d10ef93c7b201","ts":1792391812440}',
        errorName: 'APICallError',
        name: 'gimp/resize-and-crop-banner',
        state: 'errored',
      },
      {
        ...STORY_CASES[0]!,
        caseId: '18:chrome-print-pdf',
        errorMessage: 'Remote sent 429 response: {"request_id":"71be6039cd42a81f","ts":1792391849912}',
        errorName: 'APICallError',
        name: 'chrome/print-page-to-pdf',
        state: 'errored',
      },
    ],
  },
]

const noErrorTasks: Pick<TaskNode, 'cases'>[] = [
  {
    cases: STORY_CASES.filter(item => item.state === 'passed' || item.state === 'failed'),
  },
]
</script>

<template>
  <Story
    title="Error Groups Panel"
    group="execution"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="grouped-errors" title="Grouped APICallError & TimeoutError">
      <div :class="['w-[760px] max-w-full']">
        <ErrorGroupsPanel :tasks="STORY_TASKS" :case-href="caseHref" />
      </div>
    </Variant>

    <Variant id="single-error-group" title="Single error group">
      <div :class="['w-[760px] max-w-full']">
        <ErrorGroupsPanel :tasks="singleGroupTasks" :case-href="caseHref" />
      </div>
    </Variant>

    <Variant id="empty-no-errors" title="Empty (no errors)">
      <div :class="['w-[760px] max-w-full flex flex-col gap-2']">
        <p :class="['text-xs muted']">
          When every case produces a result (passed or failed), ErrorGroupsPanel renders nothing.
        </p>
        <ErrorGroupsPanel :tasks="noErrorTasks" :case-href="caseHref" />
      </div>
    </Variant>
  </Story>
</template>
