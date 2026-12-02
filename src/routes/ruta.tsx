import { Title } from '@solidjs/meta';
import {
  For,
  Show,
  createEffect,
  createMemo,
  createSignal,
  isPending,
} from 'solid-js';
import { useNavigate } from '@solidjs/router';

import { getCurrentUser } from '../lib/auth';
import { getMyProgress } from '../lib/progress';
import { storeAuthRedirect } from '../lib/guest';
import {
  AREA_DISTRIBUTION,
  SUBJECTS,
  SUBJECT_ORDER,
  formatMXN,
  getCareer,
  getArea,
} from '../lib/catalog';
import { heatLabel, heatLevel } from '../lib/scoring';
import { LESSONS } from '../data/lessons';
import type { PublicUser } from '../types/app';
import PageLoader from '../components/PageLoader';
import PaywallDialog from '../components/PaywallDialog';
import Heatmap from '../components/Heatmap';
import ScoreGauge from '../components/ScoreGauge';
import {
  IconArrowRight,
  IconBrain,
  IconChart,
  IconCheck,
  IconClock,
  IconGraduation,
  IconLock,
  IconPlay,
  IconSparkles,
  IconTarget,
} from '../components/Icons';

export default function RutaPage() {
  const navigate = useNavigate();
  const me = createMemo(() => getCurrentUser());

  createEffect(
    () => me(),
    (user) => {
      if (!user && typeof window !== 'undefined') {
        storeAuthRedirect('/ruta');
        navigate('/login');
      }
    },
  );

  return (
    <Show when={me()} fallback={<PageLoader />}>
      {(user) => <Dashboard user={user()} />}
    </Show>
  );
}

