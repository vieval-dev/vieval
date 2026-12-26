<script setup lang="ts">
import {
  DropdownMenuArrow,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuTrigger,
  PopoverArrow,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from 'reka-ui'
import { shallowRef } from 'vue'

import AnimatedContent from './AnimatedContent.vue'

const popoverOpen = shallowRef(false)
const menuOpen = shallowRef(false)
const lastAction = shallowRef('None')
const manualOpen = shallowRef(true)

const actions = [
  { icon: 'i-mingcute-copy-2-line', label: 'Copy run ID', value: 'Copy run ID' },
  { icon: 'i-mingcute-git-compare-line', label: 'Compare attempts', value: 'Compare attempts' },
  { icon: 'i-mingcute-download-2-line', label: 'Export JSON snapshot', value: 'Export JSON snapshot' },
]
</script>

<template>
  <Story title="Animated Content" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="popover" title="Inside Reka Popover">
      <div :class="['p-4 min-h-56 flex items-start gap-3']">
        <PopoverRoot v-model:open="popoverOpen">
          <PopoverTrigger :class="['option-trigger']">
            <span class="i-mingcute-sparkles-line" aria-hidden="true" />
            <span>Toggle Popover</span>
            <span class="i-mingcute-down-line muted" aria-hidden="true" />
          </PopoverTrigger>
          <PopoverPortal>
            <PopoverContent as-child align="start" :side-offset="6" :class="['floating w-72 p-3 text-sm outline-none']">
              <AnimatedContent>
                <div :class="['flex flex-col gap-1.5']">
                  <div :class="['font-semibold']">
                    Run Summary
                  </div>
                  <p :class="['text-xs muted leading-relaxed']">
                    Expands from height 0 to auto while focusing in from a 6px blur on the inner layer, keeping the outer border and shadow crisp.
                  </p>
                  <div :class="['flex items-center gap-2 pt-1 text-xs mono']">
                    <span :class="['badge state-passed']">82.0% exact</span>
                    <span :class="['muted']">24 / 34 passed</span>
                  </div>
                </div>
                <PopoverArrow :class="['floating-arrow']" />
              </AnimatedContent>
            </PopoverContent>
          </PopoverPortal>
        </PopoverRoot>

        <span :class="['badge state-neutral self-center']">
          state: {{ popoverOpen ? 'open' : 'closed' }}
        </span>
      </div>
    </Variant>

    <Variant id="dropdown-menu" title="Inside Dropdown Menu">
      <div :class="['p-4 min-h-56 flex items-start gap-3']">
        <DropdownMenuRoot v-model:open="menuOpen">
          <DropdownMenuTrigger :class="['option-trigger']">
            <span class="i-mingcute-menu-line" aria-hidden="true" />
            <span>Run Actions</span>
            <span class="i-mingcute-down-line muted" aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuPortal>
            <DropdownMenuContent as-child align="start" :side-offset="6" :class="['floating min-w-52 p-1 text-sm']">
              <AnimatedContent>
                <DropdownMenuItem
                  v-for="item in actions"
                  :key="item.value"
                  :class="['menu-item']"
                  @select="lastAction = item.value"
                >
                  <span :class="item.icon" aria-hidden="true" />
                  <span>{{ item.label }}</span>
                </DropdownMenuItem>
                <DropdownMenuArrow :class="['floating-arrow']" />
              </AnimatedContent>
            </DropdownMenuContent>
          </DropdownMenuPortal>
        </DropdownMenuRoot>

        <span :class="['badge state-neutral self-center']">
          Last action: {{ lastAction }}
        </span>
      </div>
    </Variant>

    <Variant id="manual-state-toggle" title="Interactive State Toggle">
      <div :class="['p-4 min-h-48 w-[420px] max-w-full flex flex-col items-start gap-3']">
        <button type="button" :class="['btn', manualOpen && 'btn-active']" @click="manualOpen = !manualOpen">
          <span :class="manualOpen ? 'i-mingcute-eye-close-line' : 'i-mingcute-eye-2-line'" aria-hidden="true" />
          <span>{{ manualOpen ? 'Collapse panel' : 'Expand panel' }}</span>
        </button>

        <AnimatedContent
          v-show="manualOpen"
          as="section"
          :data-state="manualOpen ? 'open' : 'closed'"
          :class="['card w-full p-3 text-sm']"
        >
          <div :class="['font-medium mb-1']">
            AnimatedContent as &lt;section&gt;
          </div>
          <p :class="['text-xs muted leading-relaxed']">
            Uses CSS <code :class="['mono']">data-state=&quot;open|closed&quot;</code> animations with <code :class="['mono']">interpolate-size: allow-keywords</code> for smooth auto-height expansion.
          </p>
        </AnimatedContent>
      </div>
    </Variant>
  </Story>
</template>
