import { describe, expect, it } from 'vitest';

import { findQuestionById } from '../../lib/scoring';
import {
  ALL_LESSONS,
  getLesson,
  getNextLesson,
  getSubjectLessons,
} from '../curriculum';
import { ESPANOL_LESSONS, ESPANOL_UNITS } from './espanol';

describe('currículo de Español', () => {
  it('tiene seis unidades y doce lecciones', () => {
    expect(ESPANOL_UNITS).toHaveLength(6);
    expect(ESPANOL_LESSONS).toHaveLength(12);
    expect(new Set(ESPANOL_LESSONS.map((lesson) => lesson.id)).size).toBe(12);
  });

  it('respeta el orden global de las lecciones', () => {
    expect(ESPANOL_LESSONS.map((lesson) => lesson.order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
  });

  it('solo las lecciones 1.1 y 1.2 son gratuitas', () => {
    expect(
      ESPANOL_LESSONS.filter((lesson) => lesson.free).map(
        (lesson) => lesson.id,
      ),
    ).toEqual(['esp-u1-l1', 'esp-u1-l2']);
  });

  it('cada lección pertenece a la unidad que la contiene', () => {
    for (const unit of ESPANOL_UNITS) {
      expect(unit.lessons).toHaveLength(2);
      for (const lesson of unit.lessons) {
        expect(lesson.unit).toBe(unit.title);
        expect(lesson.subject).toBe('espanol');
      }
    }
  });

  it('cada lección tiene conceptos, dos pasos guiados y un reto UNAM', () => {
    for (const lesson of ESPANOL_LESSONS) {
      expect(lesson.objectives).toHaveLength(3);
      expect(lesson.concept?.body.length ?? 0).toBeGreaterThan(80);
      expect(lesson.guided).toHaveLength(2);
      expect(lesson.challenge.options).toHaveLength(4);
      expect(lesson.challenge.optionFeedback).toHaveLength(4);
      expect(lesson.challenge.unamNote.length).toBeGreaterThan(10);

      for (const step of lesson.guided) {
        expect(step.chips).toHaveLength(4);
        expect(step.chipFeedback).toHaveLength(4);
        expect(step.correctChip).toBeGreaterThanOrEqual(0);
        expect(step.correctChip).toBeLessThan(4);
      }
    }
  });

  it('cada lección tiene cuatro pantallas interactivas de Español', () => {
    const screenIds: string[] = [];
    for (const lesson of ESPANOL_LESSONS) {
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

  it('cada actividad de resaltado tiene objetivos y retroalimentación para distractores', () => {
    for (const lesson of ESPANOL_LESSONS) {
      for (const screen of lesson.screens ?? []) {
        if (screen.type !== 'text-highlighter') continue;
        expect(screen.tokens.filter((token) => token.isTarget).length).toBeGreaterThan(0);
        for (const token of screen.tokens) {
          if (!token.isTarget) {
            expect(token.feedbackIfWrong?.length ?? 0).toBeGreaterThan(10);
          }
        }
      }
    }
  });

  it('cada clasificación tiene categorías válidas y pistas de error', () => {
    for (const lesson of ESPANOL_LESSONS) {
      for (const screen of lesson.screens ?? []) {
        if (screen.type !== 'category-sorter') continue;
        expect(screen.buckets.length).toBeGreaterThanOrEqual(2);
        expect(screen.items.length).toBeGreaterThanOrEqual(4);
        const bucketIds = new Set(screen.buckets.map((bucket) => bucket.id));
        for (const item of screen.items) {
          expect(bucketIds.has(item.correctBucketId)).toBe(true);
          expect(item.hintIfMisplaced.length).toBeGreaterThan(10);
        }
      }
    }
  });

  it('registra Español en el currículo central y resuelve sus lecciones', () => {
    expect(getSubjectLessons('espanol')).toHaveLength(12);
    expect(ALL_LESSONS.some((lesson) => lesson.id === 'esp-u1-l1')).toBe(true);
    expect(getLesson('esp-u4-l1')?.subject).toBe('espanol');
    expect(getLesson('mate-u1-l1')?.subject).toBe('matematicas');
  });

  it('encadena la siguiente lección dentro de la misma materia', () => {
    const first = getLesson('esp-u1-l1');
    const second = getLesson('esp-u1-l2');
    const last = getLesson('esp-u6-l2');

    expect(first).toBeDefined();
    expect(second).toBeDefined();
    expect(last).toBeDefined();
    expect(getNextLesson(first!)?.id).toBe('esp-u1-l2');
    expect(getNextLesson(second!)?.id).toBe('esp-u2-l1');
    expect(getNextLesson(last!)).toBeUndefined();
  });

  it('registra los retos de Español en el índice del entrenador de errores', () => {
    const review = findQuestionById('esp-u1-l1-r1');
    expect(review?.subject).toBe('espanol');
    expect(review?.options).toHaveLength(4);
  });
});
