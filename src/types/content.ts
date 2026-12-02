import type { SubjectId } from '../lib/catalog';

export interface DiagnosticQuestion {
  id: string;
  subject: SubjectId;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GuidedStep {
  id: string;
  title: string;
  prompt: string;
  chips: string[];
  correctChip: number;
  chipFeedback: string[];
}

export interface PracticeQuestion {
  id: string;
  subject: SubjectId;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  optionFeedback: string[];
  explanation: string;
}

export interface ChallengeQuestion extends PracticeQuestion {
  unamNote: string;
}

export type VisualKind = 'exponents' | 'area-model' | 'concept';

export interface LessonConcept {
  title: string;
  body: string;
  examples: Array<{ tex: string; caption: string }>;
}

export interface Lesson {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  unit: string;
  minutes: number;
  xp: number;
  free: boolean;
  visual: VisualKind;
  objectives: string[];
  concept?: LessonConcept;
  guided: GuidedStep[];
  practice: PracticeQuestion[];
  challenge: ChallengeQuestion;
}
