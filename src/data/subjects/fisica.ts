import type { CurriculumLesson, CurriculumUnit } from '../../types/curriculum';
import { UNIT as U1 } from './fisica/u1';
import { UNIT as U2 } from './fisica/u2';
import { UNIT as U3 } from './fisica/u3';
import { UNIT as U4 } from './fisica/u4';
import { UNIT as U5 } from './fisica/u5';

export const FISICA_UNITS: CurriculumUnit[] = [U1, U2, U3, U4, U5];

export const FISICA_LESSONS: CurriculumLesson[] = FISICA_UNITS.flatMap(
  (unit) => unit.lessons,
);
