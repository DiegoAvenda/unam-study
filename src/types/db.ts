import type { ObjectId } from 'mongodb';

/** Áreas del Concurso de Selección de la UNAM. */
export type UnamArea = 1 | 2 | 3 | 4;

export type Plan = 'free' | 'convocatoria';

export type PaymentMethod = 'oxxo' | 'spei' | 'card';

export interface UserDoc {
  _id: ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  targetArea: UnamArea;
  targetCareerId: string;
  targetScore: number;
  plan: Plan;
  createdAt: Date;
}

export interface SubjectBreakdown {
  correct: number;
  total: number;
}

export interface DiagnosticResultDoc {
  correct: number;
  total: number;
  extrapolatedScore: number;
  subjectBreakdown: Record<string, SubjectBreakdown>;
  completedAt: Date;
}

export interface CompletedLessonDoc {
  lessonId: string;
  xp: number;
  completedAt: Date;
}

export interface ErrorQueueItemDoc {
  questionId: string;
  subject: string;
  topic: string;
  consecutiveCorrect: number;
  lastAttemptAt: Date;
}

export interface ProgressDoc {
  _id: ObjectId;
  userId: ObjectId;
  diagnosticResult?: DiagnosticResultDoc;
  completedLessons: CompletedLessonDoc[];
  errorQueue: ErrorQueueItemDoc[];
  updatedAt: Date;
}

export type CheckoutStatus = 'pending' | 'paid';

export interface CheckoutIntentDoc {
  _id: ObjectId;
  userId: ObjectId;
  paymentMethod: PaymentMethod;
  amountMXN: number;
  referenceCode: string;
  status: CheckoutStatus;
  createdAt: Date;
}
