<script setup lang="ts">
import type { SkeletonVariant } from './LoadingSkeleton.vue'

import { shallowRef } from 'vue'

import StateView from './StateView.vue'

import { ApiError } from '../apiError'

const loadingSkeleton = shallowRef<SkeletonVariant>('rows')
const skeletonChoices: SkeletonVariant[] = ['rows', 'cards', 'panel', 'run']

const offlineError = new ApiError(0, 'Cannot reach the viewer server. Is `vieval viewer` (or `vieval run --with-viewer`) still running?')
const serverError = new ApiError(500, 'Internal Server Error: failed to decode event stream at seq 184 (unexpected EOF).')
const notFoundError = new ApiError(404, 'Run "run-missing-9999" was not found under /workspace/.vieval/reports.')

const offlineRetries = shallowRef(0)
const serverRetries = shallowRef(0)
const notFoundRetries = shallowRef(0)
</script>

<template>
  <Story title="State View" group="primitives" auto-props-disabled>
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="content" title="Loaded Content">
      <div :class="['w-[680px] max-w-full p-2']">
        <StateView :loading="false" :empty="false" :error="null">
          <div :class="['card p-4 flex flex-col gap-2']">
            <div :class="['flex items-center justify-between']">
              <span :class="['font-semibold text-sm']">osworld · gpt-5.5 · repeat=1</span>
              <span :class="['badge state-passed mono']">79.4% exact</span>
            </div>
            <p :class="['text-xs muted']">
              Default slot renders once there is no error, loading is false, and empty is false.
            </p>
          </div>
        </StateView>
      </div>
    </Variant>

    <Variant id="loading-skeletons" title="Loading with Skeletons">
      <div :class="['w-[720px] max-w-full p-2 flex flex-col gap-3']">
        <div :class="['flex items-center gap-2 text-xs']">
          <span :class="['muted']">skeleton:</span>
          <button
            v-for="variant in skeletonChoices"
            :key="variant"
            type="button"
            :class="['btn px-2! py-0.5! text-xs! mono', loadingSkeleton === variant && 'btn-active']"
            @click="loadingSkeleton = variant"
          >
            {{ variant }}
          </button>
        </div>
        <StateView
          loading
          loading-text="Loading evaluation run…"
          :skeleton="loadingSkeleton"
          :skeleton-count="4"
        >
          <div>Hidden while loading</div>
        </StateView>
      </div>
    </Variant>

    <Variant id="empty-with-hint" title="Empty State with Hint">
      <div :class="['w-[640px] max-w-full card']">
        <StateView
          empty
          empty-text="No matching cases"
          empty-hint="Try clearing the state filter or widening the search query to inspect all 34 cases in this run."
        >
          <div>Hidden while empty</div>
        </StateView>
      </div>
    </Variant>

    <Variant id="offline-error" title="Offline ApiError (status 0) with Retry">
      <div :class="['w-[640px] max-w-full flex flex-col gap-2']">
        <div :class="['card']">
          <StateView :error="offlineError" @retry="offlineRetries += 1">
            <div>Hidden on error</div>
          </StateView>
        </div>
        <div :class="['text-xs mono muted text-center']">
          retry clicked: {{ offlineRetries }}
        </div>
      </div>
    </Variant>

    <Variant id="http-500-error" title="HTTP 500 Server Error">
      <div :class="['w-[640px] max-w-full flex flex-col gap-2']">
        <div :class="['card']">
          <StateView :error="serverError" @retry="serverRetries += 1">
            <div>Hidden on error</div>
          </StateView>
        </div>
        <div :class="['text-xs mono muted text-center']">
          retry clicked: {{ serverRetries }}
        </div>
      </div>
    </Variant>

    <Variant id="http-404-error" title="HTTP 404 Not Found Error">
      <div :class="['w-[640px] max-w-full flex flex-col gap-2']">
        <div :class="['card']">
          <StateView :error="notFoundError" @retry="notFoundRetries += 1">
            <div>Hidden on error</div>
          </StateView>
        </div>
        <div :class="['text-xs mono muted text-center']">
          retry clicked: {{ notFoundRetries }}
        </div>
      </div>
    </Variant>
  </Story>
</template>
