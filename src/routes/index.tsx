import { Title } from '@solidjs/meta';
import { For, Show, createMemo } from 'solid-js';

import { getCurrentUser } from '../lib/auth';
import { formatMXN, SUBJECTS, SUBJECT_ORDER } from '../lib/catalog';
import CareerOnboarding from '../components/CareerOnboarding';
import {
  IconArrowRight,
  IconBrain,
  IconChart,
  IconCheck,
  IconClock,
  IconSparkles,
  IconTarget,
} from '../components/Icons';

const STEPS = [
  {
    title: 'Elige tu carrera',
    body: 'Selecciona tu área y primera opción. Usamos el corte histórico para fijar tu meta de aciertos.',
  },
  {
    title: 'Haz el diagnóstico',
    body: '24 reactivos con el estilo del Concurso de Selección. Obtén tu puntaje proyectado sobre 120 y tu mapa de calor.',
  },
  {
    title: 'Sigue tu ruta',
    body: 'Lecciones interactivas, práctica con diagnóstico de errores y repetición espaciada hasta dominar cada tema.',
  },
];

const FEATURES = [
  {
    title: 'Diagnóstico realista',
    body: 'Mezcla de materias ponderada por área, temporizador opcional de 36 minutos y explicación de cada reactivo.',
  },
  {
    title: 'Lecciones que se sienten',
    body: 'Visualizadores manipulables, construcción guiada paso a paso y práctica con retroalimentación por distractor.',
  },
  {
    title: 'Entrenador de errores',
    body: 'Cada fallo entra a una cola. Necesitas dos aciertos consecutivos para retirarlo: así se aprende de verdad.',
  },
];

