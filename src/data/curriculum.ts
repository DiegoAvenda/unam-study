import type { SubjectId } from '../lib/catalog';
import type {
  CurriculumLesson,
  CurriculumSubject,
  CurriculumUnit,
} from '../types/curriculum';
import { LESSONS } from './lessons';
import { MATH_UNIT_2 } from './subjects/matematicas-unit2';
import { MATH_UNIT_3 } from './subjects/matematicas-unit3';
import { MATH_UNIT_4 } from './subjects/matematicas-unit4';
import { ESPANOL_LESSONS, ESPANOL_UNITS } from './subjects/espanol';
import { FISICA_LESSONS, FISICA_UNITS } from './subjects/fisica';
import { QUIMICA_LESSONS, QUIMICA_UNITS } from './subjects/quimica';
import { BIOLOGIA_LESSONS, BIOLOGIA_UNITS } from './subjects/biologia';
import { HISTORIA_MEXICO_LESSONS, HISTORIA_MEXICO_UNITS } from './subjects/historia-mexico';
import {
  HISTORIA_UNIVERSAL_LESSONS,
  HISTORIA_UNIVERSAL_UNITS,
} from './subjects/historia-universal';

/**
 * Las seis lecciones originales de Matemáticas conservan su arreglo para no
 * alterar las pruebas de contenido existentes. Las unidades 2, 3 y 4 se
 * registran desde sus propios módulos y se combinan en el currículo general.
 * Química y Biología se registran desde sus propios módulos con 6 unidades
 * y 12 lecciones cada una.
 */
export const MATH_REGISTERED: CurriculumLesson[] = LESSONS.map((lesson) => ({
  ...lesson,
  subject: 'matematicas',
}));

export const MATH_UNIT: CurriculumUnit = {
  id: 'mate-u1',
  subject: 'matematicas',
  order: 1,
  title: 'Unidad 1 · Álgebra y Ecuaciones',
  description:
    'Exponentes, productos notables, ecuaciones lineales, sistemas y ecuaciones cuadráticas.',
  lessons: MATH_REGISTERED,
};

export const MATH_LESSONS: CurriculumLesson[] = [
  ...MATH_REGISTERED,
  ...MATH_UNIT_2.lessons,
  ...MATH_UNIT_3.lessons,
  ...MATH_UNIT_4.lessons,
];

const MATH_SUBJECT: CurriculumSubject = {
  id: 'matematicas',
  units: [MATH_UNIT, MATH_UNIT_2, MATH_UNIT_3, MATH_UNIT_4],
  lessons: MATH_LESSONS,
};

const ESPANOL_SUBJECT: CurriculumSubject = {
  id: 'espanol',
  units: ESPANOL_UNITS,
  lessons: ESPANOL_LESSONS,
};

const FISICA_SUBJECT: CurriculumSubject = {
  id: 'fisica',
  units: FISICA_UNITS,
  lessons: FISICA_LESSONS,
};

const QUIMICA_SUBJECT: CurriculumSubject = {
  id: 'quimica',
  units: QUIMICA_UNITS,
  lessons: QUIMICA_LESSONS,
};

const BIOLOGIA_SUBJECT: CurriculumSubject = {
  id: 'biologia',
  units: BIOLOGIA_UNITS,
  lessons: BIOLOGIA_LESSONS,
};

const HISTORIA_MEXICO_SUBJECT: CurriculumSubject = {
  id: 'historia-mexico',
  units: HISTORIA_MEXICO_UNITS,
  lessons: HISTORIA_MEXICO_LESSONS,
};

const HISTORIA_UNIVERSAL_SUBJECT: CurriculumSubject = {
  id: 'historia-universal',
  units: HISTORIA_UNIVERSAL_UNITS,
  lessons: HISTORIA_UNIVERSAL_LESSONS,
};

export const CURRICULUM: CurriculumSubject[] = [
  MATH_SUBJECT,
  ESPANOL_SUBJECT,
  FISICA_SUBJECT,
  QUIMICA_SUBJECT,
  BIOLOGIA_SUBJECT,
  HISTORIA_MEXICO_SUBJECT,
  HISTORIA_UNIVERSAL_SUBJECT,
];

export const ALL_LESSONS: CurriculumLesson[] = CURRICULUM.flatMap(
  (subject) => subject.lessons,
);

const LESSON_INDEX = new Map(
  ALL_LESSONS.map((lesson) => [lesson.id, lesson] as const),
);

export function getLesson(id: string | undefined): CurriculumLesson | undefined {
  return id ? LESSON_INDEX.get(id) : undefined;
}

export function getSubjectCurriculum(
  subject: SubjectId,
): CurriculumSubject | undefined {
  return CURRICULUM.find((entry) => entry.id === subject);
}

export function getSubjectLessons(subject: SubjectId): CurriculumLesson[] {
  return getSubjectCurriculum(subject)?.lessons ?? [];
}

export function getNextLesson(
  lesson: CurriculumLesson,
): CurriculumLesson | undefined {
  const subject = getSubjectCurriculum(lesson.subject);
  if (!subject) return undefined;
  const index = subject.lessons.findIndex((entry) => entry.id === lesson.id);
  if (index < 0) return undefined;
  return subject.lessons[index + 1];
}

export function getSubjectUnits(subject: SubjectId): CurriculumUnit[] {
  return getSubjectCurriculum(subject)?.units ?? [];
}
