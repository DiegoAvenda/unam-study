import { Title } from '@solidjs/meta';
import {
  For,
  Show,
  createEffect,
  createMemo,
  createSignal,
  onSettled,
} from 'solid-js';

import {
  readGuestPayload,
  readGuestProfile,
  takeAuthRedirect,
} from '../lib/guest';
import { register } from '../lib/auth';
import { AREAS, careersForArea, getCareer } from '../lib/catalog';
import type { UnamArea } from '../types/db';
import { Brand } from '../components/Brand';
import {
  IconArrowRight,
  IconCheck,
  IconGraduation,
} from '../components/Icons';

export default function RegistroPage() {
  const [name, setName] = createSignal('');
  const [email, setEmail] = createSignal('');
  const [password, setPassword] = createSignal('');
  const [area, setArea] = createSignal<UnamArea>(1);
  const [careerId, setCareerId] = createSignal('');
  const [error, setError] = createSignal('');
  const [loading, setLoading] = createSignal(false);
  const [nextPath, setNextPath] = createSignal<string | null>(null);

  onSettled(() => {
    if (typeof window === 'undefined') return;
    const next = new URLSearchParams(window.location.search).get('next');
    if (next?.startsWith('/')) setNextPath(next);
    const profile = readGuestProfile();
    if (profile) {
      setArea(profile.targetArea);
      setCareerId(profile.targetCareerId);
    }
  });

  const areaCareers = createMemo(() => careersForArea(area()));
  const selectedCareer = createMemo(() => getCareer(careerId()));
  const selectedArea = createMemo(
    () => AREAS.find((item) => item.id === area()) ?? AREAS[0],
  );

  createEffect(
    () => [area(), careerId()] as const,
    ([selectedAreaId, currentCareerId]) => {
      const current = getCareer(currentCareerId);
      if (current && current.area !== selectedAreaId) setCareerId('');
    },
  );

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (loading()) return;
    setError('');
    setLoading(true);
    try {
      const result = await register({
        name: name(),
        email: email(),
        password: password(),
        targetArea: area(),
        targetCareerId: careerId(),
        guest: readGuestPayload(),
      });
      if (result.ok) {
        const redirect = nextPath() ?? takeAuthRedirect() ?? '/ruta';
        window.location.assign(redirect);
      } else {
        setError(result.error);
      }
    } catch {
      setError('No pudimos crear tu cuenta. Revisa tu conexión e intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main class="container-page py-10 lg:py-14">
      <Title>Crear cuenta gratis · Acierto UNAM</Title>

      <div class="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <div class="flex items-center justify-between gap-2">
            <a href="/" aria-label="Acierto UNAM, inicio">
              <Brand compact />
            </a>
            <span class="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Crear cuenta
            </span>
          </div>

          <form
            onSubmit={(event) => void handleSubmit(event)}
            class="card mt-6 space-y-4 p-6 sm:p-7"
          >
            <div>
              <h1 class="font-display text-2xl font-extrabold text-navy">
                Guarda tu avance desde el primer día
              </h1>
              <p class="mt-1 text-sm leading-6 text-slate-500">
                Es gratis y no pedimos tarjeta. Si ya hiciste el diagnóstico o
                alguna lección como invitado, los migramos automáticamente.
              </p>
            </div>

            <div>
              <label class="label" for="registro-name">
                Nombre completo
              </label>
              <input
                id="registro-name"
                class="input"
                type="text"
                value={name()}
                onInput={(event) => setName(event.currentTarget.value)}
                placeholder="María González"
                autocomplete="name"
                required
              />
            </div>

            <div>
              <label class="label" for="registro-email">
                Correo electrónico
              </label>
              <input
                id="registro-email"
                class="input"
                type="email"
                value={email()}
                onInput={(event) => setEmail(event.currentTarget.value)}
                autocomplete="email"
                placeholder="nombre@correo.com"
                required
              />
            </div>

            <div>
              <label class="label" for="registro-password">
                Contraseña
              </label>
              <input
                id="registro-password"
                class="input"
                type="password"
                value={password()}
                onInput={(event) => setPassword(event.currentTarget.value)}
                autocomplete="new-password"
                placeholder="Mínimo 8 caracteres"
                minlength={8}
                required
              />
              <p class="mt-1 text-[10px] text-slate-400">
                Mínimo 8 caracteres. No compartas tu contraseña con nadie.
              </p>
            </div>

            <div>
              <p class="label">Tu área de la UNAM</p>
              <div class="grid gap-2 sm:grid-cols-2">
                <For each={AREAS}>
                  {(item) => (
                    <button
                      type="button"
                      class={[
                        'rounded-xl border p-2.5 text-left transition',
                        area() === item.id
                          ? 'border-navy bg-navy-50'
                          : 'border-slate-200 bg-white hover:border-slate-300',
                      ]}
                      aria-pressed={area() === item.id ? 'true' : 'false'}
                      onClick={() => {
                        setArea(item.id);
                        setError('');
                      }}
                    >
                      <span
                        class="text-[9px] font-extrabold uppercase tracking-widest"
                        style={{ color: item.accent }}
                      >
                        Área {item.id}
                      </span>
                      <span class="mt-0.5 flex items-center justify-between gap-1">
                        <span class="text-xs font-bold leading-4 text-slate-800">
                          {item.shortName}
                        </span>
                        <Show when={area() === item.id}>
                          <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                            <IconCheck size={10} />
                          </span>
                        </Show>
                      </span>
                    </button>
                  )}
                </For>
              </div>
            </div>

            <div>
              <label class="label" for="registro-career">
                Carrera y plantel
              </label>
              <select
                id="registro-career"
                class="input"
                value={careerId()}
                onChange={(event) => {
                  setCareerId(event.currentTarget.value);
                  setError('');
                }}
                required
              >
                <option value="">Selecciona tu primera opción</option>
                <For each={areaCareers()}>
                  {(career) => (
                    <option value={career.id}>
                      {career.name} · {career.plantel} — corte {career.minScore}
                    </option>
                  )}
                </For>
              </select>
            </div>

            <Show when={selectedCareer()}>
              {(career) => (
                <div class="rounded-xl border border-gold/25 bg-gold-50/70 p-3">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p class="text-sm font-bold text-navy">
                        {career().name} · {career().plantel}
                      </p>
                      <p class="mt-0.5 text-[11px] text-slate-600">
                        Área {career().area} · {selectedArea().name}
                      </p>
                    </div>
                    <span class="badge-gold">
                      Corte: {career().minScore} aciertos
                    </span>
                  </div>
                </div>
              )}
            </Show>

            <Show when={error()}>
              <p class="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error()}
              </p>
            </Show>

            <button
              type="submit"
              class="btn-primary w-full"
              disabled={loading() || !careerId()}
            >
              {loading() ? 'Creando cuenta…' : 'Crear cuenta gratis'}
              <IconArrowRight size={18} />
            </button>
          </form>

          <p class="mt-5 text-center text-sm text-slate-500">
            ¿Ya tienes cuenta?{' '}
            <a href="/login" class="font-semibold text-navy hover:underline">
              Inicia sesión
            </a>
          </p>
        </div>

        <aside class="space-y-3 lg:pt-14">
          <div class="rounded-2xl bg-navy p-5 text-white">
            <IconGraduation size={26} class="text-gold" />
            <p class="mt-3 font-display text-lg font-bold">
              Tu meta, calculada con datos
            </p>
            <p class="mt-1 text-xs leading-5 text-white/65">
              Comparamos tu diagnóstico contra el corte histórico de tu carrera
              y te decimos exactamente cuántos aciertos te faltan.
            </p>
          </div>
          <div class="card p-5">
            <p class="text-xs font-bold uppercase tracking-wide text-slate-500">
              Incluido desde el inicio
            </p>
            <ul class="mt-3 space-y-2 text-xs text-slate-600">
              <li class="flex items-start gap-2">
                <IconCheck size={13} class="mt-0.5 shrink-0 text-emerald-600" />
                Diagnóstico de 24 reactivos y mapa de calor por materia.
              </li>
              <li class="flex items-start gap-2">
                <IconCheck size={13} class="mt-0.5 shrink-0 text-emerald-600" />
                Lecciones 1 y 2 de Matemáticas completas.
              </li>
              <li class="flex items-start gap-2">
                <IconCheck size={13} class="mt-0.5 shrink-0 text-emerald-600" />
                Entrenador de errores con regla de dos aciertos.
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
