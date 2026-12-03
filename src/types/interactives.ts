import type { SubjectId } from '../lib/catalog';

export interface InteractiveResult {
  isCorrect: boolean;
  attempts: number;
}

export interface LessonScreenBase {
  id: string;
  subject?: SubjectId;
  instruction: string;
  contextLabel?: string;
  successExplanation: string;
}

/* ------------------------------------------------------------------ */
/* 1. TextHighlighter                                                  */
/* ------------------------------------------------------------------ */

export interface TextHighlighterToken {
  id: string;
  text: string;
  isTarget: boolean;
  feedbackIfWrong?: string;
}

export interface TextHighlighterScreenData extends LessonScreenBase {
  type: 'text-highlighter';
  tokens: TextHighlighterToken[];
  selectionMode: 'single' | 'multiple';
  defaultWrongFeedback: string;
}

/* ------------------------------------------------------------------ */
/* 2. CategorySorter                                                   */
/* ------------------------------------------------------------------ */

export interface CategorySorterBucket {
  id: string;
  title: string;
  subtitle?: string;
}

export interface CategorySorterItem {
  id: string;
  label: string;
  correctBucketId: string;
  hintIfMisplaced: string;
}

export interface CategorySorterScreenData extends LessonScreenBase {
  type: 'category-sorter';
  buckets: CategorySorterBucket[];
  items: CategorySorterItem[];
}

/* ------------------------------------------------------------------ */
/* 3. TimelineCausality                                                */
/* ------------------------------------------------------------------ */

export interface TimelineEvent {
  id: string;
  title: string;
  subtitle?: string;
  correctOrder: number;
  dateOrPhaseReveal: string;
  orderHint: string;
}

export interface TimelineCausalityScreenData extends LessonScreenBase {
  type: 'timeline-causality';
  mode: 'chronological' | 'causal-chain';
  events: TimelineEvent[];
}

/* ------------------------------------------------------------------ */
/* 4. MapZoneSelector                                                  */
/* ------------------------------------------------------------------ */

export interface MapBackdropPath {
  d: string;
  label?: string;
}

export interface MapZone {
  id: string;
  name: string;
  svgPath: string;
  labelCoords: { x: number; y: number };
  isTarget: boolean;
  feedbackIfWrong?: string;
}

export interface MapZoneSelectorScreenData extends LessonScreenBase {
  type: 'map-zone-selector';
  viewBox: string;
  backdropPaths?: MapBackdropPath[];
  zones: MapZone[];
  showZoneNamesBeforeAnswer: boolean;
}

/* ------------------------------------------------------------------ */
/* Union + shared widget contract                                      */
/* ------------------------------------------------------------------ */

export type LessonScreen =
  | TextHighlighterScreenData
  | CategorySorterScreenData
  | TimelineCausalityScreenData
  | MapZoneSelectorScreenData;

export type LessonScreenType = LessonScreen['type'];

export interface InteractiveWidgetProps<T extends LessonScreen> {
  data: T;
  onComplete: (result: InteractiveResult) => void;
}
