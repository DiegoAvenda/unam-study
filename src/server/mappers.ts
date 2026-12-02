import type { CheckoutIntentDoc, ProgressDoc, UserDoc } from '../types/db';
import type {
  CheckoutIntentDTO,
  ProgressDTO,
  PublicUser,
} from '../types/app';

export function toPublicUser(user: UserDoc): PublicUser {
  return {
    id: user._id.toHexString(),
    name: user.name,
    email: user.email,
    targetArea: user.targetArea,
    targetCareerId: user.targetCareerId,
    targetScore: user.targetScore,
    plan: user.plan,
    createdAt: user.createdAt.toISOString(),
  };
}

export function toProgressDTO(progress: ProgressDoc): ProgressDTO {
  return {
    diagnosticResult: progress.diagnosticResult
      ? {
          correct: progress.diagnosticResult.correct,
          total: progress.diagnosticResult.total,
          extrapolatedScore: progress.diagnosticResult.extrapolatedScore,
          subjectBreakdown: progress.diagnosticResult.subjectBreakdown,
          completedAt: progress.diagnosticResult.completedAt.toISOString(),
        }
      : null,
    completedLessons: progress.completedLessons.map((lesson) => ({
      lessonId: lesson.lessonId,
      xp: lesson.xp,
      completedAt: lesson.completedAt.toISOString(),
    })),
    errorQueue: progress.errorQueue.map((item) => ({
      questionId: item.questionId,
      subject: item.subject,
      topic: item.topic,
      consecutiveCorrect: item.consecutiveCorrect,
      lastAttemptAt: item.lastAttemptAt.toISOString(),
    })),
    updatedAt: progress.updatedAt.toISOString(),
  };
}

export function toCheckoutIntentDTO(
  intent: CheckoutIntentDoc,
): CheckoutIntentDTO {
  return {
    id: intent._id.toHexString(),
    paymentMethod: intent.paymentMethod,
    amountMXN: intent.amountMXN,
    referenceCode: intent.referenceCode,
    status: intent.status,
    createdAt: intent.createdAt.toISOString(),
  };
}
