import type { JSX } from '@solidjs/web';

export interface FeedbackPanelProps {
  tone: 'correct' | 'wrong' | 'info';
  title: string;
  children: JSX.Element;
}

const TONE_CLASSES: Record<FeedbackPanelProps['tone'], string> = {
  correct: 'border-emerald-200 bg-emerald-50 text-emerald-950',
  wrong: 'border-red-200 bg-red-50 text-red-950',
  info: 'border-slate-200 bg-slate-50 text-slate-700',
};

/**
 * Panel de diagnóstico forense. Se anuncia en lectores de pantalla
 * cuando cambia el resultado de una comprobación.
 */
export default function FeedbackPanel(props: FeedbackPanelProps) {
  return (
    <div
      class={[
        'mt-4 rounded-xl border p-4 text-sm leading-6',
        TONE_CLASSES[props.tone],
      ]}
      role="status"
      aria-live="polite"
    >
      <p class="mb-1 text-[10px] font-extrabold uppercase tracking-wider">
        {props.title}
      </p>
      {props.children}
    </div>
  );
}
