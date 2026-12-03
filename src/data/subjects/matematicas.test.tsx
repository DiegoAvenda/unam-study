import { describe, expect, it } from 'vitest';

import { findQuestionById } from '../../lib/scoring';
import {
  ALL_LESSONS,
  getLesson,
  getNextLesson,
  getSubjectLessons,
  getSubjectUnits,
} from '../curriculum';
import { LESSONS } from '../lessons';
import { MATH_UNIT_2 } from './matematicas-unit2';
import { MATH_UNIT_3 } from './matematicas-unit3';
import { MATH_UNIT_4 } from './matematicas-unit4';

const NUEVAS_LECCIONES = [
  'mate-u1-l3',
  'mate-u1-l4',
  'mate-u1-l5',
  'mate-u1-l6',
  'mate-u2-l1',
  'mate-u2-l2',
  'mate-u2-l3',
  'mate-u2-l4',
  'mate-u3-l1',
  'mate-u3-l2',
  'mate-u3-l3',
  'mate-u3-l4',
  'mate-u3-l5',
  'mate-u4-l1',
  'mate-u4-l2',
  'mate-u4-l3',
];

describe('currículo de Matemáticas', () => {
  it('conserva las seis lecciones originales y suma las unidades 2, 3 y 4', () => {
    expect(LESSONS).toHaveLength(6);
    expect(MATH_UNIT_2.lessons).toHaveLength(4);
    expect(MATH_UNIT_3.lessons).toHaveLength(5);
    expect(MATH_UNIT_4.lessons).toHaveLength(3);
    expect(getSubjectLessons('matematicas')).toHaveLength(18);
    expect(getSubjectUnits('matematicas')).toHaveLength(4);
  });

  it('las unidades 2, 3 y 4 tienen orden global y materia correctos', () => {
    expect(MATH_UNIT_2.title).toBe(
      'Unidad 2 · Funciones, Logaritmos y Trigonometría',
    );
    expect(MATH_UNIT_2.lessons.map((lesson) => lesson.order)).toEqual([
      7, 8, 9, 10,
    ]);
    expect(MATH_UNIT_3.title).toBe('Unidad 3 · Geometría Analítica');
    expect(MATH_UNIT_3.lessons.map((lesson) => lesson.order)).toEqual([
      11, 12, 13, 14, 15,
    ]);
    expect(MATH_UNIT_4.title).toBe(
      'Unidad 4 · Cálculo Diferencial e Integral',
    );
    expect(MATH_UNIT_4.lessons.map((lesson) => lesson.order)).toEqual([
      16, 17, 18,
    ]);

    for (const unit of [MATH_UNIT_2, MATH_UNIT_3, MATH_UNIT_4]) {
      for (const lesson of unit.lessons) {
        expect(lesson.subject).toBe('matematicas');
        expect(lesson.unit).toBe(unit.title);
        expect(lesson.free).toBe(false);
      }
    }
  });

  it('las dieciséis lecciones ampliadas tienen contenido completo y reto UNAM', () => {
    for (const id of NUEVAS_LECCIONES) {
      const lesson = getLesson(id);
      expect(lesson, `Falta la lección ${id}`).toBeDefined();
      if (!lesson) continue;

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
      }
    }
  });

  it('cada lección nueva tiene cuatro pantallas interactivas con retroalimentación', () => {
    const screenIds: string[] = [];

    for (const id of NUEVAS_LECCIONES) {
      const lesson = getLesson(id);
      const screens = lesson?.screens ?? [];
      expect(screens, `Sin pantallas en ${id}`).toHaveLength(4);

      for (const screen of screens) {
        screenIds.push(screen.id);
        expect(['text-highlighter', 'category-sorter']).toContain(screen.type);
        expect(screen.successExplanation.length).toBeGreaterThan(30);

        if (screen.type === 'text-highlighter') {
          expect(
            screen.tokens.filter((token) => token.isTarget).length,
          ).toBeGreaterThan(0);
          for (const token of screen.tokens) {
            if (!token.isTarget) {
              expect(token.feedbackIfWrong?.length ?? 0).toBeGreaterThan(10);
            }
          }
        }

        if (screen.type === 'category-sorter') {
          expect(screen.buckets.length).toBeGreaterThanOrEqual(2);
          expect(screen.items.length).toBeGreaterThanOrEqual(4);
          const bucketIds = new Set(screen.buckets.map((bucket) => bucket.id));
          for (const item of screen.items) {
            expect(bucketIds.has(item.correctBucketId)).toBe(true);
            expect(item.hintIfMisplaced.length).toBeGreaterThan(10);
          }
        }
      }
    }

    expect(new Set(screenIds).size).toBe(64);
  });

  it('registra las lecciones en el currículo y encadena las unidades', () => {
    for (const id of ['mate-u2-l1', 'mate-u3-l1', 'mate-u4-l3']) {
      expect(ALL_LESSONS.some((lesson) => lesson.id === id)).toBe(true);
    }
    expect(getLesson('mate-u3-l5')?.subject).toBe('matematicas');
    expect(getNextLesson(getLesson('mate-u1-l6')!)?.id).toBe('mate-u2-l1');
    expect(getNextLesson(getLesson('mate-u2-l1')!)?.id).toBe('mate-u2-l2');
    expect(getNextLesson(getLesson('mate-u2-l4')!)?.id).toBe('mate-u3-l1');
    expect(getNextLesson(getLesson('mate-u3-l5')!)?.id).toBe('mate-u4-l1');
    expect(getNextLesson(getLesson('mate-u4-l3')!)).toBeUndefined();
  });

  it('solo las lecciones 1.1 y 1.2 de Matemáticas son gratuitas', () => {
    expect(
      getSubjectLessons('matematicas')
        .filter((lesson) => lesson.free)
        .map((lesson) => lesson.id),
    ).toEqual(['mate-u1-l1', 'mate-u1-l2']);
  });

  it('incluye los retos nuevos en el entrenador de errores', () => {
    for (const id of [
      'mate-u1-l3-r1',
      'mate-u2-l4-r1',
      'mate-u3-l1-r1',
      'mate-u3-l5-r1',
      'mate-u4-l1-r1',
      'mate-u4-l3-r1',
    ]) {
      const review = findQuestionById(id);
      expect(review?.subject).toBe('matematicas');
      expect(review?.options).toHaveLength(4);
    }
  });
});
