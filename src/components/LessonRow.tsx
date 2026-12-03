import { Show } from 'solid-js';

import type { CurriculumLesson } from '../types/curriculum';
import { IconCheck, IconClock, IconLock, IconPlay } from './Icons';

export interface LessonRowProps {
  lesson: CurriculumLesson;
  done: boolean;
  locked: boolean;
  onOpen: () => void;
}

export default function LessonRow(props: LessonRowProps) {
  return (
    <article
      class={[
        'flex flex-col gap-3 rounded-2xl border p-4 transition sm:flex-row sm:items-center sm:justify-between',
        props.done
          ? 'border-emerald-200 bg-emerald-50/60'
          : props.locked
            ? 'border-amber-200/70 bg-amber-50/40'
            : 'border-slate-200 bg-white hover:shadow-card',
      ]}
    >
      <div class="flex min-w-0 items-start gap-3">
        <span
          class={[
            'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold',
            props.done
              ? 'bg-emerald-600 text-white'
              : props.locked
                ? 'bg-amber-100 text-amber-700'
                : 'bg-navy text-white',
          ]}
        >
          <Show
            when={props.done}
            fallback={
              <Show when={props.locked} fallback={props.lesson.order}>
                <IconLock size={16} />
              </Show>
            }
          >
            <IconCheck size={16} />
          </Show>
        </span>
        <div class="min-w-0">
          <h3 class="text-sm font-bold text-slate-800 sm:text-base">
            {props.lesson.title}
          </h3>
          <p class="text-[11px] leading-5 text-slate-500">
            {props.lesson.subtitle}
          </p>
          <div class="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-slate-400">
            <span class="inline-flex items-center gap-1">
              <IconClock size={11} /> {props.lesson.minutes} min
            </span>
            <span>·</span>
            <span>{props.lesson.xp} XP</span>
            <Show when={props.lesson.free}>
              <span class="badge-green">Gratis</span>
            </Show>
          </div>
        </div>
      </div>

      <div class="flex shrink-0 items-center gap-2">
        <Show when={props.locked}>
          <span class="text-[10px] font-bold text-amber-700">
            Requiere pase
          </span>
        </Show>
        <button
          type="button"
          class={props.locked ? 'btn-outline btn-sm' : 'btn-primary btn-sm'}
          onClick={() => props.onOpen()}
        >
          <Show
            when={props.locked}
            fallback={
              <Show
                when={props.done}
                fallback={
                  <>
                    <IconPlay size={14} />{' '}
                    {props.lesson.free ? 'Empezar' : 'Continuar'}
                  </>
                }
              >
                <>
                  <IconPlay size={14} /> Repasar
                </>
              </Show>
            }
          >
            <>
              <IconLock size={14} /> Desbloquear
            </>
          </Show>
        </button>
      </div>
    </article>
  );
}
