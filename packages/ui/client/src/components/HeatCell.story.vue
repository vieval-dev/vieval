<script setup lang="ts">
import type { CellCompletion } from '../matrixGrid'
import type { HeatFill } from './HeatCell.vue'

import CompletionRing from './CompletionRing.vue'
import HeatCell from './HeatCell.vue'

const sequentialCells: Array<{ best?: boolean, empty?: boolean, fill?: HeatFill, label: string, text: string }> = [
  { fill: { hue: 'gain', strength: 0.08 }, label: 'Low', text: '42.0' },
  { fill: { hue: 'gain', strength: 0.3 }, label: 'Modest', text: '58.5' },
  { fill: { hue: 'gain', strength: 0.55 }, label: 'Mid', text: '71.2' },
  { fill: { hue: 'gain', strength: 0.8 }, label: 'High', text: '84.6' },
  { best: true, fill: { hue: 'gain', strength: 1 }, label: 'Best', text: '92.4' },
  { empty: true, label: 'Empty', text: '—' },
]

const divergingCells: Array<{ best?: boolean, fill?: HeatFill, isBase?: boolean, label: string, text: string }> = [
  { fill: { hue: 'loss', strength: 0.95 }, label: 'Strong loss', text: '−14.2' },
  { fill: { faint: true, hue: 'loss', strength: 0.25 }, label: 'Noise loss', text: '−1.8' },
  { isBase: true, label: 'Baseline', text: '79.4' },
  { fill: { faint: true, hue: 'gain', strength: 0.25 }, label: 'Noise gain', text: '+1.4' },
  { best: true, fill: { hue: 'gain', strength: 0.9 }, label: 'Best gain', text: '+8.6' },
]

const fittedRows: Array<{ best?: boolean, fill?: HeatFill, isBase?: boolean, model: string, text: string }> = [
  { best: true, fill: { hue: 'gain', strength: 0.92 }, model: 'claude-4.5-sonnet', text: '+8.6 pt' },
  { isBase: true, model: 'gpt-5.5 (baseline)', text: '79.4%' },
  { fill: { faint: true, hue: 'loss', strength: 0.2 }, model: 'gemini-3-pro', text: '−1.9 pt' },
  { fill: { hue: 'loss', strength: 0.88 }, model: 'llama-4-maverick', text: '−15.4 pt' },
]

const denseGridColumns = ['default', 'cot', 'minimal', 'tool-use']

const denseGridRows: Array<{
  cells: Array<{ best?: boolean, empty?: boolean, fill?: HeatFill, isBase?: boolean, text: string }>
  model: string
}> = [
  {
    cells: [
      { isBase: true, text: '80' },
      { best: true, fill: { hue: 'gain', strength: 0.82 }, text: '+6' },
      { fill: { hue: 'loss', strength: 0.65 }, text: '−8' },
      { fill: { faint: true, hue: 'gain', strength: 0.2 }, text: '+2' },
    ],
    model: 'gpt-5.5',
  },
  {
    cells: [
      { fill: { hue: 'gain', strength: 0.5 }, text: '+4' },
      { best: true, fill: { hue: 'gain', strength: 1 }, text: '+9' },
      { fill: { faint: true, hue: 'loss', strength: 0.25 }, text: '−3' },
      { fill: { hue: 'gain', strength: 0.68 }, text: '+5' },
    ],
    model: 'claude-4.5',
  },
  {
    cells: [
      { fill: { faint: true, hue: 'loss', strength: 0.22 }, text: '−2' },
      { fill: { faint: true, hue: 'gain', strength: 0.15 }, text: '+1' },
      { fill: { hue: 'loss', strength: 0.92 }, text: '−11' },
      { empty: true, text: '—' },
    ],
    model: 'gemini-3',
  },
]

const completeRing: CellCompletion = { errored: 0, expected: 20, failed: 3, running: false, scored: 20 }
const runningRing: CellCompletion = { errored: 1, expected: 20, failed: 4, running: true, scored: 14 }
</script>

