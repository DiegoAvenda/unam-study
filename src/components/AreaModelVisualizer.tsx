import { createMemo, createSignal } from 'solid-js';

import MathTex from './MathTex';

export interface AreaModelVisualizerProps {
  class?: string;
}

const X = 4;

/**
 * Modelo de áreas de (x + a)(x + b): el rectángulo grande se divide en
 * cuatro regiones (x², ax, bx y ab). Mover los controles cambia el área
 * de cada región y muestra la suma algebraica.
 */
export default function AreaModelVisualizer(props: AreaModelVisualizerProps) {
  const [a, setA] = createSignal(3);
  const [b, setB] = createSignal(2);

  const scale = createMemo(() => Math.min(34, 230 / (X + Math.max(a(), b()))));
  const width = createMemo(() => (X + a()) * scale());
  const height = createMemo(() => (X + b()) * scale());

  const xSide = createMemo(() => X * scale());
  const aSide = createMemo(() => a() * scale());
  const bSide = createMemo(() => b() * scale());

  const total = createMemo(() => (X + a()) * (X + b()));
  const linear = createMemo(() => a() + b());

  return (
    <div class={['grid gap-4 lg:grid-cols-2', props.class]}>
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
        <div class="space-y-3">
          <div>
            <label class="flex items-center justify-between text-xs font-bold text-slate-600">
              Valor de a <span class="font-mono text-emerald-700">{a()}</span>
            </label>
            <input
              type="range"
              min="0"
              max="5"
              value={a()}
              onInput={(event) => setA(event.currentTarget.valueAsNumber)}
              class="mt-1 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-emerald-600"
            />
          </div>
          <div>
            <label class="flex items-center justify-between text-xs font-bold text-slate-600">
              Valor de b <span class="font-mono text-blue-600">{b()}</span>
            </label>
            <input
              type="range"
              min="0"
              max="5"
              value={b()}
              onInput={(event) => setB(event.currentTarget.valueAsNumber)}
              class="mt-1 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
            />
          </div>
        </div>

        <div class="mt-4 rounded-xl bg-slate-50 p-3">
          <p class="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
            Expresión desarrollada
          </p>
          <div class="mt-2 text-sm text-slate-700">
            <MathTex
              tex={String.raw`(x+${a()})(x+${b()}) = x^2 + ${linear()}x + ${a() * b()}`}
            />
          </div>
          <p class="mt-1 text-[11px] text-slate-500">
            Con x = {X}, el área total es {total()}.
          </p>
        </div>

        <div class="mt-3 grid grid-cols-2 gap-2 text-center text-[11px]">
          <div class="rounded-lg border border-navy/15 bg-navy-50 p-2">
            <p class="font-bold uppercase tracking-wide text-navy">x²</p>
            <p class="font-mono font-bold text-navy">{X * X}</p>
          </div>
          <div class="rounded-lg border border-emerald-200 bg-emerald-50 p-2">
            <p class="font-bold uppercase tracking-wide text-emerald-700">ax</p>
            <p class="font-mono font-bold text-emerald-700">{X * a()}</p>
          </div>
          <div class="rounded-lg border border-blue-200 bg-blue-50 p-2">
            <p class="font-bold uppercase tracking-wide text-blue-700">bx</p>
            <p class="font-mono font-bold text-blue-700">{X * b()}</p>
          </div>
          <div class="rounded-lg border border-gold/30 bg-gold-50 p-2">
            <p class="font-bold uppercase tracking-wide text-gold-600">ab</p>
            <p class="font-mono font-bold text-gold-600">{a() * b()}</p>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
        <p class="text-xs font-bold text-navy">Modelo de áreas</p>
        <p class="mt-1 text-[11px] leading-5 text-slate-500">
          Cada región es un producto parcial. Juntas forman el rectángulo
          completo de base (x + a) y altura (x + b).
        </p>

        <div class="mt-3 flex justify-center overflow-x-auto">
          <svg
            width="260"
            height="260"
            viewBox={`0 0 ${Math.max(260, width() + 40)} ${Math.max(260, height() + 40)}`}
            role="img"
            aria-label={`Rectángulo de base x más ${a()} y altura x más ${b()}`}
          >
            <g transform="translate(18 18)">
              <rect
                x="0"
                y="0"
                width={xSide()}
                height={xSide()}
                fill="#002B7A"
                fill-opacity="0.16"
                stroke="#002B7A"
                stroke-width="2"
              />
              <text
                x={xSide() / 2}
                y={xSide() / 2 + 5}
                text-anchor="middle"
                fill="#002B7A"
                font-size="15"
                font-weight="700"
              >
                x²
              </text>

              <rect
                x={xSide()}
                y="0"
                width={aSide()}
                height={xSide()}
                fill="#059669"
                fill-opacity="0.18"
                stroke="#059669"
                stroke-width="2"
              />
              <text
                x={xSide() + aSide() / 2}
                y={xSide() / 2 + 5}
                text-anchor="middle"
                fill="#047857"
                font-size="13"
                font-weight="700"
              >
                ax
              </text>

              <rect
                x="0"
                y={xSide()}
                width={xSide()}
                height={bSide()}
                fill="#1D4ED8"
                fill-opacity="0.18"
                stroke="#1D4ED8"
                stroke-width="2"
              />
              <text
                x={xSide() / 2}
                y={xSide() + bSide() / 2 + 5}
                text-anchor="middle"
                fill="#1D4ED8"
                font-size="13"
                font-weight="700"
              >
                bx
              </text>

              <rect
                x={xSide()}
                y={xSide()}
                width={aSide()}
                height={bSide()}
                fill="#C59B27"
                fill-opacity="0.22"
                stroke="#C59B27"
                stroke-width="2"
              />
              <text
                x={xSide() + aSide() / 2}
                y={xSide() + bSide() / 2 + 5}
                text-anchor="middle"
                fill="#A9821B"
                font-size="13"
                font-weight="700"
              >
                ab
              </text>
            </g>
          </svg>
        </div>

        <div class="mt-2 flex items-center justify-center gap-2 text-[11px] text-slate-500">
          <span>Base: x + {a()}</span>
          <span>·</span>
          <span>Altura: x + {b()}</span>
        </div>
      </div>
    </div>
  );
}
