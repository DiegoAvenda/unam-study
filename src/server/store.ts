import { ObjectId } from 'mongodb';

import type {
  CheckoutIntentDoc,
  CompletedLessonDoc,
  DiagnosticResultDoc,
  ErrorQueueItemDoc,
  PaymentMethod,
  Plan,
  ProgressDoc,
  UnamArea,
  UserDoc,
} from '../types/db';
import type { DiagnosticSubmission } from '../types/app';
import { getCollection, getMemoryStore } from './db';

export class DuplicateEmailError extends Error {
  constructor() {
    super('Ya existe una cuenta con este correo.');
    this.name = 'DuplicateEmailError';
  }
}

function toObjectId(value: string): ObjectId | null {
  return ObjectId.isValid(value) ? new ObjectId(value) : null;
}

function isDuplicateKey(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: number }).code === 11000
  );
}

// ---------------------------------------------------------------------------
// Usuarios
// ---------------------------------------------------------------------------

export async function findUserByEmail(email: string): Promise<UserDoc | null> {
  const normalized = email.trim().toLowerCase();
  const users = await getCollection<UserDoc>('users');
  if (!users) {
    return (
      getMemoryStore().users.find((user) => user.email === normalized) ?? null
    );
  }
  return users.findOne({ email: normalized });
}

export async function findUserById(id: string): Promise<UserDoc | null> {
  const objectId = toObjectId(id);
  if (!objectId) return null;
  const users = await getCollection<UserDoc>('users');
  if (!users) {
    return (
      getMemoryStore().users.find(
        (user) => user._id.toHexString() === objectId.toHexString(),
      ) ?? null
    );
  }
  return users.findOne({ _id: objectId });
}

export interface CreateUserInput {
  name: string;
  email: string;
  passwordHash: string;
  targetArea: UnamArea;
  targetCareerId: string;
  targetScore: number;
}

export async function createUser(input: CreateUserInput): Promise<UserDoc> {
  const user: UserDoc = {
    _id: new ObjectId(),
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    passwordHash: input.passwordHash,
    targetArea: input.targetArea,
    targetCareerId: input.targetCareerId,
    targetScore: input.targetScore,
    plan: 'free',
    createdAt: new Date(),
  };

  const users = await getCollection<UserDoc>('users');
  if (!users) {
    const store = getMemoryStore();
    if (store.users.some((existing) => existing.email === user.email)) {
      throw new DuplicateEmailError();
    }
    store.users.push(user);
    return user;
  }

  try {
    await users.insertOne(user);
    return user;
  } catch (error) {
    if (isDuplicateKey(error)) throw new DuplicateEmailError();
    throw error;
  }
}

export async function updateUserTarget(
  userId: string,
  targetArea: UnamArea,
  targetCareerId: string,
  targetScore: number,
): Promise<UserDoc | null> {
  const user = await findUserById(userId);
  if (!user) return null;
  const next: UserDoc = {
    ...user,
    targetArea,
    targetCareerId,
    targetScore,
  };
  await saveUser(next);
  return next;
}

export async function updateUserPlan(
  userId: string,
  plan: Plan,
): Promise<UserDoc | null> {
  const user = await findUserById(userId);
  if (!user) return null;
  const next: UserDoc = { ...user, plan };
  await saveUser(next);
  return next;
}

async function saveUser(user: UserDoc): Promise<void> {
  const users = await getCollection<UserDoc>('users');
  if (!users) {
    const store = getMemoryStore();
    const index = store.users.findIndex(
      (item) => item._id.toHexString() === user._id.toHexString(),
    );
    if (index >= 0) store.users[index] = user;
    return;
  }
  await users.replaceOne({ _id: user._id }, user, { upsert: true });
}

// ---------------------------------------------------------------------------
// Progreso
// ---------------------------------------------------------------------------

function emptyProgress(userId: ObjectId): ProgressDoc {
  return {
    _id: new ObjectId(),
    userId,
    completedLessons: [],
    errorQueue: [],
    updatedAt: new Date(),
  };
}

