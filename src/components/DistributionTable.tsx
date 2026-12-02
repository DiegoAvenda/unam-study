import { For, createMemo } from 'solid-js';

import type { UnamArea } from '../types/db';
import {
  AREA_DISTRIBUTION,
  SUBJECTS,
  SUBJECT_ORDER,
  totalForArea,
} from '../lib/catalog';
import { IconInfo } from './Icons';

export interface DistributionTableProps {
  area: UnamArea;
  compact?: boolean;
}

export default function DistributionTable(props: DistributionTableProps) {
  const rows = createMemo(() =>
    SUBJECT_ORDER.filter((id) => SUBJECTS[id].official).map((id) => ({
      id,
      name: SUBJECTS[id].name,
      color: SUBJECTS[id].color,
      count: AREA_DISTRIBUTION[props.area][id] ?? 0,
    })),
  );

  const max = createMemo(() =>
    Math.max(...rows().map((row) => row.count), 1),
  );

  return (
    <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
        <div>
          <p class="text-sm font-bold text-navy">
            Distribución de los 120 reactivos
          </p>
          <p class="text-xs text-slate-500">
            Área {props.area} · Concurso de Selección UNAM
          </p>
        </div>
        <span class="badge-navy">
          <IconInfo size={12} />
          {totalForArea(props.area)} preguntas
        </span>
      </div>

      <div class={props.compact ? 'divide-y divide-slate-100' : 'grid gap-0 sm:grid-cols-2'}>
        <For each={rows()}>
          {(row) => (
            <div
              class={[
                'px-4 py-3',
                props.compact ? '' : 'border-b border-slate-100',
              ]}
            >
              <div class="flex items-center justify-between gap-3">
                <div class="flex min-w-0 items-center gap-2">
                  <span
                    class="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ 'background-color': row.color }}
                  />
                  <span class="truncate text-sm font-medium text-slate-700">
                    {row.name}
                  </span>
                </div>
                <span class="shrink-0 text-sm font-bold text-navy">
                  {row.count}
                </span>
              </div>
              <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  class="h-full rounded-full"
                  style={{
                    width: `${(row.count / max()) * 100}%`,
                    'background-color': row.color,
                    opacity: 0.75,
                  }}
                />
              </div>
            </div>
          )}
        </For>
      </div>

      <p class="border-t border-slate-100 bg-slate-50/60 px-4 py-2.5 text-[11px] leading-4 text-slate-500">
        La distribución corresponde a los reactivos por área de la guía oficial.
        El examen dura 3 horas y no se permiten calculadora ni apuntes.
      </p>
    </div>
  );
}
