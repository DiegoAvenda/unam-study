import type { CurriculumLesson, CurriculumUnit } from '../../types/curriculum';
import { UNIT as U1 } from './quimica/u1';
import { UNIT as U2 } from './quimica/u2';
import { UNIT as U3 } from './quimica/u3';
import { UNIT as U4 } from './quimica/u4';
import { UNIT as U5 } from './quimica/u5';
import { UNIT as U6 } from './quimica/u6';

export const QUIMICA_UNITS: CurriculumUnit[] = [U1, U2, U3, U4, U5, U6];

export const QUIMICA_LESSONS: CurriculumLesson[] = QUIMICA_UNITS.flatMap(
  (unit) => unit.lessons,
);