import type { SupportedLocale } from '../client/src/i18n'
import type { ColorVision } from '../client/src/theme'

import { i18n, SUPPORTED_LOCALES } from '../client/src/i18n'
import { DEFAULT_HUE, HUE_VARIABLE, normalizeColorVision, normalizeHue } from '../client/src/theme'

/** Preview theme preferences synchronized between Histoire's Controls panel and every story iframe. */
export interface StoryThemeState {
  colorVision: ColorVision
  hue: number
  locale: SupportedLocale
}

const CHANNEL_NAME = 'vieval-histoire-theme'
const STORAGE_KEY = 'vieval-histoire:preview-theme'

export function applyStoryTheme(state: StoryThemeState): void {
  i18n.global.locale.value = state.locale
  if (typeof document === 'undefined')
    return
  const root = document.documentElement
  root.style.setProperty(HUE_VARIABLE, String(normalizeHue(state.hue)))
  if (state.colorVision === 'safe')
    root.dataset.colorVision = 'safe'
  else
    delete root.dataset.colorVision
  root.lang = state.locale
}

export function defaultStoryTheme(): StoryThemeState {
  return {
    colorVision: 'default',
    hue: DEFAULT_HUE,
    locale: 'en',
  }
}

export function publishStoryTheme(state: StoryThemeState): void {
  const normalized: StoryThemeState = {
    colorVision: normalizeColorVision(state.colorVision),
    hue: normalizeHue(state.hue),
    locale: isSupportedLocale(state.locale) ? state.locale : 'en',
  }
  applyStoryTheme(normalized)
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(normalized))
  }
  catch {
    // Ignore storage failures in sandboxed browsers.
  }
  if (typeof BroadcastChannel !== 'undefined') {
    const channel = new BroadcastChannel(CHANNEL_NAME)
    channel.postMessage(normalized)
    channel.close()
  }
}

export function readStoryTheme(): StoryThemeState {
  const fallback = defaultStoryTheme()
  if (typeof sessionStorage === 'undefined')
    return fallback
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw)
      return fallback
    const parsed = JSON.parse(raw) as Partial<StoryThemeState>
    return {
      colorVision: normalizeColorVision(parsed.colorVision),
      hue: normalizeHue(parsed.hue),
      locale: isSupportedLocale(parsed.locale) ? parsed.locale : fallback.locale,
    }
  }
  catch {
    return fallback
  }
}

/**
 * Applies the current Histoire preview theme and subscribes to live updates from `ThemeColorsHueControl`
 * across isolated Histoire iframes.
 */
export function subscribeStoryTheme(onUpdate?: (state: StoryThemeState) => void): () => void {
  const initial = readStoryTheme()
  applyStoryTheme(initial)
  onUpdate?.(initial)
  if (typeof BroadcastChannel === 'undefined')
    return () => {}
  const channel = new BroadcastChannel(CHANNEL_NAME)
  channel.addEventListener('message', (event: MessageEvent<Partial<StoryThemeState>>) => {
    const next: StoryThemeState = {
      colorVision: normalizeColorVision(event.data?.colorVision),
      hue: normalizeHue(event.data?.hue),
      locale: isSupportedLocale(event.data?.locale) ? event.data.locale : 'en',
    }
    applyStoryTheme(next)
    onUpdate?.(next)
  })
  return () => channel.close()
}

function isSupportedLocale(value: unknown): value is SupportedLocale {
  return typeof value === 'string' && Object.hasOwn(SUPPORTED_LOCALES, value)
}
