import { For, Show, createEffect, createMemo, createSignal } from 'solid-js';

import type {
  InteractiveWidgetProps,
  TextHighlighterScreenData,
  TextHighlighterToken,
} from '../../types/interactives';
import FeedbackPanel from './FeedbackPanel';
import WidgetFrame from './WidgetFrame';
import { isPunctuationToken, needsSpaceBetween } from './utils';

export default function TextHighlighterWidget(
  props: InteractiveWidgetProps<TextHighlighterScreenData>,
) {
  const [selectedIds, setSelectedIds] = createSignal<string[]>([]);
  const [checked, setChecked] = createSignal(false);
  const [attempts, setAttempts] = createSignal(0);
  const [solved, setSolved] = createSignal(false);

  const targetIds = createMemo(() =>
    props.data.tokens
      .filter((token) => token.isTarget)
      .map((token) => token.id),
  );

  const wrongSelectedTokens = createMemo(() => {
    if (!checked()) return [];
    const selected = new Set(selectedIds());
    return props.data.tokens.filter(
      (token) => selected.has(token.id) && !token.isTarget,
    );
  });

  const missedTargetTokens = createMemo(() => {
    if (!checked()) return [];
    const selected = new Set(selectedIds());
    return props.data.tokens.filter(
      (token) => token.isTarget && !selected.has(token.id),
    );
  });

  const isCorrect = createMemo(() => {
    const targets = targetIds();
    if (targets.length === 0) return false;
    const selected = new Set(selectedIds());
    return (
      selected.size === targets.length &&
      targets.every((id) => selected.has(id))
    );
  });

  createEffect(
    () => props.data,
    () => {
      setSelectedIds([]);
      setChecked(false);
      setAttempts(0);
      setSolved(false);
    },
  );

  function toggleToken(id: string) {
    if (solved()) return;
    setChecked(false);

    if (props.data.selectionMode === 'single') {
      setSelectedIds((previous) =>
        previous.includes(id) ? [] : [id],
      );
      return;
    }

    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((value) => value !== id)
        : [...previous, id],
    );
  }

  function checkSelection() {
    if (solved() || selectedIds().length === 0) return;
    const nextAttempts = attempts() + 1;
    setAttempts(nextAttempts);
    setChecked(true);

    if (isCorrect()) {
      setSolved(true);
      props.onComplete({ isCorrect: true, attempts: nextAttempts });
    }
  }

  function tokenClass(token: TextHighlighterToken): string {
    const selected = selectedIds().includes(token.id);
    const wrong = checked() && selected && !token.isTarget;
    const missed = checked() && !selected && token.isTarget;
    const correct = solved() && token.isTarget;

    const base =
      'inline-block max-w-full touch-manipulation rounded-lg border align-baseline text-base leading-6 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/15 disabled:cursor-default';
    const padding = isPunctuationToken(token.text)
      ? 'px-0.5 py-0'
      : 'px-2 py-1';

    if (correct) {
      return `${base} ${padding} border-emerald-300 bg-emerald-50 text-emerald-900`;
    }
    if (wrong) {
      return `${base} ${padding} border-red-300 bg-red-50 text-red-900 ring-2 ring-red-100`;
    }
    if (missed) {
      return `${base} ${padding} border-amber-300 bg-amber-50 text-amber-900`;
    }
    if (selected) {
      return `${base} ${padding} border-navy bg-navy text-white shadow-sm`;
    }
    if (isPunctuationToken(token.text)) {
      return `${base} ${padding} border-transparent bg-transparent text-slate-500 hover:bg-slate-100`;
    }
    return `${base} ${padding} border-slate-200 bg-white text-slate-800 hover:border-navy/40 hover:bg-slate-50`;
  }

  function tokenLabel(token: TextHighlighterToken): string {
    if (isPunctuationToken(token.text)) {
      return `Seleccionar signo de puntuación ${token.text}`;
    }
    return selectedIds().includes(token.id)
      ? `Quitar selección de «${token.text}»`
      : `Seleccionar «${token.text}»`;
  }

  return (
    <WidgetFrame
      instruction={props.data.instruction}
      contextLabel={props.data.contextLabel}
      footer={
        <>
          <p class="text-[11px] text-slate-500">
            Intento {attempts()} · {selectedIds().length} seleccionado
            {selectedIds().length === 1 ? '' : 's'}
          </p>
          <button
            type="button"
            class="btn-primary btn-sm"
            disabled={selectedIds().length === 0 || solved()}
            onClick={checkSelection}
          >
            {solved()
              ? '¡Completado!'
              : checked()
                ? 'Comprobar de nuevo'
                : 'Comprobar selección'}
          </button>
        </>
      }
    >
      <div
        class="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-base leading-9 text-slate-800 sm:text-lg"
        role="group"
        aria-label="Texto interactivo"
      >
        <For each={props.data.tokens}>
          {(token, index) => (
            <>
              <Show
                when={
                  index() > 0 &&
                  needsSpaceBetween(
                    props.data.tokens[index() - 1].text,
                    token.text,
                  )
                }
              >
                {' '}
              </Show>
              <button
                type="button"
                class={tokenClass(token)}
                aria-pressed={
                  selectedIds().includes(token.id) ? 'true' : 'false'
                }
                aria-label={tokenLabel(token)}
                disabled={solved()}
                onClick={() => toggleToken(token.id)}
              >
                {token.text}
              </button>
            </>
          )}
        </For>
      </div>

      <Show when={checked() && !isCorrect()}>
        <FeedbackPanel tone="wrong" title="Diagnóstico de tu selección">
          <Show
            when={wrongSelectedTokens().length > 0}
            fallback={<p>{props.data.defaultWrongFeedback}</p>}
          >
            <ul class="space-y-2">
              <For each={wrongSelectedTokens()}>
                {(token) => (
                  <li>
                    <strong class="font-bold">«{token.text}»:</strong>{' '}
                    {token.feedbackIfWrong ??
                      props.data.defaultWrongFeedback}
                  </li>
                )}
              </For>
            </ul>
          </Show>

          <Show when={missedTargetTokens().length > 0}>
            <p class="mt-2 border-t border-red-200/70 pt-2">
              También faltó seleccionar:{' '}
              {missedTargetTokens()
                .map((token) => `«${token.text}»`)
                .join(', ')}
              .
            </p>
          </Show>
        </FeedbackPanel>
      </Show>

      <Show when={solved()}>
        <FeedbackPanel tone="correct" title="¡Correcto!">
          <p>{props.data.successExplanation}</p>
        </FeedbackPanel>
      </Show>
    </WidgetFrame>
  );
}
