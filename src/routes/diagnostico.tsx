import { Title } from '@solidjs/meta';
import {
  For,
  Show,
  createEffect,
  createMemo,
  createSignal,
  onSettled,
} from 'solid-js';
import { useNavigate } from '@solidjs/router';

import { getCurrentUser } from '../lib/auth';
import { saveDiagnostic } from '../lib/progress';
import {
  readGuestProfile,
  saveGuestDiagnostic,
} from '../lib/guest';
import {
  DIAGNOSTIC_QUESTIONS,
  DIAGNOSTIC_SECONDS,
} from '../data/diagnostic';
import { evaluateDiagnostic, type DiagnosticEvaluation } from '../lib/scoring';
import { SUBJECTS } from '../lib/catalog';
import ScoreGauge from '../components/ScoreGauge';
import Heatmap from '../components/Heatmap';
import QuestionCard from '../components/QuestionCard';
import AuthPromptDialog from '../components/AuthPromptDialog';
import MathText from '../components/MathText';
import {
  IconArrowLeft,
  IconArrowRight,
  IconClock,
  IconX,
} from '../components/Icons';

export default function DiagnosticoPage() {
  const navigate = useNavigate();
  const me = createMemo(() => getCurrentUser());

  const total = DIAGNOSTIC_QUESTIONS.length;
  const [answers, setAnswers] = createSignal<number[]>(
    DIAGNOSTIC_QUESTIONS.map(() => -1),
  );
  const [current, setCurrent] = createSignal(0);
  const [timeLeft, setTimeLeft] = createSignal(DIAGNOSTIC_SECONDS);
  const [timerRunning, setTimerRunning] = createSignal(false);
  const [submitted, setSubmitted] = createSignal(false);
  const [evaluation, setEvaluation] = createSignal<DiagnosticEvaluation | null>(
    null,
  );
  const [saving, setSaving] = createSignal(false);
  const [saveError, setSaveError] = createSignal('');
  const [showAuthPrompt, setShowAuthPrompt] = createSignal(false);
  const [guestTarget, setGuestTarget] = createSignal<number | null>(null);

  let intervalId: ReturnType<typeof setInterval> | null = null;

  onSettled(() => {
    const profile = readGuestProfile();
    if (profile) setGuestTarget(profile.targetScore);
    return () => stopTimer();
  });

  const targetScore = createMemo(
    () => me()?.targetScore ?? guestTarget() ?? 90,
  );
  const question = createMemo(() => DIAGNOSTIC_QUESTIONS[current()]);
  const answeredCount = createMemo(
    () => answers().filter((answer) => answer >= 0).length,
  );

  function formatTime(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${rest
      .toString()
      .padStart(2, '0')}`;
  }

  function stopTimer() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
    setTimerRunning(false);
  }

  function startTimer() {
    if (submitted() || intervalId !== null) return;
    setTimerRunning(true);
    intervalId = setInterval(() => {
      setTimeLeft((previous) => Math.max(0, previous - 1));
    }, 1000);
  }

  createEffect(
    () => timeLeft(),
    (left) => {
      if (left === 0 && timerRunning()) {
        stopTimer();
        deliverExam();
      }
    },
  );

  function toggleTimer() {
    if (timerRunning()) stopTimer();
    else startTimer();
  }

  function selectAnswer(index: number) {
    setAnswers((previous) => {
      const next = [...previous];
      next[current()] = index;
      return next;
    });
  }

  function deliverExam() {
    if (submitted()) return;
    stopTimer();
    const result = evaluateDiagnostic(answers());
    setEvaluation(result);
    setSubmitted(true);

    const completedAt = new Date().toISOString();

    if (me()) {
      setSaving(true);
      void saveDiagnostic({ answers: answers(), completedAt })
        .then((response) => {
          if (!response.ok) setSaveError(response.error);
        })
        .catch(() => {
          setSaveError(
            'No pudimos guardar tu diagnóstico en este momento. Tu resultado sigue visible.',
          );
        })
        .finally(() => setSaving(false));
    } else {
      saveGuestDiagnostic({
        ...result,
        completedAt,
        answers: answers(),
        missed: result.missed,
      });
      setShowAuthPrompt(true);
    }
  }

  function retry() {
    setAnswers(DIAGNOSTIC_QUESTIONS.map(() => -1));
    setCurrent(0);
    setTimeLeft(DIAGNOSTIC_SECONDS);
    setEvaluation(null);
    setSubmitted(false);
    setSaveError('');
  }

  return (
    <main class="container-page py-6 sm:py-10">
      <Title>Diagnóstico gratuito de 24 reactivos · Acierto UNAM</Title>

      <Show when={!submitted()}>
        <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p class="section-eyebrow">Diagnóstico de admisión</p>
            <h1 class="font-display text-2xl font-extrabold text-navy sm:text-3xl">
              Descubre tu punto de partida
            </h1>
            <p class="mt-1 text-sm text-slate-600">
              {total} reactivos · tiempo sugerido de 36 minutos · sin calculadora
            </p>
          </div>
          <div class="flex items-center gap-3">
            <button
              type="button"
              class="btn-ghost btn-sm"
              onClick={toggleTimer}
            >
              <IconClock size={16} />
              {timerRunning() ? 'Pausar temporizador' : 'Iniciar 36:00'}
            </button>
            <span class="rounded-xl bg-navy px-3 py-2 font-mono text-base font-bold text-white">
              {formatTime(timeLeft())}
            </span>
          </div>
        </div>

        <div class="card p-4 sm:p-6">
          <div class="mb-4 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div
              class="h-full rounded-full bg-gold transition-all duration-500"
              style={{ width: `${(answeredCount() / total) * 100}%` }}
            />
          </div>

          <QuestionCard
            eyebrow={`Reactivo ${current() + 1} de ${total}`}
            title={SUBJECTS[question().subject].name}
            prompt={question().prompt}
            options={question().options}
            selected={answers()[current()] === -1 ? null : answers()[current()]}
            onSelect={selectAnswer}
          />

          <div class="mt-4 flex items-center justify-between gap-3">
            <span class="text-xs text-slate-500">
              {answeredCount()} de {total} respondidos
            </span>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="btn-outline btn-sm"
                disabled={current() === 0}
                onClick={() => setCurrent((value) => Math.max(0, value - 1))}
              >
                <IconArrowLeft size={16} /> Anterior
              </button>
              <button
                type="button"
                class="btn-primary btn-sm"
                disabled={current() === total - 1}
                onClick={() =>
                  setCurrent((value) => Math.min(total - 1, value + 1))
                }
              >
                Siguiente <IconArrowRight size={16} />
              </button>
            </div>
          </div>

          <div class="mt-5 grid grid-cols-6 gap-1.5 sm:grid-cols-8 md:grid-cols-12">
            <For each={DIAGNOSTIC_QUESTIONS}>
              {(item, index) => (
                <button
                  type="button"
                  class={[
                    'aspect-square rounded-lg border text-xs font-bold transition',
                    current() === index()
                      ? 'border-navy bg-navy text-white'
                      : answers()[index()] >= 0
                        ? 'border-navy/30 bg-navy-50 text-navy'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-navy/40',
                  ]}
                  aria-label={`Ir al reactivo ${index() + 1}`}
                  onClick={() => setCurrent(index())}
                >
                  {index() + 1}
                </button>
              )}
            </For>
          </div>

          <div class="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p class="text-[11px] leading-5 text-slate-400">
              Puedes regresar a cualquier reactivo antes de entregar. El
              temporizador es opcional y se detiene si sales de la página.
            </p>
            <button
              type="button"
              class="btn-gold"
              disabled={answeredCount() < total || saving()}
              onClick={deliverExam}
            >
              {saving() ? 'Guardando…' : 'Entregar diagnóstico'}
              <IconArrowRight size={18} />
            </button>
          </div>
          <Show when={answeredCount() < total}>
            <p class="mt-2 text-right text-[11px] font-semibold text-amber-700">
              Faltan {total - answeredCount()} reactivos por responder.
            </p>
          </Show>
        </div>
      </Show>

      <Show when={submitted() && evaluation()}>
        {(result) => (
          <div class="space-y-5">
            <section class="overflow-hidden rounded-3xl bg-navy text-white shadow-soft">
              <div class="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                    Resultado del diagnóstico
                  </p>
                  <h2 class="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                    {result().correct} de {total} correctas
                  </h2>
                  <p class="mt-3 max-w-xl text-sm leading-6 text-white/75">
                    Puntaje proyectado:{' '}
                    <strong class="text-gold">
                      {result().extrapolatedScore} de 120 aciertos
                    </strong>
                    . Tu meta para la carrera elegida es de {targetScore()}{' '}
                    aciertos.
                  </p>
                  <p class="mt-2 text-sm">
                    <Show
                      when={result().extrapolatedScore >= targetScore()}
                      fallback={
                        <span class="font-semibold text-gold-100">
                          Te faltan{' '}
                          {targetScore() - result().extrapolatedScore} aciertos
                          para alcanzar el corte. Con práctica constante es
                          totalmente alcanzable.
                        </span>
                      }
                    >
                      <span class="font-semibold text-emerald-300">
                        ¡Ya superas el corte histórico de tu carrera! Ahora
                        consolida para no perder margen.
                      </span>
                    </Show>
                  </p>
                  <div class="mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      class="btn-gold btn-sm"
                      onClick={() => navigate('/ruta')}
                    >
                      Ver mi ruta de estudio
                    </button>
                    <button
                      type="button"
                      class="btn-outline btn-sm border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                      onClick={() => navigate('/repaso')}
                    >
                      Entrenar mis errores
                    </button>
                  </div>
                </div>
                <ScoreGauge
                  score={result().extrapolatedScore}
                  target={targetScore()}
                />
              </div>
            </section>

            <section class="card p-5 sm:p-6">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="font-display text-lg font-bold text-navy">
                  Mapa de calor por materia
                </h3>
                <span class="badge-navy">
                  {result().missed.length} reactivos en tu cola de errores
                </span>
              </div>
              <p class="mt-1 text-xs leading-5 text-slate-500">
                Verde: dominio (70% o más). Ámbar: en riesgo (40–69%). Rojo:
                crítico (menos de 40%). Tu ruta priorizará las materias en rojo.
              </p>
              <div class="mt-4">
                <Heatmap breakdown={result().subjectBreakdown} />
              </div>
            </section>

            <section class="card p-5 sm:p-6">
              <h3 class="font-display text-lg font-bold text-navy">
                Revisión de tus errores
              </h3>
              <p class="mt-1 text-xs leading-5 text-slate-500">
                Cada reactivo fallado se guarda en el Entrenador de Errores.
                Necesitas dos aciertos consecutivos para retirarlo de la cola.
              </p>

              <Show
                when={result().missed.length > 0}
                fallback={
                  <p class="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                    ¡Excelente! No fallaste ningún reactivo del diagnóstico.
                    Sube la dificultad con las lecciones y los simulacros.
                  </p>
                }
              >
                <div class="mt-4 space-y-3">
                  <For each={result().missed}>
                    {(missed) => {
                      const index = DIAGNOSTIC_QUESTIONS.findIndex(
                        (item) => item.id === missed.questionId,
                      );
                      const source = DIAGNOSTIC_QUESTIONS[index];
                      const chosen = answers()[index];
                      return (
                        <article class="rounded-2xl border border-red-100 bg-red-50/60 p-4">
                          <div class="flex items-start gap-3">
                            <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-700">
                              <IconX size={13} />
                            </span>
                            <div class="min-w-0 flex-1">
                              <p class="text-[10px] font-extrabold uppercase tracking-wider text-red-600">
                                {SUBJECTS[source.subject].name} ·{' '}
                                {missed.topic}
                              </p>
                              <div class="mt-1 text-sm leading-6 text-slate-800">
                                <MathText text={source.prompt} />
                              </div>
                              <p class="mt-2 text-xs text-slate-600">
                                Tu respuesta:{' '}
                                <strong>
                                  {chosen >= 0
                                    ? `${String.fromCharCode(65 + chosen)}. ${source.options[chosen]}`
                                    : 'sin responder'}
                                </strong>
                              </p>
                              <p class="mt-1 text-xs text-emerald-800">
                                Correcta:{' '}
                                <strong>
                                  {String.fromCharCode(65 + source.correctIndex)}
                                  . {source.options[source.correctIndex]}
                                </strong>
                              </p>
                              <p class="mt-2 rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-xs leading-5 text-emerald-900">
                                {source.explanation}
                              </p>
                            </div>
                          </div>
                        </article>
                      );
                    }}
                  </For>
                </div>
              </Show>
            </section>

            <Show when={saveError()}>
              <p class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {saveError()}
              </p>
            </Show>

            <div class="flex flex-wrap gap-2">
              <button type="button" class="btn-outline" onClick={retry}>
                Repetir diagnóstico
              </button>
              <button
                type="button"
                class="btn-primary"
                onClick={() => navigate('/ruta')}
              >
                Continuar a mi ruta
                <IconArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </Show>

      <AuthPromptDialog
        open={showAuthPrompt()}
        onClose={() => setShowAuthPrompt(false)}
        nextPath="/ruta"
      />
    </main>
  );
}
