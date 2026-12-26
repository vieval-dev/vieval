<script setup lang="ts">
import type { CellComparison, GridCell } from '../matrixGrid'

import { ref } from 'vue'

import MatrixHeatCell from './MatrixHeatCell.vue'

import { STORY_MATRIX_RESPONSE, STORY_SCORE_DEFINITIONS } from '../../../stories/fixtures'
import { buildGrid, matrixAxes } from '../matrixGrid'

const dense = ref(false)

const { varying: axes } = matrixAxes(STORY_MATRIX_RESPONSE.cells, STORY_MATRIX_RESPONSE)
const grid = buildGrid(STORY_MATRIX_RESPONSE.cells, axes, {
  averaged: ['run.repeat'],
  columns: ['eval.prompt'],
  rows: ['run.model'],
})

function findCell(model: string, prompt: string): GridCell {
  const rowIndex = grid.rows.findIndex(row => row['run.model'] === model)
  const colIndex = grid.columns.findIndex(column => column['eval.prompt'] === prompt)
  return grid.cells[rowIndex]![colIndex]!
}

const bestCell = findCell('claude-4.5-sonnet', 'cot')
const midCell = findCell('gpt-5.5', 'default')
const lowCell = findCell('gemini-3-pro', 'minimal')
const runningCell = findCell('gpt-5.5', 'cot')

const clearGain: CellComparison = { base: midCell, clear: true, delta: 0.085 }
const noiseGain: CellComparison = { base: midCell, clear: false, delta: 0.022 }
const noiseLoss: CellComparison = { base: midCell, clear: false, delta: -0.018 }
const clearLoss: CellComparison = { base: midCell, clear: true, delta: -0.115 }
</script>

<template>
  <Story title="Matrix Heat Cell" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstCheckbox v-model="dense" title="Dense mode" />
    </template>

    <Variant id="score-ramp-best-baseline" title="Score Ramp, Best & Baseline">
      <div :class="['flex flex-wrap items-end gap-5 p-6 min-h-40']">
        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="lowCell"
            :strength="0.15"
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'gemini-3-pro' }, { name: 'prompt', value: 'minimal' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Low (0.15)</span>
        </div>

        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="midCell"
            :strength="0.55"
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'gpt-5.5' }, { name: 'prompt', value: 'default' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Mid (0.55)</span>
        </div>

        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="bestCell"
            :strength="1"
            best
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'claude-4.5-sonnet' }, { name: 'prompt', value: 'cot' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Best (1.0)</span>
        </div>

        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="midCell"
            is-base
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'gpt-5.5' }, { name: 'prompt', value: 'default' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Baseline</span>
        </div>
      </div>
    </Variant>

    <Variant id="comparison-deltas" title="Positive, Negative & Noise Deltas">
      <div :class="['flex flex-wrap items-end gap-5 p-6 min-h-40']">
        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="bestCell"
            :comparison="clearGain"
            baseline-label="model = gpt-5.5"
            :strength="0.85"
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'claude-4.5-sonnet' }, { name: 'prompt', value: 'cot' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Clear gain</span>
        </div>

        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="bestCell"
            :comparison="noiseGain"
            baseline-label="model = gpt-5.5"
            :strength="0.3"
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'claude-4.5-sonnet' }, { name: 'prompt', value: 'default' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Noise (+)</span>
        </div>

        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="midCell"
            is-base
            baseline-label="model = gpt-5.5"
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'gpt-5.5' }, { name: 'prompt', value: 'default' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Baseline</span>
        </div>

        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="lowCell"
            :comparison="noiseLoss"
            baseline-label="model = gpt-5.5"
            :strength="0.25"
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'gemini-3-pro' }, { name: 'prompt', value: 'default' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Noise (−)</span>
        </div>

        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="lowCell"
            :comparison="clearLoss"
            baseline-label="model = gpt-5.5"
            :strength="0.95"
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'gemini-3-pro' }, { name: 'prompt', value: 'minimal' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Clear loss</span>
        </div>
      </div>
    </Variant>

    <Variant id="dense-and-incomplete" title="Dense Mode & Incomplete Cell">
      <div :class="['flex flex-wrap items-end gap-5 p-6 min-h-40']">
        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="bestCell"
            :strength="0.9"
            best
            dense
            :coordinates="[{ name: 'model', value: 'claude-4.5-sonnet' }, { name: 'prompt', value: 'cot' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Dense best</span>
        </div>

        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="bestCell"
            :comparison="clearGain"
            baseline-label="model = gpt-5.5"
            :strength="0.85"
            dense
            :coordinates="[{ name: 'model', value: 'claude-4.5-sonnet' }, { name: 'prompt', value: 'cot' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Dense delta</span>
        </div>

        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="runningCell"
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'gpt-5.5' }, { name: 'prompt', value: 'cot' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Incomplete (running)</span>
        </div>

        <div :class="['flex flex-col items-center gap-1.5']">
          <MatrixHeatCell
            :cell="lowCell"
            :dense="dense"
            :coordinates="[{ name: 'model', value: 'gemini-3-pro' }, { name: 'prompt', value: 'minimal' }]"
            :definitions="STORY_SCORE_DEFINITIONS"
            :averaged-names="['repeat']"
          />
          <span :class="['text-xs muted']">Incomplete (partial)</span>
        </div>
      </div>
    </Variant>
  </Story>
</template>
