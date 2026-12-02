import { Show, createEffect } from 'solid-js';
import type { JSX } from '@solidjs/web';

export interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  labelledBy?: string;
  panelClass?: string;
  children: JSX.Element;
}

export default function ModalShell(props: ModalShellProps) {
  createEffect(
    () => props.open,
    (open) => {
      if (!open) return;
      const handleKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') props.onClose();
      };
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    },
  );

  return (
    <Show when={props.open}>
      <div
        class="modal-backdrop"
        onClick={(event) => {
          if (event.target === event.currentTarget) props.onClose();
        }}
      >
        <div
          class={['modal-panel', props.panelClass]}
          role="dialog"
          aria-modal="true"
          aria-labelledby={props.labelledBy}
        >
          {props.children}
        </div>
      </div>
    </Show>
  );
}
