<script setup lang="ts">
import ObjectTreeNode from './ObjectTreeNode.vue'

import { STORY_NOW_ISO } from '../../../stories/fixtures'

const verifierObject = {
  grader: {
    id: 'verifier:exact',
    kind: 'programmatic',
    version: '2.1.0',
  },
  passed: true,
  rationale: 'Exported CSV checksum and summed Q4 total matched ground truth.',
  score: 1,
}

const toolCallsArray = [
  { arguments: '{"x":214,"y":128}', name: 'mouse_click' },
  { arguments: '{"text":"=SUM(B2:B14)"}', name: 'keyboard_type' },
  { arguments: '{"path":"/tmp/report.csv"}', name: 'export_csv' },
]

const sampleDate = new Date(STORY_NOW_ISO)
</script>

<template>
  <Story title="Object Tree Node" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="leaf-primitives" title="Leaf Primitives">
      <div :class="['card p-3 w-[560px] max-w-full font-mono text-xs leading-5']" role="tree">
        <ObjectTreeNode name="model" value="gpt-5.5" :depth="0" :expand-depth="1" />
        <ObjectTreeNode name="durationMs" :value="16700" :depth="0" :expand-depth="1" />
        <ObjectTreeNode name="passed" :value="true" :depth="0" :expand-depth="1" />
        <ObjectTreeNode name="timedOut" :value="false" :depth="0" :expand-depth="1" />
        <ObjectTreeNode name="error" :value="null" :depth="0" :expand-depth="1" />
        <ObjectTreeNode name="retryAfter" :value="undefined" :depth="0" :expand-depth="1" />
        <ObjectTreeNode name="endedAt" :value="sampleDate" :depth="0" :expand-depth="1" />
      </div>
    </Variant>

    <Variant id="nested-object" title="Nested Object Node">
      <div :class="['card p-3 w-[560px] max-w-full font-mono text-xs leading-5 flex flex-col gap-2']" role="tree">
        <ObjectTreeNode name="verifier" :value="verifierObject" :depth="0" :expand-depth="2" />
        <ObjectTreeNode name="unscored" :value="{}" :depth="0" :expand-depth="2" />
      </div>
    </Variant>

    <Variant id="array-node" title="Array Node (Expanded & Collapsed)">
      <div :class="['card p-3 w-[560px] max-w-full font-mono text-xs leading-5 flex flex-col gap-2']" role="tree">
        <ObjectTreeNode name="toolCalls" :value="toolCallsArray" :depth="0" :expand-depth="2" />
        <ObjectTreeNode name="collapsedToolCalls" :value="toolCallsArray" :depth="0" :expand-depth="0" />
      </div>
    </Variant>
  </Story>
</template>
