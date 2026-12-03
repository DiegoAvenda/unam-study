import { describe, expect, it } from 'vitest';

import { findQuestionById } from '../../lib/scoring';
import {
  ALL_LESSONS,
  getLesson,
  getNextLesson,
  getSubjectLessons,
  getSubjectUnits,
} from '../curriculum';
import { QUIMICA_LESSONS, QUIMICA_UNITS } from './quimica';

const RETOS = [
  'quim-u1-l1-r1',
  'quim-u1-l2-r1',
  'quim-u2-l1-r1',
  'quim-u2-l2-r1',
  'quim-u3-l1-r1',
  'quim-u3-l2-r1',
  'quim-u4-l1-r1',
  'quim-u4-l2-r1',
  'quim-u5-l1-r1',
  'quim-u5-l2-r1',
  'quim-u6-l1-r1',
  'quim-u6-l2-r1',
];

describe('currículo de Química', () => {
  it('tiene seis unidades y doce lecciones', () => {
    expect(QUIMICA_UNITS).toHaveLength(6);
    expect(QUIMICA_LESSONS).toHaveLength(12);
    expect(new Set(QUIMICA_LESSONS.map((lesson) => lesson.id)).size).toBe(12);
    expect(getSubjectUnits('quimica')).toHaveLength(6);
    expect(getSubjectLessons('quimica')).toHaveLength(12);
  });

  it('respeta el orden global de las lecciones', () => {
    expect(QUIMICA_LESSONS.map((lesson) => lesson.order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
  });

  it('solo la lección 1.1 es gratuita', () => {
    expect(
      QUIMICA_LESSONS.filter((lesson) => lesson.free).map(
        (lesson) => lesson.id,
      ),
    ).toEqual(['quim-u1-l1']);
  });

  it('cada lección pertenece a la unidad que la contiene', () => {
    for (const unit of QUIMICA_UNITS) {
      expect(unit.lessons).toHaveLength(2);
      for (const lesson of unit.lessons) {
        expect(lesson.unit).toBe(unit.title);
        expect(lesson.subject).toBe('quimica');
        expect(lesson.free).toBe(lesson.id === 'quim-u1-l1');
      }
    }
  });

  it('cada lección tiene conceptos, guiada, práctica y reto UNAM completos', () => {
    for (const lesson of QUIMICA_LESSONS) {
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
    for (const lesson of QUIMICA_LESSONS) {
      const screens = lesson.screens ?? [];
      expect(screens).toHaveLength(4);
      for (const screen of screens) {
        screenIds.push(screen.id);
        expect(['text-highlighter', 'category-sorter']).toContain(screen.type);
        expect(screen.successExplanation.length).toBeGreaterThan(30);
      }
    }
    expect(new Set(screenIds).size).toBe(48);
  });

  it('cada actividad de resaltado tiene objetivos, ids únicos y retroalimentación', () => {
    for (const lesson of QUIMICA_LESSONS) {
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
    for (const lesson of QUIMICA_LESSONS) {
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

  it('registra Química en el currículo central y encadena sus lecciones', () => {
    expect(ALL_LESSONS.some((lesson) => lesson.id === 'quim-u1-l1')).toBe(true);
    expect(getLesson('quim-u4-l2')?.subject).toBe('quimica');
    expect(getNextLesson(getLesson('quim-u1-l1')!)?.id).toBe('quim-u1-l2');
    expect(getNextLesson(getLesson('quim-u1-l2')!)?.id).toBe('quim-u2-l1');
    expect(getNextLesson(getLesson('quim-u5-l2')!)?.id).toBe('quim-u6-l1');
    expect(getNextLesson(getLesson('quim-u6-l2')!)).toBeUndefined();
  });

  it('incluye los retos de Química en el entrenador de errores', () => {
    for (const id of RETOS) {
      const review = findQuestionById(id);
      expect(review, `Falta el reto ${id}`).toBeDefined();
      expect(review?.subject).toBe('quimica');
      expect(review?.options).toHaveLength(4);
    }
  });
});
