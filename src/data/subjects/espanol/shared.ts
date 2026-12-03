import type { ChallengeQuestion, GuidedStep } from '../../../types/content';
import type {
  CategorySorterItem,
  CategorySorterScreenData,
  TextHighlighterScreenData,
  TextHighlighterToken,
} from '../../../types/interactives';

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
        : `«${text}» no cumple la función que pide la consigna. Revisa la instrucción y busca los elementos que sí corresponden.`),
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
    subject: 'espanol',
    topic,
    prompt,
    options,
    correctIndex,
    optionFeedback,
    explanation,
    unamNote,
  };
}
