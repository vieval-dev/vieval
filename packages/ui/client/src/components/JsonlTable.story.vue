<script setup lang="ts">
import type { JsonlPage } from '../../../src/shared/contract'

import JsonlTable from './JsonlTable.vue'

import { makeStoryJsonlPage } from '../../../stories/fixtures'
import { ApiError } from '../apiError'

async function loadActionLog(offset: number, limit: number): Promise<JsonlPage> {
  return makeStoryJsonlPage(offset, limit)
}

const largeTotal = 2_000
const actions = ['observe', 'mouse_click', 'keyboard_type', 'scroll', 'wait', 'verify'] as const

async function loadLargeTable(offset: number, limit: number): Promise<JsonlPage> {
  const count = Math.max(0, Math.min(limit, largeTotal - offset))
  return {
    limit,
    offset,
    partialTail: false,
    rows: Array.from({ length: count }, (_, i) => {
      const index = offset + i
      return {
        action: actions[index % actions.length],
        durationMs: 120 + (index % 11) * 65,
        ok: index % 23 !== 11,
        record: {
          step: index + 1,
          type: index % 4 === 0 ? 'screenshot' : 'tool_call',
        },
        timestamp: new Date(Date.parse('2026-12-26T16:14:00.000Z') + index * 250).toISOString(),
      }
    }),
    totalLines: largeTotal,
  }
}

async function loadEmpty(offset: number, limit: number): Promise<JsonlPage> {
  return {
    limit,
    offset,
    partialTail: false,
    rows: [],
    totalLines: 0,
  }
}

async function loadError(): Promise<JsonlPage> {
  throw new ApiError(500, 'Failed to read JSONL line index for actions.jsonl.')
}
</script>

<template>
  <Story
    title="JSONL Table"
    group="artifacts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="action-log" title="Action Log (48 rows)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <JsonlTable :load="loadActionLog" />
      </div>
    </Variant>

    <Variant id="large-virtualized" title="Large Virtualized Table (2,000 rows)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <JsonlTable :load="loadLargeTable" />
      </div>
    </Variant>

    <Variant id="empty" title="Empty Table">
      <div :class="['w-[820px] max-w-full card p-3']">
        <JsonlTable :load="loadEmpty" />
      </div>
    </Variant>

    <Variant id="error" title="Error State">
      <div :class="['w-[820px] max-w-full card p-3']">
        <JsonlTable :load="loadError" />
      </div>
    </Variant>
  </Story>
</template>
