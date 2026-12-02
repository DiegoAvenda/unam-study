import { For, Show } from 'solid-js';

import { IconCheck, IconX } from './Icons';
import MathText from './MathText';

export interface QuestionCardProps {
  eyebrow?: string;
  title?: string;
  prompt: string;
  options: string[];
  selected?: number | null;
  correctIndex?: number;
  reveal?: boolean;
  disabled?: boolean;
  feedback?: string;
  onSelect?: (index: number) => void;
}

export default function QuestionCard(props: QuestionCardProps) {
  function optionClass(index: number) {
    const selected = props.selected === index;
    const correct = props.reveal && props.correctIndex === index;
    const wrong =
      props.reveal && selected && props.correctIndex !== undefined && props.correctIndex !== index;

    if (correct) {
      return 'border-emerald-400 bg-emerald-50 ring-2 ring-emerald-100';
    }
    if (wrong) {
      return 'border-red-300 bg-red-50 ring-2 ring-red-100';
    }
    if (selected) {
      return 'border-navy bg-navy-50 ring-2 ring-navy/10';
    }
    return 'border-slate-200 bg-white hover:border-navy/40 hover:bg-slate-50';
  }

  function badgeClass(index: number) {
    const selected = props.selected === index;
    const correct = props.reveal && props.correctIndex === index;
    const wrong =
      props.reveal && selected && props.correctIndex !== undefined && props.correctIndex !== index;
    if (correct) return 'bg-emerald-500 text-white';
    if (wrong) return 'bg-red-500 text-white';
    if (selected) return 'bg-navy text-white';
    return 'bg-slate-100 text-slate-600';
  }

  const tone = () => {
    if (props.selected == null || props.correctIndex === undefined) {
      return 'neutral';
    }
    return props.selected === props.correctIndex ? 'correct' : 'wrong';
  };

  return (
    <div>
      <Show when={props.eyebrow}>
        <p class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-600">
          {props.eyebrow}
        </p>
      </Show>
      <Show when={props.title}>
        <h3 class="mt-1 font-display text-lg font-bold text-navy">
          {props.title}
        </h3>
      </Show>
      <div class="mt-2 text-[15px] leading-7 text-slate-800">
        <MathText text={props.prompt} />
      </div>

      <div class="mt-4 space-y-2" role="group" aria-label="Opciones de respuesta">
        <For each={props.options}>
          {(option, index) => (
            <button
              type="button"
              class={[
                'flex w-full items-start gap-3 rounded-xl border p-3 text-left transition',
                optionClass(index()),
                props.disabled ? 'cursor-default' : 'cursor-pointer',
              ]}
              disabled={props.disabled}
              aria-pressed={props.selected === index() ? 'true' : 'false'}
              onClick={() => props.onSelect?.(index())}
            >
              <span
                class={[
                  'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold',
                  badgeClass(index()),
                ]}
              >
                {String.fromCharCode(65 + index())}
              </span>
              <span class="min-w-0 flex-1 text-sm leading-6 text-slate-700">
                <MathText text={option} />
              </span>
              <Show
                when={
                  props.reveal &&
                  (props.correctIndex === index() ||
                    (props.selected === index() &&
                      props.correctIndex !== undefined &&
                      props.correctIndex !== index()))
                }
              >
                <span
                  class={[
                    'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                    props.correctIndex === index()
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-red-100 text-red-700',
                  ]}
                >
                  {props.correctIndex === index() ? (
                    <IconCheck size={13} />
                  ) : (
                    <IconX size={13} />
                  )}
                </span>
              </Show>
            </button>
          )}
        </For>
      </div>

      <Show when={props.reveal && props.feedback}>
        <div
          class={[
            'mt-4 rounded-xl border p-4 text-sm leading-6',
            tone() === 'correct'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : tone() === 'wrong'
                ? 'border-red-200 bg-red-50 text-red-950'
                : 'border-slate-200 bg-slate-50 text-slate-700',
          ]}
        >
          <p class="mb-1 text-[10px] font-extrabold uppercase tracking-wider">
            {tone() === 'correct'
              ? '¡Correcto!'
              : tone() === 'wrong'
                ? 'Diagnóstico del error'
                : 'Explicación'}
          </p>
          <MathText text={props.feedback ?? ''} />
        </div>
      </Show>
    </div>
  );
}
