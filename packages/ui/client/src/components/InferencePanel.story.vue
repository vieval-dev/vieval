<script setup lang="ts">
import type { CaseDetail } from '../../../src/shared/contract'

import { shallowRef } from 'vue'

import InferencePanel from './InferencePanel.vue'

import { STORY_INFERENCE_EVENTS } from '../../../stories/fixtures'

interface LegacyInferenceData {
  durationMs?: number
  finishReason?: string
  graderId?: string
  model?: string
  provider?: string
  requestId?: string
  toolCalls?: { arguments?: string, name: string }[]
  usage?: { inputTokens?: number, outputTokens?: number, totalTokens?: number }
}

function parseToolArgs(raw: string | undefined): unknown {
  if (raw == null)
    return {}
  try {
    return JSON.parse(raw)
  }
  catch {
    return raw
  }
}

// NOTICE:
// `STORY_INFERENCE_EVENTS` in `stories/fixtures/runs.ts` uses `inference.request` / `inference.response`
// and flat `provider`/`usage`/`graderId` fields, while `groupInferenceCalls` reads `inference.requested` /
// `inference.responded` with `provider: { id, model }` and `metering.dimensions`.
// Adapting those entries here preserves the shared fixture numbers without mutating the shared fixture file.
// Removal condition: once `STORY_INFERENCE_EVENTS` is updated to emit `inference.requested` / `inference.responded`.
const normalizedEvents: CaseDetail['inference'] = STORY_INFERENCE_EVENTS.map((entry) => {
  if (entry.event === 'inference.requested' || entry.event === 'inference.responded' || entry.event === 'inference.failed')
    return entry

  const data = entry.data as LegacyInferenceData
  const provider = {
    id: data.graderId ?? data.provider ?? 'openai',
    model: data.model ?? 'gpt-5.5',
  }

  if (entry.event === 'inference.request') {
    return {
      ...entry,
      data: {
        data: data.graderId ? { requestId: data.requestId, role: data.graderId } : { requestId: data.requestId },
        modality: 'chat',
        provider,
      },
      event: 'inference.requested',
    }
  }

  const dimensions: Record<string, number> = {}
  if (data.usage?.inputTokens != null)
    dimensions.input_tokens = data.usage.inputTokens
  if (data.usage?.outputTokens != null)
    dimensions.output_tokens = data.usage.outputTokens
  if (data.usage?.totalTokens != null)
    dimensions.total_tokens = data.usage.totalTokens

  const toolCalls = (data.toolCalls ?? []).map((call, index) => ({
    args: parseToolArgs(call.arguments),
    id: `${data.requestId ?? entry.seq}_call_${index}`,
    name: call.name,
  }))

  return {
    ...entry,
    data: {
      finishReason: data.finishReason,
      metering: {
        dimensions,
        latency_ms: data.durationMs,
      },
      metrics: {},
      modality: 'chat',
      provider,
      toolCalls,
    },
    event: 'inference.responded',
  }
})

const activeGrader = shallowRef<string | undefined>('judge:gpt-5.5')
</script>

<template>
  <Story
    title="Inference Panel"
    group="execution"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="full-multi-call" title="Full multi-call + judge inference">
      <div :class="['w-[820px] max-w-full']">
        <InferencePanel :events="normalizedEvents" />
      </div>
    </Variant>

    <Variant id="filtered-by-grader" title="Filtered by grader (interactive clear)">
      <div :class="['w-[820px] max-w-full flex flex-col gap-3']">
        <div :class="['flex items-center justify-between gap-2 text-xs muted']">
          <span>
            Active grader filter:
            <code :class="['mono text-neutral-700 dark:text-neutral-300']">{{ activeGrader ?? 'none (all calls)' }}</code>
          </span>
          <button
            v-if="activeGrader == null"
            type="button"
            :class="['btn text-xs py-0.5!']"
            @click="activeGrader = 'judge:gpt-5.5'"
          >
            Re-apply judge:gpt-5.5
          </button>
        </div>
        <InferencePanel
          :events="normalizedEvents"
          :grader="activeGrader"
          @clear-grader="activeGrader = undefined"
        />
      </div>
    </Variant>

    <Variant id="empty" title="Empty state">
      <div :class="['w-[820px] max-w-full']">
        <InferencePanel :events="[]" />
      </div>
    </Variant>
  </Story>
</template>
