<script setup lang="ts">
import type { PreviewKind } from '../../../src/shared/contract'
import type { FileLocation } from '../api'

import ArtifactViewer from './ArtifactViewer.vue'

import { STORY_ARTIFACTS } from '../../../stories/fixtures'

interface ViewerProps {
  contentType: string
  location: FileLocation
  name: string
  previewKind: PreviewKind
  size: number
}

const runKey = 'run-ended-a8f3'

function byKind(kind: PreviewKind): ViewerProps {
  const found = STORY_ARTIFACTS.find(artifact => artifact.previewKind === kind)!
  return {
    contentType: found.contentType,
    location: { path: found.path, runKey },
    name: found.name,
    previewKind: found.previewKind,
    size: found.size,
  }
}

const imageArtifact = byKind('image')
const jsonArtifact = byKind('json')
const yamlArtifact = byKind('yaml')
const tomlArtifact = byKind('toml')
const jsonlArtifact = byKind('jsonl')
const textArtifact = byKind('text')
const htmlArtifact = byKind('html')
const videoArtifact = byKind('video')
const audioArtifact = byKind('audio')
const binaryArtifact = byKind('binary')
const invalidJsonArtifact: ViewerProps = {
  contentType: 'application/json',
  location: { path: 'calc/invalid-json.json', runKey },
  name: 'invalid-json.json',
  previewKind: 'json',
  size: 18,
}
</script>

<template>
  <Story
    title="Artifact Viewer"
    group="artifacts"
    auto-props-disabled
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="image" title="Image (PNG)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="imageArtifact" />
      </div>
    </Variant>

    <Variant id="json" title="JSON (Tree & Source)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="jsonArtifact" />
      </div>
    </Variant>

    <Variant id="yaml" title="YAML">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="yamlArtifact" />
      </div>
    </Variant>

    <Variant id="toml" title="TOML">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="tomlArtifact" />
      </div>
    </Variant>

    <Variant id="jsonl" title="JSONL (Virtualized Table)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="jsonlArtifact" />
      </div>
    </Variant>

    <Variant id="text" title="Plain Text">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="textArtifact" />
      </div>
    </Variant>

    <Variant id="html" title="HTML (Sandboxed Iframe)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="htmlArtifact" />
      </div>
    </Variant>

    <Variant id="video" title="Video (WebM)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="videoArtifact" />
      </div>
    </Variant>

    <Variant id="audio" title="Audio (WebM)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="audioArtifact" />
      </div>
    </Variant>

    <Variant id="binary" title="Binary (Hex Head & Download)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="binaryArtifact" />
      </div>
    </Variant>

    <Variant id="invalid-json" title="Invalid JSON (Parse Error)">
      <div :class="['w-[820px] max-w-full card p-3']">
        <ArtifactViewer v-bind="invalidJsonArtifact" />
      </div>
    </Variant>
  </Story>
</template>
