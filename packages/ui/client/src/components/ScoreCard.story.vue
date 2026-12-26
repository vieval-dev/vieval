<script setup lang="ts">
import type { CaseCounts, ScoreDefinition } from '../../../src/shared/contract'
import type { CellCompletion } from '../matrixGrid'

import CompletionRing from './CompletionRing.vue'
import ScoreBar from './ScoreBar.vue'
import ScoreCard from './ScoreCard.vue'
import Sparkline from './Sparkline.vue'

import {
  makeHeadline,
  STORY_COUNTS_MIXED,
  STORY_COUNTS_RUNNING,
  STORY_RUN_LIST,
} from '../../../stories/fixtures'

const definitions: ScoreDefinition[] = [
  {
    description: {
      'en': 'Exact match against ground-truth verifier after task completion.',
      'zh-Hans': '任务完成后与基准验证器进行精确比对得到的分数。',
    },
    grader: { id: 'verifier:exact', kind: 'rule', version: '2.1.0' },
    label: { 'en': 'Exact', 'zh-Hans': '精确匹配' },
    name: 'exact',
    primary: true,
    rank: 1,
  },
]

const liveRun = STORY_RUN_LIST[0]!
const endedHeadline = makeHeadline(0.794, 30, 33, 3)
const runningHeadline = makeHeadline(0.82, 21, 22, 1)
const failedHeadline = makeHeadline(0.375, 16, 16, 0)
const interruptedHeadline = makeHeadline(0.571, 21, 27, 6)

const failedCounts: CaseCounts = {
  errored: 0,
  failed: 10,
  passed: 6,
  requeued: 0,
  running: 0,
  skipped: 0,
  timeout: 0,
  total: 16,
}

const interruptedCounts: CaseCounts = {
  errored: 4,
  failed: 9,
  passed: 12,
  requeued: 0,
  running: 0,
  skipped: 0,
  timeout: 2,
  total: 27,
}

const completeRing: CellCompletion = {
  errored: 0,
  expected: 20,
  failed: 4,
  running: false,
  scored: 20,
}

const partialRing: CellCompletion = {
  errored: 2,
  expected: 20,
  failed: 3,
  running: false,
  scored: 17,
}

const desktopScores = [1, 1, 1, 1, 1, 0.85, 1, 0, 1, 0.72, 1, 1, 0, 1, 1, 0.9]
const officeScores = [1, 0.95, 0.88, 0.92, 0.8, 0.76, 0.62, 0.98, 1, 0.84, 0.71, 0.9]
</script>

