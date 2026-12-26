<template>
  <Story
    title="Typography Sans"
    group="design-system"
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="default-sans" title="Default Sans Stack (Quicksand + Noto Sans + Resource Han Rounded SC)">
      <div :class="['flex flex-col gap-3 p-2']">
        <div :class="['text-4xl font-bold tracking-wide font-sans']">
          <span :class="['muted']">Vieval</span>
          {{ ' ' }}
          <span :class="['text-primary-600 dark:text-primary-400']">Viewer UI</span>
        </div>
        <div :class="['flex flex-col gap-1.5 text-base font-sans']">
          <div>Evaluation framework based on Vitest, for agents, models, and more.</div>
          <div>面向 agents、模型和模型驱动工作流的 Vitest 风格评测框架。</div>
          <div :class="['tabular-nums font-semibold text-2xl']">
            94.2% · 128 / 136 cases · 3m 42s
          </div>
        </div>
      </div>
    </Variant>

    <Variant id="scale" title="Type Scale & Weights">
      <div :class="['flex flex-col gap-2 p-2 font-sans']">
        <div :class="['text-2xl font-bold']">
          2xl Bold — Run Overview
        </div>
        <div :class="['text-lg font-semibold']">
          lg Semibold — Scores &amp; Metrics
        </div>
        <div :class="['text-sm font-medium']">
          sm Medium — Section Heading / Button Label
        </div>
        <div :class="['text-sm']">
          sm Regular — Body copy and case descriptions
        </div>
        <div :class="['text-xs muted']">
          xs Muted — Metadata, timestamps, and secondary hints
        </div>
      </div>
    </Variant>
  </Story>
</template>
