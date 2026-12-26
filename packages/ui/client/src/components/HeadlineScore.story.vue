<script setup lang="ts">
import type { HeadlineResult, ScoreDefinition } from '../../../src/shared/contract'

import { shallowRef } from 'vue'

import HeadlineScore from './HeadlineScore.vue'

import {
  makeHeadline,
  makeScoreSummary,
  STORY_SCORE_DEFINITIONS,
  STORY_TASK_ID_PRIMARY,
  STORY_TASK_ID_SECONDARY,
} from '../../../stories/fixtures'

const completeResult: HeadlineResult = makeHeadline(0.842, 34, 34, 0)

const partialUnscoredResult: HeadlineResult = {
  completion: makeScoreSummary('completion', 30 / 34, 30, 34, { errored: 3, timeout: 1 }),
  headline: {
    kind: 'score',
    score: makeScoreSummary('exact', 0.815, 27, 30, { grader_failed: 2, refusal: 1 }),
  },
}

const passedCasesResult: HeadlineResult = {
  completion: makeScoreSummary('completion', 15 / 16, 15, 16, { errored: 1 }),
  headline: {
    kind: 'passed-cases',
    score: makeScoreSummary('passed', 11 / 15, 11, 15, {}),
  },
}

const perTaskDefinitions: ScoreDefinition[] = [
  ...STORY_SCORE_DEFINITIONS,
  {
    description: { 'en': 'End-to-end desktop workflow verifier score.', 'zh-Hans': '端到端桌面工作流验证分数。' },
    grader: { id: 'verifier:office', kind: 'rule', version: '1.2.0' },
    label: { 'en': 'Office Verify', 'zh-Hans': '办公验证' },
    name: 'office_verify',
    primary: true,
    rank: 1,
  },
]

const perTaskResult: HeadlineResult = {
  completion: makeScoreSummary('completion', 15 / 18, 15, 18, { errored: 2, timeout: 1 }),
  headline: {
    kind: 'per-task',
    tasks: [
      {
        score: makeScoreSummary('exact', 0.714, 7, 8, { errored: 1 }),
        taskId: STORY_TASK_ID_PRIMARY,
      },
      {
        score: makeScoreSummary('office_verify', 0.875, 8, 10, { errored: 1, timeout: 1 }),
        taskId: STORY_TASK_ID_SECONDARY,
      },
    ],
  },
}

const taskLabels: Record<string, string> = {
  [STORY_TASK_ID_PRIMARY]: 'desktop · gpt-5.5',
  [STORY_TASK_ID_SECONDARY]: 'office · gpt-5.5',
}
const taskLabel = (taskId: string) => taskLabels[taskId] ?? taskId

const errorClicks = shallowRef(0)
</script>

