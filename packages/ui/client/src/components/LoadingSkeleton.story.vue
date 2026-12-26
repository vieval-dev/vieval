<script setup lang="ts">
import LoadingSkeleton from './LoadingSkeleton.vue'
</script>

<template>
  <Story title="Loading Skeleton" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="rows" title="rows (Default List)">
      <div :class="['w-[760px] max-w-full p-2']">
        <LoadingSkeleton variant="rows" :count="5" />
      </div>
    </Variant>

    <Variant id="cards" title="cards (Home Project Cards)">
      <div :class="['w-[760px] max-w-full p-2']">
        <LoadingSkeleton variant="cards" :count="4" />
      </div>
    </Variant>

    <Variant id="case" title="case (Case Detail View)">
      <div :class="['w-[760px] max-w-full p-2']">
        <LoadingSkeleton variant="case" />
      </div>
    </Variant>

    <Variant id="lines" title="lines (Console / Log Lines)">
      <div :class="['w-[760px] max-w-full card']">
        <LoadingSkeleton variant="lines" :count="10" />
      </div>
    </Variant>

    <Variant id="matrix" title="matrix (Eval Matrix Cells)">
      <div :class="['w-[760px] max-w-full p-2']">
        <LoadingSkeleton variant="matrix" :count="4" />
      </div>
    </Variant>

    <Variant id="media" title="media (Large Image / Video Preview)">
      <div :class="['w-[640px] max-w-full p-2']">
        <LoadingSkeleton variant="media" />
      </div>
    </Variant>

    <Variant id="nav" title="nav (Sidebar Navigation Tree)">
      <div :class="['w-72 card py-3 px-2']">
        <LoadingSkeleton variant="nav" :count="4" />
      </div>
    </Variant>

    <Variant id="panel" title="panel (Stats + Chart Card)">
      <div :class="['w-[760px] max-w-full p-2']">
        <LoadingSkeleton variant="panel" />
      </div>
    </Variant>

    <Variant id="run" title="run (Run Page Overview)">
      <div :class="['w-[760px] max-w-full p-2']">
        <LoadingSkeleton variant="run" :count="6" />
      </div>
    </Variant>

    <Variant id="task" title="task (Task Summary + Cases)">
      <div :class="['w-[760px] max-w-full p-2']">
        <LoadingSkeleton variant="task" :count="6" />
      </div>
    </Variant>
  </Story>
</template>
