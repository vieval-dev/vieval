<script setup lang="ts">
import { ref } from 'vue'

import ComparisonPreview from './ComparisonPreview.vue'

import { STORY_CROSS_WORKSPACE_GROUP } from '../../../stories/fixtures'

const limit = ref(2)
</script>

<template>
  <Story title="Comparison Preview" group="matrix" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
      <HstSlider v-model="limit" :min="1" :max="4" :step="1" title="Row limit (Limited variant)" />
    </template>

    <Variant id="full" title="Full Cross-Workspace Leaderboard">
      <div :class="['w-[680px] max-w-full']">
        <ComparisonPreview :group="STORY_CROSS_WORKSPACE_GROUP" />
      </div>
    </Variant>

    <Variant id="limited" title="Limited Rows With Overflow Link">
      <div :class="['w-[680px] max-w-full']">
        <ComparisonPreview :group="STORY_CROSS_WORKSPACE_GROUP" :limit="limit" />
      </div>
    </Variant>

    <Variant id="narrow" title="Compact Width">
      <div :class="['w-[380px] max-w-full']">
        <ComparisonPreview :group="STORY_CROSS_WORKSPACE_GROUP" />
      </div>
    </Variant>
  </Story>
</template>