export async function getOrCreateProgress(
  userId: ObjectId,
): Promise<ProgressDoc> {
  const progress = await getCollection<ProgressDoc>('progress');
  if (!progress) {
    const store = getMemoryStore();
    const existing = store.progress.find(
      (item) => item.userId.toHexString() === userId.toHexString(),
    );
    if (existing) return existing;
    const created = emptyProgress(userId);
    store.progress.push(created);
    return created;
  }

  const existing = await progress.findOne({ userId });
  if (existing) return existing;
  const created = emptyProgress(userId);
  try {
    await progress.insertOne(created);
    return created;
  } catch (error) {
    if (isDuplicateKey(error)) {
      const concurrent = await progress.findOne({ userId });
      if (concurrent) return concurrent;
    }
    throw error;
  }
}

export async function getProgressForUser(
  userId: string,
): Promise<ProgressDoc | null> {
  const objectId = toObjectId(userId);
  if (!objectId) return null;
  return getOrCreateProgress(objectId);
}

async function saveProgress(progress: ProgressDoc): Promise<void> {
  progress.updatedAt = new Date();
  const collection = await getCollection<ProgressDoc>('progress');
  if (!collection) {
    const store = getMemoryStore();
    const index = store.progress.findIndex(
      (item) => item._id.toHexString() === progress._id.toHexString(),
    );
    if (index >= 0) store.progress[index] = progress;
    else store.progress.push(progress);
    return;
  }
  await collection.replaceOne({ _id: progress._id }, progress, {
    upsert: true,
  });
}

export async function saveDiagnosticResult(
  userId: string,
  submission: DiagnosticSubmission,
): Promise<ProgressDoc | null> {
  const userObjectId = toObjectId(userId);
  if (!userObjectId) return null;
  const progress = await getOrCreateProgress(userObjectId);
  const completedAt = new Date(submission.completedAt);

  progress.diagnosticResult = {
    correct: submission.correct,
    total: submission.total,
    extrapolatedScore: submission.extrapolatedScore,
    subjectBreakdown: submission.subjectBreakdown,
    completedAt,
  } satisfies DiagnosticResultDoc;

  mergeMistakes(progress, submission.missed, completedAt, true);
  await saveProgress(progress);
  return progress;
}

function mergeMistakes(
  progress: ProgressDoc,
  mistakes: Array<{ questionId: string; subject: string; topic: string }>,
  at: Date,
  resetStreak: boolean,
) {
  for (const mistake of mistakes) {
    const existing = progress.errorQueue.find(
      (item) => item.questionId === mistake.questionId,
    );
    if (existing) {
      existing.subject = mistake.subject;
      existing.topic = mistake.topic;
      existing.lastAttemptAt = at;
      if (resetStreak) existing.consecutiveCorrect = 0;
    } else {
      progress.errorQueue.push({
        questionId: mistake.questionId,
        subject: mistake.subject,
        topic: mistake.topic,
        consecutiveCorrect: 0,
        lastAttemptAt: at,
      } satisfies ErrorQueueItemDoc);
    }
  }
}

export async function recordMistake(
  userId: string,
  mistake: { questionId: string; subject: string; topic: string },
): Promise<ProgressDoc | null> {
  const userObjectId = toObjectId(userId);
  if (!userObjectId) return null;
  const progress = await getOrCreateProgress(userObjectId);
  mergeMistakes(progress, [mistake], new Date(), true);
  await saveProgress(progress);
  return progress;
}

export interface ReviewResult {
  found: boolean;
  removed: boolean;
  consecutiveCorrect: number;
}

