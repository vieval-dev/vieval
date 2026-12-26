<script setup lang="ts">
import RunDetails from './RunDetails.vue'

import { STORY_RUN_LIST } from '../../../stories/fixtures'

const liveRun = STORY_RUN_LIST[0]!
</script>

<template>
  <Story
    title="Run Details"
    group="execution"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="with-report-paths" title="With reportRoot & reportPath">
      <div :class="['p-4 min-h-56 flex flex-col items-start gap-2']">
        <div :class="['flex items-center gap-1.5']">
          <span :class="['text-base font-semibold']">osworld · gpt-5.5</span>
          <RunDetails
            :run-id="liveRun.runId"
            :report-root="liveRun.reportRoot"
            :report-path="liveRun.reportPath"
          />
        </div>
        <p :class="['text-xs muted']">
          Click the info icon to open the popover and copy identifiers.
        </p>
      </div>
    </Variant>

    <Variant id="without-report-files" title="Without report files">
      <div :class="['p-4 min-h-56 flex flex-col items-start gap-2']">
        <div :class="['flex items-center gap-1.5']">
          <span :class="['text-base font-semibold']">live-bus · ephemeral run</span>
          <RunDetails
            run-id="run-ephemeral-04b2"
            :report-root="null"
            :report-path="null"
          />
        </div>
        <p :class="['text-xs muted']">
          Only the run ID row is shown when no report files exist.
        </p>
      </div>
    </Variant>

    <Variant id="long-paths" title="Long paths">
      <div :class="['p-4 min-h-56 flex flex-col items-start gap-2']">
        <div :class="['flex items-center gap-1.5']">
          <span :class="['text-base font-semibold']">deeply-nested-matrix-benchmark</span>
          <RunDetails
            run-id="run-2026-12-26T16-10-00Z-matrix-osworld-desktop-office-repeat-1-2-3-8f3c2b1a9e4d"
            report-root="/Volumes/BenchmarkStorage/vieval-evaluation-artifacts/production-clusters/us-west-2/.vieval/reports"
            report-path="production-benchmark-workspace/osworld-desktop-office-multimodal/matrix-run-model-gpt-5.5-temperature-0.2-repeat-1--repeat-3/attempt-2026-12-26T16-10-00Z-retry-2/run-2026-12-26T16-10-00Z-matrix-osworld-desktop-office-repeat-1-2-3-8f3c2b1a9e4d"
          />
        </div>
        <p :class="['text-xs muted']">
          Long paths wrap cleanly inside the popover with per-row Copy actions.
        </p>
      </div>
    </Variant>
  </Story>
</template>
