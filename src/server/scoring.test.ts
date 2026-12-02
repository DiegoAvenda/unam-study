import { describe, expect, it } from 'vitest';

import { DIAGNOSTIC_QUESTIONS } from '../data/diagnostic';
import { LESSONS } from '../data/lessons';
import { AREA_DISTRIBUTION } from '../lib/catalog';
import { evaluateDiagnostic, heatLevel } from '../lib/scoring';

describe('contenido del diagnóstico', () => {
  it('tiene exactamente 24 reactivos', () => {
    expect(DIAGNOSTIC_QUESTIONS).toHaveLength(24);
  });

  it('cada reactivo tiene cuatro opciones y una respuesta válida', () => {
    for (const question of DIAGNOSTIC_QUESTIONS) {
      expect(question.options).toHaveLength(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
      expect(question.explanation.length).toBeGreaterThan(20);
    }
  });

  it('las cuatro áreas suman 120 reactivos', () => {
    for (const area of [1, 2, 3, 4] as const) {
      const total = Object.values(AREA_DISTRIBUTION[area]).reduce(
        (sum, value) => sum + value,
        0,
      );
      expect(total).toBe(120);
    }
  });

  it('el diagnóstico perfecto proyecta 120 aciertos', () => {
    const answers = DIAGNOSTIC_QUESTIONS.map((question) => question.correctIndex);
    const result = evaluateDiagnostic(answers);
    expect(result.correct).toBe(24);
    expect(result.extrapolatedScore).toBe(120);
    expect(result.missed).toHaveLength(0);
  });

  it('un diagnóstico vacío proyecta cero y encola los 24 errores', () => {
    const result = evaluateDiagnostic(DIAGNOSTIC_QUESTIONS.map(() => -1));
    expect(result.correct).toBe(0);
    expect(result.extrapolatedScore).toBe(0);
    expect(result.missed).toHaveLength(24);
  });

  it('clasifica el dominio por porcentaje', () => {
    expect(heatLevel(8, 10)).toBe('dominado');
    expect(heatLevel(5, 10)).toBe('riesgo');
    expect(heatLevel(2, 10)).toBe('critico');
  });
});

describe('contenido de las lecciones', () => {
  it('la unidad de Matemáticas tiene seis lecciones', () => {
    expect(LESSONS).toHaveLength(6);
  });

  it('las lecciones 1 y 2 son gratis y el resto requiere pase', () => {
    expect(LESSONS.filter((lesson) => lesson.free)).toHaveLength(2);
    expect(LESSONS.filter((lesson) => !lesson.free)).toHaveLength(4);
  });

  it('cada lección tiene pasos guiados, práctica y reto UNAM', () => {
    for (const lesson of LESSONS) {
      expect(lesson.guided.length).toBeGreaterThanOrEqual(3);
      expect(lesson.practice.length).toBeGreaterThanOrEqual(3);
      expect(lesson.challenge.options).toHaveLength(4);
      expect(lesson.challenge.unamNote.length).toBeGreaterThan(10);
    }
  });
});
