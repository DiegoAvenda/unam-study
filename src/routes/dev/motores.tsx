import { Title } from '@solidjs/meta';
import { For, Show, createSignal } from 'solid-js';

import LessonScreenRenderer from '../../components/interactives/LessonScreenRenderer';
import { INTERACTIVE_DEMOS } from '../../data/interactive-demos';
import type {
  InteractiveResult,
  LessonScreenType,
} from '../../types/interactives';

const SCREEN_LABELS: Record<LessonScreenType, string> = {
  'text-highlighter': 'Resaltador de texto',
  'category-sorter': 'Clasificador de conceptos',
  'timeline-causality': 'Línea de tiempo causal',
  'map-zone-selector': 'Selector de zonas en mapa',
};

export default function MotoresPage() {
  const [results, setResults] = createSignal<
    Record<string, InteractiveResult>
  >({});

  return (
    <main class="container-page py-8 sm:py-12">
      <Title>Laboratorio de motores · Acierto UNAM</Title>

      <header class="rounded-3xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
        <span class="badge-navy">Laboratorio interno</span>
        <h1 class="mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">
          Motores interactivos
        </h1>
        <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Cuatro actividades de prueba con contenido de Español, Literatura,
          Historia de México y Geografía. Sirven para validar la interacción
          táctil, el diagnóstico de errores y los estados de éxito.
        </p>
      </header>

      <nav class="mt-6 flex flex-wrap gap-2" aria-label="Motores interactivos">
        <For each={INTERACTIVE_DEMOS}>
          {(demo, index) => (
            <a
              href={`#${demo.id}`}
              class="badge transition hover:border-navy hover:text-navy"
            >
              {index() + 1}. {SCREEN_LABELS[demo.type]}
            </a>
          )}
        </For>
      </nav>

      <div class="mt-8 space-y-8">
        <For each={INTERACTIVE_DEMOS}>
          {(demo, index) => (
            <section id={demo.id} class="scroll-mt-24">
              <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="badge-navy">
                    {index() + 1}. {SCREEN_LABELS[demo.type]}
                  </span>
                  <Show when={demo.contextLabel}>
                    <span class="text-[11px] font-semibold text-slate-500">
                      {demo.contextLabel}
                    </span>
                  </Show>
                </div>

                <Show when={results()[demo.id]}>
                  {(result) => (
                    <span class="badge-green">
                      Completado · {result().attempts} intento
                      {result().attempts === 1 ? '' : 's'}
                    </span>
                  )}
                </Show>
              </div>

              <LessonScreenRenderer
                screen={demo}
                onComplete={(result) =>
                  setResults((previous) => ({
                    ...previous,
                    [demo.id]: result,
                  }))
                }
              />
            </section>
          )}
        </For>
      </div>

      <p class="mt-10 rounded-2xl border border-slate-200 bg-white p-4 text-[11px] leading-5 text-slate-500">
        Página de desarrollo. Los datos viven en{' '}
        <code class="rounded bg-slate-100 px-1 py-0.5">
          src/data/interactive-demos.ts
        </code>{' '}
        y cualquier lección futura puede reutilizar los motores agregando
        <code class="mx-1 rounded bg-slate-100 px-1 py-0.5">screens</code>
        a su objeto <code class="rounded bg-slate-100 px-1 py-0.5">Lesson</code>.
      </p>
    </main>
  );
}
