import type {
  ErrorQueueItemDoc,
  PaymentMethod,
  Plan,
  UnamArea,
} from './db';

/** Lo que el cliente puede ver de una cuenta. Nunca incluye passwordHash. */
export interface PublicUser {
  id: string;
  name: string;
  email: string;
  targetArea: UnamArea;
  targetCareerId: string;
  targetScore: number;
  plan: Plan;
  createdAt: string;
}

export interface SubjectScore {
  correct: number;
  total: number;
}

export interface DiagnosticResultDTO {
  correct: number;
  total: number;
  extrapolatedScore: number;
  subjectBreakdown: Record<string, SubjectScore>;
  completedAt: string;
}

export interface CompletedLessonDTO {
  lessonId: string;
  xp: number;
  completedAt: string;
}

export interface ErrorQueueItemDTO {
  questionId: string;
  subject: string;
  topic: string;
  consecutiveCorrect: number;
  lastAttemptAt: string;
}

export interface ProgressDTO {
  diagnosticResult: DiagnosticResultDTO | null;
  completedLessons: CompletedLessonDTO[];
  errorQueue: ErrorQueueItemDTO[];
  updatedAt: string;
}

/** Resultado que el diagnóstico manda al servidor (o guarda como invitado). */
export interface DiagnosticSubmission {
  correct: number;
  total: number;
  extrapolatedScore: number;
  subjectBreakdown: Record<string, SubjectScore>;
  completedAt: string;
  answers: number[];
  missed: Array<{ questionId: string; subject: string; topic: string }>;
}

/** Datos que viven en sessionStorage antes de crear una cuenta. */
export interface GuestProfile {
  targetArea: UnamArea;
  targetCareerId: string;
  targetScore: number;
  savedAt: string;
}

export interface GuestLesson {
  lessonId: string;
  xp: number;
  completedAt: string;
}

export interface GuestMistake {
  questionId: string;
  subject: string;
  topic: string;
  lastAttemptAt: string;
}

export interface GuestPayload {
  profile?: GuestProfile;
  diagnostic?: DiagnosticSubmission;
  completedLessons?: GuestLesson[];
  mistakes?: GuestMistake[];
}

export interface CheckoutIntentDTO {
  id: string;
  paymentMethod: PaymentMethod;
  amountMXN: number;
  referenceCode: string;
  status: 'pending' | 'paid';
  createdAt: string;
}

export type ActionResult<T = undefined> =
  | ({ ok: true } & (T extends undefined ? { value?: T } : { value: T }))
  | { ok: false; error: string };

export interface SessionUser {
  _id: string;
  email: string;
}

export type ErrorQueueItem = ErrorQueueItemDoc;
