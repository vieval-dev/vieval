<script setup lang="ts">
import { shallowRef } from 'vue'

import IconButton from './IconButton.vue'

const lastClicked = shallowRef('None')
const clickCount = shallowRef(0)
const pinned = shallowRef(true)
const wrapLines = shallowRef(false)

const downloadHref = `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify({ runKey: 'run-ended-a8f3', score: 0.794 }, null, 2))}`

function recordClick(name: string): void {
  lastClicked.value = name
  clickCount.value += 1
}
</script>

<template>
  <Story title="Icon Button" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="default" title="Default Action Buttons">
      <div :class="['p-4 flex flex-wrap items-center gap-2']">
        <IconButton icon="i-mingcute-refresh-2-line" label="Refresh run" @click="recordClick('Refresh run')" />
        <IconButton icon="i-mingcute-copy-2-line" label="Copy ID" @click="recordClick('Copy ID')" />
        <IconButton icon="i-mingcute-filter-line" label="Filter cases" @click="recordClick('Filter cases')" />
        <IconButton icon="i-mingcute-settings-3-line" label="Viewer preferences" @click="recordClick('Viewer preferences')" />
        <IconButton icon="i-mingcute-more-1-line" label="More actions" @click="recordClick('More actions')" />
        <span :class="['badge state-neutral ml-2']">
          Last click: {{ lastClicked }} ({{ clickCount }})
        </span>
      </div>
    </Variant>

    <Variant id="disabled" title="Disabled State">
      <div :class="['p-4 flex items-center gap-2']">
        <IconButton icon="i-mingcute-left-line" label="Previous frame" disabled />
        <IconButton icon="i-mingcute-play-line" label="Play timeline" @click="recordClick('Play timeline')" />
        <IconButton icon="i-mingcute-right-line" label="Next frame" disabled />
      </div>
    </Variant>

    <Variant id="link-and-download" title="Link, New Tab & Download">
      <div :class="['p-4 flex items-center gap-3']">
        <div :class="['flex items-center gap-1.5 text-xs muted']">
          <IconButton href="#run/run-ended-a8f3" icon="i-mingcute-link-2-line" label="Open run route" />
          <span>Hash link</span>
        </div>
        <div :class="['flex items-center gap-1.5 text-xs muted']">
          <IconButton href="https://example.com/report" new-tab icon="i-mingcute-external-link-line" label="Open in new tab" />
          <span>New tab</span>
        </div>
        <div :class="['flex items-center gap-1.5 text-xs muted']">
          <IconButton :href="downloadHref" download="verifier-result.json" icon="i-mingcute-download-2-line" label="Download verifier-result.json" />
          <span>Download</span>
        </div>
      </div>
    </Variant>

    <Variant id="toolbar-strip" title="Active Toolbar Strip">
      <div :class="['p-4 w-[520px] max-w-full']">
        <div :class="['card']">
          <div :class="['card-title justify-between']">
            <span :class="['flex items-center gap-1.5']">
              <span class="i-mingcute-terminal-box-line muted" aria-hidden="true" />
              <span>calc/stdout.log</span>
            </span>
            <div :class="['flex items-center gap-1']">
              <IconButton
                icon="i-mingcute-pin-line"
                :label="pinned ? 'Unpin preview' : 'Pin preview'"
                :aria-pressed="pinned"
                :class="[pinned && 'btn-active']"
                @click="pinned = !pinned"
              />
              <IconButton
                icon="i-mingcute-text-wrap-line"
                :label="wrapLines ? 'Disable line wrap' : 'Enable line wrap'"
                :aria-pressed="wrapLines"
                :class="[wrapLines && 'btn-active']"
                @click="wrapLines = !wrapLines"
              />
              <span :class="['mx-1 h-4 w-px bg-neutral-200 dark:bg-neutral-800']" aria-hidden="true" />
              <IconButton :href="downloadHref" download="stdout.log" icon="i-mingcute-download-2-line" label="Download log" />
              <IconButton icon="i-mingcute-copy-2-line" label="Copy raw text" @click="recordClick('Copy raw text')" />
            </div>
          </div>
          <div :class="['p-3 text-xs mono muted']">
            pinned={{ pinned }} · wrapLines={{ wrapLines }}
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>
