<script setup lang="ts">
import ThemeColorsHueControl from './ThemeColorsHueControl.vue'

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
const opacities = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

const stateTokens = [
  { badge: 'state-passed', label: 'Passed', mark: '--mark-passed', shortcut: 'state-passed' },
  { badge: 'state-failed', label: 'Failed', mark: '--mark-failed', shortcut: 'state-failed' },
  { badge: 'state-interrupted', label: 'Errored / Interrupted', mark: '--mark-errored', shortcut: 'state-interrupted' },
  { badge: 'state-running', label: 'Running', mark: '--mark-running', shortcut: 'state-running' },
  { badge: 'state-neutral', label: 'Skipped / Neutral', mark: '--mark-skipped', shortcut: 'state-neutral' },
]

const sequentialSteps = ['--seq-1', '--seq-2', '--seq-3', '--seq-4', '--seq-5']
const seriesTokens = ['--series-1', '--series-1-opposite', '--series-2', '--series-3', '--series-4', '--series-5', '--series-6', '--series-7', '--series-8']
</script>

<template>
  <Story
    group="design-system"
    title="Colors"
    :layout="{ type: 'single' }"
    responsive-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="chromatic-shades" title="Chromatic Primary Shades">
      <div
        :class="[
          'transparency-grid',
          'grid grid-cols-12 grid-rows-12 items-center justify-center',
        ]"
      >
        <template v-for="(shade, c) in shades" :key="`primary-${shade}`">
          <div
            :class="['self-end p-3 text-center mono text-xs']"
            :style="{ gridArea: `1 / ${c + 2} / span 1 / span 1` }"
          >
            {{ shade }}
          </div>
        </template>

        <template v-for="(opacity, r) in opacities" :key="`primary-${opacity}`">
          <div :class="['p-3 text-right mono text-xs']" :style="{ gridArea: `${r + 2} / 1 / span 1 / span 1` }">
            /{{ opacity }}
          </div>

          <div
            v-for="(shade, c) in shades"
            :key="`primary-${shade}/${opacity}`"
            :class="[
              'h-16 flex items-center justify-center cursor-crosshair p-2',
              '[&_.color-label]:hover:op-100',
              `bg-primary-${shade}/${opacity}`,
            ]"
            :style="{ gridArea: `${r + 2} / ${c + 2} / span 1 / span 1` }"
          >
            <div
              :class="[
                'color-label rounded-md bg-white/80 dark:bg-neutral-900/80 op-0',
                'px-1.5 py-0.5 text-xs text-primary-700 dark:text-primary-300 mono',
                'transition-opacity duration-100',
              ]"
            >
              {{ shade }}/{{ opacity }}
            </div>
          </div>
        </template>
      </div>
    </Variant>

    <Variant id="semantic-tokens" title="Semantic State & Chart Tokens">
      <div :class="['flex flex-col gap-6 p-4 max-w-3xl']">
        <section :class="['flex flex-col gap-2']">
          <h3 :class="['text-sm font-semibold']">
            State Marks &amp; Badges (toggle Colorblind-safe in Controls)
          </h3>
          <div :class="['grid grid-cols-2 sm:grid-cols-3 gap-3']">
            <div
              v-for="item in stateTokens"
              :key="item.label"
              :class="['card p-3 flex flex-col gap-2']"
            >
              <div :class="['h-8 rounded-md']" :style="{ backgroundColor: `var(${item.mark})` }" />
              <div :class="['flex items-center justify-between gap-2']">
                <span :class="['badge', item.badge]">{{ item.label }}</span>
                <code :class="['mono text-xs muted']">{{ item.mark }}</code>
              </div>
            </div>
          </div>
        </section>

        <section :class="['flex flex-col gap-2']">
          <h3 :class="['text-sm font-semibold']">
            Sequential Metric Ramp (follows theme hue)
          </h3>
          <div :class="['grid grid-cols-5 gap-2']">
            <div v-for="token in sequentialSteps" :key="token" :class="['flex flex-col gap-1']">
              <div :class="['h-10 rounded-md border border-neutral-200/50 dark:border-neutral-800/50']" :style="{ backgroundColor: `var(${token})` }" />
              <code :class="['mono text-xs muted text-center']">{{ token }}</code>
            </div>
          </div>
        </section>

        <section :class="['flex flex-col gap-2']">
          <h3 :class="['text-sm font-semibold']">
            Categorical Series Palette
          </h3>
          <div :class="['grid grid-cols-3 sm:grid-cols-5 gap-2']">
            <div v-for="token in seriesTokens" :key="token" :class="['flex flex-col gap-1']">
              <div :class="['h-10 rounded-md']" :style="{ backgroundColor: `var(${token})` }" />
              <code :class="['mono text-xs muted text-center']">{{ token }}</code>
            </div>
          </div>
        </section>
      </div>
    </Variant>
  </Story>
</template>

<style>
.transparency-grid::before {
  content: '';
  grid-area: 2 / 2 / span 11 / span 11;
  width: 100%;
  height: 100%;
  background-image: linear-gradient(45deg, oklch(90% 0 0) 25%, transparent 25%),
    linear-gradient(-45deg, oklch(90% 0 0) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, oklch(90% 0 0) 75%),
    linear-gradient(-45deg, transparent 75%, oklch(90% 0 0) 75%);
  background-size: 20px 20px;
  background-position:
    0 0,
    0 10px,
    10px -10px,
    -10px 0px;
  background-color: oklch(100% 0 0);
}

.dark .transparency-grid::before {
  background-image: linear-gradient(45deg, oklch(40% 0 0) 25%, transparent 25%),
    linear-gradient(-45deg, oklch(40% 0 0) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, oklch(40% 0 0) 75%),
    linear-gradient(-45deg, transparent 75%, oklch(40% 0 0) 75%);
  background-color: oklch(25% 0 0);
}
</style>
