import type { CurriculumLesson, CurriculumUnit } from '../../types/curriculum';
import { UNIT as U1 } from './historia-mexico/u1';
import { UNIT as U2 } from './historia-mexico/u2';
import { UNIT as U3 } from './historia-mexico/u3';
import { UNIT as U4 } from './historia-mexico/u4';
import { UNIT as U5 } from './historia-mexico/u5';
import { UNIT as U6 } from './historia-mexico/u6';
import { UNIT as U7 } from './historia-mexico/u7';

export const HISTORIA_MEXICO_UNITS: CurriculumUnit[] = [U1, U2, U3, U4, U5, U6, U7];

export const HISTORIA_MEXICO_LESSONS: CurriculumLesson[] = HISTORIA_MEXICO_UNITS.flatMap(
  (unit) => unit.lessons,
);
