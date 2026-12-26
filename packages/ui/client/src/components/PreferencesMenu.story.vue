<script setup lang="ts">
import type { ProgressBarSegment } from './ProgressBar.vue'

import { useI18n } from 'vue-i18n'

import CountsBar from './CountsBar.vue'
import PreferencesMenu from './PreferencesMenu.vue'
import ProgressBar from './ProgressBar.vue'
import StateBadge from './StateBadge.vue'

import { STORY_COUNTS_RUNNING } from '../../../stories/fixtures'
import { useColorVision } from '../composables/useColorVision'
import { useLocale } from '../composables/useLocale'
import { useThemeHue } from '../composables/useThemeHue'

const { t } = useI18n()
const { hue } = useThemeHue()
const { colorVision } = useColorVision()
const { locale } = useLocale()

const previewStates = ['passed', 'failed', 'errored', 'timeout', 'running', 'skipped'] as const
const progressSegments: ProgressBarSegment[] = [
  { class: 'bg-primary-500 dark:bg-primary-400', percent: 68, title: '68% done' },
  { class: '[background-color:color-mix(in_oklab,var(--mark-running)_50%,transparent)]', percent: 16, title: '16% running' },
]
</script>

<template>
  <Story title="Preferences Menu" group="navigation" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="interactive-preview" title="Interactive Preferences & Live Preview">
      <div :class="['w-[560px] max-w-full min-h-96 p-4 flex flex-col gap-4']">
        <div :class="['flex items-center gap-3']">
          <PreferencesMenu />
          <div :class="['text-xs muted']">
            Open preferences to change <span :class="['font-medium text-neutral-700 dark:text-neutral-300']">language</span>, <span :class="['font-medium text-neutral-700 dark:text-neutral-300']">theme hue</span>, and <span :class="['font-medium text-neutral-700 dark:text-neutral-300']">colorblind-safe state colors</span>.
          </div>
        </div>

        <section :class="['card p-4 flex flex-col gap-4']">
          <div :class="['flex items-center justify-between gap-2 flex-wrap']">
            <h3 :class="['text-sm font-semibold']">
              {{ t('preferences.title') }} · {{ t('navigation.projects') }}
            </h3>
            <div :class="['flex items-center gap-2 mono text-xs muted']">
              <span>hue {{ Math.round(hue) }}°</span>
              <span>·</span>
              <span>{{ colorVision }}</span>
              <span>·</span>
              <span>{{ locale }}</span>
            </div>
          </div>

          <div :class="['flex flex-col gap-2']">
            <span :class="['text-xs muted']">{{ t('preferences.theme.palette') }}</span>
            <div :class="['flex items-center gap-2 flex-wrap']">
              <span :class="['px-2.5 py-1 rounded-md text-xs font-medium bg-primary-500 text-white']">Primary Accent</span>
              <span :class="['px-2.5 py-1 rounded-md text-xs font-medium bg-primary-500/15 text-primary-700 dark:text-primary-300']">Selected Surface</span>
              <span :class="['px-2.5 py-1 rounded-md text-xs border border-primary-500/40 text-primary-700 dark:text-primary-300']">Focus Outline</span>
            </div>
            <ProgressBar label="Theme accent progress" active :value="68" :segments="progressSegments" size="sm" />
          </div>

          <div :class="['flex flex-col gap-2']">
            <span :class="['text-xs muted']">{{ t('preferences.accessibility.colorblind') }}</span>
            <div :class="['flex items-center gap-1.5 flex-wrap']">
              <StateBadge v-for="state in previewStates" :key="state" :state="state" />
            </div>
            <CountsBar :counts="STORY_COUNTS_RUNNING" labels="tooltip" />
          </div>
        </section>
      </div>
    </Variant>
  </Story>
</template>