<template>
  <Story
    title="Heat Cell"
    group="charts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="sequential-ramp" title="Sequential Score Fill">
      <div :class="['card p-4 flex flex-wrap items-end gap-3']">
        <div
          v-for="item in sequentialCells"
          :key="item.label"
          :class="['flex flex-col items-center gap-1.5']"
        >
          <HeatCell
            :text="item.text"
            :fill="item.fill"
            :best="item.best"
            :empty="item.empty"
          />
          <span :class="['text-[11px] muted']">{{ item.label }}</span>
        </div>
      </div>
    </Variant>

    <Variant id="diverging-deltas" title="Diverging Deltas, Baseline & Fit">
      <div :class="['w-[520px] max-w-full flex flex-col gap-4']">
        <div :class="['card p-4 flex flex-wrap items-end gap-3']">
          <div
            v-for="item in divergingCells"
            :key="item.label"
            :class="['flex flex-col items-center gap-1.5']"
          >
            <HeatCell
              :text="item.text"
              :fill="item.fill"
              :best="item.best"
              :is-base="item.isBase"
            />
            <span :class="['text-[11px] muted']">{{ item.label }}</span>
          </div>
        </div>

        <div :class="['card p-4 flex flex-col gap-2']">
          <div :class="['text-xs font-medium muted']">
            Fitted table cells (fit=true)
          </div>
          <div :class="['grid grid-cols-[minmax(0,1fr)_7rem] items-center gap-2 text-sm']">
            <template v-for="row in fittedRows" :key="row.model">
              <span :class="['truncate mono text-xs']">{{ row.model }}</span>
              <HeatCell
                :text="row.text"
                :fill="row.fill"
                :best="row.best"
                :is-base="row.isBase"
                fit
              />
            </template>
          </div>
        </div>
      </div>
    </Variant>

    <Variant id="dense-grid" title="Dense Grid & Empty States">
      <div :class="['card p-4 inline-flex flex-col gap-2']">
        <div :class="['grid grid-cols-[6rem_repeat(4,2.5rem)] items-center gap-1.5 text-[11px] muted']">
          <span />
          <span v-for="col in denseGridColumns" :key="col" :class="['text-center mono truncate']">{{ col }}</span>
        </div>
        <div
          v-for="row in denseGridRows"
          :key="row.model"
          :class="['grid grid-cols-[6rem_repeat(4,2.5rem)] items-center gap-1.5']"
        >
          <span :class="['text-xs mono truncate']">{{ row.model }}</span>
          <HeatCell
            v-for="(cell, index) in row.cells"
            :key="index"
            :text="cell.text"
            :fill="cell.fill"
            :best="cell.best"
            :is-base="cell.isBase"
            :empty="cell.empty"
            dense
          />
        </div>
      </div>
    </Variant>

    <Variant id="with-detail" title="With HoverCard #detail & Ring Slot">
      <div :class="['min-h-56 p-4 flex flex-wrap items-start gap-4']">
        <div :class="['card p-4 flex flex-col gap-2']">
          <div :class="['text-xs muted']">
            Hover a cell to inspect its detail card
          </div>
          <div :class="['flex items-center gap-3']">
            <HeatCell
              text="88.0"
              :fill="{ hue: 'gain', strength: 0.92 }"
              best
              href="#claude-cot"
            >
              <CompletionRing :class="['absolute top-0.5 right-0.5']" :completion="completeRing" :size="11" />
              <template #detail>
                <div :class="['p-3 w-60 flex flex-col gap-2 text-xs']">
                  <div :class="['flex items-center justify-between gap-2']">
                    <b :class="['mono']">claude-4.5-sonnet · cot</b>
                    <span :class="['badge state-passed']">Best</span>
                  </div>
                  <div :class="['grid grid-cols-2 gap-1 text-neutral-600 dark:text-neutral-300']">
                    <span>Exact score</span>
                    <b :class="['mono text-right']">88.0%</b>
                    <span>vs. baseline</span>
                    <b :class="['mono text-right']">+8.6 pt</b>
                    <span>Settled</span>
                    <span :class="['mono text-right']">20 / 20</span>
                  </div>
                </div>
              </template>
            </HeatCell>

            <HeatCell
              text="79.4"
              is-base
            >
              <template #detail>
                <div :class="['p-3 w-56 flex flex-col gap-1.5 text-xs']">
                  <b :class="['mono']">gpt-5.5 · default</b>
                  <span :class="['muted']">Baseline reference cell (dashed outline, unfilled).</span>
                </div>
              </template>
            </HeatCell>

            <HeatCell
              text="−6.4"
              :fill="{ hue: 'loss', strength: 0.72 }"
            >
              <CompletionRing :class="['absolute top-0.5 right-0.5']" :completion="runningRing" :size="11" />
              <template #detail>
                <div :class="['p-3 w-60 flex flex-col gap-2 text-xs']">
                  <div :class="['flex items-center justify-between gap-2']">
                    <b :class="['mono']">gemini-3-pro · minimal</b>
                    <span :class="['badge state-running']">Running</span>
                  </div>
                  <div :class="['grid grid-cols-2 gap-1 text-neutral-600 dark:text-neutral-300']">
                    <span>Delta</span>
                    <b :class="['mono text-right']">−6.4 pt</b>
                    <span>Progress</span>
                    <span :class="['mono text-right']">14 / 20 (1 err)</span>
                  </div>
                </div>
              </template>
            </HeatCell>
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>
