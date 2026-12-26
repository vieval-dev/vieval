<script setup lang="ts">
import MatrixView from './MatrixView.vue'
</script>

<template>
  <Story title="Matrix View" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="interactive" title="Interactive Matrix (main-eval / osworld)">
      <div :class="['w-[920px] max-w-full p-2']">
        <MatrixView workspace="main-eval" project="osworld" />
      </div>
    </Variant>

    <Variant id="empty" title="Empty State">
      <div :class="['w-[860px] max-w-full p-2']">
        <MatrixView workspace="story-empty" project="osworld" />
      </div>
    </Variant>

    <Variant id="loading" title="Loading Skeleton">
      <div :class="['w-[860px] max-w-full p-2']">
        <MatrixView workspace="story-loading" project="osworld" />
      </div>
    </Variant>

    <Variant id="error" title="Error State">
      <div :class="['w-[860px] max-w-full p-2']">
        <MatrixView workspace="story-error" project="osworld" />
      </div>
    </Variant>
  </Story>
</template>
