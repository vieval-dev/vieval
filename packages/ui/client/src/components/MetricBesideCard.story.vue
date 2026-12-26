<script setup lang="ts">
import type { BesideTarget } from './MetricBesideCard.vue'

import { shallowRef, useTemplateRef } from 'vue'

import MetricBesideCard from './MetricBesideCard.vue'

import { STORY_CASE_TABLE, STORY_COLUMN_DEFINITIONS } from '../../../stories/fixtures'
import { metricDefinition, metricLabel } from '../caseMetrics'

const menuItems = [
  { group: 'Scores', name: 'exact' },
  { group: 'Scores', name: 'judge_quality' },
  { group: 'Numeric Metrics', name: 'latency_ms' },
  { group: 'Numeric Metrics', name: 'tokens_total' },
  { group: 'Numeric Metrics', name: 'steps' },
  { group: 'Numeric Metrics', name: 'cost_usd' },
  { group: 'Categories', name: 'app' },
  { group: 'Categories', name: 'difficulty' },
] as const

const definitionOf = (name: string) => metricDefinition(name, STORY_COLUMN_DEFINITIONS)
const labelOf = (name: string) => metricLabel(name, STORY_COLUMN_DEFINITIONS)
const valuesOf = (name: string) => STORY_CASE_TABLE.rows.map(row => row.numbers[name] ?? row.categories[name])

const menuAnchor = useTemplateRef<HTMLElement>('menuAnchor')
const menuHovered = shallowRef<BesideTarget>()
const menuPinned = shallowRef<BesideTarget>()

function onMenuClick(event: MouseEvent, name: string): void {
  const item = event.currentTarget as Element
  menuPinned.value = menuPinned.value?.name === name ? undefined : { item, name }
}

const buttonsAnchor = useTemplateRef<HTMLElement>('buttonsAnchor')
const buttonTarget = shallowRef<BesideTarget>()

function toggleButtonTarget(event: MouseEvent, name: string): void {
  const item = event.currentTarget as Element
  buttonTarget.value = buttonTarget.value?.name === name ? undefined : { item, name }
}

const customAnchor = useTemplateRef<HTMLElement>('customAnchor')
const customTarget = shallowRef<BesideTarget>()
const presets: Record<string, { axes: string[], description: string, title: string }> = {
  cost: {
    axes: ['tokens_total', 'cost_usd', 'latency_ms'],
    description: 'Focus on token consumption, inference spend, and wall-clock latency.',
    title: 'Cost & Efficiency',
  },
  outcome: {
    axes: ['exact', 'judge_quality', 'steps', 'state'],
    description: 'Compare primary verifier pass rate against judge quality and agent steps.',
    title: 'Outcome Quality',
  },
  slices: {
    axes: ['app', 'difficulty', 'exact', 'state'],
    description: 'Break down failures across desktop apps and benchmark difficulty tiers.',
    title: 'Benchmark Slices',
  },
}
</script>

