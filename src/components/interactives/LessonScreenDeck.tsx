import { For, Show, createEffect, createMemo, createSignal } from 'solid-js';

import type {
  InteractiveResult,
  LessonScreen,
} from '../../types/interactives';
import { IconArrowRight } from '../Icons';
import LessonScreenRenderer from './LessonScreenRenderer';

export interface LessonScreenDeckProps {
  screens: LessonScreen[];
  onScreenComplete?: (screen: LessonScreen, result: InteractiveResult) => void;
  onAllComplete?: () => void;
}

/**
 * Recorre una lista de actividades interactivas dentro de una lección.
 * No navega por sí solo: la lección decide qué hacer al terminar la última.
 */
export default function LessonScreenDeck(props: LessonScreenDeckProps) {
  const [index, setIndex] = createSignal(0);
  const [completed, setCompleted] = createSignal<
    Record<string, InteractiveResult>
  >({});

  const current = createMemo(() => props.screens[index()] ?? null);

  const currentResult = createMemo(() => {
    const screen = current();
    return screen ? (completed()[screen.id] ?? null) : null;
  });

  const isLast = createMemo(() => index() >= props.screens.length - 1);

  createEffect(
    () => props.screens,
    () => {
      setIndex(0);
      setCompleted({});
    },
  );

  function handleComplete(result: InteractiveResult) {
    const screen = current();
    if (!screen) return;

    setCompleted((previous) => ({ ...previous, [screen.id]: result }));
    props.onScreenComplete?.(screen, result);
  }

  function next() {
    if (isLast()) {
      props.onAllComplete?.();
      return;
    }
    setIndex((value) => value + 1);
  }

  return (
    <section class="rounded-3xl border border-gold/30 bg-gold-50/40 p-3 sm:p-4">
      <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span class="badge-gold">
          <IconArrowRight size={13} /> Actividad interactiva
        </span>
        <span class="text-[10px] font-bold uppercase tracking-wide text-gold-600">
          {index() + 1} de {props.screens.length}
        </span>
      </div>

      <Show
        when={current()}
        fallback={
          <p class="rounded-xl bg-white p-4 text-sm text-slate-500">
            No hay actividades interactivas disponibles.
          </p>
        }
      >
        {(screen) => (
          <LessonScreenRenderer
            screen={screen()}
            onComplete={handleComplete}
          />
        )}
      </Show>

      <Show when={currentResult()}>
        {(result) => (
          <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span class="badge-green">
              Actividad completada · {result().attempts} intento
              {result().attempts === 1 ? '' : 's'}
            </span>

            <Show when={!isLast() || props.onAllComplete}>
              <button
                type="button"
                class="btn-primary btn-sm"
                onClick={next}
              >
                {isLast() ? 'Continuar al reto UNAM' : 'Siguiente actividad'}
                <IconArrowRight size={15} />
              </button>
            </Show>

            <Show when={isLast() && !props.onAllComplete}>
              <span class="badge-green">Última actividad completada</span>
            </Show>
          </div>
        )}
      </Show>

      <Show when={props.screens.length > 1}>
        <div class="mt-3 flex flex-wrap items-center gap-1.5">
          <For each={props.screens}>
            {(screen, screenIndex) => (
              <button
                type="button"
                class={[
                  'h-2.5 rounded-full transition-all',
                  screenIndex() === index()
                    ? 'w-6 bg-gold'
                    : completed()[screen.id]
                      ? 'w-2.5 bg-emerald-500'
                      : 'w-2.5 bg-slate-300',
                ]}
                aria-label={`Ir a la actividad ${screenIndex() + 1}`}
                aria-current={
                  screenIndex() === index() ? 'step' : undefined
                }
                onClick={() => {
                  if (screenIndex() <= index() || completed()[screen.id]) {
                    setIndex(screenIndex());
                  }
                }}
              />
            )}
          </For>
        </div>
      </Show>
    </section>
  );
}