<template>
  <Story title="Headline Score" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="score-complete" title="Primary Score (Full Completion)">
      <div :class="['p-4 flex flex-wrap items-start gap-6']">
        <div :class="['card p-4']">
          <HeadlineScore :definitions="STORY_SCORE_DEFINITIONS" :result="completeResult" />
        </div>

        <div :class="['card p-4']">
          <HeadlineScore :definitions="STORY_SCORE_DEFINITIONS" :result="completeResult" size="lg">
            <span :class="['badge state-passed mono text-xs']">+4.8%</span>
          </HeadlineScore>
        </div>
      </div>
    </Variant>

    <Variant id="partial-unscored" title="Partial Coverage & Unscored Reasons">
      <div :class="['p-4 flex flex-col items-start gap-3']">
        <div :class="['card p-4']">
          <HeadlineScore
            :definitions="STORY_SCORE_DEFINITIONS"
            :on-errors="() => { errorClicks += 1 }"
            :result="partialUnscoredResult"
            size="lg"
          />
        </div>
        <p :class="['m-0 text-xs muted']">
          Hover the score for full breakdown, or click the completion warning (<span :class="['mono']">onErrors</span> clicks: <b :class="['mono']">{{ errorClicks }}</b>).
        </p>
      </div>
    </Variant>

    <Variant id="passed-cases" title="Passed Cases (No Primary Score)">
      <div :class="['p-4 flex flex-wrap items-start gap-4']">
        <div :class="['card p-4']">
          <HeadlineScore :definitions="[]" :result="passedCasesResult" />
        </div>
      </div>
    </Variant>

    <Variant id="per-task" title="Per-Task (Mixed Primary Scores)">
      <div :class="['p-4 w-96 max-w-full']">
        <div :class="['card p-4']">
          <HeadlineScore
            :definitions="perTaskDefinitions"
            :result="perTaskResult"
            :task-label="taskLabel"
          />
        </div>
      </div>
    </Variant>

    <Variant id="sizes" title="Sizes (lg / md / sm) & Hidden Completion">
      <div :class="['p-4 grid gap-3 sm:grid-cols-2 w-[720px] max-w-full']">
        <div :class="['card p-4 flex flex-col gap-1.5']">
          <span :class="['text-[11px] uppercase tracking-wider muted font-semibold']">size="lg"</span>
          <HeadlineScore :definitions="STORY_SCORE_DEFINITIONS" :result="partialUnscoredResult" size="lg" />
        </div>

        <div :class="['card p-4 flex flex-col gap-1.5']">
          <span :class="['text-[11px] uppercase tracking-wider muted font-semibold']">size="md" (default)</span>
          <HeadlineScore :definitions="STORY_SCORE_DEFINITIONS" :result="partialUnscoredResult" size="md" />
        </div>

        <div :class="['card p-4 flex flex-col gap-1.5']">
          <span :class="['text-[11px] uppercase tracking-wider muted font-semibold']">size="sm" (100% hides completion)</span>
          <HeadlineScore :definitions="STORY_SCORE_DEFINITIONS" :result="completeResult" size="sm" />
        </div>

        <div :class="['card p-4 flex flex-col gap-1.5']">
          <span :class="['text-[11px] uppercase tracking-wider muted font-semibold']">size="sm" (incomplete shows warning)</span>
          <HeadlineScore :definitions="STORY_SCORE_DEFINITIONS" :result="partialUnscoredResult" size="sm" />
        </div>

        <div :class="['card p-4 flex flex-col gap-1.5 sm:col-span-2']">
          <span :class="['text-[11px] uppercase tracking-wider muted font-semibold']">hide-completion</span>
          <HeadlineScore :definitions="STORY_SCORE_DEFINITIONS" hide-completion :result="partialUnscoredResult" size="lg" />
        </div>
      </div>
    </Variant>

    <Variant id="align-end" title="End Alignment (List Column)">
      <div :class="['p-4 w-[460px] max-w-full grid gap-2']">
        <div :class="['card px-4 py-3 flex items-center justify-between gap-4']">
          <div :class="['min-w-0']">
            <div :class="['text-sm font-medium truncate']">
              claude-4.5-sonnet · repeat 1–3
            </div>
            <div :class="['text-xs muted mono']">
              run-claude-c219
            </div>
          </div>
          <HeadlineScore align="end" :definitions="STORY_SCORE_DEFINITIONS" :result="completeResult" size="sm" />
        </div>

        <div :class="['card px-4 py-3 flex items-center justify-between gap-4']">
          <div :class="['min-w-0']">
            <div :class="['text-sm font-medium truncate']">
              gpt-5.5 · repeat 1–3
            </div>
            <div :class="['text-xs muted mono']">
              run-ended-a8f3
            </div>
          </div>
          <HeadlineScore align="end" :definitions="STORY_SCORE_DEFINITIONS" :result="partialUnscoredResult" size="sm" />
        </div>
      </div>
    </Variant>

    <Variant id="empty" title="Empty (null)">
      <div :class="['p-4 flex items-center gap-3']">
        <div :class="['card px-4 py-3 flex items-center gap-3 text-sm']">
          <span :class="['muted']">Pending run:</span>
          <HeadlineScore :definitions="STORY_SCORE_DEFINITIONS" :result="null" />
        </div>
      </div>
    </Variant>
  </Story>
</template>
