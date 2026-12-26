<script setup lang="ts">
import type { FileLocation } from '../api'

import LazyImage from './LazyImage.vue'

const runKey = 'run-ended-a8f3'

const pngLocation: FileLocation = {
  path: 'calc/final-screen.png',
  runKey,
}

const svgLocation: FileLocation = {
  path: 'screenshots/step-01.svg',
  runKey,
}

const noPreviewLocation: FileLocation = {
  path: 'calc/no-preview.png',
  runKey,
}
</script>

<template>
  <Story
    title="Lazy Image"
    group="artifacts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="png-thumbhash" title="PNG with ThumbHash Preview">
      <div :class="['w-[820px] max-w-full card p-4 flex justify-center bg-neutral-100 dark:bg-neutral-950']">
        <LazyImage
          :location="pngLocation"
          alt="Final spreadsheet screenshot"
          loading="eager"
          :img-class="['max-h-72 max-w-full object-contain rounded']"
        />
      </div>
    </Variant>

    <Variant id="svg-desktop-screenshot" title="SVG Desktop Screenshot">
      <div :class="['w-[820px] max-w-full card p-4 flex justify-center bg-neutral-100 dark:bg-neutral-950']">
        <LazyImage
          :location="svgLocation"
          alt="OSWorld desktop step 1 screenshot"
          loading="eager"
          :img-class="['max-h-96 max-w-full object-contain rounded']"
        />
      </div>
    </Variant>

    <Variant id="no-preview-fallback" title="No Preview Fallback">
      <div :class="['w-[820px] max-w-full card p-4 flex justify-center bg-neutral-100 dark:bg-neutral-950']">
        <LazyImage
          :location="noPreviewLocation"
          alt="Image without ThumbHash preview"
          loading="eager"
          :img-class="['max-h-72 max-w-full object-contain rounded']"
        />
      </div>
    </Variant>
  </Story>
</template>
