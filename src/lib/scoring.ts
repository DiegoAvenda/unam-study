import { ALL_LESSONS } from '../data/curriculum';
import { DIAGNOSTIC_QUESTIONS } from '../data/diagnostic';
import type { SubjectId } from './catalog';
import { DIAGNOSTIC_DISTRIBUTION } from './catalog';
import type { PracticeQuestion } from '../types/content';

export interface DiagnosticEvaluation {
  correct: number;
  total: number;
  extrapolatedScore: number;
  subjectBreakdown: Record<
    string,
    { correct: number; total: number }
  >;
  missed: Array<{ questionId: string; subject: SubjectId; topic: string }>;
}

export function evaluateDiagnostic(answers: number[]): DiagnosticEvaluation {
  const subjectBreakdown: Record<
    string,
    { correct: number; total: number }
  > = {};
  for (const [subject, total] of Object.entries(DIAGNOSTIC_DISTRIBUTION)) {
    subjectBreakdown[subject] = { correct: 0, total };
  }

  let correct = 0;
  const missed: DiagnosticEvaluation['missed'] = [];

  DIAGNOSTIC_QUESTIONS.forEach((question, index) => {
    const answer = answers[index];
    const isCorrect = answer === question.correctIndex;
    if (isCorrect) {
      correct += 1;
      subjectBreakdown[question.subject].correct += 1;
    } else {
      missed.push({
        questionId: question.id,
        subject: question.subject,
        topic: question.topic,
      });
    }
  });

  return {
    correct,
    total: DIAGNOSTIC_QUESTIONS.length,
    extrapolatedScore: Math.round(
      (correct / DIAGNOSTIC_QUESTIONS.length) * 120,
    ),
    subjectBreakdown,
    missed,
  };
}

export interface ReviewQuestion {
  id: string;
  subject: SubjectId;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  optionFeedback: string[];
  explanation: string;
}

const QUESTION_INDEX = new Map<string, ReviewQuestion>();

for (const question of DIAGNOSTIC_QUESTIONS) {
  QUESTION_INDEX.set(question.id, {
    id: question.id,
    subject: question.subject,
    topic: question.topic,
    prompt: question.prompt,
    options: question.options,
    correctIndex: question.correctIndex,
    optionFeedback: question.options.map((_, index) =>
      index === question.correctIndex
        ? `Respuesta correcta. ${question.explanation}`
        : `Incorrecto. ${question.explanation}`,
    ),
    explanation: question.explanation,
  });
}

function addPractice(question: PracticeQuestion) {
  QUESTION_INDEX.set(question.id, {
    id: question.id,
    subject: question.subject,
    topic: question.topic,
    prompt: question.prompt,
    options: question.options,
    correctIndex: question.correctIndex,
    optionFeedback: question.optionFeedback,
    explanation: question.explanation,
  });
}

for (const lesson of ALL_LESSONS) {
  for (const question of lesson.practice) addPractice(question);
  addPractice(lesson.challenge);
}

export function findQuestionById(id: string): ReviewQuestion | undefined {
  return QUESTION_INDEX.get(id);
}

export type HeatLevel = 'dominado' | 'riesgo' | 'critico';

export function heatLevel(correct: number, total: number): HeatLevel {
  if (total === 0) return 'critico';
  const percent = correct / total;
  if (percent >= 0.7) return 'dominado';
  if (percent >= 0.4) return 'riesgo';
  return 'critico';
}

export function heatLabel(level: HeatLevel): string {
  if (level === 'dominado') return 'Dominado';
  if (level === 'riesgo') return 'En riesgo';
  return 'Crítico';
}

export function clampAnswers(answers: unknown): number[] {
  if (!Array.isArray(answers)) return [];
  return DIAGNOSTIC_QUESTIONS.map((_, index) => {
    const value = answers[index];
    return typeof value === 'number' && Number.isInteger(value) ? value : -1;
  });
}
