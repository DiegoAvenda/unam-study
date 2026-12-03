import type { CurriculumLesson, CurriculumUnit } from '../../types/curriculum';
import { UNIT as U1 } from './biologia/u1';
import { UNIT as U2 } from './biologia/u2';
import { UNIT as U3 } from './biologia/u3';
import { UNIT as U4 } from './biologia/u4';
import { UNIT as U5 } from './biologia/u5';
import { UNIT as U6 } from './biologia/u6';

export const BIOLOGIA_UNITS: CurriculumUnit[] = [U1, U2, U3, U4, U5, U6];

export const BIOLOGIA_LESSONS: CurriculumLesson[] = BIOLOGIA_UNITS.flatMap(
  (unit) => unit.lessons,
);
