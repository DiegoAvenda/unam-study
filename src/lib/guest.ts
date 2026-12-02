import type {
  DiagnosticSubmission,
  GuestLesson,
  GuestMistake,
  GuestPayload,
  GuestProfile,
} from '../types/app';

const PROFILE_KEY = 'acierto:profile';
const DIAGNOSTIC_KEY = 'acierto:diagnostic';
const LESSONS_KEY = 'acierto:lessons';
const MISTAKES_KEY = 'acierto:mistakes';
const REDIRECT_KEY = 'acierto:redirect';

function canUseStorage() {
  return typeof window !== 'undefined' && typeof sessionStorage !== 'undefined';
}

function readJson<T>(key: string): T | null {
  if (!canUseStorage()) return null;
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  if (!canUseStorage()) return;
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // sessionStorage puede estar lleno o bloqueado; la app sigue funcionando.
  }
}

function remove(key: string): void {
  if (!canUseStorage()) return;
  try {
    sessionStorage.removeItem(key);
  } catch {
    // Sin acción.
  }
}

export function readGuestProfile(): GuestProfile | null {
  return readJson<GuestProfile>(PROFILE_KEY);
}

export function saveGuestProfile(profile: GuestProfile): void {
  writeJson(PROFILE_KEY, profile);
}

export function readGuestDiagnostic(): DiagnosticSubmission | null {
  return readJson<DiagnosticSubmission>(DIAGNOSTIC_KEY);
}

export function saveGuestDiagnostic(diagnostic: DiagnosticSubmission): void {
  writeJson(DIAGNOSTIC_KEY, diagnostic);
  const mistakes = readGuestMistakes();
  const merged = [...mistakes];
  for (const miss of diagnostic.missed) {
    const existing = merged.find((item) => item.questionId === miss.questionId);
    if (existing) {
      existing.lastAttemptAt = diagnostic.completedAt;
      existing.subject = miss.subject;
      existing.topic = miss.topic;
    } else {
      merged.push({
        questionId: miss.questionId,
        subject: miss.subject,
        topic: miss.topic,
        lastAttemptAt: diagnostic.completedAt,
      });
    }
  }
  writeJson(MISTAKES_KEY, merged);
}

export function clearGuestDiagnostic(): void {
  remove(DIAGNOSTIC_KEY);
}

export function readGuestLessons(): GuestLesson[] {
  return readJson<GuestLesson[]>(LESSONS_KEY) ?? [];
}

export function addGuestLesson(lesson: GuestLesson): void {
  const lessons = readGuestLessons();
  if (!lessons.some((item) => item.lessonId === lesson.lessonId)) {
    lessons.push(lesson);
    writeJson(LESSONS_KEY, lessons);
  }
}

export function readGuestMistakes(): GuestMistake[] {
  return readJson<GuestMistake[]>(MISTAKES_KEY) ?? [];
}

export function addGuestMistake(mistake: GuestMistake): void {
  const mistakes = readGuestMistakes();
  const existing = mistakes.find(
    (item) => item.questionId === mistake.questionId,
  );
  if (existing) {
    existing.lastAttemptAt = mistake.lastAttemptAt;
    existing.subject = mistake.subject;
    existing.topic = mistake.topic;
  } else {
    mistakes.push(mistake);
  }
  writeJson(MISTAKES_KEY, mistakes.slice(-120));
}

export function readGuestPayload(): GuestPayload | null {
  const profile = readGuestProfile();
  const diagnostic = readGuestDiagnostic();
  const completedLessons = readGuestLessons();
  const mistakes = readGuestMistakes();

  if (
    !profile &&
    !diagnostic &&
    completedLessons.length === 0 &&
    mistakes.length === 0
  ) {
    return null;
  }

  return {
    profile: profile ?? undefined,
    diagnostic: diagnostic ?? undefined,
    completedLessons,
    mistakes,
  };
}

export function hasGuestData(): boolean {
  return readGuestPayload() !== null;
}

export function clearGuestPayload(): void {
  remove(PROFILE_KEY);
  remove(DIAGNOSTIC_KEY);
  remove(LESSONS_KEY);
  remove(MISTAKES_KEY);
}

export function storeAuthRedirect(path: string): void {
  if (!canUseStorage()) return;
  try {
    sessionStorage.setItem(REDIRECT_KEY, path);
  } catch {
    // Sin acción.
  }
}

export function takeAuthRedirect(): string | null {
  if (!canUseStorage()) return null;
  try {
    const value = sessionStorage.getItem(REDIRECT_KEY);
    sessionStorage.removeItem(REDIRECT_KEY);
    return value;
  } catch {
    return null;
  }
}
