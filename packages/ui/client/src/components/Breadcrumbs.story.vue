<script setup lang="ts">
import type { HierarchyPosition } from '../hierarchy'

import { computed } from 'vue'

import Breadcrumbs from './Breadcrumbs.vue'

import {
  STORY_CASES,
  STORY_RUN_LIST,
  STORY_RUN_SNAPSHOT_LIVE,
  STORY_TASK_ID_PRIMARY,
} from '../../../stories/fixtures'
import { hierarchyCrumbs } from '../hierarchy'
import { attemptLabel, experimentLabel, runLabel } from '../labels'
import { runSwitcherOptions, switcherOptions } from '../switcher'

const primaryRun = STORY_RUN_LIST[0]!
const firstCase = STORY_CASES[0]!

const runPosition: HierarchyPosition = {
  attempt: primaryRun.attemptId,
  experiment: primaryRun.experimentId,
  project: primaryRun.projectSegment,
  runKey: primaryRun.runKey,
  workspace: primaryRun.workspaceId,
}

const casePosition: HierarchyPosition = {
  ...runPosition,
  caseId: firstCase.caseId,
  caseName: firstCase.name,
  taskId: STORY_TASK_ID_PRIMARY,
  taskName: STORY_RUN_SNAPSHOT_LIVE.tasks[0]!.displayName,
}

const runCrumbs = computed(() => hierarchyCrumbs(runPosition, {
  attempt: attemptLabel(primaryRun.attemptId),
  experiment: experimentLabel(primaryRun.experimentId, primaryRun.matrix).text,
  run: runLabel(primaryRun),
}, 'run'))

const runSiblings = computed(() => switcherOptions(runPosition, STORY_RUN_LIST).run)

const caseCrumbs = computed(() => hierarchyCrumbs(casePosition, {
  attempt: attemptLabel(primaryRun.attemptId),
  experiment: experimentLabel(primaryRun.experimentId, primaryRun.matrix).text,
  run: runLabel(primaryRun),
}, 'case'))

const caseSiblings = computed(() => runSwitcherOptions(STORY_RUN_SNAPSHOT_LIVE, 'case', STORY_TASK_ID_PRIMARY))

const projectCrumbs = computed(() => hierarchyCrumbs({
  project: primaryRun.projectSegment,
  workspace: primaryRun.workspaceId,
}, {}, 'project'))

const workspaceCrumbs = computed(() => hierarchyCrumbs({
  workspace: primaryRun.workspaceId,
}, {}, 'workspace'))
</script>

<template>
  <Story title="Breadcrumbs" group="navigation" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="full-hierarchy-with-switcher" title="Full Hierarchy With Switcher">
      <div :class="['w-[760px] max-w-full min-h-64 p-4 flex flex-col gap-3']">
        <p :class="['text-xs muted']">
          Click the last segment to open the sibling run switcher popover.
        </p>
        <div :class="['card p-3']">
          <Breadcrumbs :items="runCrumbs" :siblings="runSiblings" />
        </div>
      </div>
    </Variant>

    <Variant id="deep-case-path" title="Deep Path (Case Level)">
      <div :class="['w-[760px] max-w-full min-h-72 p-4 flex flex-col gap-3']">
        <p :class="['text-xs muted']">
          Full 8-level hierarchy down to a case with searchable case siblings.
        </p>
        <div :class="['card p-3']">
          <Breadcrumbs :items="caseCrumbs" :siblings="caseSiblings" />
        </div>
      </div>
    </Variant>

    <Variant id="shallow-scope" title="Shallow Scope Path">
      <div :class="['w-[640px] max-w-full p-4 flex flex-col gap-3']">
        <div :class="['card p-3 flex flex-col gap-2']">
          <span :class="['text-xs muted']">Project scope (no siblings switcher)</span>
          <Breadcrumbs :items="projectCrumbs" />
        </div>
        <div :class="['card p-3 flex flex-col gap-2']">
          <span :class="['text-xs muted']">Workspace scope</span>
          <Breadcrumbs :items="workspaceCrumbs" />
        </div>
      </div>
    </Variant>
  </Story>
</template>
