import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { HstVue } from '@histoire/plugin-vue'
import { defineConfig } from 'histoire'

const packageRoot = fileURLToPath(new URL('.', import.meta.url))
const realApiBase = resolve(packageRoot, 'client/src/api')
const storyApiPath = resolve(packageRoot, 'stories/fixtures/storyApi.ts')

export default defineConfig({
  backgroundPresets: [
    {
      color: 'transparent',
      contrastColor: '#333',
      label: 'Transparent',
    },
    {
      color: '#fafafa',
      contrastColor: '#171717',
      label: 'Light surface',
    },
    {
      color: '#fff',
      contrastColor: '#171717',
      label: 'White',
    },
    {
      color: '#171717',
      contrastColor: '#f5f5f5',
      label: 'Dark card',
    },
    {
      color: '#0a0a0a',
      contrastColor: '#f5f5f5',
      label: 'Dark surface',
    },
  ],
  // NOTICE:
  // Histoire force-overrides `vite.build.rollupOptions.output.manualChunks` to lump every
  // `node_modules` module into a single `vendor-*.js`, which can exceed Cloudflare Workers'
  // 25 MiB per-asset limit. Excluding `node_modules` restores Rollup's default graph chunking,
  // matching `moeru-ai/airi`'s `packages/stage-ui/histoire.config.ts`.
  // Removal condition: when Histoire stops collapsing all `node_modules` into one `vendor` chunk.
  build: {
    excludeFromVendorsChunk: [/\/node_modules\//],
  },
  plugins: [
    HstVue(),
  ],
  routerMode: 'hash',
  setupFile: {
    browser: 'stories/setup.ts',
    server: 'stories/setup.server.ts',
  },
  storyMatch: [
    'stories/**/*.story.vue',
    'client/src/**/*.story.vue',
  ],
  test: {
    collectTimeout: 600_000,
    maxWorkers: 3,
    storyCollectTimeout: 120_000,
  },
  tree: {
    groups: [
      { id: 'design-system', title: 'Design System' },
      { id: 'primitives', title: 'Primitives & Controls' },
      { id: 'status', title: 'Badges & Status' },
      { id: 'navigation', title: 'Navigation & Layout' },
      { id: 'scores', title: 'Scores & Metrics' },
      { id: 'charts', title: 'Charts & DataViz' },
      { id: 'matrix', title: 'Matrix & Comparison' },
      { id: 'execution', title: 'Execution & Progress' },
      { id: 'artifacts', title: 'Artifacts & Evidence' },
      { id: 'logs', title: 'Logs & Telemetry' },
    ],
  },
  ui: {
    framePadding: 16,
  },
  vite: {
    base: '/ui/',
    build: {
      target: 'esnext',
    },
    plugins: [
      {
        enforce: 'pre',
        name: 'vieval:histoire-mock-api',
        // NOTICE:
        // Redirects viewer components' `../api` imports to the in-memory fixture API during Histoire
        // dev and static `/ui/` builds so every API-backed component renders offline without mutating
        // production `client/src/api.ts`.
        resolveId(source, importer) {
          if (!importer || importer.startsWith('\0'))
            return null
          const cleanImporter = importer.split('?')[0]!
          if (cleanImporter === storyApiPath)
            return null
          if (!source.startsWith('.') && !source.startsWith('/'))
            return null
          const resolved = resolve(dirname(cleanImporter), source).replace(/\.ts$/, '')
          if (resolved === realApiBase)
            return storyApiPath
          return null
        },
      },
      {
        name: 'vieval:histoire-workbench',
        // NOTICE:
        // Load the preview defaults before Histoire reads the canvas preferences.
        // Histoire runs setupFile in the sandbox and loads workbench plugins after startup.
        // Matches `moeru-ai/airi`'s `packages/stage-ui/histoire.config.ts`.
        // Removal condition: when Histoire exposes workbench styles and a default content fit setting.
        transform(code, id) {
          if (/\/@histoire\/app\/dist\/bundle-main\.js(?:\?|$)/.test(id))
            return `import '/stories/workbench'\n${code}`
        },
      },
    ],
  },
  viteNodeTransformMode: {
    web: [
      /\.web\.vue$/,
      /\.web\.story\.vue$/,
    ],
  },
})
