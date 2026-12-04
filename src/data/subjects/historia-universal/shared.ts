import type { ChallengeQuestion, GuidedStep } from '../../../types/content';
import type {
  CategorySorterItem,
  CategorySorterScreenData,
  TextHighlighterScreenData,
  TextHighlighterToken,
  TimelineCausalityScreenData,
  TimelineEvent,
} from '../../../types/interactives';

/**
 * Utilidades de contenido para Historia Universal. Los motores interactivos
 * reciben texto plano; las fórmulas con LaTeX se reservan para los campos que
 * se renderizan con MathText (concepto, guiada, práctica y reto).
 */
export function t(
  id: string,
  text: string,
  isTarget = false,
  feedbackIfWrong?: string,
): TextHighlighterToken {
  return {
    id,
    text,
    isTarget,
    feedbackIfWrong:
      feedbackIfWrong ??
      (isTarget
        ? undefined
        : `«${text}» no es la pista histórica que pide la consigna. Revisa qué hecho, corriente o proceso describe el enunciado.`),
  };
}

export function item(
  id: string,
  label: string,
  correctBucketId: string,
  hintIfMisplaced: string,
): CategorySorterItem {
  return { id, label, correctBucketId, hintIfMisplaced };
}

export function textScreen(
  data: TextHighlighterScreenData,
): TextHighlighterScreenData {
  return data;
}

export function sorterScreen(
  data: CategorySorterScreenData,
): CategorySorterScreenData {
  return data;
}

export function timelineScreen(
  data: TimelineCausalityScreenData,
): TimelineCausalityScreenData {
  return data;
}

export function event(
  id: string,
  title: string,
  correctOrder: number,
  dateOrPhaseReveal: string,
  orderHint: string,
  subtitle?: string,
): TimelineEvent {
  return { id, title, subtitle, correctOrder, dateOrPhaseReveal, orderHint };
}

export function guided(
  id: string,
  title: string,
  prompt: string,
  chips: string[],
  correctChip: number,
  chipFeedback: string[],
): GuidedStep {
  return { id, title, prompt, chips, correctChip, chipFeedback };
}

export function challenge(
  id: string,
  topic: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  optionFeedback: string[],
  explanation: string,
  unamNote: string,
): ChallengeQuestion {
  return {
    id,
    subject: 'historia-universal',
    topic,
    prompt,
    options,
    correctIndex,
    optionFeedback,
    explanation,
    unamNote,
  };
}
