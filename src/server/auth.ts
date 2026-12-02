// Autenticación propia, sin adaptadores: scrypt de node:crypto para las
// contraseñas y JWT de jose para la sesión en una cookie HttpOnly.
import 'server-only';

import {
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from 'node:crypto';
import { promisify } from 'node:util';

import { getRequestEvent } from '@solidjs/web';
import { SignJWT, jwtVerify } from 'jose';

import type { UserDoc } from '../types/db';
import { findUserById } from './store';

const scrypt = promisify(scryptCallback);

const COOKIE_NAME = 'acierto_session';
const SESSION_SECONDS = 60 * 60 * 24 * 7;

// Secreto de desarrollo: permite arrancar la demo sin .env. En producción
// SIEMPRE configura AUTH_SECRET.
const DEV_SECRET =
  'acierto-unam-secreto-de-desarrollo-cambiar-en-produccion-2026';
let warnedAboutSecret = false;

function authSecret(): Uint8Array {
  const configured = process.env.AUTH_SECRET?.trim();
  if (!configured) {
    if (!warnedAboutSecret) {
      warnedAboutSecret = true;
      console.warn(
        '\n[Acierto UNAM] AUTH_SECRET no está definida. Se usa un secreto de desarrollo; las sesiones no son seguras para producción. Agrega AUTH_SECRET a .env (mínimo 32 caracteres).\n',
      );
    }
    return new TextEncoder().encode(DEV_SECRET);
  }
  if (configured.length < 32 && !warnedAboutSecret) {
    warnedAboutSecret = true;
    console.warn(
      '\n[Acierto UNAM] AUTH_SECRET es muy corta. Usa al menos 32 caracteres; por ahora la sesión seguirá funcionando.\n',
    );
  }
  return new TextEncoder().encode(configured);
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex');
  const derived = (await scrypt(password, salt, 64)) as Buffer;
  return `scrypt$${salt}$${derived.toString('hex')}`;
}

export async function verifyPassword(
  password: string,
  stored: string,
): Promise<boolean> {
  const parts = stored.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const salt = parts[1];
  const expected = Buffer.from(parts[2], 'hex');
  if (!salt || expected.length === 0) return false;

  try {
    const actual = (await scrypt(password, salt, expected.length)) as Buffer;
    return (
      actual.length === expected.length && timingSafeEqual(actual, expected)
    );
  } catch {
    return false;
  }
}

async function createToken(userId: string): Promise<string> {
  return new SignJWT({ scope: 'acierto-unam' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(authSecret());
}

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get('cookie');
  if (!header) return null;
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

function requestEvent() {
  const event = getRequestEvent();
  if (!event) {
    throw new Error(
      'auth: no hay evento de petición. Llama esta función dentro de un server function, SSR o middleware.',
    );
  }
  return event;
}

export async function setSessionCookie(userId: string): Promise<void> {
  const event = requestEvent();
  const token = await createToken(userId);
  const secure = event.request.url.startsWith('https://') ? '; Secure' : '';
  event.response.headers.append(
    'set-cookie',
    `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_SECONDS}${secure}`,
  );
}

export async function clearSessionCookie(): Promise<void> {
  const event = requestEvent();
  const secure = event.request.url.startsWith('https://') ? '; Secure' : '';
  event.response.headers.append(
    'set-cookie',
    `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`,
  );
}

export async function getSessionUserId(): Promise<string | null> {
  const event = requestEvent();
  const token = readCookie(event.request, COOKIE_NAME);
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, authSecret(), {
      algorithms: ['HS256'],
    });
    return typeof payload.sub === 'string' ? payload.sub : null;
  } catch {
    return null;
  }
}

export async function readCurrentUser(): Promise<UserDoc | null> {
  const userId = await getSessionUserId();
  if (!userId) return null;
  return findUserById(userId);
}
