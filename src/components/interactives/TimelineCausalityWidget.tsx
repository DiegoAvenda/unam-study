import { For, Show, createEffect, createMemo, createSignal } from 'solid-js';

import type {
  InteractiveWidgetProps,
  TimelineCausalityScreenData,
  TimelineEvent,
} from '../../types/interactives';
import FeedbackPanel from './FeedbackPanel';
import WidgetFrame from './WidgetFrame';
import { deterministicShuffle } from './utils';

export default function TimelineCausalityWidget(
  props: InteractiveWidgetProps<TimelineCausalityScreenData>,
) {
  const [order, setOrder] = createSignal<string[] | null>(null);
  const [selectedId, setSelectedId] = createSignal<string | null>(null);
  const [checked, setChecked] = createSignal(false);
  const [attempts, setAttempts] = createSignal(0);
  const [solved, setSolved] = createSignal(false);

  const initialOrder = createMemo(() => {
    const events = props.data.events;
    const seed = `${props.data.id}:${events
      .map((event) => event.id)
      .join('|')}`;
    const shuffled = deterministicShuffle(events, seed);
    const ids = shuffled.map((event) => event.id);
    const alreadySolved = shuffled.every(
      (event, index) => event.correctOrder === index + 1,
    );

    return alreadySolved && ids.length > 1
      ? [...ids.slice(1), ids[0]]
      : ids;
  });

  const effectiveOrder = createMemo(() => order() ?? initialOrder());

  const eventById = createMemo(
    () =>
      new Map(props.data.events.map((event) => [event.id, event])),
  );

  const orderedEvents = createMemo(() =>
    effectiveOrder()
      .map((id) => eventById().get(id))
      .filter((event): event is TimelineEvent => Boolean(event)),
  );

  const isCorrect = createMemo(
    () =>
      effectiveOrder().length === props.data.events.length &&
      effectiveOrder().every((id, index) => {
        const event = eventById().get(id);
        return event?.correctOrder === index + 1;
      }),
  );

  const wrongPositions = createMemo(() => {
    if (!checked() || solved()) return [];

    return orderedEvents().flatMap((event, index) => {
      const position = index + 1;
      return event.correctOrder === position
        ? []
        : [{ position, event }];
    });
  });

  createEffect(
    () => props.data,
    () => {
      setOrder(null);
      setSelectedId(null);
      setChecked(false);
      setAttempts(0);
      setSolved(false);
    },
  );

  function move(from: number, delta: number) {
    if (solved()) return;

    const to = from + delta;
    const current = effectiveOrder();
    if (to < 0 || to >= current.length) return;

    const next = [...current];
    [next[from], next[to]] = [next[to], next[from]];
    setOrder(next);
    setSelectedId(null);
    setChecked(false);
  }

  function selectForSwap(id: string) {
    if (solved()) return;

    const current = selectedId();
    if (current === null) {
      setSelectedId(id);
      return;
    }
    if (current === id) {
      setSelectedId(null);
      return;
    }

    const currentOrder = [...effectiveOrder()];
    const from = currentOrder.indexOf(current);
    const to = currentOrder.indexOf(id);

    if (from < 0 || to < 0) {
      setSelectedId(id);
      return;
    }

    [currentOrder[from], currentOrder[to]] = [
      currentOrder[to],
      currentOrder[from],
    ];
    setOrder(currentOrder);
    setSelectedId(null);
    setChecked(false);
  }

  function checkSequence() {
    if (solved()) return;

    const nextAttempts = attempts() + 1;
    setAttempts(nextAttempts);
    setChecked(true);

    if (isCorrect()) {
      setSolved(true);
      setSelectedId(null);
      props.onComplete({ isCorrect: true, attempts: nextAttempts });
    }
  }

  function isPositionCorrect(event: TimelineEvent, position: number): boolean {
    return checked() && event.correctOrder === position;
  }

  function isPositionWrong(event: TimelineEvent, position: number): boolean {
    return checked() && !solved() && event.correctOrder !== position;
  }

  function cardClass(event: TimelineEvent, position: number): string {
    const base =
      'relative w-full touch-manipulation rounded-2xl border p-3 text-left transition sm:p-4';

    if (isPositionCorrect(event, position)) {
      return `${base} border-emerald-300 bg-emerald-50 text-emerald-950`;
    }
    if (isPositionWrong(event, position)) {
      return `${base} border-amber-300 bg-amber-50 text-amber-950`;
    }
    if (selectedId() === event.id) {
      return `${base} border-navy bg-navy-50 ring-2 ring-navy/10`;
    }
    return `${base} border-slate-200 bg-white hover:border-navy/40 hover:bg-slate-50`;
  }

  function badgeClass(event: TimelineEvent, position: number): string {
    if (isPositionCorrect(event, position)) {
      return 'border-emerald-300 bg-emerald-600 text-white';
    }
    if (isPositionWrong(event, position)) {
      return 'border-amber-300 bg-amber-500 text-white';
    }
    if (selectedId() === event.id) {
      return 'border-navy bg-navy text-white';
    }
    return 'border-slate-200 bg-white text-navy';
  }

  return (
    <WidgetFrame
      instruction={props.data.instruction}
      contextLabel={props.data.contextLabel}
      footer={
        <>
          <p class="text-[11px] text-slate-500">
            Intento {attempts()} · {props.data.events.length} acontecimientos
          </p>
          <button
            type="button"
            class="btn-primary btn-sm"
            disabled={solved()}
            onClick={checkSequence}
          >
            {solved()
              ? '¡Completado!'
              : checked()
                ? 'Validar de nuevo'
                : 'Validar secuencia'}
          </button>
        </>
      }
    >
      <div class="relative">
        <div
          class="absolute bottom-5 left-5 top-5 w-0.5 -translate-x-1/2 bg-slate-200"
          aria-hidden="true"
        />

        <ol class="relative space-y-4">
          <For each={orderedEvents()}>
            {(event, index) => {
              const position = () => index() + 1;

              return (
                <li class="relative pl-12">
                  <span
                    class={[
                      'absolute left-0 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-extrabold shadow-sm',
                      badgeClass(event, position()),
                    ]}
                    aria-hidden="true"
                  >
                    {position()}
                  </span>

                  <div
                    class={cardClass(event, position())}
                    onClick={() => selectForSwap(event.id)}
                    onKeyDown={(keyEvent) => {
                      if (
                        keyEvent.key === 'Enter' ||
                        keyEvent.key === ' '
                      ) {
                        keyEvent.preventDefault();
                        selectForSwap(event.id);
                      }
                    }}
                    role="button"
                    tabindex="0"
                    aria-pressed={
                      selectedId() === event.id ? 'true' : 'false'
                    }
                    aria-label={`Posición ${position()}: ${event.title}. Toca para intercambiar.`}
                  >
                    <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div class="min-w-0">
                        <p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Posición {position()}
                        </p>
                        <h4 class="mt-0.5 font-display text-sm font-bold text-navy sm:text-base">
                          {event.title}
                        </h4>
                        <Show when={event.subtitle}>
                          <p class="mt-0.5 text-[11px] leading-5 text-slate-500">
                            {event.subtitle}
                          </p>
                        </Show>
                      </div>

                      <div class="flex shrink-0 gap-1">
                        <button
                          type="button"
                          class="flex h-8 w-8 touch-manipulation items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-extrabold text-navy transition hover:border-navy hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label={`Subir «${event.title}»`}
                          disabled={index() === 0 || solved()}
                          onClick={(clickEvent) => {
                            clickEvent.stopPropagation();
                            move(index(), -1);
                          }}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          class="flex h-8 w-8 touch-manipulation items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-extrabold text-navy transition hover:border-navy hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label={`Bajar «${event.title}»`}
                          disabled={
                            index() === orderedEvents().length - 1 ||
                            solved()
                          }
                          onClick={(clickEvent) => {
                            clickEvent.stopPropagation();
                            move(index(), 1);
                          }}
                        >
                          ↓
                        </button>
                      </div>
                    </div>

                    <Show when={isPositionCorrect(event, position())}>
                      <span class="badge-green mt-2">
                        {event.dateOrPhaseReveal}
                      </span>
                    </Show>

                    <Show when={isPositionWrong(event, position())}>
                      <p class="mt-2 rounded-lg border border-amber-200 bg-amber-100/70 px-2.5 py-2 text-[11px] leading-5 text-amber-950">
                        {event.orderHint}
                      </p>
                    </Show>
                  </div>

                  <Show
                    when={
                      props.data.mode === 'causal-chain' &&
                      index() < orderedEvents().length - 1
                    }
                  >
                    <span
                      class="absolute -bottom-4 left-3 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-extrabold leading-none text-gold-600 ring-1 ring-gold/40"
                      aria-hidden="true"
                    >
                      ↓
                    </span>
                  </Show>
                </li>
              );
            }}
          </For>
        </ol>
      </div>

      <Show when={checked() && !isCorrect()}>
        <FeedbackPanel tone="wrong" title="Revisa el orden">
          <ul class="space-y-2">
            <For each={wrongPositions()}>
              {(entry) => (
                <li>
                  <strong class="font-bold">
                    Posición {entry.position}:
                  </strong>{' '}
                  {entry.event.orderHint}
                </li>
              )}
            </For>
          </ul>
        </FeedbackPanel>
      </Show>

      <Show when={solved()}>
        <FeedbackPanel tone="correct" title="¡Secuencia correcta!">
          <p>{props.data.successExplanation}</p>
        </FeedbackPanel>
      </Show>
    </WidgetFrame>
  );
}
