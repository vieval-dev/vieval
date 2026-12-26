<script setup lang="ts">
import type { HierarchyPosition } from '../hierarchy'

import { DropdownMenuItem } from 'reka-ui'
import { computed, shallowRef } from 'vue'

import CompareMenu from './CompareMenu.vue'
import CountsBar from './CountsBar.vue'
import PageHeader from './PageHeader.vue'
import StateBadge from './StateBadge.vue'
import TimeAgo from './TimeAgo.vue'

import { STORY_RUN_LIST } from '../../../stories/fixtures'
import { runLabel } from '../labels'

const liveRun = STORY_RUN_LIST[0]!
const endedRun = STORY_RUN_LIST[1]!

const livePosition: HierarchyPosition = {
  attempt: liveRun.attemptId,
  experiment: liveRun.experimentId,
  project: liveRun.projectSegment,
  runKey: liveRun.runKey,
  workspace: liveRun.workspaceId,
}

const endedPosition: HierarchyPosition = {
  attempt: endedRun.attemptId,
  experiment: endedRun.experimentId,
  project: endedRun.projectSegment,
  runKey: endedRun.runKey,
  workspace: endedRun.workspaceId,
}

const liveTitle = computed(() => runLabel(liveRun))
const endedTitle = computed(() => runLabel(endedRun))
const lastMenuAction = shallowRef<string>()
</script>

<template>
  <Story title="Page Header" group="navigation" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="full-run-header" title="Full Run Header (Slots)">
      <div :class="['w-[820px] max-w-full min-h-64 p-4']">
        <PageHeader
          :id="liveRun.runKey"
          level="run"
          :position="livePosition"
          :title="liveTitle"
        >
          <template #subtitle>
            <div :class="['flex items-center gap-2.5 flex-wrap mt-1']">
              <StateBadge :state="liveRun.state" />
              <CountsBar :counts="liveRun.counts" :class="['w-32']" />
              <TimeAgo :time="liveRun.startedAt" />
            </div>
          </template>

          <template #actions>
            <CompareMenu
              :workspace="liveRun.workspaceId"
              :project="liveRun.projectSegment"
              :experiment="liveRun.experimentId"
              :run-key="liveRun.runKey"
            />
            <button type="button" :class="['btn']" @click="lastMenuAction = 'Refreshed run'">
              <span :class="['i-mingcute-refresh-2-line']" aria-hidden="true" />
              Refresh
            </button>
          </template>

          <template #menu>
            <DropdownMenuItem :class="['menu-item']" @select="lastMenuAction = 'Compare attempts'">
              <span :class="['i-mingcute-tag-line']" aria-hidden="true" />
              Compare attempts
            </DropdownMenuItem>
            <DropdownMenuItem :class="['menu-item']" @select="lastMenuAction = 'Compare matrix'">
              <span :class="['i-mingcute-layout-grid-line']" aria-hidden="true" />
              Compare matrix
            </DropdownMenuItem>
          </template>
        </PageHeader>

        <p v-if="lastMenuAction" :class="['text-xs muted']">
          Last action: <span :class="['font-medium']">{{ lastMenuAction }}</span>
        </p>
      </div>
    </Variant>

    <Variant id="compact-title" title="Compact Title (titleSize=&quot;sm&quot;)">
      <div :class="['w-[820px] max-w-full min-h-56 p-4']">
        <PageHeader
          :id="endedRun.runKey"
          level="run"
          :position="endedPosition"
          :title="endedTitle"
          title-size="sm"
          subtitle="osworld · 34 cases · Exact 79.4%"
        >
          <template #actions>
            <span :class="['badge state-passed tabular-nums font-semibold']">79.4% Exact</span>
            <StateBadge :state="endedRun.state" />
          </template>
        </PageHeader>
      </div>
    </Variant>

    <Variant id="loading" title="Loading State">
      <div :class="['w-[820px] max-w-full p-4']">
        <PageHeader
          level="run"
          loading
          :position="livePosition"
          title="Loading run"
        />
      </div>
    </Variant>
  </Story>
</template>
