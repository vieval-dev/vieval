<script setup lang="ts">
import type { SupportedLocale } from '../../client/src/i18n'

import { onMounted, onUnmounted, ref, watch } from 'vue'

import { SUPPORTED_LOCALES } from '../../client/src/i18n'
import { DEFAULT_HUE } from '../../client/src/theme'
import { publishStoryTheme, readStoryTheme, subscribeStoryTheme } from '../themeSync'

const initial = readStoryTheme()
const themeColorsHue = ref(initial.hue)
const colorblindSafe = ref(initial.colorVision === 'safe')
const locale = ref<SupportedLocale>(initial.locale)
let syncingFromRemote = false
let unsubscribe: (() => void) | undefined

const localeEntries = Object.entries(SUPPORTED_LOCALES) as [SupportedLocale, string][]

function resetToDefault() {
  themeColorsHue.value = DEFAULT_HUE
  colorblindSafe.value = false
}

onMounted(() => {
  unsubscribe = subscribeStoryTheme((state) => {
    syncingFromRemote = true
    themeColorsHue.value = state.hue
    colorblindSafe.value = state.colorVision === 'safe'
    locale.value = state.locale
    syncingFromRemote = false
  })
})

onUnmounted(() => {
  unsubscribe?.()
})

watch([themeColorsHue, colorblindSafe, locale], () => {
  if (syncingFromRemote)
    return
  publishStoryTheme({
    colorVision: colorblindSafe.value ? 'safe' : 'default',
    hue: themeColorsHue.value,
    locale: locale.value,
  })
})
</script>

<template>
  <div :class="['flex flex-col gap-3 p-2']">
    <div :class="['flex flex-col gap-1.5']">
      <div :class="['flex items-center justify-between text-xs muted']">
        <span>Theme Hue</span>
        <span :class="['mono']">{{ Math.round(themeColorsHue) }}°</span>
      </div>
      <input
        v-model.number="themeColorsHue"
        type="range"
        min="0"
        max="360"
        step="1"
        class="chromatic-hue-slider"
      >
      <button
        type="button"
        :class="[
          'px-2 py-1 rounded-md text-xs',
          'bg-neutral-200 text-neutral-700 transition-colors',
          'dark:bg-neutral-800 dark:text-neutral-300',
          'hover:bg-neutral-300 dark:hover:bg-neutral-700',
        ]"
        @click="resetToDefault"
      >
        Reset to Default ({{ DEFAULT_HUE }}°)
      </button>
    </div>

    <label :class="['flex items-center justify-between gap-2 text-xs cursor-pointer select-none']">
      <span>Colorblind-safe states</span>
      <input v-model="colorblindSafe" type="checkbox">
    </label>

    <div :class="['flex items-center justify-between gap-2 text-xs']">
      <span>Locale</span>
      <div :class="['flex items-center gap-1']">
        <button
          v-for="[code, label] in localeEntries"
          :key="code"
          type="button"
          :class="[
            'px-2 py-0.5 rounded text-xs transition-colors',
            locale === code
              ? 'bg-primary-500/20 text-primary-700 dark:text-primary-200 font-medium'
              : 'bg-neutral-200/70 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300/70 dark:hover:bg-neutral-700',
          ]"
          @click="locale = code"
        >
          {{ label }}
        </button>
      </div>
    </div>
  </div>
</template>

<style>
.chromatic-hue-slider {
  outline: none;
  border-radius: 0.5rem;
  appearance: none;
  height: 2rem;
  width: 100%;
  background: linear-gradient(
    to right,
    oklch(74% 0.16 0),
    oklch(74% 0.16 60),
    oklch(74% 0.16 120),
    oklch(74% 0.16 180),
    oklch(74% 0.16 240),
    oklch(74% 0.16 300),
    oklch(74% 0.16 360)
  );
}

.chromatic-hue-slider::-webkit-slider-thumb {
  width: 0.375rem;
  height: 2.25rem;
  appearance: none;
  border-radius: 0.375rem;
  background: #525252;
  cursor: pointer;
  border: 2px solid #fff;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.25);
}

.chromatic-hue-slider::-moz-range-thumb {
  width: 0.375rem;
  height: 2.25rem;
  appearance: none;
  border-radius: 0.375rem;
  background: #525252;
  cursor: pointer;
  border: 2px solid #fff;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.25);
}
</style>
