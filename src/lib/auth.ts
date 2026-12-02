import { query } from '@solidjs/router';

import { getCareer } from '../lib/catalog';
import type { GuestPayload, PublicUser } from '../types/app';
import type { UnamArea } from '../types/db';
import {
  clearSessionCookie,
  hashPassword,
  readCurrentUser,
  setSessionCookie,
  verifyPassword,
} from '../server/auth';
import { mergeGuestPayload } from '../server/guest-migration';
import { toPublicUser } from '../server/mappers';
import {
  createUser,
  DuplicateEmailError,
  findUserByEmail,
  updateUserTarget,
} from '../server/store';

export type AuthResult =
  | { ok: true; user: PublicUser }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isArea(value: unknown): value is UnamArea {
  return value === 1 || value === 2 || value === 3 || value === 4;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  targetArea: number;
  targetCareerId: string;
  guest?: GuestPayload | null;
}

export const getCurrentUser = query(async (): Promise<PublicUser | null> => {
  'use server';
  const user = await readCurrentUser();
  return user ? toPublicUser(user) : null;
}, 'current-user');

export async function register(input: RegisterInput): Promise<AuthResult> {
  'use server';
  const name = input.name?.trim() ?? '';
  const email = input.email?.trim().toLowerCase() ?? '';
  const password = input.password ?? '';

  if (name.length < 2) {
    return { ok: false, error: 'Escribe tu nombre completo.' };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'Escribe un correo electrónico válido.' };
  }
  if (password.length < 8) {
    return {
      ok: false,
      error: 'La contraseña debe tener al menos 8 caracteres.',
    };
  }
  if (!isArea(input.targetArea)) {
    return { ok: false, error: 'Selecciona tu área de la UNAM.' };
  }
  const career = getCareer(input.targetCareerId);
  if (!career || career.area !== input.targetArea) {
    return {
      ok: false,
      error: 'Selecciona una carrera válida para tu área.',
    };
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    return {
      ok: false,
      error: 'Ya existe una cuenta con este correo. Inicia sesión.',
    };
  }

  try {
    const passwordHash = await hashPassword(password);
    const user = await createUser({
      name,
      email,
      passwordHash,
      targetArea: input.targetArea,
      targetCareerId: career.id,
      targetScore: career.minScore,
    });

    if (input.guest) {
      try {
        await mergeGuestPayload(user, input.guest);
      } catch (migrationError) {
        console.error(
          '[Acierto UNAM] La cuenta se creó, pero no se pudo migrar el avance de invitado:',
          migrationError,
        );
      }
    }

    await setSessionCookie(user._id.toHexString());
    return { ok: true, user: toPublicUser(user) };
  } catch (error) {
    if (error instanceof DuplicateEmailError) {
      return {
        ok: false,
        error: 'Ya existe una cuenta con este correo. Inicia sesión.',
      };
    }
    console.error('[Acierto UNAM] Error al registrar:', error);
    return {
      ok: false,
      error: 'No pudimos crear tu cuenta. Intenta de nuevo en un momento.',
    };
  }
}

export async function login(
  emailInput: string,
  password: string,
  guest?: GuestPayload | null,
): Promise<AuthResult> {
  'use server';
  const email = emailInput?.trim().toLowerCase() ?? '';
  if (!EMAIL_RE.test(email) || !password) {
    return {
      ok: false,
      error: 'Escribe tu correo y contraseña para continuar.',
    };
  }

  try {
    const user = await findUserByEmail(email);
    const valid = user
      ? await verifyPassword(password, user.passwordHash)
      : false;
    if (!user || !valid) {
      return { ok: false, error: 'Correo o contraseña incorrectos.' };
    }

    if (guest) {
      try {
        await mergeGuestPayload(user, guest);
      } catch (migrationError) {
        console.error(
          '[Acierto UNAM] Se inició sesión, pero no se pudo migrar el avance de invitado:',
          migrationError,
        );
      }
    }

    await setSessionCookie(user._id.toHexString());
    return { ok: true, user: toPublicUser(user) };
  } catch (error) {
    console.error('[Acierto UNAM] Error al iniciar sesión:', error);
    return {
      ok: false,
      error: 'No pudimos iniciar sesión. Intenta de nuevo en un momento.',
    };
  }
}

export async function logout(): Promise<{ ok: true }> {
  'use server';
  await clearSessionCookie();
  return { ok: true };
}

export async function updateTarget(input: {
  targetArea: number;
  targetCareerId: string;
}): Promise<AuthResult> {
  'use server';
  const user = await readCurrentUser();
  if (!user) return { ok: false, error: 'Inicia sesión para guardar tu meta.' };
  if (!isArea(input.targetArea)) {
    return { ok: false, error: 'Selecciona un área válida.' };
  }
  const career = getCareer(input.targetCareerId);
  if (!career || career.area !== input.targetArea) {
    return { ok: false, error: 'Selecciona una carrera válida.' };
  }

  const updated = await updateUserTarget(
    user._id.toHexString(),
    input.targetArea,
    career.id,
    career.minScore,
  );
  if (!updated) {
    return { ok: false, error: 'No pudimos actualizar tu meta.' };
  }
  return { ok: true, user: toPublicUser(updated) };
}
