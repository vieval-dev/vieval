<script setup lang="ts">
import type { LogLine, LogsResponse } from '../../../src/shared/contract'

import { shallowRef } from 'vue'

import LogView from './LogView.vue'

import { STORY_LOGS } from '../../../stories/fixtures'
import { ApiError } from '../apiError'

const follow = shallowRef(false)

async function loadRunLogs(offset: number, limit: number): Promise<LogsResponse> {
  const slice = STORY_LOGS.lines.slice(offset, offset + limit)
  return {
    lines: slice,
    nextOffset: offset + slice.length < STORY_LOGS.lines.length ? offset + slice.length : null,
    total: STORY_LOGS.lines.length,
  }
}

const caseLines: LogLine[] = STORY_LOGS.lines.filter(line => line.caseId === '0:chrome-download-pdf')

async function loadCaseLogs(offset: number, limit: number): Promise<LogsResponse> {
  const slice = caseLines.slice(offset, offset + limit)
  return {
    lines: slice,
    nextOffset: offset + slice.length < caseLines.length ? offset + slice.length : null,
    total: caseLines.length,
  }
}

async function loadEmptyLogs(): Promise<LogsResponse> {
  return {
    lines: [],
    nextOffset: null,
    total: 0,
  }
}

async function loadErrorLogs(): Promise<LogsResponse> {
  throw new ApiError(503, 'Viewer log stream unavailable while indexing run.')
}

function caseHref(line: LogLine): string {
  return `#/runs/run-ended-a8f3/cases/${encodeURIComponent(line.caseId ?? '')}`
}
</script>

<template>
  <Story
    title="Log View"
    group="logs"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
      <HstCheckbox v-model="follow" title="Follow live tail" />
    </template>

    <Variant id="run-wide" title="Run-Wide Logs (ANSI & Case Links)">
      <div :class="['w-[820px] max-w-full card overflow-hidden']">
        <LogView
          :load="loadRunLogs"
          :case-href="caseHref"
          :follow="follow"
          show-case
        />
      </div>
    </Variant>

    <Variant id="case-scoped" title="Case-Scoped Logs">
      <div :class="['w-[820px] max-w-full card overflow-hidden']">
        <LogView
          :load="loadCaseLogs"
          :follow="follow"
        />
      </div>
    </Variant>

    <Variant id="empty" title="Empty Logs">
      <div :class="['w-[820px] max-w-full card overflow-hidden']">
        <LogView :load="loadEmptyLogs" />
      </div>
    </Variant>

    <Variant id="error" title="Error State">
      <div :class="['w-[820px] max-w-full card overflow-hidden']">
        <LogView :load="loadErrorLogs" />
      </div>
    </Variant>
  </Story>
</template>
