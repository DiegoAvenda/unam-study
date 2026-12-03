import { For, Show, createEffect, createMemo, createSignal } from 'solid-js';

import type {
  CategorySorterItem,
  CategorySorterScreenData,
  InteractiveWidgetProps,
} from '../../types/interactives';
import FeedbackPanel from './FeedbackPanel';
import WidgetFrame from './WidgetFrame';

export default function CategorySorterWidget(
  props: InteractiveWidgetProps<CategorySorterScreenData>,
) {
  const [placements, setPlacements] = createSignal<Record<string, string>>({});
  const [selectedItemId, setSelectedItemId] = createSignal<string | null>(
    null,
  );
  const [checked, setChecked] = createSignal(false);
  const [attempts, setAttempts] = createSignal(0);
  const [solved, setSolved] = createSignal(false);

  const selectedItem = createMemo(
    () =>
      props.data.items.find((item) => item.id === selectedItemId()) ?? null,
  );

  const unassignedItems = createMemo(() =>
    props.data.items.filter((item) => !placements()[item.id]),
  );

  const placedCount = createMemo(
    () => props.data.items.length - unassignedItems().length,
  );

  const allPlaced = createMemo(() =>
    props.data.items.every((item) => Boolean(placements()[item.id])),
  );

  const misplacedItems = createMemo(() => {
    if (!checked()) return [];
    return props.data.items.filter(
      (item) =>
        placements()[item.id] !== undefined &&
        placements()[item.id] !== item.correctBucketId,
    );
  });

  const isCorrect = createMemo(() =>
    props.data.items.every(
      (item) => placements()[item.id] === item.correctBucketId,
    ),
  );

  const bucketGridClass = createMemo(() => {
    const count = props.data.buckets.length;
    if (count >= 4) return 'grid gap-3 sm:grid-cols-2 xl:grid-cols-4';
    if (count === 3) return 'grid gap-3 sm:grid-cols-3';
    return 'grid gap-3 sm:grid-cols-2';
  });

  createEffect(
    () => props.data,
    () => {
      setPlacements({});
      setSelectedItemId(null);
      setChecked(false);
      setAttempts(0);
      setSolved(false);
    },
  );

  function itemsForBucket(bucketId: string): CategorySorterItem[] {
    return props.data.items.filter(
      (item) => placements()[item.id] === bucketId,
    );
  }

  function bucketHasWrong(bucketId: string): boolean {
    if (!checked() || solved()) return false;
    return props.data.items.some(
      (item) =>
        placements()[item.id] === bucketId &&
        item.correctBucketId !== bucketId,
    );
  }

  function isItemWrong(item: CategorySorterItem): boolean {
    return (
      checked() &&
      placements()[item.id] !== undefined &&
      placements()[item.id] !== item.correctBucketId
    );
  }

  function isItemCorrect(item: CategorySorterItem): boolean {
    return solved() && placements()[item.id] === item.correctBucketId;
  }

  function selectTrayItem(id: string) {
    if (solved()) return;
    setSelectedItemId((previous) => (previous === id ? null : id));
    setChecked(false);
  }

  function placeInBucket(bucketId: string) {
    if (solved()) return;
    const itemId = selectedItemId();
    if (!itemId) return;

    setPlacements((previous) => ({ ...previous, [itemId]: bucketId }));
    setSelectedItemId(null);
    setChecked(false);
  }

  function returnPlacedItem(id: string) {
    if (solved()) return;

    setPlacements((previous) => {
      const next = { ...previous };
      delete next[id];
      return next;
    });
    setSelectedItemId(id);
    setChecked(false);
  }

  function checkClassification() {
    if (solved() || !allPlaced()) return;
    const nextAttempts = attempts() + 1;
    setAttempts(nextAttempts);
    setChecked(true);

    if (isCorrect()) {
      setSolved(true);
      setSelectedItemId(null);
      props.onComplete({ isCorrect: true, attempts: nextAttempts });
    }
  }

  function itemClass(item: CategorySorterItem): string {
    const base =
      'w-full touch-manipulation rounded-xl border px-3 py-2 text-left text-sm font-semibold leading-5 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/15';

    if (isItemCorrect(item)) {
      return `${base} border-emerald-300 bg-emerald-50 text-emerald-900`;
    }
    if (isItemWrong(item)) {
      return `${base} border-red-300 bg-red-50 text-red-900 ring-2 ring-red-100`;
    }
    if (selectedItemId() === item.id) {
      return `${base} border-navy bg-navy-50 text-navy ring-2 ring-navy/15`;
    }
    return `${base} border-slate-200 bg-white text-slate-700 hover:border-navy/40 hover:bg-slate-50`;
  }

  function bucketClass(bucketId: string): string {
    const base =
      'flex min-h-32 flex-col rounded-2xl border p-3 transition';

    if (solved()) {
      return `${base} border-emerald-300 bg-emerald-50/40`;
    }
    if (bucketHasWrong(bucketId)) {
      return `${base} border-red-200 bg-red-50/30`;
    }
    if (selectedItem()) {
      return `${base} cursor-pointer border-gold bg-gold-50/30 ring-2 ring-gold/30 hover:bg-gold-50/60`;
    }
    return `${base} border-slate-200 bg-slate-50/60`;
  }

  return (
    <WidgetFrame
      instruction={props.data.instruction}
      contextLabel={props.data.contextLabel}
      footer={
        <>
          <p class="text-[11px] text-slate-500">
            Colocados {placedCount()} de {props.data.items.length}
          </p>
          <button
            type="button"
            class="btn-primary btn-sm"
            disabled={!allPlaced() || solved()}
            onClick={checkClassification}
          >
            {solved()
              ? '¡Completado!'
              : checked()
                ? 'Verificar de nuevo'
                : 'Verificar clasificación'}
          </button>
        </>
      }
    >
      <div class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-3 sm:p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-500">
            Banco de conceptos
          </p>
          <Show when={selectedItem()}>
            {(item) => (
              <span class="badge-gold">
                Seleccionado: {item().label}
              </span>
            )}
          </Show>
        </div>

        <Show
          when={unassignedItems().length > 0}
          fallback={
            <p class="mt-3 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-emerald-700">
              Todos los conceptos están colocados. Verifica tu clasificación.
            </p>
          }
        >
          <div class="mt-2 flex flex-wrap gap-2">
            <For each={unassignedItems()}>
              {(item) => (
                <button
                  type="button"
                  class={[
                    'touch-manipulation rounded-xl border px-3 py-2 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/15',
                    selectedItemId() === item.id
                      ? 'border-navy bg-navy-50 text-navy ring-2 ring-navy/15'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-navy/40 hover:bg-slate-50',
                  ]}
                  aria-pressed={
                    selectedItemId() === item.id ? 'true' : 'false'
                  }
                  disabled={solved()}
                  onClick={() => selectTrayItem(item.id)}
                >
                  {item.label}
                </button>
              )}
            </For>
          </div>
        </Show>
      </div>

      <div class={['mt-4', bucketGridClass()]}>
        <For each={props.data.buckets}>
          {(bucket) => (
            <div
              class={bucketClass(bucket.id)}
              onClick={() => placeInBucket(bucket.id)}
            >
              <button
                type="button"
                class="w-full touch-manipulation text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/15"
                onClick={(event) => {
                  event.stopPropagation();
                  placeInBucket(bucket.id);
                }}
              >
                <h4 class="font-display text-sm font-bold text-navy">
                  {bucket.title}
                </h4>
                <Show when={bucket.subtitle}>
                  <p class="mt-0.5 text-[11px] leading-4 text-slate-500">
                    {bucket.subtitle}
                  </p>
                </Show>
              </button>

              <div class="mt-2 space-y-2">
                <For each={itemsForBucket(bucket.id)}>
                  {(item) => (
                    <div>
                      <button
                        type="button"
                        class={itemClass(item)}
                        disabled={solved()}
                        onClick={(event) => {
                          event.stopPropagation();
                          returnPlacedItem(item.id);
                        }}
                      >
                        {item.label}
                      </button>
                      <Show when={isItemWrong(item)}>
                        <p class="mt-1 rounded-lg bg-red-100/70 px-2 py-1 text-[11px] leading-4 text-red-900">
                          {item.hintIfMisplaced}
                        </p>
                      </Show>
                    </div>
                  )}
                </For>

                <Show when={itemsForBucket(bucket.id).length === 0}>
                  <p class="rounded-xl border border-dashed border-slate-200 bg-white/70 px-2 py-3 text-center text-[11px] leading-4 text-slate-400">
                    {selectedItem()
                      ? `Toca aquí para colocar «${selectedItem()?.label}».`
                      : 'Toca un concepto del banco y luego este espacio.'}
                  </p>
                </Show>
              </div>
            </div>
          )}
        </For>
      </div>

      <Show when={checked() && !isCorrect()}>
        <FeedbackPanel tone="wrong" title="Revisa estas colocaciones">
          <ul class="space-y-2">
            <For each={misplacedItems()}>
              {(item) => (
                <li>
                  <strong class="font-bold">«{item.label}»:</strong>{' '}
                  {item.hintIfMisplaced}
                </li>
              )}
            </For>
          </ul>
        </FeedbackPanel>
      </Show>

      <Show when={solved()}>
        <FeedbackPanel tone="correct" title="¡Clasificación correcta!">
          <p>{props.data.successExplanation}</p>
        </FeedbackPanel>
      </Show>
    </WidgetFrame>
  );
}
