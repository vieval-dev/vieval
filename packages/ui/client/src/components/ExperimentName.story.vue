<script setup lang="ts">
import ExperimentName from './ExperimentName.vue'
import StateBadge from './StateBadge.vue'

import { STORY_RUN_LIST } from '../../../stories/fixtures'
import { href } from '../router'

const primaryRun = STORY_RUN_LIST[0]!
const baselineRun = STORY_RUN_LIST[3]!

const scopeHref = href({
  experiment: primaryRun.experimentId,
  name: 'scope',
  project: primaryRun.projectSegment,
  workspace: primaryRun.workspaceId,
})

const baselineHref = href({
  experiment: baselineRun.experimentId,
  name: 'scope',
  project: baselineRun.projectSegment,
  workspace: baselineRun.workspaceId,
})
</script>

<template>
  <Story title="Experiment Name" group="status" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="matrix-derived" title="Matrix-Derived Name">
      <div :class="['flex flex-col gap-3 p-4 text-sm']">
        <ExperimentName
          :experiment-id="primaryRun.experimentId"
          :matrix="primaryRun.matrix"
        />
        <ExperimentName
          experiment-id="matrix-run-model-claude-4.5-sonnet-gpt-5.5-repeat-1-2-3-5"
          :matrix="{ model: ['claude-4.5-sonnet', 'gpt-5.5'], repeat: ['1', '2', '3', '5'] }"
        />
      </div>
    </Variant>

    <Variant id="explicit-id-with-chips" title="Explicit ID + Matrix Chips">
      <div :class="['flex flex-col gap-3 p-4 text-sm']">
        <ExperimentName
          :experiment-id="baselineRun.experimentId"
          :matrix="baselineRun.matrix"
        />
        <ExperimentName
          experiment-id="auv-c759d695"
          :matrix="{ model: ['claude-4.5-sonnet', 'gpt-5.5'], repeat: ['1', '2', '3'], suite: ['desktop'] }"
        />
      </div>
    </Variant>

    <Variant id="plain-id" title="Plain ID">
      <div :class="['flex flex-col gap-3 p-4 text-sm']">
        <ExperimentName
          experiment-id="nightly-smoke-regression"
          :matrix="undefined"
        />
        <ExperimentName
          experiment-id="release-candidate-2026-12"
          :matrix="{}"
        />
      </div>
    </Variant>

    <Variant id="linked-and-stretched" title="Linked & Stretched">
      <div :class="['w-[480px] max-w-full p-4 flex flex-col gap-4 text-sm']">
        <div :class="['flex flex-col gap-1']">
          <span :class="['text-xs muted']">Inline link</span>
          <ExperimentName
            :experiment-id="primaryRun.experimentId"
            :href="scopeHref"
            :matrix="primaryRun.matrix"
          />
        </div>

        <div :class="['flex flex-col gap-1']">
          <span :class="['text-xs muted']">Stretched card link (entire card is clickable; action keeps z-1)</span>
          <div :class="['card relative p-3 flex items-center justify-between gap-3 transition-colors hover:bg-neutral-500/5']">
            <div :class="['flex flex-col gap-1 min-w-0']">
              <ExperimentName
                :experiment-id="baselineRun.experimentId"
                :href="baselineHref"
                :matrix="baselineRun.matrix"
                stretch
              />
              <span :class="['text-xs muted']">osworld · 1 attempt · 27 cases</span>
            </div>
            <div :class="['relative z-1 shrink-0']">
              <StateBadge state="interrupted" />
            </div>
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>
