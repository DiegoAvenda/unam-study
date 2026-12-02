import { For, Show, createMemo, createSignal } from 'solid-js';

import MathTex from './MathTex';

export interface ExponentVisualizerProps {
  class?: string;
}

/**
 * Visualizador de las dos leyes centrales de la lección 1:
 * el producto de potencias suma exponentes y la potencia de una potencia
 * los multiplica. Cada barra representa una unidad de la base.
 */
export default function ExponentVisualizer(props: ExponentVisualizerProps) {
  const [base, setBase] = createSignal(2);
  const [m, setM] = createSignal(3);
  const [n, setN] = createSignal(2);

  const productExponent = createMemo(() => m() + n());
  const powerExponent = createMemo(() => m() * n());
  const productValue = createMemo(() => Math.pow(base(), productExponent()));
  const powerValue = createMemo(() => Math.pow(base(), powerExponent()));

  const productBars = createMemo(() =>
    Array.from({ length: Math.min(productExponent(), 10) }, (_, index) => index),
  );
  const powerGroups = createMemo(() =>
    Array.from({ length: Math.min(n(), 5) }, (_, group) => ({
      group,
      bars: Array.from({ length: Math.min(m(), 5) }, (_, bar) => bar),
    })),
  );

  const unit = 14;
  const barHeight = createMemo(() => base() * unit);

  return (
    <div class={['grid gap-4 lg:grid-cols-2', props.class]}>
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
        <div class="space-y-3">
          <div>
            <label class="flex items-center justify-between text-xs font-bold text-slate-600">
              Base <span class="font-mono text-navy">{base()}</span>
            </label>
            <input
              type="range"
              min="2"
              max="4"
              value={base()}
              onInput={(event) => setBase(event.currentTarget.valueAsNumber)}
              class="mt-1 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-navy"
            />
          </div>
          <div>
            <label class="flex items-center justify-between text-xs font-bold text-slate-600">
              Exponente m <span class="font-mono text-navy">{m()}</span>
            </label>
            <input
              type="range"
              min="1"
              max="4"
              value={m()}
              onInput={(event) => setM(event.currentTarget.valueAsNumber)}
              class="mt-1 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-navy"
            />
          </div>
          <div>
            <label class="flex items-center justify-between text-xs font-bold text-slate-600">
              Exponente n <span class="font-mono text-navy">{n()}</span>
            </label>
            <input
              type="range"
              min="1"
              max="4"
              value={n()}
              onInput={(event) => setN(event.currentTarget.valueAsNumber)}
              class="mt-1 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-navy"
            />
          </div>
        </div>

        <div class="mt-4 rounded-xl bg-slate-50 p-3">
          <p class="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
            Comprobación numérica
          </p>
          <div class="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-700">
            <MathTex tex={String.raw`${base()}^{${m()}} \cdot ${base()}^{${n()}} = ${base()}^{${productExponent()}}`} />
            <span class="text-slate-400">=</span>
            <span class="font-bold text-navy">{productValue()}</span>
          </div>
          <div class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-700">
            <MathTex tex={String.raw`\left(${base()}^{${m()}}\right)^{${n()}} = ${base()}^{${powerExponent()}}`} />
            <span class="text-slate-400">=</span>
            <span class="font-bold text-gold-600">{powerValue()}</span>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
        <div class="flex items-baseline justify-between">
          <p class="text-xs font-bold text-navy">Producto de potencias</p>
          <span class="badge-navy">m + n = {productExponent()}</span>
        </div>
        <p class="mt-1 text-[11px] leading-5 text-slate-500">
          Misma base: se conserva y se <strong>suman</strong> los exponentes.
        </p>

        <div class="mt-4 flex h-36 items-end justify-center gap-1.5 rounded-xl bg-navy-50/60 p-3">
          <For each={productBars()}>
            {(index) => (
              <div
                class="flex flex-col items-center justify-end gap-1"
                title={`${base()}^${index + 1}`}
              >
                <div
                  class="w-5 rounded-t-md transition-all duration-300"
                  style={{
                    height: `${barHeight()}px`,
                    'background-color': index < m() ? '#002B7A' : '#C59B27',
                  }}
                />
                <span class="text-[9px] font-bold text-slate-400">
                  {index < m() ? 'm' : 'n'}
                </span>
              </div>
            )}
          </For>
        </div>
        <Show when={productExponent() > 10}>
          <p class="mt-2 text-[10px] text-slate-400">
            Se muestran las primeras 10 barras para conservar la legibilidad.
          </p>
        </Show>

        <div class="mt-4 border-t border-slate-100 pt-3">
          <div class="flex items-baseline justify-between">
            <p class="text-xs font-bold text-gold-600">Potencia de potencia</p>
            <span class="badge-gold">m × n = {powerExponent()}</span>
          </div>
          <p class="mt-1 text-[11px] leading-5 text-slate-500">
            Se conserva la base y se <strong>multiplican</strong> los exponentes.
          </p>
          <div class="mt-3 flex h-24 items-end justify-center gap-3 rounded-xl bg-gold-50/70 p-3">
            <For each={powerGroups()}>
              {(group) => (
                <div class="flex items-end gap-0.5">
                  <For each={group.bars}>
                    {() => (
                      <div
                        class="w-2.5 rounded-t-sm bg-gold transition-all duration-300"
                        style={{ height: `${barHeight() / 2}px` }}
                      />
                    )}
                  </For>
                </div>
              )}
            </For>
          </div>
        </div>
      </div>
    </div>
  );
}
