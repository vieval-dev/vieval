<script setup lang="ts">
import type { TimelineResponse } from '../../../src/shared/contract'

import CaseTimeline from './CaseTimeline.vue'

import { STORY_TASK_ID_PRIMARY, STORY_TIMELINE } from '../../../stories/fixtures'

const singleRoundTimeline: TimelineResponse = {
  entries: [
    {
      caseId: '0:chrome-download-pdf',
      durationMs: 14_200,
      endedAt: '2026-12-26T16:10:14.200Z',
      name: 'chrome/download-invoice-pdf',
      requeueIndex: 0,
      retryIndex: 0,
      roundIndex: 0,
      roundIndexInferred: false,
      startedAt: '2026-12-26T16:10:00.000Z',
      state: 'passed',
      taskId: STORY_TASK_ID_PRIMARY,
    },
  ],
  rounds: [
    {
      rounds: [
        {
          endedAt: '2026-12-26T16:10:14.200Z',
          errored: 0,
          failed: 0,
          passed: 1,
          roundIndex: 0,
          running: 0,
          startedAt: '2026-12-26T16:10:00.000Z',
        },
      ],
      taskId: STORY_TASK_ID_PRIMARY,
    },
  ],
}

const requeuedTimeline: TimelineResponse = {
  entries: [
    {
      caseId: '17:gimp-color-balance',
      durationMs: 6_200,
      endedAt: '2026-12-26T16:12:06.200Z',
      errorMessage: 'Sandbox VM reset required after VNC disconnect',
      name: 'gimp/adjust-white-balance',
      requeueIndex: 0,
      retryIndex: 0,
      roundIndex: 0,
      roundIndexInferred: true,
      startedAt: '2026-12-26T16:12:00.000Z',
      state: 'requeued',
      taskId: STORY_TASK_ID_PRIMARY,
    },
    {
      caseId: '17:gimp-color-balance',
      durationMs: 12_800,
      endedAt: '2026-12-26T16:12:34.000Z',
      name: 'gimp/adjust-white-balance',
      requeueIndex: 1,
      retryIndex: 0,
      roundIndex: 0,
      roundIndexInferred: true,
      startedAt: '2026-12-26T16:12:21.200Z',
      state: 'passed',
      taskId: STORY_TASK_ID_PRIMARY,
    },
  ],
  rounds: [],
}
</script>

<template>
  <Story
    title="Case Timeline"
    group="execution"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="multi-round-retries" title="Multi-round with retry history">
      <div :class="['w-[760px] max-w-full card p-3']">
        <CaseTimeline :timeline="STORY_TIMELINE" />
      </div>
    </Variant>

    <Variant id="single-round" title="Single-round simple timeline">
      <div :class="['w-[760px] max-w-full card p-3']">
        <CaseTimeline :timeline="singleRoundTimeline" />
      </div>
    </Variant>

    <Variant id="requeued-wait" title="Requeued wait & inferred round">
      <div :class="['w-[760px] max-w-full card p-3']">
        <CaseTimeline :timeline="requeuedTimeline" />
      </div>
    </Variant>
  </Story>
</template>
