<script setup lang="ts">
import { shallowRef } from 'vue'

import PairsHeatmap from './PairsHeatmap.vue'

import { STORY_CASE_TABLE, STORY_COLUMN_DEFINITIONS } from '../../../stories/fixtures'
import { metricLabel, separationOf } from '../caseMetrics'

const allMetrics = ['exact', 'judge_quality', 'steps', 'tokens_total', 'latency_ms', 'cost_usd'] as const
const operationalMetrics = ['steps', 'tokens_total', 'latency_ms', 'cost_usd'] as const

const separation = separationOf(STORY_CASE_TABLE)
const labelOf = (name: string) => metricLabel(name, STORY_COLUMN_DEFINITIONS)

const selectedPair = shallowRef<[string, string] | undefined>(['steps', 'latency_ms'])
const unselectedPair = shallowRef<[string, string] | undefined>(undefined)
const compactPair = shallowRef<[string, string] | undefined>(['steps', 'tokens_total'])
</script>

<template>
  <Story title="Pairs Heatmap" group="charts" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="interactive" title="Interactive Pair Selection">
      <div :class="['w-[820px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['flex flex-wrap items-center justify-between gap-2 text-xs']">
          <span :class="['muted']">
            Selected pair:
            <b v-if="selectedPair" :class="['text-neutral-900 dark:text-neutral-100']">
              {{ labelOf(selectedPair[0]) }} × {{ labelOf(selectedPair[1]) }}
            </b>
            <span v-else>none (click any cell to select)</span>
          </span>
          <button
            v-if="selectedPair"
            type="button"
            :class="['btn text-xs px-2! py-0.5!']"
            @click="selectedPair = undefined"
          >
            Clear selection
          </button>
        </div>

        <PairsHeatmap
          :label-of="labelOf"
          :metrics="allMetrics"
          :rows="STORY_CASE_TABLE.rows"
          :selected-pair="selectedPair"
          :separation="separation"
          @select="pair => selectedPair = pair"
        />
      </div>
    </Variant>

    <Variant id="no-selection" title="Default (No Pair Selected)">
      <div :class="['w-[820px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['text-xs muted']">
          Hover or focus a cell to inspect the pair correlation; click to highlight.
          <span v-if="unselectedPair" :class="['ml-2 text-neutral-900 dark:text-neutral-100 font-medium']">
            Picked: {{ labelOf(unselectedPair[0]) }} × {{ labelOf(unselectedPair[1]) }}
          </span>
        </div>

        <PairsHeatmap
          :label-of="labelOf"
          :metrics="allMetrics"
          :rows="STORY_CASE_TABLE.rows"
          :selected-pair="unselectedPair"
          :separation="separation"
          @select="pair => unselectedPair = pair"
        />
      </div>
    </Variant>

    <Variant id="compact-metrics" title="Operational Metrics Only">
      <div :class="['w-[680px] max-w-full card p-4 flex flex-col gap-3']">
        <div :class="['text-xs muted']">
          Non-score metrics show their failure-separation AUC on every diagonal cell.
        </div>

        <PairsHeatmap
          :label-of="labelOf"
          :metrics="operationalMetrics"
          :rows="STORY_CASE_TABLE.rows"
          :selected-pair="compactPair"
          :separation="separation"
          @select="pair => compactPair = pair"
        />
      </div>
    </Variant>
  </Story>
</template>
