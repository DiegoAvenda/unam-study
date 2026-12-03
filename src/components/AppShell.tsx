import { Show, createEffect, createMemo, createSignal } from 'solid-js';
import type { ParentProps } from 'solid-js';
import { useLocation, useNavigate, useIsRouting, revalidate } from '@solidjs/router';

import { getCurrentUser, logout } from '../lib/auth';
import { hasGuestData } from '../lib/guest';
import { syncGuestProgress } from '../lib/sync';
import { Brand } from './Brand';
import {
  IconClose,
  IconLogout,
  IconMenu,
  IconSparkles,
} from './Icons';

function navClass(prefixes: string[], pathname: string): string {
  const active = prefixes.some((prefix) =>
    prefix === '/'
      ? pathname === '/'
      : pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
  return active ? 'nav-link nav-link-active' : 'nav-link';
}

export default function AppShell(props: ParentProps) {
  const me = createMemo(() => getCurrentUser());
  const location = useLocation();
  const navigate = useNavigate();
  const isRouting = useIsRouting();
  const [menuOpen, setMenuOpen] = createSignal(false);
  const [loggingOut, setLoggingOut] = createSignal(false);

  createEffect(
    () => location.pathname,
    () => {
      setMenuOpen(false);
    },
  );

  let syncing = false;

  // Si la persona inicia sesión en otra pestaña o vuelve a entrar con datos
  // de invitado, los migramos automáticamente a MongoDB.
  createEffect(
    () => me(),
    (user) => {
      if (!user || syncing || !hasGuestData()) return;
      syncing = true;
      void syncGuestProgress().finally(() => {
        syncing = false;
      });
    },
  );

  async function handleLogout() {
    if (loggingOut()) return;
    setLoggingOut(true);
    try {
      await logout();
      revalidate('current-user');
      revalidate('my-progress');
      navigate('/');
    } finally {
      setLoggingOut(false);
    }
  }

  const isPaid = createMemo(() => me()?.plan === 'convocatoria');

  return (
    <div class="flex min-h-screen flex-col bg-cream">
      <header class="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-lg">
        <div class="container-page flex h-[72px] items-center justify-between gap-4">
          <a href="/" aria-label="Acierto UNAM, inicio">
            <Brand compact />
          </a>

          <nav class="hidden items-center gap-0.5 lg:flex" aria-label="Principal">
            <a href="/" class={navClass(['/'], location.pathname)}>
              Inicio
            </a>
            <a
              href="/diagnostico"
              class={navClass(['/diagnostico'], location.pathname)}
            >
              Diagnóstico
            </a>
            <a href="/ruta" class={navClass(['/ruta', '/leccion'], location.pathname)}>
              Mi ruta
            </a>
            <a href="/repaso" class={navClass(['/repaso'], location.pathname)}>
              Entrenador de errores
            </a>
          </nav>

          <div class="hidden items-center gap-2 lg:flex">
            <Show
              when={me()}
              fallback={
                <>
                  <a href="/login" class="btn-ghost btn-sm">
                    Iniciar sesión
                  </a>
                  <a href="/registro" class="btn-primary btn-sm">
                    Crear cuenta gratis
                  </a>
                </>
              }
            >
              {(user) => (
                <>
                  <Show when={isPaid()}>
                    <span class="badge-gold">
                      <IconSparkles size={13} />
                      Pase activo
                    </span>
                  </Show>
                  <a
                    href="/ruta"
                    class="flex items-center gap-2 rounded-xl px-2 py-1.5 transition hover:bg-slate-100"
                  >
                    <span class="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                      {user().name.slice(0, 1).toUpperCase()}
                    </span>
                    <span class="max-w-[130px] truncate text-sm font-semibold text-slate-700">
                      {user().name.split(' ')[0]}
                    </span>
                  </a>
                  <button
                    type="button"
                    class="btn-ghost rounded-lg p-2"
                    title="Cerrar sesión"
                    aria-label="Cerrar sesión"
                    disabled={loggingOut()}
                    onClick={handleLogout}
                  >
                    <IconLogout size={19} />
                  </button>
                </>
              )}
            </Show>
          </div>

          <button
            type="button"
            class="rounded-xl border border-slate-200 p-2 text-navy lg:hidden"
            aria-label={menuOpen() ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen() ? 'true' : 'false'}
            onClick={() => {
              setMenuOpen(!menuOpen());
            }}
          >
            <Show when={menuOpen()} fallback={<IconMenu size={22} />}>
              <IconClose size={22} />
            </Show>
          </button>
        </div>

        <Show when={menuOpen()}>
          <div class="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden">
            <nav class="flex flex-col gap-1" aria-label="Menú móvil">
              <a href="/" class={navClass(['/'], location.pathname)}>
                Inicio
              </a>
              <a
                href="/diagnostico"
                class={navClass(['/diagnostico'], location.pathname)}
              >
                Diagnóstico gratis
              </a>
              <a
                href="/ruta"
                class={navClass(['/ruta', '/leccion'], location.pathname)}
              >
                Mi ruta
              </a>
              <a href="/repaso" class={navClass(['/repaso'], location.pathname)}>
                Entrenador de errores
              </a>
            </nav>

            <div class="mt-4 border-t border-slate-100 pt-4">
              <Show
                when={me()}
                fallback={
                  <div class="grid grid-cols-2 gap-2">
                    <a href="/login" class="btn-outline">
                      Iniciar sesión
                    </a>
                    <a href="/registro" class="btn-primary">
                      Crear cuenta
                    </a>
                  </div>
                }
              >
                {(user) => (
                  <div class="flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2">
                      <span class="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                        {user().name.slice(0, 1).toUpperCase()}
                      </span>
                      <div class="leading-tight">
                        <p class="text-sm font-semibold text-slate-800">
                          {user().name}
                        </p>
                        <p class="text-xs text-slate-500">{user().email}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      class="btn-ghost btn-sm"
                      onClick={handleLogout}
                      disabled={loggingOut()}
                    >
                      Salir
                    </button>
                  </div>
                )}
              </Show>
            </div>
          </div>
        </Show>
      </header>

      <Show when={isRouting()}>
        <div
          class="fixed inset-x-0 top-[71px] z-50 h-0.5 overflow-hidden bg-gold/20"
          aria-hidden="true"
        >
          <div class="h-full w-1/2 animate-pulse rounded-full bg-gold" />
        </div>
      </Show>

      <main class="flex-1">{props.children}</main>

      <footer class="mt-16 bg-navy-900 text-white">
        <div class="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Brand tone="light" />
            <p class="mt-4 max-w-sm text-sm leading-6 text-white/65">
              Práctica interactiva, diagnósticos y repetición espaciada para
              llegar al Concurso de Selección con una ruta clara.
            </p>
            <p class="mt-5 text-xs font-semibold uppercase tracking-widest text-gold">
              Hecho en México para futuros universitarios
            </p>
          </div>
          <div>
            <h2 class="font-display text-sm font-bold uppercase tracking-wider text-white/80">
              Plataforma
            </h2>
            <ul class="mt-4 space-y-2.5 text-sm text-white/60">
              <li>
                <a href="/diagnostico" class="hover:text-gold">
                  Diagnóstico de 24 reactivos
                </a>
              </li>
              <li>
                <a href="/ruta" class="hover:text-gold">
                  Ruta de estudio
                </a>
              </li>
              <li>
                <a href="/repaso" class="hover:text-gold">
                  Entrenador de errores
                </a>
              </li>
              <li>
                <a href="/registro" class="hover:text-gold">
                  Crear cuenta gratis
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="font-display text-sm font-bold uppercase tracking-wider text-white/80">
              Pase de Convocatoria
            </h2>
            <p class="mt-4 text-sm leading-6 text-white/60">
              $699 MXN, pago único hasta el día de tu examen. Incluye todas las
              lecciones y materias del pase.
            </p>
            <p class="mt-4 text-xs leading-5 text-white/35">
              Acierto UNAM es una plataforma independiente. No está afiliada ni
              patrocinada por la Universidad Nacional Autónoma de México.
            </p>
          </div>
        </div>
        <div class="border-t border-white/10">
          <div class="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/35 sm:flex-row">
            <span>© 2026 Acierto UNAM. Todos los derechos reservados.</span>
            <div class="flex flex-wrap items-center justify-center gap-3">
              <span>Ciudad de México · Precios en MXN</span>
              <Show when={import.meta.env.DEV}>
                <a
                  href="/dev/motores"
                  class="text-white/25 transition hover:text-gold"
                >
                  Laboratorio de motores
                </a>
              </Show>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
