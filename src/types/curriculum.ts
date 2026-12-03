import type { SubjectId } from '../lib/catalog';
import type { Lesson } from './content';

/**
 * Una lección ya registrada dentro de una materia.
 * Mantiene intacta la interfaz `Lesson` y añade la materia a la que pertenece.
 */
export type CurriculumLesson = Lesson & { subject: SubjectId };

export interface CurriculumUnit {
  id: string;
  subject: SubjectId;
  order: number;
  title: string;
  description: string;
  lessons: CurriculumLesson[];
}

export interface CurriculumSubject {
  id: SubjectId;
  units: CurriculumUnit[];
  lessons: CurriculumLesson[];
}
