import { Show, createEffect, createMemo, createSignal } from 'solid-js';
import { useLocation, useNavigate } from '@solidjs/router';
import { revalidate } from '@solidjs/router';

import type { CheckoutIntentDTO } from '../types/app';
import type { PaymentMethod } from '../types/db';
import { formatMXN } from '../lib/catalog';
import { getCurrentUser } from '../lib/auth';
import {
  createCheckoutIntent,
  simulateCheckoutPaid,
} from '../lib/checkout';
import ModalShell from './ModalShell';
import {
  IconArrowRight,
  IconBank,
  IconCheck,
  IconClose,
  IconCreditCard,
  IconLock,
  IconShield,
  IconSparkles,
  IconStore,
} from './Icons';

export interface PaywallDialogProps {
  open: boolean;
  onClose: () => void;
  onUnlocked?: () => void;
  reason?: string;
}

type Step = 'form' | 'voucher' | 'success';

const METHOD_LABEL: Record<PaymentMethod, string> = {
  oxxo: 'Efectivo en OXXO',
  spei: 'Transferencia SPEI',
  card: 'Tarjeta',
};

const REFERENCE_LABEL: Record<PaymentMethod, string> = {
  oxxo: 'Referencia OXXO',
  spei: 'CLABE SPEI',
  card: 'Código de autorización',
};

