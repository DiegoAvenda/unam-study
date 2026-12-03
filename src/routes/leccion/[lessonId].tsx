import { Title } from '@solidjs/meta';
import {
  For,
  Show,
  createMemo,
  createSignal,
  isPending,
  onSettled,
} from 'solid-js';
import { useNavigate, useParams } from '@solidjs/router';

import { getCurrentUser } from '../../lib/auth';
import {
  completeLessonAction,
  getMyProgress,
  recordMistakeAction,
} from '../../lib/progress';
import {
  addGuestLesson,
  addGuestMistake,
  readGuestLessons,
} from '../../lib/guest';
import {
  getLesson,
  getNextLesson,
  getSubjectLessons,
} from '../../data/curriculum';
import { formatMXN, SUBJECTS, type SubjectId } from '../../lib/catalog';
import type { PublicUser } from '../../types/app';
import QuestionCard from '../../components/QuestionCard';
import MathText from '../../components/MathText';
import MathTex from '../../components/MathTex';
import ExponentVisualizer from '../../components/ExponentVisualizer';
import AreaModelVisualizer from '../../components/AreaModelVisualizer';
import AuthPromptDialog from '../../components/AuthPromptDialog';
import PaywallDialog from '../../components/PaywallDialog';
import LessonScreenDeck from '../../components/interactives/LessonScreenDeck';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconLightbulb,
  IconLock,
  IconPlay,
  IconSparkles,
  IconTarget,
  IconTrophy,
} from '../../components/Icons';

const STAGE_LABELS = ['Visual', 'Guiada', 'Práctica', 'Reto UNAM'];

export default function LessonPage() {
  const params = useParams();
  const lesson = createMemo(() => getLesson(params.lessonId));
  const me = createMemo(() => getCurrentUser());
  const progress = createMemo(() => getMyProgress());

  const [guestLessons, setGuestLessons] = createSignal<string[]>([]);
  onSettled(() => {
    setGuestLessons(readGuestLessons().map((entry) => entry.lessonId));
  });

  const completedSet = createMemo(() => {
    const ids = new Set(guestLessons());
    if (isPending(progress)) return ids;
    for (const entry of progress()?.completedLessons ?? []) {
      ids.add(entry.lessonId);
    }
    return ids;
  });

  return (
    <Show when={lesson()} fallback={<MissingLesson />}>
      {(current) => (
        <LessonView
          lesson={current()}
          user={me() ?? null}
          completed={completedSet().has(current().id)}
        />
      )}
    </Show>
  );
}

function MissingLesson() {
  return (
    <main class="container-page py-16">
      <Title>Lección no encontrada · Acierto UNAM</Title>
      <div class="card mx-auto max-w-lg p-8 text-center">
        <IconTarget size={40} class="mx-auto text-navy" />
        <h1 class="mt-4 font-display text-2xl font-bold text-navy">
          No encontramos esa lección
        </h1>
        <p class="mt-2 text-sm leading-6 text-slate-600">
          Puede que el enlace esté incompleto o que la lección todavía no forme
          parte de tu ruta.
        </p>
        <a href="/ruta" class="btn-primary mt-6">
          Volver a mi ruta
        </a>
      </div>
    </main>
  );
}

interface LessonViewProps {
  lesson: NonNullable<ReturnType<typeof getLesson>>;
  user: PublicUser | null;
  completed: boolean;
}

