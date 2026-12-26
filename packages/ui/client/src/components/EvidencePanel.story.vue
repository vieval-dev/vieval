<script setup lang="ts">
import type { EvidenceLink } from '../../../src/shared/contract'
import type { CaseRef } from '../api'

import EvidencePanel from './EvidencePanel.vue'

import { STORY_EVIDENCE_LINKS, STORY_TASK_ID_SECONDARY } from '../../../stories/fixtures'

const runKey = 'run-ended-a8f3'
const caseRef: CaseRef = {
  caseId: '8:calc-sum-revenue',
  taskId: STORY_TASK_ID_SECONDARY,
}

// `EvidencePanel` selects `links.at(-1)` initially; place the OSWorld episode link last so the
// rich tabs open immediately while keeping the blocked link selectable from the header switcher.
const osworldAndBlockedLinks: EvidenceLink[] = [
  STORY_EVIDENCE_LINKS[1]!,
  STORY_EVIDENCE_LINKS[0]!,
]

const blockedOnlyLinks: EvidenceLink[] = [
  STORY_EVIDENCE_LINKS[1]!,
]
</script>

<template>
  <Story
    title="Evidence Panel"
    group="artifacts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="osworld-and-blocked" title="OSWorld Evidence & Blocked Switcher">
      <div :class="['w-[820px] max-w-full']">
        <EvidencePanel
          :case-ref="caseRef"
          :links="osworldAndBlockedLinks"
          :run-key="runKey"
        />
      </div>
    </Variant>

    <Variant id="blocked" title="Blocked Evidence Link">
      <div :class="['w-[820px] max-w-full']">
        <EvidencePanel
          :case-ref="caseRef"
          :links="blockedOnlyLinks"
          :run-key="runKey"
        />
      </div>
    </Variant>

    <Variant id="empty" title="Empty Evidence">
      <div :class="['w-[820px] max-w-full']">
        <EvidencePanel
          :case-ref="caseRef"
          :links="[]"
          :run-key="runKey"
        />
      </div>
    </Variant>
  </Story>
</template>