export async function reviewError(
  userId: string,
  questionId: string,
  correct: boolean,
): Promise<ReviewResult | null> {
  const userObjectId = toObjectId(userId);
  if (!userObjectId) return null;
  const progress = await getOrCreateProgress(userObjectId);
  const item = progress.errorQueue.find(
    (entry) => entry.questionId === questionId,
  );
  if (!item) {
    return { found: false, removed: false, consecutiveCorrect: 0 };
  }

  item.lastAttemptAt = new Date();
  if (!correct) {
    item.consecutiveCorrect = 0;
    await saveProgress(progress);
    return { found: true, removed: false, consecutiveCorrect: 0 };
  }

  item.consecutiveCorrect += 1;
  if (item.consecutiveCorrect >= 2) {
    progress.errorQueue = progress.errorQueue.filter(
      (entry) => entry.questionId !== questionId,
    );
    await saveProgress(progress);
    return {
      found: true,
      removed: true,
      consecutiveCorrect: item.consecutiveCorrect,
    };
  }

  await saveProgress(progress);
  return {
    found: true,
    removed: false,
    consecutiveCorrect: item.consecutiveCorrect,
  };
}

export interface CompleteLessonResult {
  progress: ProgressDoc;
  alreadyCompleted: boolean;
}

export async function completeLesson(
  userId: string,
  lessonId: string,
  xp: number,
): Promise<CompleteLessonResult | null> {
  const userObjectId = toObjectId(userId);
  if (!userObjectId) return null;
  const progress = await getOrCreateProgress(userObjectId);
  const already = progress.completedLessons.some(
    (lesson) => lesson.lessonId === lessonId,
  );
  if (!already) {
    progress.completedLessons.push({
      lessonId,
      xp,
      completedAt: new Date(),
    } satisfies CompletedLessonDoc);
    await saveProgress(progress);
  }
  return { progress, alreadyCompleted: already };
}

// ---------------------------------------------------------------------------
// Pases / checkout
// ---------------------------------------------------------------------------

export async function insertCheckoutIntent(input: {
  userId: string;
  paymentMethod: PaymentMethod;
  amountMXN: number;
  referenceCode: string;
}): Promise<CheckoutIntentDoc | null> {
  const objectId = toObjectId(input.userId);
  if (!objectId) return null;
  const intent: CheckoutIntentDoc = {
    _id: new ObjectId(),
    userId: objectId,
    paymentMethod: input.paymentMethod,
    amountMXN: input.amountMXN,
    referenceCode: input.referenceCode,
    status: 'pending',
    createdAt: new Date(),
  };

  const collection = await getCollection<CheckoutIntentDoc>('checkout_intents');
  if (!collection) {
    getMemoryStore().checkout_intents.push(intent);
    return intent;
  }
  await collection.insertOne(intent);
  return intent;
}

export async function findCheckoutIntent(
  intentId: string,
  userId: string,
): Promise<CheckoutIntentDoc | null> {
  const id = toObjectId(intentId);
  const owner = toObjectId(userId);
  if (!id || !owner) return null;
  const collection = await getCollection<CheckoutIntentDoc>('checkout_intents');
  if (!collection) {
    return (
      getMemoryStore().checkout_intents.find(
        (intent) =>
          intent._id.toHexString() === id.toHexString() &&
          intent.userId.toHexString() === owner.toHexString(),
      ) ?? null
    );
  }
  return collection.findOne({ _id: id, userId: owner });
}

export async function markCheckoutPaid(
  intentId: string,
  userId: string,
): Promise<CheckoutIntentDoc | null> {
  const intent = await findCheckoutIntent(intentId, userId);
  if (!intent) return null;
  intent.status = 'paid';

  const collection = await getCollection<CheckoutIntentDoc>('checkout_intents');
  if (!collection) {
    const store = getMemoryStore();
    const index = store.checkout_intents.findIndex(
      (item) => item._id.toHexString() === intent._id.toHexString(),
    );
    if (index >= 0) store.checkout_intents[index] = intent;
  } else {
    await collection.replaceOne({ _id: intent._id }, intent);
  }

  await updateUserPlan(userId, 'convocatoria');
  return intent;
}
