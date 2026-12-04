import { describe, expect, it } from 'vitest';

import { findQuestionById } from '../../lib/scoring';
import {
  ALL_LESSONS,
  getLesson,
  getNextLesson,
  getSubjectLessons,
  getSubjectUnits,
} from '../curriculum';
import {
  HISTORIA_UNIVERSAL_LESSONS,
  HISTORIA_UNIVERSAL_UNITS,
} from './historia-universal';

const RETOS = [
  'huni-u1-l1-r1',
  'huni-u1-l2-r1',
  'huni-u2-l1-r1',
  'huni-u2-l2-r1',
  'huni-u3-l1-r1',
  'huni-u3-l2-r1',
  'huni-u4-l1-r1',
  'huni-u4-l2-r1',
  'huni-u5-l1-r1',
  'huni-u5-l2-r1',
  'huni-u6-l1-r1',
  'huni-u6-l2-r1',
  'huni-u7-l1-r1',
  'huni-u7-l2-r1',
  'huni-u8-l1-r1',
  'huni-u8-l2-r1',
  'huni-u9-l1-r1',
  'huni-u9-l2-r1',
];

describe('currículo de Historia Universal', () => {
  it('tiene nueve unidades y dieciocho lecciones', () => {
    expect(HISTORIA_UNIVERSAL_UNITS).toHaveLength(9);
    expect(HISTORIA_UNIVERSAL_LESSONS).toHaveLength(18);
    expect(
      new Set(HISTORIA_UNIVERSAL_LESSONS.map((lesson) => lesson.id)).size,
    ).toBe(18);
    expect(getSubjectUnits('historia-universal')).toHaveLength(9);
    expect(getSubjectLessons('historia-universal')).toHaveLength(18);
  });

  it('respeta el orden global de las lecciones', () => {
    expect(HISTORIA_UNIVERSAL_LESSONS.map((lesson) => lesson.order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
    ]);
  });

  it('solo la lección 1.1 es gratuita', () => {
    expect(
      HISTORIA_UNIVERSAL_LESSONS.filter((lesson) => lesson.free).map(
        (lesson) => lesson.id,
      ),
    ).toEqual(['huni-u1-l1']);
  });

  it('cada lección pertenece a la unidad que la contiene', () => {
    for (const unit of HISTORIA_UNIVERSAL_UNITS) {
      expect(unit.lessons).toHaveLength(2);
      for (const lesson of unit.lessons) {
        expect(lesson.unit).toBe(unit.title);
        expect(lesson.subject).toBe('historia-universal');
        expect(lesson.free).toBe(lesson.id === 'huni-u1-l1');
      }
    }
  });

  it('cada lección tiene conceptos, guiada, práctica y reto UNAM completos', () => {
    for (const lesson of HISTORIA_UNIVERSAL_LESSONS) {
      expect(lesson.objectives).toHaveLength(3);
      expect(lesson.concept?.body.length ?? 0).toBeGreaterThan(80);
      expect(lesson.guided.length).toBeGreaterThanOrEqual(3);
      expect(lesson.practice.length).toBeGreaterThanOrEqual(3);
      expect(lesson.challenge.options).toHaveLength(4);
      expect(lesson.challenge.optionFeedback).toHaveLength(4);
      expect(lesson.challenge.unamNote.length).toBeGreaterThan(10);

      for (const step of lesson.guided) {
        expect(step.chips).toHaveLength(4);
        expect(step.chipFeedback).toHaveLength(4);
        expect(step.correctChip).toBeGreaterThanOrEqual(0);
        expect(step.correctChip).toBeLessThan(4);
      }

      for (const question of lesson.practice) {
        expect(question.options).toHaveLength(4);
        expect(question.optionFeedback).toHaveLength(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
        expect(question.explanation.length).toBeGreaterThan(10);
      }
    }
  });

  it('cada lección tiene cuatro pantallas interactivas únicas', () => {
    const screenIds: string[] = [];
    for (const lesson of HISTORIA_UNIVERSAL_LESSONS) {
      const screens = lesson.screens ?? [];
      expect(screens).toHaveLength(4);
      for (const screen of screens) {
        screenIds.push(screen.id);
        expect([
          'text-highlighter',
          'category-sorter',
          'timeline-causality',
        ]).toContain(screen.type);
        expect(screen.successExplanation.length).toBeGreaterThan(30);
      }
    }
    expect(new Set(screenIds).size).toBe(72);
  });

  it('cada actividad de resaltado tiene objetivos, ids únicos y retroalimentación', () => {
    for (const lesson of HISTORIA_UNIVERSAL_LESSONS) {
      for (const screen of lesson.screens ?? []) {
        if (screen.type !== 'text-highlighter') continue;
        const tokenIds = screen.tokens.map((token) => token.id);
        expect(new Set(tokenIds).size).toBe(tokenIds.length);
        expect(
          screen.tokens.filter((token) => token.isTarget).length,
        ).toBeGreaterThan(0);
        for (const token of screen.tokens) {
          if (!token.isTarget) {
            expect(token.feedbackIfWrong?.length ?? 0).toBeGreaterThan(10);
          }
        }
      }
    }
  });

  it('cada clasificación tiene categorías válidas, ids únicos y pistas', () => {
    for (const lesson of HISTORIA_UNIVERSAL_LESSONS) {
      for (const screen of lesson.screens ?? []) {
        if (screen.type !== 'category-sorter') continue;
        expect(screen.buckets.length).toBeGreaterThanOrEqual(2);
        expect(screen.items.length).toBeGreaterThanOrEqual(4);
        const bucketIds = new Set(screen.buckets.map((bucket) => bucket.id));
        expect(bucketIds.size).toBe(screen.buckets.length);
        const itemIds = screen.items.map((entry) => entry.id);
        expect(new Set(itemIds).size).toBe(itemIds.length);
        for (const entry of screen.items) {
          expect(bucketIds.has(entry.correctBucketId)).toBe(true);
          expect(entry.hintIfMisplaced.length).toBeGreaterThan(10);
        }
      }
    }
  });

  it('cada línea de tiempo tiene eventos ordenados y ids únicos', () => {
    for (const lesson of HISTORIA_UNIVERSAL_LESSONS) {
      for (const screen of lesson.screens ?? []) {
        if (screen.type !== 'timeline-causality') continue;
        const ids = screen.events.map((entry) => entry.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect(screen.events.length).toBeGreaterThanOrEqual(4);
        const orders = screen.events
          .map((entry) => entry.correctOrder)
          .sort((a, b) => a - b);
        expect(orders).toEqual(
          Array.from({ length: screen.events.length }, (_, index) => index + 1),
        );
        for (const entry of screen.events) {
          expect(entry.orderHint.length).toBeGreaterThan(10);
          expect(entry.dateOrPhaseReveal.length).toBeGreaterThan(2);
        }
      }
    }
  });

  it('registra Historia Universal en el currículo central y encadena sus lecciones', () => {
    expect(ALL_LESSONS.some((lesson) => lesson.id === 'huni-u1-l1')).toBe(true);
    expect(getLesson('huni-u9-l2')?.subject).toBe('historia-universal');
    expect(getNextLesson(getLesson('huni-u1-l1')!)?.id).toBe('huni-u1-l2');
    expect(getNextLesson(getLesson('huni-u1-l2')!)?.id).toBe('huni-u2-l1');
    expect(getNextLesson(getLesson('huni-u8-l2')!)?.id).toBe('huni-u9-l1');
    expect(getNextLesson(getLesson('huni-u9-l1')!)?.id).toBe('huni-u9-l2');
    expect(getNextLesson(getLesson('huni-u9-l2')!)).toBeUndefined();
  });

  it('incluye los retos de Historia Universal en el entrenador de errores', () => {
    for (const id of RETOS) {
      const review = findQuestionById(id);
      expect(review, `Falta el reto ${id}`).toBeDefined();
      expect(review?.subject).toBe('historia-universal');
      expect(review?.options).toHaveLength(4);
    }
  });
});
