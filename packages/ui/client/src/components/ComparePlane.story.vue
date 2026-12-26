<script setup lang="ts">
import type { CompareAxis } from '../comparison'
import type { PlanePoint, ScaleKind } from './ComparePlane.vue'

import { computed, ref } from 'vue'

import ComparePlane from './ComparePlane.vue'

import {
  STORY_COMPARE_AXES,
  STORY_COMPARE_INTERVALS,
  STORY_COMPARISON_RESPONSE,
} from '../../../stories/fixtures'
import { columnDefinitions } from '../caseMetrics'
import { canLogScale, formatAxisDelta, formatAxisValue, pairedDeltas, paretoFront } from '../comparison'
import { href } from '../router'

const definitions = columnDefinitions(
  STORY_COMPARISON_RESPONSE.metricDefinitions,
  STORY_COMPARISON_RESPONSE.scoreDefinitions,
)

const exactAxis = STORY_COMPARE_AXES.find(axis => axis.name === 'exact') ?? STORY_COMPARE_AXES[0]!
const judgeAxis = STORY_COMPARE_AXES.find(axis => axis.name === 'judge_quality') ?? exactAxis
const durationAxis = STORY_COMPARE_AXES.find(axis => axis.name === 'duration') ?? STORY_COMPARE_AXES.at(-1)!

const baselineId = ref('col-gpt-5.5')
const hiddenIds = ref<Set<string>>(new Set())
const whiskers = ref(true)
const xLog = ref(false)

function labelOf(id: string): string {
  return STORY_COMPARISON_RESPONSE.columns.find(column => column.id === id)?.label ?? id
}

function buildPlaneData(xAxis: CompareAxis, yAxis: CompareAxis, baseline: string, hidden: ReadonlySet<string>) {
  const xIntervals = STORY_COMPARE_INTERVALS.get(xAxis.name)
  const yIntervals = STORY_COMPARE_INTERVALS.get(yAxis.name)
  const xDeltas = new Map(pairedDeltas(STORY_COMPARISON_RESPONSE, xAxis, baseline).map(delta => [delta.columnId, delta]))
  const yDeltas = new Map(pairedDeltas(STORY_COMPARISON_RESPONSE, yAxis, baseline).map(delta => [delta.columnId, delta]))

  const points: PlanePoint[] = STORY_COMPARISON_RESPONSE.columns.flatMap((column) => {
    if (hidden.has(column.id))
      return []
    const x = xIntervals?.get(column.id)
    const y = yIntervals?.get(column.id)
    if (x == null || y == null)
      return []
    return [{
      delta: column.id === baseline ? {} : { x: xDeltas.get(column.id), y: yDeltas.get(column.id) },
      href: column.runs[0] ? href({ name: 'run', runKey: column.runs[0].runKey }) : undefined,
      id: column.id,
      label: column.label,
      running: column.runs.some(run => run.state === 'running'),
      x,
      y,
    }]
  })

  const front = paretoFront(
    points.map(point => ({ id: point.id, x: point.x.mean, y: point.y.mean })),
    xAxis,
    yAxis,
  )

  return { front, points }
}

const interactivePlane = computed(() => buildPlaneData(durationAxis, exactAxis, baselineId.value, hiddenIds.value))
const canUseXLog = computed(() => canLogScale(interactivePlane.value.points.map(point => point.x)))
const interactiveXScaleKind = computed<ScaleKind>(() => (xLog.value && canUseXLog.value ? 'log' : 'linear'))

const logNoWhiskersPlane = buildPlaneData(durationAxis, exactAxis, 'col-gpt-5.5', new Set())
const scoreVsScorePlane = buildPlaneData(judgeAxis, exactAxis, 'col-gpt-5.5', new Set())

function handleBaseline(id: string): void {
  baselineId.value = id
}

function handleHide(id: string): void {
  hiddenIds.value = new Set([...hiddenIds.value, id])
}

function restoreHidden(): void {
  hiddenIds.value = new Set()
}
</script>

<template>
  <Story title="Compare Plane" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstCheckbox v-model="whiskers" title="Show 95% whiskers" />
      <HstCheckbox v-model="xLog" title="Log-scale X axis" />
    </template>

    <Variant id="exact-vs-duration" title="Exact vs Duration (Interactive)">
      <div :class="['flex flex-col gap-3 w-[860px] max-w-full']">
        <div :class="['flex flex-wrap items-center gap-2 text-xs muted px-1']">
          <span>Baseline: <strong :class="['text-neutral-900 dark:text-neutral-100']">{{ labelOf(baselineId) }}</strong></span>
          <span>· Click any dot to pin its card, change baseline, or hide an outlier.</span>
          <button
            v-if="hiddenIds.size > 0"
            type="button"
            :class="['btn text-xs ml-auto']"
            @click="restoreHidden"
          >
            <span class="i-mingcute-eye-line" aria-hidden="true" />Restore {{ hiddenIds.size }} hidden
          </button>
        </div>
        <div :class="['card p-4']">
          <ComparePlane
            :x="durationAxis"
            :y="exactAxis"
            :points="interactivePlane.points"
            :front="interactivePlane.front"
            :baseline="baselineId"
            :baseline-label="labelOf(baselineId)"
            :whiskers="whiskers"
            :x-scale-kind="interactiveXScaleKind"
            :format-x="value => formatAxisValue(value, durationAxis, definitions)"
            :format-y="value => formatAxisValue(value, exactAxis, definitions)"
            :format-delta-x="value => formatAxisDelta(value, durationAxis, definitions)"
            :format-delta-y="value => formatAxisDelta(value, exactAxis, definitions)"
            @baseline="handleBaseline"
            @hide="handleHide"
          />
        </div>
      </div>
    </Variant>

    <Variant id="log-scale-no-whiskers" title="Log-Scale X Without Whiskers">
      <div :class="['card p-4 w-[860px] max-w-full']">
        <ComparePlane
          :x="durationAxis"
          :y="exactAxis"
          :points="logNoWhiskersPlane.points"
          :front="logNoWhiskersPlane.front"
          baseline="col-gpt-5.5"
          baseline-label="gpt-5.5"
          :whiskers="false"
          x-scale-kind="log"
          :format-x="value => formatAxisValue(value, durationAxis, definitions)"
          :format-y="value => formatAxisValue(value, exactAxis, definitions)"
          :format-delta-x="value => formatAxisDelta(value, durationAxis, definitions)"
          :format-delta-y="value => formatAxisDelta(value, exactAxis, definitions)"
        />
      </div>
    </Variant>

    <Variant id="score-vs-score" title="Exact vs Judge Quality (Two Scores)">
      <div :class="['card p-4 w-[860px] max-w-full']">
        <ComparePlane
          :x="judgeAxis"
          :y="exactAxis"
          :points="scoreVsScorePlane.points"
          :front="scoreVsScorePlane.front"
          baseline="col-gpt-5.5"
          baseline-label="gpt-5.5"
          :format-x="value => formatAxisValue(value, judgeAxis, definitions)"
          :format-y="value => formatAxisValue(value, exactAxis, definitions)"
          :format-delta-x="value => formatAxisDelta(value, judgeAxis, definitions)"
          :format-delta-y="value => formatAxisDelta(value, exactAxis, definitions)"
        />
      </div>
    </Variant>
  </Story>
</template>
