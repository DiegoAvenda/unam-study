import { For, Show, createEffect, createMemo, createSignal, onSettled } from 'solid-js';
import { useNavigate } from '@solidjs/router';

import type { UnamArea } from '../types/db';
import {
  AREAS,
  careersForArea,
  formatMXN,
  getCareer,
} from '../lib/catalog';
import { readGuestProfile, saveGuestProfile } from '../lib/guest';
import { updateTarget } from '../lib/auth';
import DistributionTable from './DistributionTable';
import { IconArrowRight, IconCheck, IconGraduation, IconSparkles } from './Icons';

export interface CareerOnboardingProps {
  initialArea?: UnamArea;
  initialCareerId?: string;
  destination?: string;
  ctaLabel?: string;
  isAuthenticated?: boolean;
  showDistribution?: boolean;
}

export default function CareerOnboarding(props: CareerOnboardingProps) {
  const navigate = useNavigate();
  const [area, setArea] = createSignal<UnamArea>(1);
  const [careerId, setCareerId] = createSignal('');
  const [error, setError] = createSignal('');
  const [saving, setSaving] = createSignal(false);

  onSettled(() => {
    if (!props.initialArea) {
      const profile = readGuestProfile();
      if (profile) {
        setArea(profile.targetArea);
        setCareerId(profile.targetCareerId);
      }
    }
  });

  createEffect(
    () => [props.initialArea, props.initialCareerId] as const,
    ([initialArea, initialCareerId]) => {
      if (initialArea) setArea(initialArea);
      if (initialCareerId) setCareerId(initialCareerId);
    },
  );

  createEffect(
    () => [area(), careerId()] as const,
    ([selectedArea, currentCareerId]) => {
      const current = getCareer(currentCareerId);
      if (current && current.area !== selectedArea) {
        setCareerId('');
      }
    },
  );

  const areaCareers = createMemo(() => careersForArea(area()));
  const selectedCareer = createMemo(() => getCareer(careerId()));
  const selectedArea = createMemo(
    () => AREAS.find((item) => item.id === area()) ?? AREAS[0],
  );

  function chooseArea(id: UnamArea) {
    setArea(id);
    setError('');
  }

  async function start() {
    const career = selectedCareer();
    if (!career) {
      setError('Elige una carrera para personalizar tu ruta.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      if (props.isAuthenticated) {
        const result = await updateTarget({
          targetArea: area(),
          targetCareerId: career.id,
        });
        if (!result.ok) {
          setError(result.error);
          return;
        }
      } else {
        saveGuestProfile({
          targetArea: area(),
          targetCareerId: career.id,
          targetScore: career.minScore,
          savedAt: new Date().toISOString(),
        });
      }
      navigate(props.destination ?? '/diagnostico');
    } catch (err) {
      console.error(err);
      setError('No pudimos guardar tu selección. Intenta de nuevo.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="onboarding" class="scroll-mt-24">
      <div class="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div class="card p-5 sm:p-7">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="section-eyebrow">
                <IconSparkles size={13} />
                Empieza sin registrarte
              </p>
              <h2 class="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                ¿Qué quieres estudiar en la UNAM?
              </h2>
              <p class="mt-2 text-sm leading-6 text-slate-600">
                Elige tu área y tu carrera. Usaremos el corte histórico para
                calcular cuántos aciertos te faltan.
              </p>
            </div>
            <span class="hidden rounded-2xl bg-navy-50 p-3 text-navy sm:block">
              <IconGraduation size={26} />
            </span>
          </div>

          <div class="mt-6">
            <p class="label">1. Tu área</p>
            <div class="grid gap-2 sm:grid-cols-2">
              <For each={AREAS}>
                {(item) => (
                  <button
                    type="button"
                    class={[
                      'rounded-2xl border p-3 text-left transition',
                      area() === item.id
                        ? 'border-navy bg-navy-50 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50',
                    ]}
                    aria-pressed={area() === item.id ? 'true' : 'false'}
                    onClick={() => chooseArea(item.id)}
                  >
                    <span class="flex items-center justify-between gap-2">
                      <span
                        class="text-[10px] font-extrabold uppercase tracking-widest"
                        style={{ color: item.accent }}
                      >
                        Área {item.id}
                      </span>
                      <Show when={area() === item.id}>
                        <span class="flex h-5 w-5 items-center justify-center rounded-full bg-navy text-white">
                          <IconCheck size={12} />
                        </span>
                      </Show>
                    </span>
                    <span class="mt-1 block text-sm font-bold leading-snug text-slate-800">
                      {item.shortName}
                    </span>
                    <span class="mt-1 block text-[11px] leading-4 text-slate-500">
                      {item.description}
                    </span>
                  </button>
                )}
              </For>
            </div>
          </div>

          <div class="mt-5">
            <label class="label" for="career-select">
              2. Carrera y plantel
            </label>
            <div class="relative">
              <select
                id="career-select"
                class="input appearance-none pr-10"
                value={careerId()}
                onChange={(event) => {
                  setCareerId(event.currentTarget.value);
                  setError('');
                }}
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
              <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                <IconArrowRight size={18} class="rotate-90" />
              </span>
            </div>
          </div>

          <Show when={selectedCareer()}>
            {(career) => (
              <div class="mt-4 rounded-2xl border border-gold/25 bg-gold-50/70 p-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p class="text-sm font-bold text-navy">
                      {career().name} · {career().plantel}
                    </p>
                    <p class="mt-0.5 text-xs text-slate-600">
                      Área {career().area} · {selectedArea().name}
                    </p>
                  </div>
                  <span class="badge-gold">
                    Corte histórico: {career().minScore} aciertos
                  </span>
                </div>
                <p class="mt-2 text-xs leading-5 text-slate-600">
                  Tu meta inicial es {career().minScore} de 120. En el
                  diagnóstico verás la diferencia exacta entre tu resultado
                  proyectado y este corte.
                </p>
              </div>
            )}
          </Show>

          <Show when={error()}>
            <p class="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error()}
            </p>
          </Show>

          <button
            type="button"
            class="btn-primary mt-5 w-full"
            disabled={saving()}
            onClick={start}
          >
            {saving() ? 'Guardando…' : (props.ctaLabel ?? 'Comenzar diagnóstico gratis')}
            <IconArrowRight size={18} />
          </button>
          <p class="mt-3 text-center text-[11px] text-slate-400">
            Sin tarjeta. Guardamos tu avance en este dispositivo y lo pasamos a
            tu cuenta cuando te registres.
          </p>
        </div>

        <div class="space-y-4">
          <Show when={props.showDistribution !== false}>
            <DistributionTable area={area()} compact />
          </Show>
          <div class="rounded-2xl border border-navy/10 bg-navy p-5 text-white">
            <p class="text-[11px] font-bold uppercase tracking-widest text-gold">
              Meta de la convocatoria
            </p>
            <p class="mt-2 font-display text-3xl font-extrabold">
              {selectedCareer()?.minScore ?? 90}
              <span class="text-base font-semibold text-white/50"> / 120</span>
            </p>
            <p class="mt-1 text-xs text-white/60">
              {selectedCareer()
                ? `${selectedCareer()!.name} · ${selectedCareer()!.plantel}`
                : 'Selecciona una carrera para ver su corte'}
            </p>
            <div class="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
              <div
                class="h-full rounded-full bg-gold"
                style={{
                  width: `${((selectedCareer()?.minScore ?? 90) / 120) * 100}%`,
                }}
              />
            </div>
            <div class="mt-4 flex items-center justify-between text-xs text-white/60">
              <span>Diagnóstico gratis</span>
              <span>24 reactivos · 36 min</span>
            </div>
            <p class="mt-4 border-t border-white/10 pt-4 text-sm font-semibold text-white/85">
              Pase completo: {formatMXN(699)} <span class="font-normal text-white/50">MXN</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
