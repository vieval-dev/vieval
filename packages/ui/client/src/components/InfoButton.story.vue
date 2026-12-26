<script setup lang="ts">
import InfoButton from './InfoButton.vue'

import { STORY_RUN_LIST, STORY_SCORE_DEFINITIONS } from '../../../stories/fixtures'
import { localize } from '../localize'

const sampleRun = STORY_RUN_LIST[1]!
const exactDef = STORY_SCORE_DEFINITIONS[0]!
const judgeDef = STORY_SCORE_DEFINITIONS[1]!
</script>

<template>
  <Story title="Info Button" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="section-title" title="Inline Beside Section Title">
      <div :class="['p-4 min-h-72 w-[540px] max-w-full']">
        <div :class="['card']">
          <div :class="['card-title']">
            <span>Run Details</span>
            <InfoButton label="Run identifiers & paths">
              <div :class="['flex flex-col gap-2']">
                <div :class="['font-semibold text-neutral-900 dark:text-neutral-100']">
                  Run Identifiers
                </div>
                <dl :class="['grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5']">
                  <dt :class="['muted']">
                    Workspace
                  </dt>
                  <dd :class="['mono break-all']">
                    {{ sampleRun.workspaceId }}
                  </dd>
                  <dt :class="['muted']">
                    Experiment
                  </dt>
                  <dd :class="['mono break-all']">
                    {{ sampleRun.experimentId }}
                  </dd>
                  <dt :class="['muted']">
                    Attempt
                  </dt>
                  <dd :class="['mono break-all']">
                    {{ sampleRun.attemptId }}
                  </dd>
                  <dt :class="['muted']">
                    Run ID
                  </dt>
                  <dd :class="['mono break-all']">
                    {{ sampleRun.runId }}
                  </dd>
                  <dt :class="['muted']">
                    Report path
                  </dt>
                  <dd :class="['mono break-all']">
                    {{ sampleRun.reportPath }}
                  </dd>
                </dl>
              </div>
            </InfoButton>
          </div>
          <div :class="['p-3 text-sm muted']">
            Click the <code :class="['mono']">ⓘ</code> button next to the section heading to inspect full run metadata without crowding the layout.
          </div>
        </div>
      </div>
    </Variant>

    <Variant id="metric-explanation" title="Scoring Methodology Popover">
      <div :class="['p-4 min-h-72 w-[540px] max-w-full']">
        <div :class="['card p-4 flex flex-col gap-3']">
          <div :class="['flex items-center gap-1.5']">
            <h3 :class="['text-sm font-semibold']">
              Headline &amp; Secondary Scores
            </h3>
            <InfoButton label="How scores are computed">
              <div :class="['flex flex-col gap-3 leading-relaxed']">
                <div>
                  <div :class="['font-semibold text-neutral-900 dark:text-neutral-100 mb-0.5']">
                    {{ localize(exactDef.label) ?? exactDef.name }} (primary)
                  </div>
                  <p :class="['muted']">
                    {{ localize(exactDef.description) }}
                  </p>
                  <div :class="['mono text-[11px] muted mt-1']">
                    grader={{ exactDef.grader?.id }} · v{{ exactDef.grader?.version }}
                  </div>
                </div>
                <div :class="['border-t border-neutral-200/50 dark:border-neutral-800/50 pt-2.5']">
                  <div :class="['font-semibold text-neutral-900 dark:text-neutral-100 mb-0.5']">
                    {{ localize(judgeDef.label) ?? judgeDef.name }}
                  </div>
                  <p :class="['muted']">
                    {{ localize(judgeDef.description) }}
                  </p>
                  <div :class="['mono text-[11px] muted mt-1']">
                    grader={{ judgeDef.grader?.id }} · model={{ judgeDef.grader?.model }}
                  </div>
                </div>
              </div>
            </InfoButton>
          </div>

          <div :class="['flex items-baseline gap-4']">
            <div>
              <div :class="['text-xs muted']">
                Exact
              </div>
              <div :class="['text-2xl font-semibold mono']">
                79.4%
              </div>
            </div>
            <div>
              <div :class="['text-xs muted']">
                Judge Quality
              </div>
              <div :class="['text-lg font-medium mono muted']">
                85.4%
              </div>
            </div>
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>
