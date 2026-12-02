import { For, Show, createMemo } from 'solid-js';

import MathTex from './MathTex';

export interface MathTextProps {
  /** Texto mixto; las fórmulas se delimitan con $...$. */
  text?: string;
  /** LaTeX puro (sin delimitadores). */
  tex?: string;
  class?: string;
}

interface Part {
  type: 'text' | 'math';
  value: string;
}

function parseParts(text: string): Part[] {
  const parts: Part[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    const start = text.indexOf('$', cursor);
    if (start === -1) {
      parts.push({ type: 'text', value: text.slice(cursor) });
      break;
    }
    const end = text.indexOf('$', start + 1);
    if (end === -1) {
      parts.push({ type: 'text', value: text.slice(cursor) });
      break;
    }
    if (start > cursor) {
      parts.push({ type: 'text', value: text.slice(cursor, start) });
    }
    const math = text.slice(start + 1, end).trim();
    if (math) parts.push({ type: 'math', value: math });
    cursor = end + 1;
  }

  return parts.length > 0 ? parts : [{ type: 'text', value: text }];
}

/** Texto mixto en español con fórmulas delimitadas por $...$. */
export default function MathText(props: MathTextProps) {
  const parts = createMemo(() => parseParts(props.text ?? ''));

  return (
    <Show
      when={props.tex === undefined}
      fallback={<MathTex tex={props.tex ?? ''} class={props.class} />}
    >
      <span class={props.class}>
        <For each={parts()}>
          {(part) =>
            part.type === 'math' ? (
              <MathTex tex={part.value} class="mx-0.5" />
            ) : (
              <>{part.value}</>
            )
          }
        </For>
      </span>
    </Show>
  );
}
