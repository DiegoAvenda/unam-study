import type { JSX } from '@solidjs/web';
import { Show } from 'solid-js';

export interface WidgetFrameProps {
  instruction: string;
  contextLabel?: string;
  children: JSX.Element;
  footer?: JSX.Element;
}

/**
 * Marco visual compartido por los cuatro motores.
 * Presenta el contexto, la instrucción y una zona de acciones inferior.
 */
export default function WidgetFrame(props: WidgetFrameProps) {
  return (
    <section class="rounded-3xl border border-slate-200 bg-white p-4 shadow-card sm:p-6">
      <Show when={props.contextLabel}>
        <p class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-600">
          {props.contextLabel}
        </p>
      </Show>

      <h3 class="mt-1 font-display text-base font-bold leading-6 text-navy sm:text-lg">
        {props.instruction}
      </h3>

      <div class="mt-4">{props.children}</div>

      <Show when={props.footer}>
        <div class="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          {props.footer}
        </div>
      </Show>
    </section>
  );
}
