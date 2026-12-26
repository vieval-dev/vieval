<script setup lang="ts">
import type { CellComparison, GridCell } from '../matrixGrid'

import MatrixCellCard from './MatrixCellCard.vue'

import { STORY_MATRIX_RESPONSE, STORY_SCORE_DEFINITIONS } from '../../../stories/fixtures'
import { buildGrid, compareToBaseline, matrixAxes } from '../matrixGrid'

const { varying: axes } = matrixAxes(STORY_MATRIX_RESPONSE.cells, STORY_MATRIX_RESPONSE)

const singleGrid = buildGrid(STORY_MATRIX_RESPONSE.cells, axes, {
  averaged: [],
  columns: ['eval.prompt'],
  rows: ['run.model', 'run.repeat'],
})

const averagedGrid = buildGrid(STORY_MATRIX_RESPONSE.cells, axes, {
  averaged: ['run.repeat'],
  columns: ['eval.prompt'],
  rows: ['run.model'],
})

function findSingle(model: string, repeat: string, prompt: string): GridCell {
  const rowIndex = singleGrid.rows.findIndex(row => row['run.model'] === model && row['run.repeat'] === repeat)
  const colIndex = singleGrid.columns.findIndex(column => column['eval.prompt'] === prompt)
  return singleGrid.cells[rowIndex]![colIndex]!
}

function findAveraged(model: string, prompt: string): { cell: GridCell, colIndex: number, rowIndex: number } {
  const rowIndex = averagedGrid.rows.findIndex(row => row['run.model'] === model)
  const colIndex = averagedGrid.columns.findIndex(column => column['eval.prompt'] === prompt)
  return { cell: averagedGrid.cells[rowIndex]![colIndex]!, colIndex, rowIndex }
}

const fullCell = findSingle('claude-4.5-sonnet', '2', 'cot')
const runningCell = findSingle('gpt-5.5', '2', 'cot')
const partialCell = findSingle('gemini-3-pro', '2', 'minimal')

const claudeCot = findAveraged('claude-4.5-sonnet', 'cot')
const claudeDefault = findAveraged('claude-4.5-sonnet', 'default')
const claudeMinimal = findAveraged('claude-4.5-sonnet', 'minimal')

const promptComparisons = compareToBaseline(averagedGrid, { 'eval.prompt': 'default' })
const naturalGain = promptComparisons[claudeCot.rowIndex]![claudeCot.colIndex]
const clearGain: CellComparison = {
  base: claudeDefault.cell,
  clear: true,
  delta: 0.085,
}
const clearLoss: CellComparison = {
  base: claudeDefault.cell,
  clear: true,
  delta: -0.105,
}
const noiseDelta: CellComparison = naturalGain != null && naturalGain !== 'base'
  ? { ...naturalGain, clear: false }
  : { base: claudeDefault.cell, clear: false, delta: 0.025 }
</script>

<template>
  <Story title="Matrix Cell Card" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="full-cell" title="Full Settled Cell (With History Sparkline)">
      <div :class="['p-4']">
        <div :class="['w-56']">
          <MatrixCellCard
            :cell="fullCell"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="[]"
          />
        </div>
      </div>
    </Variant>

    <Variant id="partial-and-running" title="Partial & Running Cells">
      <div :class="['flex flex-wrap items-start gap-4 p-4']">
        <div :class="['flex flex-col gap-1.5 w-56']">
          <span :class="['text-xs muted']">Running</span>
          <MatrixCellCard
            :cell="runningCell"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="[]"
          />
        </div>
        <div :class="['flex flex-col gap-1.5 w-56']">
          <span :class="['text-xs muted']">Partial coverage</span>
          <MatrixCellCard
            :cell="partialCell"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="[]"
          />
        </div>
      </div>
    </Variant>

    <Variant id="baseline-comparison" title="Baseline Comparison Deltas">
      <div :class="['flex flex-wrap items-start gap-4 p-4']">
        <div :class="['flex flex-col gap-1.5 w-56']">
          <span :class="['text-xs muted']">Clear gain (+8.5 pt)</span>
          <MatrixCellCard
            :cell="claudeCot.cell"
            :comparison="clearGain"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
        </div>
        <div :class="['flex flex-col gap-1.5 w-56']">
          <span :class="['text-xs muted']">Within noise</span>
          <MatrixCellCard
            :cell="claudeCot.cell"
            :comparison="noiseDelta"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
        </div>
        <div :class="['flex flex-col gap-1.5 w-56']">
          <span :class="['text-xs muted']">Clear loss (−10.5 pt)</span>
          <MatrixCellCard
            :cell="claudeMinimal.cell"
            :comparison="clearLoss"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
        </div>
      </div>
    </Variant>

    <Variant id="averaged-repeats" title="Averaged Across Repeats">
      <div :class="['p-4']">
        <div :class="['w-56']">
          <MatrixCellCard
            :cell="claudeCot.cell"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
        </div>
      </div>
    </Variant>
  </Story>
</template>
