<script setup lang="ts">
import { shallowRef } from 'vue'

import IconButton from './IconButton.vue'
import IdLabel from './IdLabel.vue'

import { STORY_RUN_LIST } from '../../../stories/fixtures'

const primaryRun = STORY_RUN_LIST[1]!
const liveRun = STORY_RUN_LIST[0]!
const cardClicks = shallowRef(0)
const actionClicks = shallowRef(0)
</script>

<template>
  <Story title="ID Label" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="plain" title="Plain Labels (Hover for Full ID Tooltip)">
      <div :class="['p-4 w-[480px] max-w-full flex flex-col gap-3 text-sm']">
        <div :class="['flex items-center justify-between gap-4']">
          <span :class="['text-xs muted shrink-0']">Experiment</span>
          <IdLabel :id="primaryRun.experimentId" label="model=gpt-5.5 · repeat=1..3" />
        </div>
        <div :class="['flex items-center justify-between gap-4']">
          <span :class="['text-xs muted shrink-0']">Attempt</span>
          <IdLabel :id="primaryRun.attemptId" label="Dec 26, 14:00" />
        </div>
        <div :class="['flex items-center justify-between gap-4']">
          <span :class="['text-xs muted shrink-0']">Run</span>
          <IdLabel :id="primaryRun.runId" label="osworld · ended" />
        </div>
      </div>
    </Variant>

    <Variant id="linked" title="Linked & Truncated Labels">
      <div :class="['p-4 flex flex-col gap-3 text-sm']">
        <div :class="['flex items-center gap-2']">
          <span :class="['text-xs muted']">Full width:</span>
          <IdLabel
            :id="primaryRun.experimentId"
            href="#scope/main-eval/osworld/matrix-run-model-gpt-5.5-repeat-1--repeat-3"
            label="matrix-run · model=gpt-5.5 · repeat=1..3"
          />
        </div>
        <div :class="['w-56 card p-2.5 flex items-center gap-2']">
          <span class="i-mingcute-flask-line muted shrink-0" aria-hidden="true" />
          <IdLabel
            :id="primaryRun.experimentId"
            href="#scope/main-eval/osworld/matrix-run-model-gpt-5.5-repeat-1--repeat-3"
            label="Very long experiment name that truncates cleanly inside narrow rows"
          />
        </div>
      </div>
    </Variant>

    <Variant id="stretched-card" title="Stretched Link Inside a Card">
      <div :class="['p-4 w-[440px] max-w-full flex flex-col gap-3']">
        <div
          :class="['card relative p-4 flex flex-col gap-2 transition-colors hover:border-primary-500/50']"
          @click.prevent="cardClicks += 1"
        >
          <div :class="['flex items-center justify-between gap-2']">
            <div :class="['flex items-center gap-2 min-w-0 font-semibold text-sm']">
              <span class="i-mingcute-play-circle-line text-primary-600 shrink-0 dark:text-primary-400" aria-hidden="true" />
              <IdLabel
                :id="liveRun.runId"
                href="#run/run-live-7f3a"
                label="osworld · gpt-5.5 (live)"
                stretch
              />
            </div>
            <IconButton
              icon="i-mingcute-copy-2-line"
              label="Copy run ID (independent action)"
              :class="['relative z-1']"
              @click.stop="actionClicks += 1"
            />
          </div>
          <p :class="['text-xs muted']">
            Clicking anywhere on this card activates the stretched link, while the icon button stays interactive via <code :class="['mono']">relative z-1</code>.
          </p>
        </div>

        <div :class="['flex items-center gap-2 text-xs mono muted']">
          <span>card clicks: {{ cardClicks }}</span>
          <span>·</span>
          <span>icon action clicks: {{ actionClicks }}</span>
        </div>
      </div>
    </Variant>
  </Story>
</template>