export default function Home() {
  const me = createMemo(() => getCurrentUser());

  return (
    <main>
      <Title>Acierto UNAM · Diagnóstico gratis y ruta para el Concurso de Selección</Title>

      <section class="hero-grid relative overflow-hidden border-b border-slate-200/70">
        <div class="absolute inset-0 dot-grid opacity-40" aria-hidden="true" />
        <div class="container-page relative grid gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
          <div>
            <span class="badge-gold">
              <IconSparkles size={12} /> Convocatoria UNAM 2026
            </span>
            <h1 class="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-5xl">
              Tu lugar en la UNAM
              <span class="block text-gold-600">se construye con aciertos.</span>
            </h1>
            <p class="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Diagnóstico gratuito de 24 reactivos, lecciones interactivas y un
              entrenador que convierte tus errores en tu ventaja. Sin tarjeta y
              sin registrarte para empezar.
            </p>

            <div class="mt-6 flex flex-wrap gap-3">
              <a href="#onboarding" class="btn-gold">
                Empezar diagnóstico gratis
                <IconArrowRight size={18} />
              </a>
              <Show
                when={me()}
                fallback={
                  <a href="/login" class="btn-outline">
                    Ya tengo cuenta
                  </a>
                }
              >
                <a href="/ruta" class="btn-outline">
                  Ir a mi ruta
                </a>
              </Show>
            </div>

            <div class="mt-8 grid max-w-lg grid-cols-3 gap-3">
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-3 text-center backdrop-blur">
                <p class="font-display text-2xl font-extrabold text-navy">24</p>
                <p class="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  reactivos gratis
                </p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-3 text-center backdrop-blur">
                <p class="font-display text-2xl font-extrabold text-navy">120</p>
                <p class="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  aciertos posibles
                </p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white/80 p-3 text-center backdrop-blur">
                <p class="font-display text-2xl font-extrabold text-navy">3 h</p>
                <p class="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  tiempo de examen
                </p>
              </div>
            </div>
          </div>

          <div class="relative">
            <div class="absolute -left-4 top-6 hidden h-24 w-24 rounded-3xl bg-gold/20 blur-2xl sm:block" />
            <div class="card relative p-5 sm:p-6">
              <div class="flex items-center justify-between gap-3">
                <div>
                  <p class="text-[10px] font-extrabold uppercase tracking-widest text-gold-600">
                    Lo que incluye
                  </p>
                  <h2 class="font-display text-lg font-bold text-navy">
                    Preparación completa
                  </h2>
                </div>
                <span class="rounded-2xl bg-navy-50 p-2.5 text-navy">
                  <IconTarget size={22} />
                </span>
              </div>

              <ul class="mt-4 space-y-2.5">
                <For each={FEATURES}>
                  {(feature) => (
                    <li class="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3">
                      <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <IconCheck size={12} />
                      </span>
                      <div>
                        <p class="text-sm font-bold text-slate-800">
                          {feature.title}
                        </p>
                        <p class="text-[11px] leading-5 text-slate-500">
                          {feature.body}
                        </p>
                      </div>
                    </li>
                  )}
                </For>
              </ul>

              <div class="mt-4 rounded-2xl bg-navy p-4 text-white">
                <div class="flex items-end justify-between gap-2">
                  <div>
                    <p class="text-[10px] font-bold uppercase tracking-widest text-gold">
                      Pase de Convocatoria
                    </p>
                    <p class="mt-1 font-display text-2xl font-extrabold">
                      {formatMXN(699)}
                      <span class="text-xs font-semibold text-white/50"> MXN</span>
                    </p>
                  </div>
                  <span class="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white/70">
                    Pago único
                  </span>
                </div>
                <p class="mt-2 text-[11px] leading-5 text-white/60">
                  Seis lecciones de Matemáticas, todas las materias y el
                  entrenador de errores hasta el día de tu examen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="container-page -mt-2 pt-10">
        <CareerOnboarding
          isAuthenticated={!!me()}
          destination="/diagnostico"
          ctaLabel="Comenzar diagnóstico gratis"
          showDistribution
        />
      </div>

      <section class="container-page py-14">
        <div class="mx-auto max-w-2xl text-center">
          <p class="section-eyebrow">
            <IconChart size={13} /> Cómo funciona
          </p>
          <h2 class="font-display text-3xl font-extrabold text-navy">
            Tres pasos, una ruta clara
          </h2>
          <p class="mt-2 text-sm leading-6 text-slate-600">
            Nada de listas interminables de videos. Primero medimos, después
            enseñamos y siempre repasamos lo que fallaste.
          </p>
        </div>

        <div class="mt-8 grid gap-4 md:grid-cols-3">
          <For each={STEPS}>
            {(step, index) => (
              <article class="card p-5">
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-sm font-extrabold text-white">
                  {index() + 1}
                </span>
                <h3 class="mt-3 font-display text-base font-bold text-navy">
                  {step.title}
                </h3>
                <p class="mt-1 text-sm leading-6 text-slate-600">
                  {step.body}
                </p>
              </article>
            )}
          </For>
        </div>
      </section>

      <section class="bg-white py-14">
        <div class="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p class="section-eyebrow">
              <IconBrain size={13} /> Diseñado para el examen real
            </p>
            <h2 class="font-display text-3xl font-extrabold text-navy">
              Las 10 materias, en una sola ruta
            </h2>
            <p class="mt-2 text-sm leading-6 text-slate-600">
              Cubrimos las nueve materias oficiales del Concurso de Selección
              más la habilidad verbal y matemática transversal. La distribución
              de reactivos cambia por área: tú estudias lo que sí te van a
              preguntar.
            </p>
            <div class="mt-5 flex flex-wrap gap-2">
              <span class="badge-navy">
                <IconClock size={12} /> Sesiones de 12 a 16 minutos
              </span>
              <span class="badge-gold">
                <IconTarget size={12} /> Meta por carrera
              </span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <For each={SUBJECT_ORDER}>
              {(id) => {
                const subject = SUBJECTS[id];
                return (
                  <div class="rounded-2xl border border-slate-200 bg-cream p-3">
                    <span
                      class="mb-2 block h-2 w-2 rounded-full"
                      style={{ 'background-color': subject.color }}
                    />
                    <p class="text-xs font-bold text-slate-700">
                      {subject.name}
                    </p>
                    <p class="mt-0.5 text-[10px] leading-4 text-slate-500">
                      {subject.description}
                    </p>
                  </div>
                );
              }}
            </For>
          </div>
        </div>
      </section>

      <section class="container-page py-14">
        <div class="overflow-hidden rounded-3xl bg-navy-900 px-6 py-10 text-center text-white sm:px-10">
          <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
            Empieza hoy, sin costo
          </p>
          <h2 class="mx-auto mt-2 max-w-2xl font-display text-3xl font-extrabold">
            Descubre exactamente cuántos aciertos te faltan
          </h2>
          <p class="mx-auto mt-2 max-w-xl text-sm leading-6 text-white/65">
            El diagnóstico toma menos de 40 minutos y te deja una ruta
            personalizada. Tu avance se guarda aunque no tengas cuenta.
          </p>
          <a href="#onboarding" class="btn-gold mt-6">
            Elegir mi carrera y empezar
            <IconArrowRight size={18} />
          </a>
          <p class="mt-4 text-[10px] leading-5 text-white/35">
            Acierto UNAM es una plataforma independiente. No está afiliada ni
            patrocinada por la Universidad Nacional Autónoma de México.
          </p>
        </div>
      </section>
    </main>
  );
}
