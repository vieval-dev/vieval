<template>
  <Story
    title="Typography Mono"
    group="design-system"
  >
    <template #controls>
      <ThemeColorsHueControl />
    </template>

    <Variant id="maple-mono" title="Maple Mono (Tabular Numbers)">
      <div :class="['flex flex-col gap-2 p-2 mono text-sm']">
        <div>run-2026-12-27-a8f3c1e2 :: model=gpt-5.5 repeat=1..3</div>
        <div>0123456789 · 98.42% · 14.320s · +4.8pp</div>
        <div>评测任务 ID 与日志输出 — Maple Mono + Resource Han Rounded SC</div>
        <pre :class="['text-xs p-3 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50']">[INFO] case#042 passed (exact=1.00, latency_ms=1420, tokens=1840)
[WARN] case#043 retried (attempt 1/3, status=429)</pre>
      </div>
    </Variant>
  </Story>
</template>
