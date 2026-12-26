<script setup lang="ts">
import type { HierarchyLevel } from '../hierarchy'

import { DropdownMenuItem } from 'reka-ui'
import { shallowRef } from 'vue'

import IdMenu from './IdMenu.vue'

import { STORY_CASES, STORY_RUN_LIST, STORY_TASK_ID_PRIMARY } from '../../../stories/fixtures'

const sampleRun = STORY_RUN_LIST[1]!
const sampleCase = STORY_CASES[0]!

const levels: { id: string, kind: HierarchyLevel, title: string }[] = [
  { id: sampleRun.runId, kind: 'run', title: 'Run' },
  { id: sampleRun.experimentId, kind: 'experiment', title: 'Experiment' },
  { id: STORY_TASK_ID_PRIMARY, kind: 'task', title: 'Task' },
  { id: sampleCase.caseId, kind: 'case', title: 'Case' },
]

const lastAction = shallowRef('None')
</script>

<template>
  <Story title="ID Menu" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="hierarchy-levels" title="Run / Experiment / Task / Case Levels">
      <div :class="['p-4 min-h-60 w-[520px] max-w-full flex flex-col gap-2']">
        <div
          v-for="item in levels"
          :key="item.kind"
          :class="['card px-3 py-2 flex items-center justify-between gap-3']"
        >
          <div :class="['min-w-0']">
            <div :class="['text-sm font-medium']">
              {{ item.title }}
            </div>
            <div :class="['text-xs mono muted truncate']">
              {{ item.id }}
            </div>
          </div>
          <IdMenu :id="item.id" :kind="item.kind" />
        </div>
      </div>
    </Variant>

    <Variant id="with-extra-items" title="With Secondary Actions in Default Slot">
      <div :class="['p-4 min-h-64 w-[520px] max-w-full flex flex-col gap-3']">
        <div :class="['card px-3 py-2.5 flex items-center justify-between gap-3']">
          <div :class="['min-w-0']">
            <div :class="['text-sm font-semibold']">
              osworld · gpt-5.5 · ended
            </div>
            <div :class="['text-xs mono muted truncate']">
              {{ sampleRun.runId }}
            </div>
          </div>
          <IdMenu :id="sampleRun.runId" kind="run">
            <DropdownMenuItem :class="['menu-item']" @select="lastAction = 'Compare attempts'">
              <span class="i-mingcute-git-compare-line" aria-hidden="true" />
              <span>Compare attempts</span>
            </DropdownMenuItem>
            <DropdownMenuItem :class="['menu-item']" @select="lastAction = 'Export snapshot JSON'">
              <span class="i-mingcute-download-2-line" aria-hidden="true" />
              <span>Export snapshot JSON</span>
            </DropdownMenuItem>
            <DropdownMenuItem :class="['menu-item']" @select="lastAction = 'Open report folder'">
              <span class="i-mingcute-folder-open-line" aria-hidden="true" />
              <span>Open report folder</span>
            </DropdownMenuItem>
          </IdMenu>
        </div>

        <div :class="['text-xs muted']">
          Last secondary action: <span :class="['badge state-neutral']">{{ lastAction }}</span>
        </div>
      </div>
    </Variant>
  </Story>
</template>