function LessonView(props: LessonViewProps) {
  const navigate = useNavigate();
  const lesson = () => props.lesson;
  const isPaid = createMemo(() => props.user?.plan === 'convocatoria');
  const locked = createMemo(
    () => !lesson().free && !isPaid() && !props.completed,
  );
  const subjectLessons = createMemo(() =>
    getSubjectLessons(lesson().subject),
  );
  const subjectName = createMemo(() => SUBJECTS[lesson().subject].name);
  const subjectPosition = createMemo(() => {
    const index = subjectLessons().findIndex(
      (entry) => entry.id === lesson().id,
    );
    return index >= 0 ? index + 1 : lesson().order;
  });

  const [stage, setStage] = createSignal(1);
  const [guidedIndex, setGuidedIndex] = createSignal(0);
  const [guidedSelected, setGuidedSelected] = createSignal<number | null>(null);
  const [guidedRevealed, setGuidedRevealed] = createSignal(false);
  const [practiceIndex, setPracticeIndex] = createSignal(0);
  const [practiceSelected, setPracticeSelected] = createSignal<number | null>(
    null,
  );
  const [practiceRevealed, setPracticeRevealed] = createSignal(false);
  const [challengeSelected, setChallengeSelected] = createSignal<number | null>(
    null,
  );
  const [challengeRevealed, setChallengeRevealed] = createSignal(false);
  const [justCompleted, setJustCompleted] = createSignal(false);
  const [saving, setSaving] = createSignal(false);
  const [error, setError] = createSignal('');
  const [showAuth, setShowAuth] = createSignal(false);
  const [paywallOpen, setPaywallOpen] = createSignal(false);

  const guidedStep = createMemo(() => lesson().guided[guidedIndex()]);
  const practiceQuestion = createMemo(
    () => lesson().practice[practiceIndex()],
  );
  const challenge = createMemo(() => lesson().challenge);
  const interactiveScreens = createMemo(() => lesson().screens ?? []);

  const guidedCorrect = createMemo(
    () =>
      guidedSelected() !== null &&
      guidedSelected() === guidedStep()?.correctChip,
  );
  const practiceCorrect = createMemo(
    () =>
      practiceSelected() !== null &&
      practiceSelected() === practiceQuestion()?.correctIndex,
  );
  const challengeCorrect = createMemo(
    () =>
      challengeSelected() !== null &&
      challengeSelected() === challenge().correctIndex,
  );

  async function saveMistake(
    questionId: string,
    subject: SubjectId,
    topic: string,
  ) {
    try {
      if (props.user) {
        await recordMistakeAction({ questionId });
      } else {
        addGuestMistake({
          questionId,
          subject,
          topic,
          lastAttemptAt: new Date().toISOString(),
        });
      }
    } catch {
      // El repaso es importante, pero no debe bloquear la lección.
    }
  }

  function goStage(next: number) {
    setStage(next);
    setError('');
  }

  function resetGuided() {
    setGuidedSelected(null);
    setGuidedRevealed(false);
  }

  function chooseChip(index: number) {
    if (guidedRevealed()) return;
    setGuidedSelected(index);
    setGuidedRevealed(true);
  }

  function nextGuided() {
    if (!guidedCorrect()) {
      resetGuided();
      return;
    }
    if (guidedIndex() < lesson().guided.length - 1) {
      setGuidedIndex((value) => value + 1);
      resetGuided();
    } else {
      goStage(3);
    }
  }

  function resetPractice() {
    setPracticeSelected(null);
    setPracticeRevealed(false);
  }

  function choosePractice(index: number) {
    if (practiceRevealed()) return;
    setPracticeSelected(index);
  }

  function revealPractice() {
    const question = practiceQuestion();
    if (!question || practiceSelected() === null || practiceRevealed()) return;
    setPracticeRevealed(true);
    if (practiceSelected() !== question.correctIndex) {
      void saveMistake(question.id, question.subject, question.topic);
    }
  }

  function nextPractice() {
    if (practiceIndex() < lesson().practice.length - 1) {
      setPracticeIndex((value) => value + 1);
      resetPractice();
    } else {
      goStage(4);
    }
  }

  function chooseChallenge(index: number) {
    if (challengeRevealed()) return;
    setChallengeSelected(index);
  }

  function revealChallenge() {
    if (challengeSelected() === null || challengeRevealed()) return;
    setChallengeRevealed(true);
    if (challengeSelected() !== challenge().correctIndex) {
      void saveMistake(
        challenge().id,
        challenge().subject,
        challenge().topic,
      );
    }
  }

  function retryChallenge() {
    setChallengeSelected(null);
    setChallengeRevealed(false);
  }

  async function finishLesson() {
    if (!challengeCorrect() || saving()) return;
    setSaving(true);
    setError('');
    try {
      if (props.user) {
        const result = await completeLessonAction(lesson().id);
        if (!result.ok) {
          setError(result.error);
          return;
        }
      } else {
        addGuestLesson({
          lessonId: lesson().id,
          xp: lesson().xp,
          completedAt: new Date().toISOString(),
        });
      }
      setJustCompleted(true);
      if (!props.user) setShowAuth(true);
    } catch {
      setError('No pudimos guardar tu avance. Intenta de nuevo.');
    } finally {
      setSaving(false);
    }
  }

  function nextLesson() {
    const next = getNextLesson(lesson());
    if (next) navigate(`/leccion/${next.id}`);
    else navigate('/ruta');
  }

  const progressPercent = createMemo(() => {
    if (justCompleted()) return 100;
    return ((stage() - 1) / 4) * 100;
  });

  return (
    <main class="container-page py-6 sm:py-10">
      <Title>{lesson().title} · Acierto UNAM</Title>

      <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
        <a
          href="/ruta"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy"
        >
          <IconArrowLeft size={16} /> Mi ruta
        </a>
        <div class="flex items-center gap-2 text-xs text-slate-500">
          <span class="badge-navy">{lesson().unit}</span>
          <span>{lesson().minutes} min</span>
          <span>·</span>
          <span>{lesson().xp} XP</span>
        </div>
      </div>

      <Show when={locked()}>
        <section class="card mx-auto max-w-2xl p-6 text-center sm:p-8">
          <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <IconLock size={26} />
          </span>
          <p class="mt-4 text-[11px] font-extrabold uppercase tracking-widest text-amber-700">
            Pase de Convocatoria requerido
          </p>
          <h1 class="mt-2 font-display text-2xl font-extrabold text-navy">
            {lesson().title}
          </h1>
          <p class="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
            Esta es la lección {subjectPosition()} de {subjectLessons().length}{' '}
            de {subjectName()}. Forma parte del Pase de Convocatoria UNAM por{' '}
            {formatMXN(699)} MXN, con acceso hasta el día de tu examen.
          </p>
          <div class="mx-auto mt-5 grid max-w-sm gap-2 text-left text-xs text-slate-600">
            <span class="flex items-center gap-2">
              <IconCheck size={14} class="text-emerald-600" /> Las{' '}
              {subjectLessons().length} lecciones de {subjectName()}
            </span>
            <span class="flex items-center gap-2">
              <IconCheck size={14} class="text-emerald-600" /> Todas las materias
              del examen
            </span>
            <span class="flex items-center gap-2">
              <IconCheck size={14} class="text-emerald-600" /> Entrenador de
              errores y simulacros
            </span>
          </div>
          <div class="mt-6 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              class="btn-gold"
              onClick={() => setPaywallOpen(true)}
            >
              <IconSparkles size={17} /> Comprar el pase
            </button>
            <a href="/ruta" class="btn-outline">
              Volver a mi ruta
            </a>
          </div>
        </section>
      </Show>

      <Show when={!locked()}>
        <section class="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
          <div class="p-4 sm:p-5">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="min-w-0">
                <p class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-gold-600">
                  Lección {subjectPosition()} de {subjectLessons().length} ·{' '}
                  {lesson().unit}
                </p>
                <h1 class="mt-1 font-display text-xl font-extrabold text-navy sm:text-2xl">
                  {lesson().title}
                </h1>
                <p class="mt-1 text-sm text-slate-600">{lesson().subtitle}</p>
              </div>
              <Show when={props.completed}>
                <span class="badge-green">
                  <IconCheck size={12} /> Completada
                </span>
              </Show>
            </div>

            <div class="mt-4 flex items-center gap-1">
              <For each={STAGE_LABELS}>
                {(label, index) => {
                  const number = createMemo(() => index() + 1);
                  const active = createMemo(
                    () => stage() === number() && !justCompleted(),
                  );
                  const done = createMemo(
                    () => justCompleted() || stage() > number(),
                  );
                  return (
                    <div class="flex min-w-0 flex-1 items-center gap-1.5">
                      <span
                        class={[
                          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold',
                          done()
                            ? 'bg-emerald-600 text-white'
                            : active()
                              ? 'bg-navy text-white'
                              : 'bg-slate-100 text-slate-400',
                        ]}
                      >
                        {done() ? <IconCheck size={12} /> : number()}
                      </span>
                      <span
                        class={[
                          'hidden truncate text-[10px] font-bold uppercase tracking-wide sm:block',
                          active() ? 'text-navy' : 'text-slate-400',
                        ]}
                      >
                        {label}
                      </span>
                      <Show when={number() < STAGE_LABELS.length}>
                        <span class="mx-1 hidden h-px flex-1 bg-slate-200 sm:block" />
                      </Show>
                    </div>
                  );
                }}
              </For>
            </div>
            <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                class="h-full rounded-full bg-navy transition-all duration-500"
                style={{ width: `${progressPercent()}%` }}
              />
            </div>
          </div>
        </section>

        <Show when={justCompleted()}>
          <section class="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
            <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white">
              <IconTrophy size={26} />
            </span>
            <h2 class="mt-3 font-display text-2xl font-extrabold text-navy">
              ¡Lección completada!
            </h2>
            <p class="mt-1 text-sm text-slate-700">
              Ganaste {lesson().xp} XP.{' '}
              {props.user
                ? 'Tu avance quedó guardado en tu cuenta.'
                : 'Tu avance está guardado en este dispositivo; crea una cuenta para no perderlo.'}
            </p>
            <div class="mt-4 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                class="btn-outline"
                onClick={() => navigate('/ruta')}
              >
                Volver a mi ruta
              </button>
              <button type="button" class="btn-primary" onClick={nextLesson}>
                Siguiente lección <IconArrowRight size={17} />
              </button>
            </div>
          </section>
        </Show>

        <Show when={!justCompleted()}>
          <Show when={stage() === 1}>
            <section class="card p-5 sm:p-7">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="badge-navy">
                  <IconPlay size={13} /> Etapa 1 · Intuición visual
                </span>
                <button
                  type="button"
                  class="btn-primary btn-sm"
                  onClick={() => goStage(2)}
                >
                  Continuar <IconArrowRight size={15} />
                </button>
              </div>
              <h2 class="mt-2 font-display text-lg font-bold text-navy">
                {lesson().visual === 'concept'
                  ? 'Primero, entiende la idea clave'
                  : 'Primero, míralo con tus ojos'}
              </h2>
              <p class="mt-1 text-sm leading-6 text-slate-600">
                {lesson().visual === 'concept'
                  ? 'Lee el concepto, revisa los objetivos y avanza cuando tengas clara la idea. No necesitas memorizar nada todavía: busca el patrón.'
                  : 'Mueve los controles y observa cómo se comporta la expresión. No necesitas memorizar nada todavía: busca el patrón.'}
              </p>

              <ul class="mt-4 grid gap-2 sm:grid-cols-3">
                <For each={lesson().objectives}>
                  {(objective) => (
                    <li class="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-[11px] leading-5 text-slate-600">
                      <IconCheck size={13} class="mt-0.5 shrink-0 text-emerald-600" />
                      {objective}
                    </li>
                  )}
                </For>
              </ul>

              <div class="mt-5">
                <Show when={lesson().visual === 'exponents'}>
                  <ExponentVisualizer />
                </Show>
                <Show when={lesson().visual === 'area-model'}>
                  <AreaModelVisualizer />
                </Show>
                <Show when={lesson().visual === 'concept'}>
                  <Show
                    when={lesson().concept}
                    fallback={
                      <div class="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                        En esta lección trabajarás directamente la construcción
                        guiada.
                      </div>
                    }
                  >
                    {(concept) => (
                      <div class="rounded-2xl border border-navy/10 bg-navy-50/60 p-4 sm:p-5">
                        <div class="flex items-start gap-3">
                          <span class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-navy">
                            <IconLightbulb size={18} />
                          </span>
                          <div>
                            <h3 class="font-display text-base font-bold text-navy">
                              {concept().title}
                            </h3>
                            <p class="mt-1 text-sm leading-6 text-slate-600">
                              {concept().body}
                            </p>
                          </div>
                        </div>
                        <div class="mt-4 grid gap-2 sm:grid-cols-2">
                          <For each={concept().examples}>
                            {(example) => (
                              <div class="rounded-xl border border-slate-200 bg-white p-3">
                                <MathTex
                                  tex={example.tex}
                                  displayMode
                                  class="text-sm text-navy"
                                />
                                <p class="mt-1 text-[11px] leading-5 text-slate-500">
                                  {example.caption}
                                </p>
                              </div>
                            )}
                          </For>
                        </div>
                      </div>
                    )}
                  </Show>
                </Show>
              </div>

              <button
                type="button"
                class="btn-primary mt-5 w-full"
                onClick={() => goStage(2)}
              >
                {lesson().visual === 'concept'
                  ? 'Entendido, construyamos la idea'
                  : 'Entendido, construyamos la regla'}
                <IconArrowRight size={17} />
              </button>
            </section>
          </Show>

          <Show when={stage() === 2 && guidedStep()}>
            {(step) => (
              <section class="card p-5 sm:p-7">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="badge-navy">
                    <IconLightbulb size={13} /> Etapa 2 · Construcción guiada
                  </span>
                  <span class="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    Paso {guidedIndex() + 1} de {lesson().guided.length}
                  </span>
                </div>
                <h2 class="mt-2 font-display text-lg font-bold text-navy">
                  Elige el siguiente paso correcto
                </h2>
                <p class="mt-1 text-xs leading-5 text-slate-500">
                  Cada opción equivocada tiene un diagnóstico específico. No
                  avances hasta entender el porqué.
                </p>

                <div class="mt-4 rounded-xl bg-slate-50 p-4">
                  <p class="text-[10px] font-extrabold uppercase tracking-wider text-gold-600">
                    {step().title}
                  </p>
                  <div class="mt-2 text-base leading-7 text-slate-800">
                    <MathText text={step().prompt} />
                  </div>
                </div>

                <div class="mt-4 grid gap-2 sm:grid-cols-2">
                  <For each={step().chips}>
                    {(chip, index) => {
                      const selected = createMemo(
                        () => guidedSelected() === index(),
                      );
                      const correct = createMemo(
                        () => index() === step().correctChip,
                      );
                      const showCorrect = createMemo(
                        () => guidedRevealed() && correct(),
                      );
                      const showWrong = createMemo(
                        () => guidedRevealed() && selected() && !correct(),
                      );
                      return (
                        <button
                          type="button"
                          class={[
                            'rounded-xl border p-3 text-left text-sm transition',
                            showCorrect()
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                              : showWrong()
                                ? 'border-red-300 bg-red-50 text-red-900'
                                : selected()
                                  ? 'border-navy bg-navy-50 text-navy'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-navy/40 hover:bg-slate-50',
                          ]}
                          disabled={guidedRevealed()}
                          aria-pressed={selected() ? 'true' : 'false'}
                          onClick={() => chooseChip(index())}
                        >
                          <MathText text={chip} />
                        </button>
                      );
                    }}
                  </For>
                </div>

                <Show when={guidedRevealed() && guidedSelected() !== null}>
                  <div
                    class={[
                      'mt-4 rounded-xl border p-4 text-sm leading-6',
                      guidedCorrect()
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                        : 'border-red-200 bg-red-50 text-red-950',
                    ]}
                  >
                    <p class="mb-1 text-[10px] font-extrabold uppercase tracking-wider">
                      {guidedCorrect()
                        ? '¡Correcto!'
                        : 'Diagnóstico de tu error'}
                    </p>
                    {step().chipFeedback[guidedSelected() ?? 0]}
                  </div>
                </Show>

                <div class="mt-5 flex justify-end">
                  <button
                    type="button"
                    class="btn-primary"
                    disabled={!guidedRevealed()}
                    onClick={nextGuided}
                  >
                    {guidedCorrect()
                      ? guidedIndex() < lesson().guided.length - 1
                        ? 'Siguiente paso'
                        : 'Ir a la práctica'
                      : 'Intentar de nuevo'}
                    <IconArrowRight size={17} />
                  </button>
                </div>
              </section>
            )}
          </Show>

          <Show when={stage() === 3 && interactiveScreens().length > 0}>
            <div class="mb-5">
              <LessonScreenDeck
                screens={interactiveScreens()}
                onAllComplete={
                  practiceQuestion() ? undefined : () => goStage(4)
                }
              />
            </div>
          </Show>

          <Show when={stage() === 3 && practiceQuestion()}>
            {(question) => (
              <section class="card p-5 sm:p-7">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="badge-navy">
                    <IconTarget size={13} /> Etapa 3 · Práctica con diagnóstico
                  </span>
                  <span class="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    Pregunta {practiceIndex() + 1} de {lesson().practice.length}
                  </span>
                </div>

                <div class="mt-4">
                  <QuestionCard
                    eyebrow={question().topic}
                    prompt={question().prompt}
                    options={question().options}
                    selected={practiceSelected()}
                    correctIndex={question().correctIndex}
                    reveal={practiceRevealed()}
                    disabled={practiceRevealed()}
                    onSelect={choosePractice}
                    feedback={
                      practiceRevealed()
                        ? question().optionFeedback[practiceSelected() ?? 0]
                        : undefined
                    }
                  />
                </div>

                <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <p class="text-[11px] text-slate-400">
                    Si fallas, el reactivo entra a tu Entrenador de Errores.
                  </p>
                  <Show
                    when={practiceRevealed()}
                    fallback={
                      <button
                        type="button"
                        class="btn-primary btn-sm"
                        disabled={practiceSelected() === null}
                        onClick={revealPractice}
                      >
                        Comprobar respuesta
                      </button>
                    }
                  >
                    <Show
                      when={practiceCorrect()}
                      fallback={
                        <button
                          type="button"
                          class="btn-outline btn-sm"
                          onClick={resetPractice}
                        >
                          Intentar de nuevo
                        </button>
                      }
                    >
                      <button
                        type="button"
                        class="btn-primary btn-sm"
                        onClick={nextPractice}
                      >
                        {practiceIndex() < lesson().practice.length - 1
                          ? 'Siguiente pregunta'
                          : 'Ir al reto UNAM'}
                        <IconArrowRight size={15} />
                      </button>
                    </Show>
                  </Show>
                </div>
                <Show when={error()}>
                  <p class="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                    {error()}
                  </p>
                </Show>
              </section>
            )}
          </Show>

          <Show when={stage() === 4}>
            <section class="rounded-3xl border border-gold/30 bg-gold-50/50 p-5 shadow-card sm:p-7">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="badge-gold">
                  <IconTrophy size={13} /> Etapa 4 · Reto trampa UNAM
                </span>
                <span class="text-[10px] font-bold uppercase tracking-wide text-gold-600">
                  Nivel examen de admisión
                </span>
              </div>

              <div class="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
                <QuestionCard
                  eyebrow={challenge().topic}
                  prompt={challenge().prompt}
                  options={challenge().options}
                  selected={challengeSelected()}
                  correctIndex={challenge().correctIndex}
                  reveal={challengeRevealed()}
                  disabled={challengeRevealed()}
                  onSelect={chooseChallenge}
                  feedback={
                    challengeRevealed()
                      ? challenge().optionFeedback[challengeSelected() ?? 0]
                      : undefined
                  }
                />
                <p class="mt-3 rounded-lg bg-gold-50 p-3 text-[11px] leading-5 text-amber-800">
                  <strong>Nota del examen:</strong> {challenge().unamNote}
                </p>
              </div>

              <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
                <p class="text-[11px] text-slate-500">
                  Resolver bien este reactivo completa la lección.
                </p>
                <Show
                  when={challengeRevealed()}
                  fallback={
                    <button
                      type="button"
                      class="btn-gold btn-sm"
                      disabled={challengeSelected() === null}
                      onClick={revealChallenge}
                    >
                      Comprobar reto
                    </button>
                  }
                >
                  <Show
                    when={challengeCorrect()}
                    fallback={
                      <button
                        type="button"
                        class="btn-outline btn-sm"
                        onClick={retryChallenge}
                      >
                        Intentar de nuevo
                      </button>
                    }
                  >
                    <button
                      type="button"
                      class="btn-gold btn-sm"
                      disabled={saving()}
                      onClick={() => void finishLesson()}
                    >
                      {saving() ? 'Guardando…' : 'Completar lección'}
                      <IconCheck size={15} />
                    </button>
                  </Show>
                </Show>
              </div>
              <Show when={error()}>
                <p class="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {error()}
                </p>
              </Show>
            </section>
          </Show>
        </Show>
      </Show>

      <PaywallDialog
        open={paywallOpen()}
        onClose={() => setPaywallOpen(false)}
        onUnlocked={() => setPaywallOpen(false)}
        reason={`La lección ${subjectPosition()} de ${subjectName()} forma parte del Pase de Convocatoria UNAM. Al activarlo desbloqueas todo el currículo y las demás materias.`}
      />

      <AuthPromptDialog
        open={showAuth()}
        onClose={() => setShowAuth(false)}
        title="Guarda tu lección completada"
        message="Crea tu cuenta gratis y pasamos automáticamente tu lección, tus errores y tu diagnóstico de invitado."
        nextPath="/ruta"
      />
    </main>
  );
}