function Dashboard(props: { user: PublicUser }) {
  const navigate = useNavigate();
  const user = () => props.user;
  const progress = createMemo(() => getMyProgress());
  const pending = () => isPending(progress);

  const career = createMemo(() => getCareer(user().targetCareerId));
  const area = createMemo(() => getArea(user().targetArea));
  const isPaid = createMemo(() => user().plan === 'convocatoria');

  const diagnostic = createMemo(() => {
    if (pending()) return null;
    return progress()?.diagnosticResult ?? null;
  });
  const errorQueue = createMemo(() => {
    if (pending()) return [];
    return progress()?.errorQueue ?? [];
  });
  const completed = createMemo(() => {
    if (pending()) return new Set<string>();
    return new Set(
      (progress()?.completedLessons ?? []).map((lesson) => lesson.lessonId),
    );
  });
  const xp = createMemo(() => {
    if (pending()) return 0;
    return (progress()?.completedLessons ?? []).reduce(
      (sum, lesson) => sum + lesson.xp,
      0,
    );
  });

  const [paywallOpen, setPaywallOpen] = createSignal(false);
  const mathLessons = createMemo(() =>
    LESSONS.filter((lesson) => lesson.unit.startsWith('Unidad 1')),
  );

  function openLesson(lesson: (typeof LESSONS)[number]) {
    const locked = !lesson.free && !isPaid();
    if (locked) {
      setPaywallOpen(true);
      return;
    }
    navigate(`/leccion/${lesson.id}`);
  }

  return (
    <main class="container-page py-6 sm:py-10">
      <Title>Mi ruta de estudio · Acierto UNAM</Title>

      <section class="overflow-hidden rounded-3xl bg-navy text-white shadow-soft">
        <div class="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
              Tu ruta personalizada
            </p>
            <h1 class="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Hola, {user().name.split(' ')[0]}. Vamos por ese lugar.
            </h1>
            <p class="mt-2 max-w-2xl text-sm leading-6 text-white/70">
              {career()
                ? `${career()!.name} · ${career()!.plantel} · ${area().name}`
                : 'Elige una carrera para ajustar tu meta.'}{' '}
              — corte histórico de {career()?.minScore ?? user().targetScore}{' '}
              aciertos.
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <a href="/repaso" class="btn-gold btn-sm">
                <IconBrain size={15} />
                Entrenador de errores
                <span class="rounded-full bg-navy-900/20 px-1.5 py-0.5 text-[10px]">
                  {errorQueue().length}
                </span>
              </a>
              <a
                href="/diagnostico"
                class="btn-outline btn-sm border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                {diagnostic() ? 'Repetir diagnóstico' : 'Hacer diagnóstico'}
              </a>
              <Show when={!isPaid()}>
                <button
                  type="button"
                  class="btn-outline btn-sm border-gold/40 bg-gold/15 text-gold-100 hover:bg-gold/25 hover:text-white"
                  onClick={() => setPaywallOpen(true)}
                >
                  <IconSparkles size={15} />
                  Pase de Convocatoria · {formatMXN(699)}
                </button>
              </Show>
              <Show when={isPaid()}>
                <span class="badge-gold">
                  <IconSparkles size={12} /> Pase activo
                </span>
              </Show>
            </div>
          </div>

          <div class="rounded-2xl bg-white/10 p-4 backdrop-blur">
            <Show
              when={diagnostic()}
              fallback={
                <div class="max-w-[220px] text-center">
                  <IconTarget size={34} class="mx-auto text-gold" />
                  <p class="mt-2 text-sm font-bold">Aún sin diagnóstico</p>
                  <p class="mt-1 text-xs leading-5 text-white/60">
                    Responde 24 reactivos y obtén tu puntaje proyectado sobre
                    120.
                  </p>
                  <a href="/diagnostico" class="btn-gold btn-sm mt-3 w-full">
                    Empezar ahora
                  </a>
                </div>
              }
            >
              {(result) => (
                <ScoreGauge
                  score={result().extrapolatedScore}
                  target={career()?.minScore ?? user().targetScore}
                />
              )}
            </Show>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 sm:grid-cols-4">
          <div class="bg-navy-900/60 px-4 py-3">
            <p class="text-[10px] font-bold uppercase tracking-wider text-white/45">
              Aciertos meta
            </p>
            <p class="mt-1 font-display text-xl font-extrabold text-gold">
              {career()?.minScore ?? user().targetScore}
              <span class="text-xs font-semibold text-white/40"> / 120</span>
            </p>
          </div>
          <div class="bg-navy-900/60 px-4 py-3">
            <p class="text-[10px] font-bold uppercase tracking-wider text-white/45">
              Proyección
            </p>
            <p class="mt-1 font-display text-xl font-extrabold">
              {diagnostic()?.extrapolatedScore ?? '—'}
              <span class="text-xs font-semibold text-white/40"> / 120</span>
            </p>
          </div>
          <div class="bg-navy-900/60 px-4 py-3">
            <p class="text-[10px] font-bold uppercase tracking-wider text-white/45">
              Errores por dominar
            </p>
            <p class="mt-1 font-display text-xl font-extrabold">
              {errorQueue().length}
            </p>
          </div>
          <div class="bg-navy-900/60 px-4 py-3">
            <p class="text-[10px] font-bold uppercase tracking-wider text-white/45">
              XP acumulado
            </p>
            <p class="mt-1 font-display text-xl font-extrabold">{xp()}</p>
          </div>
        </div>
      </section>

      <Show when={diagnostic()}>
        {(result) => (
          <section class="mt-5 card p-5 sm:p-6">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h2 class="font-display text-lg font-bold text-navy">
                Tu mapa de calor
              </h2>
              <span class="text-xs text-slate-500">
                {result().correct} de {result().total} correctas en el
                diagnóstico
              </span>
            </div>
            <div class="mt-4">
              <Heatmap breakdown={result().subjectBreakdown} />
            </div>
          </section>
        )}
      </Show>

      <section class="mt-8">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-display text-xl font-bold text-navy">
              Las 10 materias de tu examen
            </h2>
            <p class="text-xs text-slate-500">
              Distribución de los 120 reactivos para el Área {user().targetArea}{' '}
              · {area().shortName}
            </p>
          </div>
          <span class="badge-navy">
            <IconChart size={13} /> 120 reactivos · 3 horas
          </span>
        </div>

        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <For each={SUBJECT_ORDER}>
            {(subjectId) => {
              const info = SUBJECTS[subjectId];
              const count = createMemo(
                () => AREA_DISTRIBUTION[user().targetArea][subjectId] ?? 0,
              );
              const breakdown = createMemo(
                () => diagnostic()?.subjectBreakdown[subjectId] ?? null,
              );
              const level = createMemo(() => {
                const value = breakdown();
                return value ? heatLevel(value.correct, value.total) : null;
              });
              const statusColor = createMemo(() =>
                level() === 'dominado'
                  ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                  : level() === 'riesgo'
                    ? 'text-amber-700 bg-amber-50 border-amber-200'
                    : level() === 'critico'
                      ? 'text-red-700 bg-red-50 border-red-200'
                      : 'text-slate-500 bg-slate-50 border-slate-200',
              );

              return (
                <article class="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                  <div class="flex items-start justify-between gap-2">
                    <div class="flex min-w-0 items-center gap-2">
                      <span
                        class="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ 'background-color': info.color }}
                      />
                      <h3 class="truncate text-sm font-bold text-slate-800">
                        {info.name}
                      </h3>
                    </div>
                    <span class="shrink-0 text-xs font-extrabold text-navy">
                      {count()} reactivos
                    </span>
                  </div>
                  <p class="mt-1.5 text-[11px] leading-5 text-slate-500">
                    {info.description}
                  </p>
                  <div class="mt-3 flex items-center justify-between gap-2">
                    <span
                      class={[
                        'rounded-full border px-2 py-0.5 text-[10px] font-bold',
                        statusColor(),
                      ]}
                    >
                      {level() ? heatLabel(level()!) : 'Sin diagnóstico'}
                    </span>
                    <Show when={breakdown()}>
                      <span class="text-[10px] text-slate-400">
                        {breakdown()!.correct}/{breakdown()!.total} correctas
                      </span>
                    </Show>
                  </div>
                  <Show when={subjectId === 'matematicas'}>
                    <a
                      href="#unidad-matematicas"
                      class="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-navy hover:underline"
                    >
                      Ir a las lecciones <IconArrowRight size={12} />
                    </a>
                  </Show>
                </article>
              );
            }}
          </For>
        </div>
      </section>

      <section id="unidad-matematicas" class="mt-8 scroll-mt-24">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="section-eyebrow">
              <IconGraduation size={13} /> Unidad 1 · Álgebra y Ecuaciones
            </p>
            <h2 class="font-display text-xl font-bold text-navy">
              Matemáticas: 6 lecciones
            </h2>
            <p class="text-xs text-slate-500">
              Las lecciones 1 y 2 son gratis. Las lecciones 3 a 6 se
              desbloquean con el Pase de Convocatoria.
            </p>
          </div>
          <span class="badge-gold">
            {completed().size} de {mathLessons().length} completadas
          </span>
        </div>

        <div class="space-y-2">
          <For each={mathLessons()}>
            {(lesson) => {
              const done = createMemo(() => completed().has(lesson.id));
              const locked = createMemo(() => !lesson.free && !isPaid());

              return (
                <article
                  class={[
                    'flex flex-col gap-3 rounded-2xl border p-4 transition sm:flex-row sm:items-center sm:justify-between',
                    done()
                      ? 'border-emerald-200 bg-emerald-50/60'
                      : locked()
                        ? 'border-amber-200/70 bg-amber-50/40'
                        : 'border-slate-200 bg-white hover:shadow-card',
                  ]}
                >
                  <div class="flex min-w-0 items-start gap-3">
                    <span
                      class={[
                        'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold',
                        done()
                          ? 'bg-emerald-600 text-white'
                          : locked()
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-navy text-white',
                      ]}
                    >
                      {done() ? <IconCheck size={16} /> : locked() ? <IconLock size={16} /> : lesson.order}
                    </span>
                    <div class="min-w-0">
                      <h3 class="text-sm font-bold text-slate-800 sm:text-base">
                        {lesson.title}
                      </h3>
                      <p class="text-[11px] leading-5 text-slate-500">
                        {lesson.subtitle}
                      </p>
                      <div class="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-slate-400">
                        <span class="inline-flex items-center gap-1">
                          <IconClock size={11} /> {lesson.minutes} min
                        </span>
                        <span>·</span>
                        <span>{lesson.xp} XP</span>
                        <Show when={lesson.free}>
                          <span class="badge-green">Gratis</span>
                        </Show>
                      </div>
                    </div>
                  </div>

                  <div class="flex shrink-0 items-center gap-2">
                    <Show when={locked()}>
                      <span class="text-[10px] font-bold text-amber-700">
                        Requiere pase
                      </span>
                    </Show>
                    <button
                      type="button"
                      class={locked() ? 'btn-outline btn-sm' : 'btn-primary btn-sm'}
                      onClick={() => openLesson(lesson)}
                    >
                      {locked() ? (
                        <>
                          <IconLock size={14} /> Desbloquear
                        </>
                      ) : done() ? (
                        <>
                          <IconPlay size={14} /> Repasar
                        </>
                      ) : (
                        <>
                          <IconPlay size={14} /> {lesson.free ? 'Empezar' : 'Continuar'}
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            }}
          </For>
        </div>

        <Show when={!isPaid()}>
          <div class="mt-4 flex flex-col gap-3 rounded-2xl border border-gold/30 bg-gold-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p class="text-sm font-bold text-navy">
                Desbloquea las 6 lecciones y todas las materias
              </p>
              <p class="mt-0.5 text-xs leading-5 text-slate-600">
                Pase de Convocatoria UNAM por {formatMXN(699)} MXN, pago único
                hasta el día de tu examen.
              </p>
            </div>
            <button
              type="button"
              class="btn-gold btn-sm shrink-0"
              onClick={() => setPaywallOpen(true)}
            >
              <IconSparkles size={15} /> Ver el pase
            </button>
          </div>
        </Show>
      </section>

      <PaywallDialog
        open={paywallOpen()}
        onClose={() => setPaywallOpen(false)}
        onUnlocked={() => setPaywallOpen(false)}
        reason="Con el Pase de Convocatoria desbloqueas las lecciones 3 a 6 de Matemáticas, todas las materias del examen y el entrenador de errores completo."
      />
    </main>
  );
}
