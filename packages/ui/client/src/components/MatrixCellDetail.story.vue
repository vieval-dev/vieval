<script setup lang="ts">
import type { CellComparison, GridCell } from '../matrixGrid'

import MatrixCellDetail from './MatrixCellDetail.vue'

import { STORY_MATRIX_RESPONSE, STORY_SCORE_DEFINITIONS } from '../../../stories/fixtures'
import { buildGrid, matrixAxes } from '../matrixGrid'

const { varying: axes } = matrixAxes(STORY_MATRIX_RESPONSE.cells, STORY_MATRIX_RESPONSE)

const averagedGrid = buildGrid(STORY_MATRIX_RESPONSE.cells, axes, {
  averaged: ['run.repeat'],
  columns: ['eval.prompt'],
  rows: ['run.model'],
})

const singleGrid = buildGrid(STORY_MATRIX_RESPONSE.cells, axes, {
  averaged: [],
  columns: ['eval.prompt'],
  rows: ['run.model', 'run.repeat'],
})

function findAveraged(model: string, prompt: string): GridCell {
  const rowIndex = averagedGrid.rows.findIndex(row => row['run.model'] === model)
  const colIndex = averagedGrid.columns.findIndex(column => column['eval.prompt'] === prompt)
  return averagedGrid.cells[rowIndex]![colIndex]!
}

function findSingle(model: string, repeat: string, prompt: string): GridCell {
  const rowIndex = singleGrid.rows.findIndex(row => row['run.model'] === model && row['run.repeat'] === repeat)
  const colIndex = singleGrid.columns.findIndex(column => column['eval.prompt'] === prompt)
  return singleGrid.cells[rowIndex]![colIndex]!
}

const claudeCot = findAveraged('claude-4.5-sonnet', 'cot')
const claudeDefault = findAveraged('claude-4.5-sonnet', 'default')
const singleSettled = findSingle('claude-4.5-sonnet', '2', 'cot')
const incompleteRunning = findAveraged('gpt-5.5', 'cot')

const baselineComparison: CellComparison = {
  base: claudeDefault,
  clear: true,
  delta: (claudeCot.value ?? 0.88) - (claudeDefault.value ?? 0.84),
}
</script>

<template>
  <Story title="Matrix Cell Detail" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="averaged-with-baseline" title="Coordinates, Baseline Comparison & Averaged Repeats">
      <div :class="['p-4']">
        <div :class="['floating inline-block']">
          <MatrixCellDetail
            :cell="claudeCot"
            :comparison="baselineComparison"
            baseline-label="prompt = default"
            :coordinates="[
              { name: 'model', value: 'claude-4.5-sonnet' },
              { name: 'prompt', value: 'cot' },
            ]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
        </div>
      </div>
    </Variant>

    <Variant id="single-run" title="Single Run With History Sparkline">
      <div :class="['p-4']">
        <div :class="['floating inline-block']">
          <MatrixCellDetail
            :cell="singleSettled"
            :coordinates="[
              { name: 'model', value: 'claude-4.5-sonnet' },
              { name: 'repeat', value: '2' },
              { name: 'prompt', value: 'cot' },
            ]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="[]"
          />
        </div>
      </div>
    </Variant>

    <Variant id="incomplete-running" title="Incomplete / Running Cell Notice">
      <div :class="['p-4']">
        <div :class="['floating inline-block']">
          <MatrixCellDetail
            :cell="incompleteRunning"
            :coordinates="[
              { name: 'model', value: 'gpt-5.5' },
              { name: 'prompt', value: 'cot' },
            ]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
        </div>
      </div>
    </Variant>
  </Story>
</template>
