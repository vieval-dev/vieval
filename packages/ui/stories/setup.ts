import { defineSetupVue3 } from '@histoire/plugin-vue'
import { PiniaColada } from '@pinia/colada'
import { createHead } from '@unhead/vue/client'
import { useMutationObserver } from '@vueuse/core'
import { onDarkChange } from 'histoire/client'
import { createPinia } from 'pinia'

import StoryWrapper from './components/StoryWrapper.vue'
import ThemeColorsHueControl from './components/ThemeColorsHueControl.vue'

import { i18n } from '../client/src/i18n'
import { queryDefaults } from '../client/src/queryDefaults'
import { subscribeStoryTheme } from './themeSync'

import '@fontsource-variable/noto-sans'
import '@fontsource-variable/quicksand'
import '@fontsource/maple-mono/400.css'
import '@fontsource/maple-mono/700.css'
import '../client/src/assets/fonts/resource-han-rounded-sc/index.css'
import '@unocss/reset/tailwind.css'
import 'virtual:uno.css'
import '../client/src/styles.css'

if (typeof document !== 'undefined') {
  const root = document.documentElement
  let dark = false

  subscribeStoryTheme()

  // Keep the preview theme local to Histoire so toggling dark mode does not overwrite
  // the viewer's saved `localStorage` color scheme on a shared origin.
  function syncHistoireDark() {
    root.classList.toggle('dark', dark)
  }

  onDarkChange((value) => {
    dark = value
    syncHistoireDark()
  })
  useMutationObserver(root, syncHistoireDark, { attributeFilter: ['class'] })
}

export const setupVue3 = defineSetupVue3(({ addWrapper, app }) => {
  app.use(createPinia())
  app.use(PiniaColada, { queryOptions: queryDefaults })
  if (typeof document !== 'undefined')
    app.use(createHead())
  app.use(i18n)

  app.component('ThemeColorsHueControl', ThemeColorsHueControl)
  addWrapper(StoryWrapper)
})
