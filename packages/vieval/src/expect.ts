import { installVievalExpectMatchers } from './testing/expect-extensions'
import { getRuntimeExpect } from './testing/runtime-expect'

// Keep the matcher augmentations reachable from the bundled declaration for vieval/expect.
export type { KeywordMatcherOptions, ToolCallContainer } from './testing/expect-extensions'

let isInstalled = false

function ensureExpectMatchersInstalled(): void {
  if (isInstalled) {
    return
  }

  installVievalExpectMatchers()
  isInstalled = true
}

ensureExpectMatchersInstalled()

/**
 * Re-exported expect with vieval custom matchers pre-installed.
 */
export const expect = getRuntimeExpect()
