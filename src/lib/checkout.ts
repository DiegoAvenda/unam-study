import type { CheckoutIntentDTO } from '../types/app';
import type { PaymentMethod } from '../types/db';
import { readCurrentUser } from '../server/auth';
import {
  createIntentForUser,
  payIntent,
} from '../server/checkout';

const METHODS: PaymentMethod[] = ['oxxo', 'spei', 'card'];

function isMethod(value: string): value is PaymentMethod {
  return METHODS.includes(value as PaymentMethod);
}

export async function createCheckoutIntent(methodInput: string): Promise<
  | { ok: true; intent: CheckoutIntentDTO }
  | { ok: false; error: string }
> {
  'use server';
  if (!isMethod(methodInput)) {
    return { ok: false, error: 'Selecciona un método de pago válido.' };
  }
  const user = await readCurrentUser();
  if (!user) {
    return {
      ok: false,
      error: 'Inicia sesión o crea una cuenta para comprar tu pase.',
    };
  }
  try {
    const intent = await createIntentForUser(
      user._id.toHexString(),
      methodInput,
    );
    if (!intent) {
      return { ok: false, error: 'No pudimos generar tu ficha de pago.' };
    }
    return { ok: true, intent };
  } catch (error) {
    console.error('[Acierto UNAM] Error al crear intento de pago:', error);
    return {
      ok: false,
      error: 'No pudimos generar tu ficha de pago. Intenta de nuevo.',
    };
  }
}

export async function simulateCheckoutPaid(intentId: string): Promise<
  | { ok: true; intent: CheckoutIntentDTO }
  | { ok: false; error: string }
> {
  'use server';
  const user = await readCurrentUser();
  if (!user) {
    return { ok: false, error: 'Inicia sesión para acreditar el pago.' };
  }
  try {
    const intent = await payIntent(intentId, user._id.toHexString());
    if (!intent) {
      return { ok: false, error: 'No encontramos tu ficha de pago.' };
    }
    return { ok: true, intent };
  } catch (error) {
    console.error('[Acierto UNAM] Error al acreditar pago demo:', error);
    return {
      ok: false,
      error: 'No pudimos acreditar el pago demo. Intenta de nuevo.',
    };
  }
}
