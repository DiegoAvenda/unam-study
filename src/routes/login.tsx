import { Title } from '@solidjs/meta';
import { Show, createSignal, onSettled } from 'solid-js';

import { readGuestPayload, takeAuthRedirect } from '../lib/guest';
import { login } from '../lib/auth';
import { Brand } from '../components/Brand';
import { IconArrowRight, IconLock, IconUser } from '../components/Icons';

export default function LoginPage() {
  const [email, setEmail] = createSignal('');
  const [password, setPassword] = createSignal('');
  const [error, setError] = createSignal('');
  const [loading, setLoading] = createSignal(false);
  const [nextPath, setNextPath] = createSignal<string | null>(null);

  onSettled(() => {
    if (typeof window === 'undefined') return;
    const next = new URLSearchParams(window.location.search).get('next');
    if (next?.startsWith('/')) setNextPath(next);
  });

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (loading()) return;
    setError('');
    setLoading(true);
    try {
      const result = await login(email(), password(), readGuestPayload());
      if (result.ok) {
        const redirect = nextPath() ?? takeAuthRedirect() ?? '/ruta';
        window.location.assign(redirect);
      } else {
        setError(result.error);
      }
    } catch {
      setError('No pudimos iniciar sesión. Revisa tu conexión e intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main class="container-page py-10 lg:py-16">
      <Title>Iniciar sesión · Acierto UNAM</Title>

      <div class="mx-auto max-w-md">
        <div class="flex items-center justify-between gap-2">
          <a href="/" aria-label="Acierto UNAM, inicio">
            <Brand compact />
          </a>
          <span class="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Iniciar sesión
          </span>
        </div>

        <form
          onSubmit={(event) => void handleSubmit(event)}
          class="card mt-8 space-y-4 p-6 sm:p-8"
        >
          <div>
            <h1 class="font-display text-2xl font-extrabold text-navy">
              Qué gusto verte de nuevo
            </h1>
            <p class="mt-1 text-sm leading-6 text-slate-500">
              Entra para retomar tu ruta, tus errores y tu diagnóstico.
            </p>
          </div>

          <div>
            <label class="label" for="login-email">
              Correo electrónico
            </label>
            <div class="relative">
              <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <IconUser size={17} />
              </span>
              <input
                id="login-email"
                class="input pl-10"
                type="email"
                value={email()}
                onInput={(event) => setEmail(event.currentTarget.value)}
                autocomplete="email"
                placeholder="nombre@correo.com"
                required
              />
            </div>
          </div>

          <div>
            <label class="label" for="login-password">
              Contraseña
            </label>
            <div class="relative">
              <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <IconLock size={17} />
              </span>
              <input
                id="login-password"
                class="input pl-10"
                type="password"
                value={password()}
                onInput={(event) => setPassword(event.currentTarget.value)}
                autocomplete="current-password"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <Show when={error()}>
            <p class="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error()}
            </p>
          </Show>

          <button type="submit" class="btn-primary w-full" disabled={loading()}>
            {loading() ? 'Iniciando sesión…' : 'Iniciar sesión'}
            <IconArrowRight size={18} />
          </button>

          <p class="text-center text-[11px] leading-5 text-slate-400">
            Si hiciste el diagnóstico como invitado, lo pasamos a tu cuenta
            automáticamente al entrar.
          </p>
        </form>

        <p class="mt-6 text-center text-sm text-slate-500">
          ¿No tienes cuenta?{' '}
          <a href="/registro" class="font-semibold text-navy hover:underline">
            Crear cuenta gratis
          </a>
        </p>
      </div>
    </main>
  );
}
