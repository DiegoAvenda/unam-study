import { createEffect, createMemo } from 'solid-js';
import katex from 'katex';

export interface MathTexProps {
  tex: string;
  displayMode?: boolean;
  class?: string;
}

/**
 * Renderiza LaTeX con KaTeX. El HTML inicial se calcula en el render (para
 * SSR) y el efecto de dos funciones de Solid 2 mantiene el DOM sincronizado
 * cuando cambian `tex` o `displayMode`.
 */
export default function MathTex(props: MathTexProps) {
  let element: HTMLSpanElement | undefined;

  const render = (tex: string, displayMode: boolean) =>
    katex.renderToString(tex, {
      throwOnError: false,
      displayMode,
      strict: 'ignore',
      output: 'html',
    });

  const html = createMemo(() =>
    render(props.tex, props.displayMode === true),
  );

  createEffect(
    () => [props.tex, props.displayMode] as const,
    ([tex, displayMode]) => {
      if (!element) return;
      element.innerHTML = render(tex, displayMode === true);
    },
  );

  return (
    <span
      ref={element}
      class={props.class}
      {...{ innerHTML: html() }}
      data-display={props.displayMode ? 'block' : 'inline'}
    />
  );
}
