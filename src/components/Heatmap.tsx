import { For, Show, createMemo } from 'solid-js';

import type { SubjectId } from '../lib/catalog';
import { SUBJECTS } from '../lib/catalog';
import { heatLabel, heatLevel } from '../lib/scoring';

export interface HeatmapProps {
  breakdown: Record<string, { correct: number; total: number }>;
  compact?: boolean;
}

const LEVEL_CLASS: Record<string, string> = {
  dominado: 'border-emerald-200 bg-emerald-50/80',
  riesgo: 'border-amber-200 bg-amber-50/80',
  critico: 'border-red-200 bg-red-50/80',
};

const LEVEL_BAR: Record<string, string> = {
  dominado: 'bg-emerald-500',
  riesgo: 'bg-amber-500',
  critico: 'bg-red-500',
};

const LEVEL_TEXT: Record<string, string> = {
  dominado: 'text-emerald-700',
  riesgo: 'text-amber-700',
  critico: 'text-red-700',
};

export default function Heatmap(props: HeatmapProps) {
  const entries = createMemo(() =>
    Object.entries(props.breakdown)
      .filter(([id]) => Boolean(SUBJECTS[id as SubjectId]?.official))
      .map(([id, value]) => {
        const subject = SUBJECTS[id as SubjectId];
        const level = heatLevel(value.correct, value.total);
        const percent =
          value.total > 0 ? Math.round((value.correct / value.total) * 100) : 0;
        return {
          id,
          name: subject.name,
          color: subject.color,
          level,
          label: heatLabel(level),
          percent,
          ...value,
        };
      }),
  );

  return (
    <div>
      <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        <For each={entries()}>
          {(item) => (
            <div class={['rounded-xl border p-3', LEVEL_CLASS[item.level]]}>
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <p class="truncate text-xs font-bold text-slate-700">
                    {item.name}
                  </p>
                  <p class="mt-0.5 text-[10px] text-slate-500">
                    {item.correct} de {item.total} correctas
                  </p>
                </div>
                <span
                  class={[
                    'shrink-0 text-[10px] font-extrabold uppercase tracking-wide',
                    LEVEL_TEXT[item.level],
                  ]}
                >
                  {item.label}
                </span>
              </div>
              <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-white/70">
                <div
                  class={['h-full rounded-full', LEVEL_BAR[item.level]]}
                  style={{ width: `${item.percent}%` }}
                />
              </div>
            </div>
          )}
        </For>
      </div>
      <Show when={entries().length > 0 && !props.compact}>
        <div class="mt-3 flex flex-wrap gap-3 text-[10px] font-semibold text-slate-500">
          <span class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-emerald-500" /> Dominado (70%+)
          </span>
          <span class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-amber-500" /> En riesgo (40–69%)
          </span>
          <span class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-red-500" /> Crítico (&lt;40%)
          </span>
        </div>
      </Show>
    </div>
  );
}