<template>
  <Story title="Metric Beside Card" group="scores" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="score-and-metrics" title="Interactive Menu (Scores & Metrics)">
      <div :class="['p-4 min-h-80 w-[720px] max-w-full flex flex-col gap-3']">
        <div
          ref="menuAnchor"
          :class="['floating w-64 p-1.5 text-sm grid gap-0.5']"
          @pointerleave="menuHovered = undefined"
        >
          <button
            v-for="entry in menuItems"
            :key="entry.name"
            type="button"
            :class="[
              'flex items-center justify-between gap-2 w-full rounded-md px-2.5 py-1.5 text-left transition-colors',
              'hover:bg-neutral-500/8 focus-visible:(outline-2 outline-primary-500)',
              menuPinned?.name === entry.name && 'bg-primary-500/12 text-primary-700 dark:text-primary-300 font-medium',
            ]"
            :aria-pressed="menuPinned?.name === entry.name"
            @pointerenter="event => menuHovered = { item: event.currentTarget as Element, name: entry.name }"
            @focus="event => menuHovered = { item: event.currentTarget as Element, name: entry.name }"
            @click="event => onMenuClick(event, entry.name)"
          >
            <span :class="['truncate']">{{ labelOf(entry.name) }}</span>
            <span :class="['text-[11px] muted shrink-0']">{{ entry.group }}</span>
          </button>
        </div>

        <MetricBesideCard
          :anchor="menuAnchor"
          :definition-of="definitionOf"
          :target="menuHovered ?? menuPinned"
          :values-of="valuesOf"
          @escape="menuHovered = undefined; menuPinned = undefined"
        />

        <div :class="['flex items-center gap-2 text-xs muted']">
          <span>Hover, focus, or click a row to open the beside card (Esc clears).</span>
          <button v-if="menuPinned" type="button" :class="['btn text-xs']" @click="menuPinned = undefined">
            <span class="i-mingcute-close-line" aria-hidden="true" />Unpin {{ labelOf(menuPinned.name) }}
          </button>
        </div>
      </div>
    </Variant>

    <Variant id="anchor-buttons" title="Score vs Numeric Metric Buttons">
      <div :class="['p-4 min-h-72 w-[720px] max-w-full flex flex-col items-start gap-3']">
        <div ref="buttonsAnchor" :class="['card p-3 flex flex-col gap-2 w-60']">
          <button
            type="button"
            :class="['btn justify-between w-full', buttonTarget?.name === 'exact' && 'btn-active']"
            @click="event => toggleButtonTarget(event, 'exact')"
          >
            <span>{{ labelOf('exact') }}</span>
            <span :class="['badge state-passed text-[11px]']">Score</span>
          </button>
          <button
            type="button"
            :class="['btn justify-between w-full', buttonTarget?.name === 'latency_ms' && 'btn-active']"
            @click="event => toggleButtonTarget(event, 'latency_ms')"
          >
            <span>{{ labelOf('latency_ms') }}</span>
            <span :class="['badge state-neutral text-[11px]']">Numeric</span>
          </button>
        </div>

        <MetricBesideCard
          :anchor="buttonsAnchor"
          :definition-of="definitionOf"
          :target="buttonTarget"
          :values-of="valuesOf"
          @escape="buttonTarget = undefined"
        />

        <p :class="['m-0 text-xs muted']">
          Click either button to toggle its beside card:
          <b :class="['mono']">{{ buttonTarget ? buttonTarget.name : 'closed' }}</b>
        </p>
      </div>
    </Variant>

    <Variant id="custom-slot" title="Custom Slot Preview">
      <div :class="['p-4 min-h-64 w-[720px] max-w-full flex flex-col items-start gap-3']">
        <div
          ref="customAnchor"
          :class="['floating w-56 p-1.5 text-sm grid gap-0.5']"
          @pointerleave="customTarget = undefined"
        >
          <button
            v-for="(preset, key) in presets"
            :key="key"
            type="button"
            :class="['flex items-center justify-between gap-2 w-full rounded-md px-2.5 py-1.5 text-left hover:bg-neutral-500/8 focus-visible:(outline-2 outline-primary-500)']"
            @pointerenter="event => customTarget = { item: event.currentTarget as Element, name: key }"
            @focus="event => customTarget = { item: event.currentTarget as Element, name: key }"
            @click="event => customTarget = { item: event.currentTarget as Element, name: key }"
          >
            <span>{{ preset.title }}</span>
            <span :class="['mono text-xs muted']">{{ preset.axes.length }}</span>
          </button>
        </div>

        <MetricBesideCard
          :anchor="customAnchor"
          :target="customTarget"
          @escape="customTarget = undefined"
        >
          <template #default="{ value }">
            <div v-if="presets[value]" :class="['w-64 grid gap-1.5 text-xs']">
              <div :class="['text-sm font-semibold']">
                {{ presets[value]!.title }}
              </div>
              <p :class="['m-0 muted leading-snug']">
                {{ presets[value]!.description }}
              </p>
              <div :class="['flex flex-wrap gap-1 pt-0.5']">
                <span v-for="axis in presets[value]!.axes" :key="axis" :class="['badge state-neutral mono']">{{ axis }}</span>
              </div>
            </div>
          </template>
        </MetricBesideCard>
      </div>
    </Variant>
  </Story>
</template>
