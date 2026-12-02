import { Show, createMemo } from 'solid-js';

export interface ScoreGaugeProps {
  score: number;
  target: number;
  max?: number;
}

export default function ScoreGauge(props: ScoreGaugeProps) {
  const max = () => props.max ?? 120;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;

  const ratio = createMemo(() =>
    Math.min(1, Math.max(0, props.score / max())),
  );
  const offset = createMemo(() => circumference * (1 - ratio()));
  const met = createMemo(() => props.score >= props.target);
  const stroke = createMemo(() => (met() ? '#C59B27' : '#002B7A'));

  const targetPoint = createMemo(() => {
    const angle = (Math.min(1, props.target / max()) * 360 - 90) * (Math.PI / 180);
    return {
      x: 60 + radius * Math.cos(angle),
      y: 60 + radius * Math.sin(angle),
    };
  });

  return (
    <div class="flex flex-col items-center">
      <div class="relative h-[148px] w-[148px]">
        <svg viewBox="0 0 120 120" class="h-full w-full" aria-hidden="true">
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            stroke-width="10"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={stroke()}
            stroke-width="10"
            stroke-linecap="round"
            stroke-dasharray={`${circumference} ${circumference}`}
            stroke-dashoffset={offset()}
            transform="rotate(-90 60 60)"
          />
          <circle
            cx={targetPoint().x}
            cy={targetPoint().y}
            r="4"
            fill="#C59B27"
            stroke="#FFFFFF"
            stroke-width="2"
          />
        </svg>
        <div class="absolute inset-0 flex flex-col items-center justify-center">
          <span class="font-display text-4xl font-extrabold leading-none text-navy">
            {props.score}
          </span>
          <span class="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            de {max()}
          </span>
        </div>
      </div>
      <div class="mt-3 flex items-center gap-1.5 text-xs">
        <span class="h-2 w-2 rounded-full bg-gold" />
        <span class="font-semibold text-slate-500">
          Meta: {props.target} aciertos
        </span>
      </div>
      <Show when={!met() && props.target > props.score}>
        <p class="mt-1 text-xs font-semibold text-red-600">
          Faltan {props.target - props.score} aciertos
        </p>
      </Show>
      <Show when={met()}>
        <p class="mt-1 text-xs font-semibold text-emerald-600">
          ¡Meta alcanzada! Sigue consolidando.
        </p>
      </Show>
    </div>
  );
}
