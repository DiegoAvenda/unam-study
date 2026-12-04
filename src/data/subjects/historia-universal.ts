import type { CurriculumLesson, CurriculumUnit } from '../../types/curriculum';
import { UNIT as U1 } from './historia-universal/u1';
import { UNIT as U2 } from './historia-universal/u2';
import { UNIT as U3 } from './historia-universal/u3';
import { UNIT as U4 } from './historia-universal/u4';
import { UNIT as U5 } from './historia-universal/u5';
import { UNIT as U6 } from './historia-universal/u6';
import { UNIT as U7 } from './historia-universal/u7';
import { UNIT as U8 } from './historia-universal/u8';
import { UNIT as U9 } from './historia-universal/u9';

export const HISTORIA_UNIVERSAL_UNITS: CurriculumUnit[] = [
  U1,
  U2,
  U3,
  U4,
  U5,
  U6,
  U7,
  U8,
  U9,
];

export const HISTORIA_UNIVERSAL_LESSONS: CurriculumLesson[] =
  HISTORIA_UNIVERSAL_UNITS.flatMap((unit) => unit.lessons);
