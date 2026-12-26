<script setup lang="ts">
import ArtifactsPanel from './ArtifactsPanel.vue'

import { STORY_ARTIFACTS } from '../../../stories/fixtures'

const runKey = 'run-ended-a8f3'
</script>

<template>
  <Story
    title="Artifacts Panel"
    group="artifacts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="with-sequence" title="Artifacts with Image Sequence">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactsPanel
          :artifacts="STORY_ARTIFACTS"
          :run-key="runKey"
        />
      </div>
    </Variant>

    <Variant id="empty" title="Empty Artifacts">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactsPanel
          :artifacts="[]"
          :run-key="runKey"
        />
      </div>
    </Variant>
  </Story>
</template>
