<script setup lang="ts">
import type { SwitcherOption } from '../switcher'

import { computed, shallowRef } from 'vue'

import CrumbSwitcher from './CrumbSwitcher.vue'

import {
  STORY_COUNTS_ALL_PASSED,
  STORY_COUNTS_MIXED,
  STORY_COUNTS_RUNNING,
  STORY_RUN_LIST,
  STORY_RUN_SNAPSHOT_LIVE,
} from '../../../stories/fixtures'
import { attemptLabel, runLabel } from '../labels'
import { href } from '../router'
import { headlineView } from '../scores'
import { runSwitcherOptions } from '../switcher'

const experimentOptions: SwitcherOption[] = [
  {
    counts: STORY_COUNTS_RUNNING,
    detail: '2 attempts',
    href: href({ experiment: 'matrix-run-model-gpt-5.5-repeat-1--repeat-3', name: 'scope', project: 'osworld', workspace: 'main-eval' }),
    id: 'matrix-run-model-gpt-5.5-repeat-1--repeat-3',
    label: 'model gpt-5.5 · repeat 1–3',
    score: 0.82,
    scoreLabel: 'Exact',
    state: 'running',
    time: '2026-12-26T16:10:00.000Z',
  },
  {
    chips: [{ axis: 'model', values: 'gpt-5.5' }, { axis: 'prompt', values: 'zero-shot' }],
    counts: STORY_RUN_LIST[3]!.counts,
    detail: '1 attempt',
    href: href({ experiment: 'baseline-vision-only', name: 'scope', project: 'osworld', workspace: 'main-eval' }),
    id: 'baseline-vision-only',
    label: 'baseline-vision-only',
    score: 0.571,
    scoreLabel: 'Exact',
    state: 'interrupted',
    time: '2026-12-24T11:00:00.000Z',
  },
  {
    chips: [{ axis: 'model', values: 'claude-4.5-sonnet' }, { axis: 'repeat', values: '1–3' }],
    counts: STORY_COUNTS_ALL_PASSED,
    detail: '4 attempts',
    href: href({ experiment: 'auv-c759d695', name: 'scope', project: 'osworld', workspace: 'main-eval' }),
    id: 'auv-c759d695',
    label: 'auv-c759d695',
    score: 0.842,
    scoreLabel: 'Exact',
    state: 'ended',
    time: '2026-12-25T19:30:00.000Z',
  },
  {
    counts: STORY_COUNTS_MIXED,
    detail: '1 attempt',
    href: href({ experiment: 'matrix-run-model-o3-repeat-1--repeat-3', name: 'scope', project: 'osworld', workspace: 'main-eval' }),
    id: 'matrix-run-model-o3-repeat-1--repeat-3',
    label: 'model o3 · repeat 1–3',
    score: 1,
    scoreLabel: 'Pass',
    state: 'unsupported',
    time: '2026-12-23T09:15:00.000Z',
  },
]

const runOptions = computed<SwitcherOption[]>(() =>
  STORY_RUN_LIST.filter(run => run.workspaceId === 'main-eval').map((run) => {
    const view = run.headline == null ? undefined : headlineView(run.headline, run.headlineDefinitions)
    return {
      counts: run.counts,
      detail: attemptLabel(run.attemptId),
      href: href({ name: 'run', runKey: run.runKey }),
      id: run.runKey,
      label: runLabel(run),
      score: view?.summary.mean ?? null,
      scoreLabel: view?.label,
      state: run.state,
      time: run.startedAt,
    }
  }),
)

const taskOptions = computed<SwitcherOption[]>(() => runSwitcherOptions(STORY_RUN_SNAPSHOT_LIVE, 'task') ?? [])

const selectedExperiment = shallowRef<SwitcherOption>(experimentOptions[0]!)
const selectedRunId = shallowRef<string>(STORY_RUN_LIST[0]!.runKey)
const selectedTaskId = shallowRef<string>(STORY_RUN_SNAPSHOT_LIVE.tasks[0]!.id)

const selectedRun = computed(() => runOptions.value.find(option => option.id === selectedRunId.value) ?? runOptions.value[0]!)
const selectedTask = computed(() => taskOptions.value.find(option => option.id === selectedTaskId.value) ?? taskOptions.value[0]!)
</script>

<template>
  <Story title="Crumb Switcher" group="navigation" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="experiments" title="Experiments (Chips & Counts)">
      <div :class="['w-[440px] max-w-full min-h-96 p-4 flex flex-col gap-3 text-sm']">
        <div :class="['flex items-center gap-1.5']">
          <span :class="['i-mingcute-flask-line muted shrink-0']" aria-hidden="true" />
          <CrumbSwitcher
            :current="selectedExperiment.id"
            :label="selectedExperiment.label"
            level="experiment"
            :options="experimentOptions"
            @select="selectedExperiment = $event"
          />
        </div>
        <p :class="['text-xs muted']">
          Selected: <code class="mono">{{ selectedExperiment.id }}</code>
        </p>
      </div>
    </Variant>

    <Variant id="runs" title="Runs List">
      <div :class="['w-[440px] max-w-full min-h-96 p-4 flex flex-col gap-3 text-sm']">
        <div :class="['flex items-center gap-1.5']">
          <span :class="['i-mingcute-play-circle-line muted shrink-0']" aria-hidden="true" />
          <CrumbSwitcher
            :current="selectedRun.id"
            :label="selectedRun.label"
            level="run"
            :options="runOptions"
            @select="selectedRunId = $event.id"
          />
        </div>
        <p :class="['text-xs muted']">
          Selected: <code class="mono">{{ selectedRun.id }}</code>
        </p>
      </div>
    </Variant>

    <Variant id="tasks" title="Tasks List">
      <div :class="['w-[440px] max-w-full min-h-80 p-4 flex flex-col gap-3 text-sm']">
        <div :class="['flex items-center gap-1.5']">
          <span :class="['i-mingcute-list-check-2-line muted shrink-0']" aria-hidden="true" />
          <CrumbSwitcher
            :current="selectedTask.id"
            :label="selectedTask.label"
            level="task"
            :options="taskOptions"
            @select="selectedTaskId = $event.id"
          />
        </div>
        <p :class="['text-xs muted truncate']">
          Selected: <code class="mono">{{ selectedTask.id }}</code>
        </p>
      </div>
    </Variant>
  </Story>
</template>
