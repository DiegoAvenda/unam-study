import type { CurriculumLesson, CurriculumUnit } from '../../types/curriculum';
import { UNIT as U1 } from './espanol/u1';
import { UNIT as U2 } from './espanol/u2';
import { UNIT as U3 } from './espanol/u3';
import { UNIT as U4 } from './espanol/u4';
import { UNIT as U5 } from './espanol/u5';
import { UNIT as U6 } from './espanol/u6';

export const ESPANOL_UNITS: CurriculumUnit[] = [U1, U2, U3, U4, U5, U6];

export const ESPANOL_LESSONS: CurriculumLesson[] = ESPANOL_UNITS.flatMap(
  (unit) => unit.lessons,
);