<template>
  <Story title="Score Card" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="ended-project" title="Ended Project Card">
      <div :class="['w-84 max-w-full']">
        <ScoreCard
          title="osworld"
          href="#/projects/osworld"
          state="ended"
          :headline="endedHeadline"
          :definitions="definitions"
          :counts="STORY_COUNTS_MIXED"
        >
          <template #score>
            <span :class="['inline-flex items-center text-xs font-medium tabular-nums text-green-700 dark:text-green-400']">
              <span class="i-mingcute-arrow-up-line" aria-hidden="true" />2.3
            </span>
          </template>
          <span>6 runs · 34 cases · 24m 15s</span>
          <span>Dec 26, 14:00 · main-eval</span>
        </ScoreCard>
      </div>
    </Variant>

    <Variant id="running-with-eta" title="Running Card with RunEta">
      <div :class="['w-84 max-w-full']">
        <ScoreCard
          title="osworld · model=gpt-5.5"
          state="running"
          :headline="runningHeadline"
          :definitions="definitions"
          :counts="STORY_COUNTS_RUNNING"
          :run="{ lastSeq: liveRun.lastSeq, runKey: liveRun.runKey, startedAt: liveRun.startedAt }"
        >
          <span>attempt-2026-12-26T16-10-00Z · live-bus</span>
          <span>2 tasks · 28 cases settled or active</span>
        </ScoreCard>
      </div>
    </Variant>

    <Variant id="compact-with-slots" title="Compact Subgrid Cards with #corner, #bar & #footer">
      <div :class="['grid grid-cols-1 sm:grid-cols-2 gap-x-3 w-[640px] max-w-full']">
        <ScoreCard
          compact
          subgrid
          hide-completion
          href="#/runs/run-ended-a8f3/tasks/desktop"
          :headline="makeHeadline(0.842, 20, 20, 0)"
          :definitions="definitions"
          :class="['mb-3']"
        >
          <template #score>
            <span :class="['inline-flex items-center text-xs font-medium tabular-nums text-green-700 dark:text-green-400']">
              <span class="i-mingcute-arrow-up-line" aria-hidden="true" />4.1
            </span>
          </template>
          <template #corner>
            <CompletionRing :completion="completeRing" :size="18" />
          </template>
          <template #bar>
            <ScoreBar :class="['w-full']" :scores="desktopScores" />
          </template>
          <span :class="['flex items-center gap-1.5 min-w-0']">
            <span :class="['truncate']">Dec 26, 14:00 · 20 cases · 5 runs</span>
            <Sparkline
              :class="['ml-auto']"
              label="Exact of 5 runs"
              :values="[0.68, 0.74, 0.79, 0.80, 0.842]"
              :width="48"
              :height="16"
            />
          </span>
          <template #footer>
            <span :class="['badge state-neutral']">model=gpt-5.5</span>
            <span :class="['badge state-neutral']">suite=desktop</span>
          </template>
        </ScoreCard>

        <ScoreCard
          compact
          subgrid
          hide-completion
          href="#/runs/run-claude-c219/tasks/office"
          :headline="makeHeadline(0.863, 17, 20, 2)"
          :definitions="definitions"
          :class="['mb-3']"
        >
          <template #score>
            <span :class="['inline-flex items-center text-xs font-medium tabular-nums text-red-700 dark:text-red-400']">
              <span class="i-mingcute-arrow-down-line" aria-hidden="true" />1.2
            </span>
          </template>
          <template #corner>
            <CompletionRing :completion="partialRing" :size="18" />
          </template>
          <template #bar>
            <ScoreBar :class="['w-full']" :scores="officeScores" />
          </template>
          <span :class="['flex items-center gap-1.5 min-w-0']">
            <span :class="['truncate']">Dec 25, 19:30 · 20 cases · 4 runs</span>
            <Sparkline
              :class="['ml-auto']"
              label="Exact of 4 runs"
              :values="[0.81, 0.88, 0.875, 0.863]"
              :coverage="['full', 'full', 'partial', 'full']"
              :width="48"
              :height="16"
            />
          </span>
          <template #footer>
            <span :class="['badge state-neutral']">model=claude-4.5-sonnet</span>
            <span :class="['badge state-neutral']">suite=office</span>
            <span :class="['badge state-neutral']">prompt=few-shot</span>
          </template>
        </ScoreCard>
      </div>
    </Variant>

    <Variant id="failed-interrupted-states" title="Failed, Interrupted & Empty States">
      <div :class="['grid grid-cols-1 md:grid-cols-3 gap-3 w-[880px] max-w-full']">
        <ScoreCard
          title="baseline-zero-shot"
          state="failed"
          :headline="failedHeadline"
          :definitions="definitions"
          :counts="failedCounts"
        >
          <span>10 assertions failed · 16 cases</span>
        </ScoreCard>

        <ScoreCard
          title="baseline-vision-only"
          state="interrupted"
          :headline="interruptedHeadline"
          :definitions="definitions"
          :counts="interruptedCounts"
        >
          <span>Stopped after 19m 40s · 27 / 34 cases</span>
        </ScoreCard>

        <ScoreCard
          title="nightly-smoke"
          state="queued"
          :headline="null"
          :definitions="definitions"
        >
          <span>Waiting for first case to settle</span>
        </ScoreCard>
      </div>
    </Variant>
  </Story>
</template>
