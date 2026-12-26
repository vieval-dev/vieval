<script setup lang="ts">
import type { Baseline } from '../matrixGrid'

import { ref } from 'vue'

import MatrixTable from './MatrixTable.vue'

import {
  STORY_MATRIX_GRID,
  STORY_MATRIX_RESPONSE,
  STORY_SCORE_DEFINITIONS,
} from '../../../stories/fixtures'
import { matrixAxes } from '../matrixGrid'

const sort = ref(false)
const { varying: axes } = matrixAxes(STORY_MATRIX_RESPONSE.cells, STORY_MATRIX_RESPONSE)
const textWidth = (text: string) => text.length * 7.5

const promptBaseline: Baseline = { 'eval.prompt': 'default' }
const modelBaseline: Baseline = { 'run.model': 'gpt-5.5' }
</script>

<template>
  <Story title="Matrix Table" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstCheckbox v-model="sort" title="Sort best rows first" />
    </template>

    <Variant id="compact" title="Compact View">
      <div :class="['card p-3 w-[860px] max-w-full overflow-x-auto']">
        <MatrixTable
          :grid="STORY_MATRIX_GRID"
          :axes="axes"
          :definitions="STORY_SCORE_DEFINITIONS"
          :room="860"
          :sort="sort"
          :text-width="textWidth"
          view="compact"
        />
      </div>
    </Variant>

    <Variant id="compact-baseline" title="Compact View With Baseline (prompt = default)">
      <div :class="['card p-3 w-[860px] max-w-full overflow-x-auto']">
        <MatrixTable
          :grid="STORY_MATRIX_GRID"
          :axes="axes"
          :baseline="promptBaseline"
          :definitions="STORY_SCORE_DEFINITIONS"
          :room="860"
          :sort="sort"
          :text-width="textWidth"
          view="compact"
        />
      </div>
    </Variant>

    <Variant id="cards" title="Cards View">
      <div :class="['card p-3 w-[960px] max-w-full overflow-x-auto']">
        <MatrixTable
          :grid="STORY_MATRIX_GRID"
          :axes="axes"
          :definitions="STORY_SCORE_DEFINITIONS"
          :room="960"
          :sort="sort"
          :text-width="textWidth"
          view="cards"
        />
      </div>
    </Variant>

    <Variant id="cards-baseline" title="Cards View With Baseline (model = gpt-5.5)">
      <div :class="['card p-3 w-[960px] max-w-full overflow-x-auto']">
        <MatrixTable
          :grid="STORY_MATRIX_GRID"
          :axes="axes"
          :baseline="modelBaseline"
          :definitions="STORY_SCORE_DEFINITIONS"
          :room="960"
          :sort="sort"
          :text-width="textWidth"
          view="cards"
        />
      </div>
    </Variant>
  </Story>
</template>
