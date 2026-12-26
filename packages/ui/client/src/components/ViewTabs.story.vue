<script setup lang="ts">
import type { ViewTab } from './ViewTabs.vue'

import { shallowRef } from 'vue'

import IconButton from './IconButton.vue'
import ViewTabs from './ViewTabs.vue'

type RunTab = 'artifacts' | 'logs' | 'metrics' | 'overview' | 'scores'

const basicTabs: ViewTab<RunTab>[] = [
  { label: 'Overview', value: 'overview' },
  { label: 'Scores', value: 'scores' },
  { label: 'Metrics', value: 'metrics' },
  { label: 'Artifacts', value: 'artifacts' },
  { label: 'Logs', value: 'logs' },
]

const richTabs: ViewTab<RunTab>[] = [
  { icon: 'i-mingcute-list-check-2-line', label: 'Overview', value: 'overview' },
  { count: 3, icon: 'i-mingcute-award-line', label: 'Scores', value: 'scores' },
  { count: 6, icon: 'i-mingcute-chart-bar-line', label: 'Metrics', value: 'metrics' },
  { count: 12, icon: 'i-mingcute-folder-2-line', label: 'Artifacts', value: 'artifacts' },
  { count: 184, icon: 'i-mingcute-terminal-box-line', label: 'Logs', value: 'logs' },
]

const panelDescriptions: Record<RunTab, string> = {
  artifacts: '12 artifacts recorded across screenshots, verifier JSON, JSONL action traces, and recordings.',
  logs: '184 streamed stdout/stderr lines captured from the sandbox runner.',
  metrics: 'Numeric and categorical telemetry: latency_ms, tokens_total, steps, cost_usd, app, difficulty.',
  overview: 'Execution tree of 2 tasks and 18 cases (10 passed, 3 failed, 2 errored, 1 timeout, 1 running, 1 requeued).',
  scores: 'Primary exact score 79.4% alongside Judge Quality (85.4%) and Tool Efficiency (74.4%).',
}

const standaloneTab = shallowRef<RunTab>('overview')
const cardTab = shallowRef<RunTab>('scores')
const richTab = shallowRef<RunTab>('artifacts')
const linkedTab = shallowRef<RunTab>('metrics')
const refreshClicks = shallowRef(0)

const tabHref = (value: RunTab) => `#run/run-ended-a8f3/${value}`
</script>

<template>
  <Story title="View Tabs" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="standalone" title="Standalone Tabs">
      <div :class="['w-[720px] max-w-full p-2']">
        <ViewTabs v-model="standaloneTab" :items="basicTabs" label="Run sections">
          <div :class="['card p-4 text-sm']">
            <div :class="['font-semibold capitalize mb-1']">
              {{ standaloneTab }}
            </div>
            <p :class="['text-xs muted']">
              {{ panelDescriptions[standaloneTab] }}
            </p>
          </div>
        </ViewTabs>
      </div>
    </Variant>

    <Variant id="in-card" title="Inside Card (inCard)">
      <div :class="['card w-[720px] max-w-full overflow-hidden']">
        <ViewTabs v-model="cardTab" :items="basicTabs" label="Card sections" in-card>
          <div :class="['p-4 text-sm']">
            <div :class="['font-semibold capitalize mb-1']">
              {{ cardTab }}
            </div>
            <p :class="['text-xs muted']">
              {{ panelDescriptions[cardTab] }}
            </p>
          </div>
        </ViewTabs>
      </div>
    </Variant>

    <Variant id="icons-counts-extra" title="With Icons, Counts & #extra Slot">
      <div :class="['card w-[760px] max-w-full overflow-hidden']">
        <ViewTabs v-model="richTab" :items="richTabs" label="Detailed run sections" in-card>
          <template #extra>
            <div :class="['ml-auto flex items-center gap-1.5 pr-2 shrink-0']">
              <span :class="['text-xs muted mono']">seq #184</span>
              <IconButton icon="i-mingcute-refresh-2-line" label="Refresh tab data" @click="refreshClicks += 1" />
            </div>
          </template>
          <div :class="['p-4 text-sm flex flex-col gap-2']">
            <div :class="['flex items-center justify-between']">
              <span :class="['font-semibold capitalize']">{{ richTab }}</span>
              <span :class="['badge state-neutral mono']">refreshes: {{ refreshClicks }}</span>
            </div>
            <p :class="['text-xs muted']">
              {{ panelDescriptions[richTab] }}
            </p>
          </div>
        </ViewTabs>
      </div>
    </Variant>

    <Variant id="addressable-links" title="Addressable Link Triggers (href)">
      <div :class="['w-[720px] max-w-full p-2']">
        <ViewTabs v-model="linkedTab" :items="richTabs" :href="tabHref" label="Linked run sections">
          <div :class="['card p-4 text-sm flex flex-col gap-1.5']">
            <div :class="['font-semibold capitalize']">
              {{ linkedTab }}
            </div>
            <div :class="['text-xs mono muted']">
              href: {{ tabHref(linkedTab) }}
            </div>
            <p :class="['text-xs muted']">
              {{ panelDescriptions[linkedTab] }}
            </p>
          </div>
        </ViewTabs>
      </div>
    </Variant>
  </Story>
</template>
