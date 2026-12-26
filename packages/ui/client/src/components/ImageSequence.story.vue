<script setup lang="ts">
import type { Frame } from './ImageSequence.vue'

import { shallowRef } from 'vue'

import ImageSequence from './ImageSequence.vue'

import { SAMPLE_SCREENSHOT_FRAMES } from '../../../stories/fixtures'

const runKey = 'run-ended-a8f3'
const initialFrame = shallowRef(0)

const frames: Frame[] = SAMPLE_SCREENSHOT_FRAMES.map((frame, index) => ({
  caption: `${frame.purpose} — ${frame.caption}`,
  label: frame.path,
  location: { path: frame.path, runKey },
  time: new Date(Date.parse('2026-12-26T16:14:00.000Z') + index * 3_500).toISOString(),
}))
</script>

<template>
  <Story
    title="Image Sequence"
    group="artifacts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
      <HstSlider
        v-model="initialFrame"
        title="Initial frame"
        :min="0"
        :max="frames.length - 1"
        :step="1"
      />
    </template>

    <Variant id="desktop-sequence" title="4-Step Desktop Sequence">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ImageSequence
          :frames="frames"
          :initial="initialFrame"
        />
      </div>
    </Variant>

    <Variant id="initial-step-3" title="Initial Frame (Step 3)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ImageSequence
          :frames="frames"
          :initial="2"
        />
      </div>
    </Variant>
  </Story>
</template>