export default function PaywallDialog(props: PaywallDialogProps) {
  const me = createMemo(() => getCurrentUser());
  const location = useLocation();
  const navigate = useNavigate();

  const [step, setStep] = createSignal<Step>('form');
  const [method, setMethod] = createSignal<PaymentMethod>('oxxo');
  const [payerName, setPayerName] = createSignal('');
  const [cardNumber, setCardNumber] = createSignal('4242 4242 4242 4242');
  const [expiry, setExpiry] = createSignal('12/30');
  const [cvv, setCvv] = createSignal('123');
  const [intent, setIntent] = createSignal<CheckoutIntentDTO | null>(null);
  const [loading, setLoading] = createSignal(false);
  const [error, setError] = createSignal('');
  const [copied, setCopied] = createSignal(false);

  const next = createMemo(() =>
    encodeURIComponent(location.pathname + location.search),
  );

  createEffect(
    () => props.open,
    (open) => {
      if (!open) {
        setStep('form');
        setMethod('oxxo');
        setIntent(null);
        setError('');
        setLoading(false);
        setCopied(false);
        return;
      }
      setPayerName(me()?.name ?? '');
    },
  );

  const isPaid = createMemo(() => me()?.plan === 'convocatoria');

  function selectMethod(nextMethod: PaymentMethod) {
    setMethod(nextMethod);
    setError('');
  }

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (!me()) {
      setError('Inicia sesión o crea una cuenta para comprar tu pase.');
      return;
    }

    const name = payerName().trim();
    if (name.length < 3) {
      setError('Escribe el nombre de quien paga.');
      return;
    }

    if (method() === 'card') {
      const digits = cardNumber().replace(/\D/g, '');
      if (digits.length !== 16) {
        setError('El número de tarjeta debe tener 16 dígitos (modo demo).');
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(expiry())) {
        setError('La vigencia debe tener el formato MM/AA.');
        return;
      }
      if (!/^\d{3,4}$/.test(cvv())) {
        setError('El CVV debe tener 3 o 4 dígitos.');
        return;
      }
    }

    setLoading(true);
    setError('');
    try {
      const result = await createCheckoutIntent(method());
      if (result.ok) {
        setIntent(result.intent);
        setStep('voucher');
      } else {
        setError(result.error);
      }
    } catch (err) {
      console.error(err);
      setError('No pudimos generar tu ficha. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  async function copyReference() {
    const current = intent();
    if (!current) return;
    try {
      await navigator.clipboard.writeText(current.referenceCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setError('No pudimos copiar. Selecciona la referencia manualmente.');
    }
  }

  async function payDemo() {
    const current = intent();
    if (!current || loading()) return;
    setLoading(true);
    setError('');
    try {
      const result = await simulateCheckoutPaid(current.id);
      if (result.ok) {
        setIntent(result.intent);
        setStep('success');
        revalidate('current-user');
        revalidate('my-progress');
        props.onUnlocked?.();
      } else {
        setError(result.error);
      }
    } catch (err) {
      console.error(err);
      setError('No pudimos acreditar el pago demo.');
    } finally {
      setLoading(false);
    }
  }

  function goToRoute() {
    props.onClose();
    navigate('/ruta');
  }

  const expiryLabel = createMemo(() => {
    const current = intent();
    if (!current) return '';
    const date = new Date(
      new Date(current.createdAt).getTime() + 48 * 60 * 60 * 1000,
    );
    return date.toLocaleDateString('es-MX', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  });

  return (
    <ModalShell
      open={props.open}
      onClose={props.onClose}
      labelledBy="paywall-title"
      panelClass="sm:max-w-2xl"
    >
      <Show when={step() === 'form'}>
        <div class="relative overflow-hidden bg-navy p-6 text-white">
          <div class="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-gold/20 blur-2xl" />
          <button
            type="button"
            class="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white/80 transition hover:bg-white/20"
            aria-label="Cerrar"
            onClick={() => props.onClose()}
          >
            <IconClose size={18} />
          </button>
          <span class="badge-gold">
            <IconSparkles size={12} />
            Pase de Convocatoria UNAM
          </span>
          <h2 id="paywall-title" class="mt-3 font-display text-3xl font-extrabold">
            Desbloquea tu preparación completa
          </h2>
          <p class="mt-2 max-w-lg text-sm leading-6 text-white/70">
            {props.reason ??
              'Todo el currículo de Matemáticas, Español, Física, Química, Biología, Historia de México e Historia Universal, las demás materias y el entrenador de errores completo están incluidos en un solo pago.'}
          </p>
          <div class="mt-5 flex flex-wrap items-end gap-2">
            <span class="font-display text-4xl font-extrabold text-gold">
              {formatMXN(699)}
            </span>
            <span class="pb-1 text-sm font-semibold text-white/60">MXN</span>
            <span class="mb-1 ml-auto rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/75">
              Pago único hasta el día de tu examen
            </span>
          </div>
        </div>

        <div class="p-5 sm:p-6">
          <Show when={isPaid()}>
            <div class="mb-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                <IconCheck size={16} />
              </span>
              <div>
                <p class="text-sm font-bold text-emerald-900">
                  Tu Pase de Convocatoria ya está activo
                </p>
                <p class="mt-1 text-xs leading-5 text-emerald-800">
                  Tienes acceso a todo el currículo de Matemáticas, Español, Física, Química, Biología, Historia de México e Historia Universal, y
                  a las demás materias.
                </p>
                <button type="button" class="btn-primary btn-sm mt-3" onClick={goToRoute}>
                  Ir a mi ruta
                </button>
              </div>
            </div>
          </Show>

          <Show when={!me()}>
            <div class="mb-5 rounded-2xl border border-gold/25 bg-gold-50/70 p-4">
              <p class="text-sm font-bold text-navy">
                Crea tu cuenta para activar el pase
              </p>
              <p class="mt-1 text-xs leading-5 text-slate-600">
                Tu diagnóstico y tus errores de invitado se conservan y se
                migran automáticamente al registrarte.
              </p>
              <div class="mt-3 grid gap-2 sm:grid-cols-2">
                <a href={`/registro?next=${next()}`} class="btn-primary btn-sm">
                  Crear cuenta gratis
                </a>
                <a href={`/login?next=${next()}`} class="btn-outline btn-sm">
                  Ya tengo cuenta
                </a>
              </div>
            </div>
          </Show>

          <Show when={me() && !isPaid()}>
            <ul class="mb-5 grid gap-2 text-xs text-slate-600 sm:grid-cols-2">
              <li class="flex items-center gap-2">
                <IconCheck size={14} class="text-emerald-600" />
                Lecciones de Matemáticas, Español, Física, Química, Biología, Historia de México e Historia Universal
              </li>
              <li class="flex items-center gap-2">
                <IconCheck size={14} class="text-emerald-600" />
                Todas las materias del examen
              </li>
              <li class="flex items-center gap-2">
                <IconCheck size={14} class="text-emerald-600" />
                Entrenador de errores ilimitado
              </li>
              <li class="flex items-center gap-2">
                <IconCheck size={14} class="text-emerald-600" />
                Nuevos simulacros durante la convocatoria
              </li>
            </ul>

            <form onSubmit={(event) => {
              event.preventDefault();
              void submit(event);
            }}>
              <div>
                <p class="label">Método de pago</p>
                <div class="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    class={[
                      'flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-[11px] font-bold transition',
                      method() === 'oxxo'
                        ? 'border-navy bg-navy-50 text-navy'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300',
                    ]}
                    aria-pressed={method() === 'oxxo' ? 'true' : 'false'}
                    onClick={() => selectMethod('oxxo')}
                  >
                    <IconStore size={20} />
                    OXXO
                  </button>
                  <button
                    type="button"
                    class={[
                      'flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-[11px] font-bold transition',
                      method() === 'spei'
                        ? 'border-navy bg-navy-50 text-navy'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300',
                    ]}
                    aria-pressed={method() === 'spei' ? 'true' : 'false'}
                    onClick={() => selectMethod('spei')}
                  >
                    <IconBank size={20} />
                    SPEI
                  </button>
                  <button
                    type="button"
                    class={[
                      'flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-[11px] font-bold transition',
                      method() === 'card'
                        ? 'border-navy bg-navy-50 text-navy'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300',
                    ]}
                    aria-pressed={method() === 'card' ? 'true' : 'false'}
                    onClick={() => selectMethod('card')}
                  >
                    <IconCreditCard size={20} />
                    Tarjeta
                  </button>
                </div>
              </div>

              <div class="mt-4">
                <label class="label" for="payer-name">
                  Nombre de quien paga
                </label>
                <input
                  id="payer-name"
                  class="input"
                  value={payerName()}
                  onInput={(event) => setPayerName(event.currentTarget.value)}
                  autocomplete="name"
                  required
                />
              </div>

              <Show when={method() === 'card'}>
                <div class="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    <IconShield size={14} />
                    Datos de prueba (no se cobra)
                  </div>
                  <div class="mt-3">
                    <label class="label" for="card-number">
                      Número de tarjeta
                    </label>
                    <input
                      id="card-number"
                      class="input font-mono"
                      value={cardNumber()}
                      onInput={(event) => setCardNumber(event.currentTarget.value)}
                      inputmode="numeric"
                      autocomplete="cc-number"
                    />
                  </div>
                  <div class="mt-3 grid grid-cols-2 gap-3">
                    <div>
                      <label class="label" for="card-expiry">
                        Vigencia
                      </label>
                      <input
                        id="card-expiry"
                        class="input"
                        value={expiry()}
                        onInput={(event) => setExpiry(event.currentTarget.value)}
                        placeholder="MM/AA"
                        autocomplete="cc-exp"
                      />
                    </div>
                    <div>
                      <label class="label" for="card-cvv">
                        CVV
                      </label>
                      <input
                        id="card-cvv"
                        class="input"
                        value={cvv()}
                        onInput={(event) => setCvv(event.currentTarget.value)}
                        inputmode="numeric"
                        autocomplete="cc-csc"
                      />
                    </div>
                  </div>
                </div>
              </Show>

              <Show when={method() === 'oxxo'}>
                <p class="mt-4 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
                  Generaremos una referencia de 14 dígitos. Podrás pagarla en
                  cualquier OXXO dentro de las siguientes 48 horas.
                </p>
              </Show>
              <Show when={method() === 'spei'}>
                <p class="mt-4 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
                  Generaremos una CLABE única de 18 dígitos para transferir
                  desde tu banca en línea.
                </p>
              </Show>

              <Show when={error()}>
                <p class="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {error()}
                </p>
              </Show>

              <button
                type="submit"
                class="btn-gold mt-5 w-full"
                disabled={loading() || !me() || isPaid()}
              >
                {loading() ? 'Generando ficha…' : 'Generar ficha de pago'}
                <IconArrowRight size={18} />
              </button>
              <p class="mt-2 flex items-start justify-center gap-1 text-center text-[10px] leading-4 text-slate-400">
                <IconLock size={11} class="mt-0.5 shrink-0" />
                Demo funcional: no se procesan cargos reales. El botón de pago
                acreditado permite probar el pase al instante.
              </p>
            </form>
          </Show>
        </div>
      </Show>

      <Show when={step() === 'voucher' && intent()}>
        {(current) => (
          <div>
            <div class="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <div>
                <p class="text-[10px] font-extrabold uppercase tracking-widest text-gold-600">
                  Ficha generada
                </p>
                <h2 id="paywall-title" class="font-display text-xl font-bold text-navy">
                  {METHOD_LABEL[current().paymentMethod]}
                </h2>
              </div>
              <button
                type="button"
                class="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"
                aria-label="Cerrar"
                onClick={() => props.onClose()}
              >
                <IconClose size={18} />
              </button>
            </div>

            <div class="p-5 sm:p-6">
              <div class="rounded-2xl border-2 border-dashed border-navy/20 bg-navy-50/40 p-5 text-center">
                <p class="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  {REFERENCE_LABEL[current().paymentMethod]}
                </p>
                <p class="mt-2 break-all font-mono text-lg font-bold tracking-wider text-navy sm:text-2xl">
                  {current().referenceCode}
                </p>
                <button
                  type="button"
                  class="btn-outline btn-sm mt-3"
                  onClick={() => void copyReference()}
                >
                  {copied() ? '¡Copiada!' : 'Copiar referencia'}
                </button>
              </div>

              <dl class="mt-5 divide-y divide-slate-100 text-sm">
                <div class="flex justify-between gap-4 py-2.5">
                  <dt class="text-slate-500">Concepto</dt>
                  <dd class="text-right font-semibold text-slate-800">
                    Pase de Convocatoria UNAM
                  </dd>
                </div>
                <div class="flex justify-between gap-4 py-2.5">
                  <dt class="text-slate-500">Importe</dt>
                  <dd class="text-right font-bold text-navy">
                    {formatMXN(current().amountMXN)} MXN
                  </dd>
                </div>
                <div class="flex justify-between gap-4 py-2.5">
                  <dt class="text-slate-500">Vigencia</dt>
                  <dd class="text-right font-semibold text-slate-800">
                    {expiryLabel()}
                  </dd>
                </div>
                <div class="flex justify-between gap-4 py-2.5">
                  <dt class="text-slate-500">Estado</dt>
                  <dd class="text-right">
                    <span class="badge-gold">Pendiente de pago</span>
                  </dd>
                </div>
              </dl>

              <div class="mt-4 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-600">
                <Show when={current().paymentMethod === 'oxxo'}>
                  Presenta esta referencia en cualquier tienda OXXO. Conserva
                  tu comprobante: el pago se acredita en un máximo de 2 horas.
                </Show>
                <Show when={current().paymentMethod === 'spei'}>
                  Realiza una transferencia desde tu banca en línea a la CLABE
                  mostrada. El pago se acredita el mismo día hábil.
                </Show>
                <Show when={current().paymentMethod === 'card'}>
                  Esta autorización es de demostración. Usa el botón de abajo
                  para simular la acreditación inmediata.
                </Show>
              </div>

              <Show when={error()}>
                <p class="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {error()}
                </p>
              </Show>

              <button
                type="button"
                class="btn-gold mt-5 w-full"
                disabled={loading()}
                onClick={() => void payDemo()}
              >
                {loading() ? 'Acreditando…' : 'Simular pago acreditado (Demo)'}
                <IconSparkles size={18} />
              </button>
              <p class="mt-2 text-center text-[10px] leading-4 text-slate-400">
                Este botón actualiza tu plan a “Pase de Convocatoria” en MongoDB
                para que puedas probar todo el currículo de inmediato.
              </p>
            </div>
          </div>
        )}
      </Show>

      <Show when={step() === 'success'}>
        <div class="p-6 text-center sm:p-8">
          <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <IconCheck size={32} />
          </span>
          <h2 id="paywall-title" class="mt-4 font-display text-2xl font-extrabold text-navy">
            ¡Tu Pase de Convocatoria está activo!
          </h2>
          <p class="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
            Se actualizó tu plan en MongoDB. Ya puedes entrar a todo el
            currículo de Matemáticas, Español, Física, Química, Biología, Historia de México e Historia Universal, y a las demás materias de tu
            ruta.
          </p>
          <div class="mx-auto mt-5 max-w-sm rounded-2xl border border-gold/25 bg-gold-50 p-4 text-left">
            <p class="text-xs font-bold uppercase tracking-wide text-gold-600">
              Incluido en tu pase
            </p>
            <ul class="mt-2 space-y-1.5 text-xs text-slate-700">
              <li class="flex items-center gap-2">
                <IconCheck size={13} class="text-emerald-600" />
                Lecciones de Matemáticas, Español, Física, Química, Biología, Historia de México e Historia Universal
              </li>
              <li class="flex items-center gap-2">
                <IconCheck size={13} class="text-emerald-600" />
                Entrenador de errores ilimitado
              </li>
              <li class="flex items-center gap-2">
                <IconCheck size={13} class="text-emerald-600" />
                Todas las materias del examen
              </li>
            </ul>
          </div>
          <div class="mt-6 grid gap-2 sm:grid-cols-2">
            <button type="button" class="btn-primary" onClick={goToRoute}>
              Explorar mi ruta
            </button>
            <button
              type="button"
              class="btn-outline"
              onClick={() => props.onClose()}
            >
              Cerrar
            </button>
          </div>
        </div>
      </Show>
    </ModalShell>
  );
}
