import 'server-only';

import { randomInt } from 'node:crypto';

import type { CheckoutIntentDTO } from '../types/app';
import type { CheckoutIntentDoc, PaymentMethod } from '../types/db';
import { toCheckoutIntentDTO } from './mappers';
import {
  insertCheckoutIntent,
  markCheckoutPaid,
  updateUserPlan,
} from './store';

const PRICE_MXN = 699;

function digits(count: number): string {
  let out = '';
  for (let index = 0; index < count; index += 1) {
    out += String(randomInt(0, 10));
  }
  return out;
}

/** CLABE de 18 dígitos con el dígito verificador de la ABM. */
function generateClabe(): string {
  const base = `646001${digits(11)}`;
  const weights = [3, 7, 1];
  let sum = 0;
  for (let index = 0; index < base.length; index += 1) {
    sum += (Number(base[index]) * weights[index % 3]) % 10;
  }
  const check = (10 - (sum % 10)) % 10;
  return `${base}${check}`;
}

export function generateReference(method: PaymentMethod): string {
  if (method === 'spei') return generateClabe();
  if (method === 'card') return digits(8);
  return digits(14);
}

export async function createIntentForUser(
  userId: string,
  method: PaymentMethod,
): Promise<CheckoutIntentDTO | null> {
  const intent = await insertCheckoutIntent({
    userId,
    paymentMethod: method,
    amountMXN: PRICE_MXN,
    referenceCode: generateReference(method),
  });
  return intent ? toCheckoutIntentDTO(intent) : null;
}

export async function payIntent(
  intentId: string,
  userId: string,
): Promise<CheckoutIntentDTO | null> {
  const intent: CheckoutIntentDoc | null = await markCheckoutPaid(
    intentId,
    userId,
  );
  if (!intent) return null;
  await updateUserPlan(userId, 'convocatoria');
  return toCheckoutIntentDTO(intent);
}
