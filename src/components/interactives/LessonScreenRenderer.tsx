import { Match, Switch } from 'solid-js';

import type {
  CategorySorterScreenData,
  InteractiveResult,
  LessonScreen,
  MapZoneSelectorScreenData,
  TextHighlighterScreenData,
  TimelineCausalityScreenData,
} from '../../types/interactives';
import CategorySorterWidget from './CategorySorterWidget';
import MapZoneSelectorWidget from './MapZoneSelectorWidget';
import TextHighlighterWidget from './TextHighlighterWidget';
import TimelineCausalityWidget from './TimelineCausalityWidget';

export interface LessonScreenRendererProps {
  screen: LessonScreen;
  onComplete: (result: InteractiveResult) => void;
}

/**
 * Registro central de motores interactivos.
 * Cualquier lección futura solo necesita agregar `screens` a su objeto Lesson.
 */
export default function LessonScreenRenderer(
  props: LessonScreenRendererProps,
) {
  return (
    <Switch
      fallback={
        <p class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Tipo de actividad no reconocido.
        </p>
      }
    >
      <Match when={props.screen.type === 'text-highlighter'}>
        <TextHighlighterWidget
          data={props.screen as TextHighlighterScreenData}
          onComplete={props.onComplete}
        />
      </Match>

      <Match when={props.screen.type === 'category-sorter'}>
        <CategorySorterWidget
          data={props.screen as CategorySorterScreenData}
          onComplete={props.onComplete}
        />
      </Match>

      <Match when={props.screen.type === 'timeline-causality'}>
        <TimelineCausalityWidget
          data={props.screen as TimelineCausalityScreenData}
          onComplete={props.onComplete}
        />
      </Match>

      <Match when={props.screen.type === 'map-zone-selector'}>
        <MapZoneSelectorWidget
          data={props.screen as MapZoneSelectorScreenData}
          onComplete={props.onComplete}
        />
      </Match>
    </Switch>
  );
}
