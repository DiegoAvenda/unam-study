import { query } from '@solidjs/router';

import { getLesson } from '../data/curriculum';
import { clampAnswers, evaluateDiagnostic, findQuestionById } from '../lib/scoring';
import type { GuestPayload, ProgressDTO } from '../types/app';
import { readCurrentUser } from '../server/auth';
import { mergeGuestPayload } from '../server/guest-migration';
import { toProgressDTO } from '../server/mappers';
import {
  completeLesson,
  getProgressForUser,
  recordMistake,
  reviewError,
  saveDiagnosticResult,
} from '../server/store';

export const getMyProgress = query(async (): Promise<ProgressDTO | null> => {
  'use server';
  const user = await readCurrentUser();
  if (!user) return null;
  const progress = await getProgressForUser(user._id.toHexString());
  return progress ? toProgressDTO(progress) : null;
}, 'my-progress');

export async function saveDiagnostic(input: {
  answers: number[];
  completedAt: string;
}): Promise<{ ok: true; progress: ProgressDTO } | { ok: false; error: string }> {
  'use server';
  const user = await readCurrentUser();
  if (!user) {
    return {
      ok: false,
      error: 'Inicia sesión para guardar tu diagnóstico en tu ruta.',
    };
  }

  const answers = clampAnswers(input.answers);
  const evaluation = evaluateDiagnostic(answers);
  const completedAt = new Date(input.completedAt);
  const safeCompletedAt = Number.isNaN(completedAt.getTime())
    ? new Date().toISOString()
    : completedAt.toISOString();

  const progress = await saveDiagnosticResult(user._id.toHexString(), {
    ...evaluation,
    answers,
    completedAt: safeCompletedAt,
  });

  if (!progress) {
    return {
      ok: false,
      error: 'No pudimos guardar tu diagnóstico. Intenta de nuevo.',
    };
  }

  return { ok: true, progress: toProgressDTO(progress) };
}

export async function syncGuestData(
  payload: GuestPayload,
): Promise<{ ok: true } | { ok: false; error: string }> {
  'use server';
  const user = await readCurrentUser();
  if (!user) return { ok: false, error: 'No hay una sesión activa.' };
  try {
    await mergeGuestPayload(user, payload);
    return { ok: true };
  } catch (error) {
    console.error('[Acierto UNAM] Error al sincronizar datos de invitado:', error);
    return { ok: false, error: 'No pudimos sincronizar tu avance.' };
  }
}

export async function recordMistakeAction(input: {
  questionId: string;
}): Promise<{ ok: boolean }> {
  'use server';
  const user = await readCurrentUser();
  if (!user) return { ok: false };
  const question = findQuestionById(input.questionId);
  if (!question) return { ok: false };
  await recordMistake(user._id.toHexString(), {
    questionId: question.id,
    subject: question.subject,
    topic: question.topic,
  });
  return { ok: true };
}

export async function reviewErrorCard(
  questionId: string,
  correct: boolean,
): Promise<
  | {
      ok: true;
      found: boolean;
      removed: boolean;
      consecutiveCorrect: number;
    }
  | { ok: false; error: string }
> {
  'use server';
  const user = await readCurrentUser();
  if (!user) return { ok: false, error: 'Inicia sesión para repasar.' };
  const result = await reviewError(
    user._id.toHexString(),
    questionId,
    correct,
  );
  if (!result) {
    return { ok: false, error: 'No encontramos ese reactivo en tu cola.' };
  }
  return {
    ok: true,
    found: result.found,
    removed: result.removed,
    consecutiveCorrect: result.consecutiveCorrect,
  };
}

export async function completeLessonAction(lessonId: string): Promise<
  | { ok: true; xp: number; alreadyCompleted: boolean }
  | { ok: false; error: string }
> {
  'use server';
  const user = await readCurrentUser();
  if (!user) {
    return { ok: false, error: 'Crea una cuenta para guardar tu avance.' };
  }

  const lesson = getLesson(lessonId);
  if (!lesson) return { ok: false, error: 'La lección no existe.' };
  if (!lesson.free && user.plan !== 'convocatoria') {
    return {
      ok: false,
      error: 'Esta lección requiere el Pase de Convocatoria UNAM.',
    };
  }

  const result = await completeLesson(
    user._id.toHexString(),
    lesson.id,
    lesson.xp,
  );
  if (!result) {
    return { ok: false, error: 'No pudimos guardar tu progreso.' };
  }

  return {
    ok: true,
    xp: lesson.xp,
    alreadyCompleted: result.alreadyCompleted,
  };
}
