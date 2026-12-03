import type { GuestPayload } from '../types/app';
import type { UserDoc } from '../types/db';
import { getCareer } from '../lib/catalog';
import { getLesson } from '../data/curriculum';
import { clampAnswers, evaluateDiagnostic, findQuestionById } from '../lib/scoring';
import {
  completeLesson,
  recordMistake,
  saveDiagnosticResult,
  updateUserTarget,
} from './store';

function isArea(value: unknown): value is 1 | 2 | 3 | 4 {
  return value === 1 || value === 2 || value === 3 || value === 4;
}

function safeDate(value: unknown): string {
  if (typeof value === 'string') {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date.toISOString();
  }
  return new Date().toISOString();
}

/**
 * Migra los datos que el invitado guardó en sessionStorage. Se ejecuta al
 * registrarse, al iniciar sesión y desde el sincronizador global de la app.
 * Recalcula el diagnóstico en el servidor para no confiar en el cliente.
 */
export async function mergeGuestPayload(
  user: UserDoc,
  payload: GuestPayload | null | undefined,
): Promise<boolean> {
  if (!payload) return false;
  let merged = false;

  if (payload.profile && isArea(payload.profile.targetArea)) {
    const career = getCareer(payload.profile.targetCareerId);
    if (career && career.area === payload.profile.targetArea) {
      const updated = await updateUserTarget(
        user._id.toHexString(),
        payload.profile.targetArea,
        career.id,
        career.minScore,
      );
      if (updated) {
        user.targetArea = updated.targetArea;
        user.targetCareerId = updated.targetCareerId;
        user.targetScore = updated.targetScore;
        merged = true;
      }
    }
  }

  if (payload.diagnostic?.answers) {
    const answers = clampAnswers(payload.diagnostic.answers);
    const evaluation = evaluateDiagnostic(answers);
    const completedAt = safeDate(payload.diagnostic.completedAt);
    await saveDiagnosticResult(user._id.toHexString(), {
      ...evaluation,
      completedAt,
      answers,
    });
    merged = true;
  }

  if (Array.isArray(payload.completedLessons)) {
    for (const entry of payload.completedLessons) {
      const lesson = getLesson(entry.lessonId);
      if (!lesson) continue;
      if (!lesson.free && user.plan !== 'convocatoria') continue;
      await completeLesson(user._id.toHexString(), lesson.id, lesson.xp);
      merged = true;
    }
  }

  if (Array.isArray(payload.mistakes)) {
    const seen = new Set<string>();
    for (const entry of payload.mistakes) {
      if (seen.has(entry.questionId)) continue;
      const question = findQuestionById(entry.questionId);
      if (!question) continue;
      seen.add(entry.questionId);
      await recordMistake(user._id.toHexString(), {
        questionId: question.id,
        subject: question.subject,
        topic: question.topic,
      });
      merged = true;
    }
  }

  return merged;
}
