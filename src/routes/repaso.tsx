import { Title } from '@solidjs/meta';
import {
  Show,
  createMemo,
  createSignal,
  onSettled,
} from 'solid-js';
import { revalidate } from '@solidjs/router';

import { getCurrentUser } from '../lib/auth';
import { getMyProgress, reviewErrorCard } from '../lib/progress';
import { readGuestMistakes } from '../lib/guest';
import { findQuestionById } from '../lib/scoring';
import { SUBJECTS } from '../lib/catalog';
import type { GuestMistake } from '../types/app';
import QuestionCard from '../components/QuestionCard';
import AuthPromptDialog from '../components/AuthPromptDialog';
import {
  IconArrowLeft,
  IconArrowRight,
  IconBrain,
  IconCheck,
  IconFlame,
  IconSparkles,
  IconTarget,
} from '../components/Icons';

export default function RepasoPage() {
  const me = createMemo(() => getCurrentUser());
  const progress = createMemo(() => getMyProgress());

  const [guestQueue, setGuestQueue] = createSignal<GuestMistake[]>([]);
  const [guestStreaks, setGuestStreaks] = createSignal<Record<string, number>>(
    {},
  );
  const [index, setIndex] = createSignal(0);
  const [selected, setSelected] = createSignal<number | null>(null);
  const [revealed, setRevealed] = createSignal(false);
  const [busy, setBusy] = createSignal(false);
  const [message, setMessage] = createSignal('');
  const [showAuth, setShowAuth] = createSignal(false);

  onSettled(() => {
    setGuestQueue(readGuestMistakes());
  });

  const cards = createMemo(() => {
    if (me()) {
      const current = progress();
      if (!current) return [];
      return current.errorQueue
        .map((item) => {
          const question = findQuestionById(item.questionId);
          if (!question) return null;
          return {
            questionId: item.questionId,
            question,
            streak: item.consecutiveCorrect,
          };
        })
        .filter(
          (
            item,
          ): item is {
            questionId: string;
            question: NonNullable<ReturnType<typeof findQuestionById>>;
            streak: number;
          } => item !== null,
        );
    }

    const streaks = guestStreaks();
    return guestQueue()
      .map((item) => {
        const question = findQuestionById(item.questionId);
        if (!question) return null;
        return {
          questionId: item.questionId,
          question,
          streak: streaks[item.questionId] ?? 0,
        };
      })
      .filter(
        (
          item,
        ): item is {
          questionId: string;
          question: NonNullable<ReturnType<typeof findQuestionById>>;
          streak: number;
        } => item !== null,
      );
  });

  const currentCard = createMemo(() => {
    const list = cards();
    if (list.length === 0) return null;
    return list[index() % list.length];
  });

  const correct = createMemo(
    () =>
      selected() !== null &&
      currentCard() !== null &&
      selected() === currentCard()!.question.correctIndex,
  );

  function choose(option: number) {
    if (revealed()) return;
    setSelected(option);
    setMessage('');
  }

  async function check() {
    const card = currentCard();
    if (!card || selected() === null || revealed()) return;
    setRevealed(true);
    const isCorrect = selected() === card.question.correctIndex;

    if (me()) {
      setBusy(true);
      try {
        const result = await reviewErrorCard(card.questionId, isCorrect);
        if (result.ok) {
          if (result.removed) {
            setMessage(
              '¡Dos aciertos consecutivos! Este reactivo salió de tu cola.',
            );
          } else if (isCorrect) {
            setMessage(
              `Acierto ${result.consecutiveCorrect} de 2. Un acierto más y lo dominas.`,
            );
          } else {
            setMessage('La racha se reinició. Vuelve a intentarlo.');
          }
          revalidate('my-progress');
        } else {
          setMessage(result.error);
        }
      } finally {
        setBusy(false);
      }
      return;
    }

    if (isCorrect) {
      const previous = guestStreaks()[card.questionId] ?? 0;
      const next = previous + 1;
      setGuestStreaks((current) => ({
        ...current,
        [card.questionId]: next,
      }));
      if (next >= 2) {
        setGuestQueue((queue) =>
          queue.filter((item) => item.questionId !== card.questionId),
        );
        setMessage(
          '¡Dos aciertos consecutivos! Reactivo dominado. Crea tu cuenta para guardar este avance.',
        );
        setShowAuth(true);
      } else {
        setMessage(`Acierto ${next} de 2. Un acierto más y lo dominas.`);
      }
    } else {
      setGuestStreaks((current) => ({
        ...current,
        [card.questionId]: 0,
      }));
      setMessage('La racha se reinició. Revisa la explicación y vuelve a intentarlo.');
    }
  }

  function next() {
    const list = cards();
    setSelected(null);
    setRevealed(false);
    setMessage('');
    setIndex((value) => (list.length === 0 ? 0 : (value + 1) % list.length));
  }

  function retry() {
    setSelected(null);
    setRevealed(false);
    setMessage('');
  }

  return (
    <main class="container-page py-6 sm:py-10">
      <Title>Entrenador de errores · Acierto UNAM</Title>

      <div class="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p class="section-eyebrow">
            <IconBrain size={13} /> Repetición espaciada
          </p>
          <h1 class="font-display text-2xl font-extrabold text-navy sm:text-3xl">
            Entrenador de errores
          </h1>
          <p class="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
            Aquí viven los reactivos que has fallado. Cada uno necesita{' '}
            <strong>dos aciertos consecutivos</strong> para salir de tu cola y
            considerarse dominado.
          </p>
        </div>
        <a href="/ruta" class="btn-outline btn-sm">
          <IconArrowLeft size={15} /> Mi ruta
        </a>
      </div>

      <div class="mb-5 grid gap-3 sm:grid-cols-3">
        <div class="card p-4">
          <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Reactivos por dominar
          </p>
          <p class="mt-1 font-display text-2xl font-extrabold text-navy">
            {cards().length}
          </p>
        </div>
        <div class="card p-4">
          <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Regla de dominio
          </p>
          <p class="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-700">
            <IconFlame size={16} class="text-gold-600" /> 2 aciertos seguidos
          </p>
        </div>
        <div class="card p-4">
          <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Sesión
          </p>
          <p class="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-700">
            <Show
              when={me()}
              fallback={
                <>
                  <IconSparkles size={16} class="text-gold-600" /> Invitado
                </>
              }
            >
              Cuenta con respaldo
            </Show>
          </p>
        </div>
      </div>

      <Show
        when={currentCard()}
        fallback={
          <section class="card mx-auto max-w-xl p-8 text-center">
            <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <IconCheck size={26} />
            </span>
            <h2 class="mt-4 font-display text-xl font-bold text-navy">
              Tu cola está vacía
            </h2>
            <p class="mt-2 text-sm leading-6 text-slate-600">
              No tienes errores pendientes. Haz el diagnóstico o resuelve
              lecciones para seguir alimentando tu entrenador.
            </p>
            <div class="mt-5 flex flex-wrap justify-center gap-2">
              <a href="/diagnostico" class="btn-primary">
                Hacer diagnóstico
              </a>
              <a href="/ruta" class="btn-outline">
                Ir a mi ruta
              </a>
            </div>
          </section>
        }
      >
        {(card) => (
          <section class="card p-5 sm:p-7">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span
                  class="h-2.5 w-2.5 rounded-full"
                  style={{
                    'background-color': SUBJECTS[card().question.subject].color,
                  }}
                />
                <span class="text-xs font-bold text-slate-700">
                  {SUBJECTS[card().question.subject].name}
                </span>
                <span class="text-[10px] text-slate-400">·</span>
                <span class="text-[10px] text-slate-400">
                  {card().question.topic}
                </span>
              </div>
              <span class="badge-gold">
                <IconTarget size={12} /> Racha: {card().streak} de 2
              </span>
            </div>

            <div class="mt-4">
              <QuestionCard
                eyebrow="Reactivo de tu cola"
                prompt={card().question.prompt}
                options={card().question.options}
                selected={selected()}
                correctIndex={card().question.correctIndex}
                reveal={revealed()}
                disabled={revealed() || busy()}
                onSelect={choose}
                feedback={
                  revealed()
                    ? card().question.optionFeedback[selected() ?? 0]
                    : undefined
                }
              />
            </div>

            <Show when={message()}>
              <p
                class={[
                  'mt-4 rounded-xl border px-4 py-3 text-sm',
                  correct()
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-amber-200 bg-amber-50 text-amber-800',
                ]}
              >
                {message()}
              </p>
            </Show>

            <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
              <p class="text-[11px] text-slate-400">
                {revealed()
                  ? 'Lee la explicación antes de continuar.'
                  : 'Elige tu respuesta y compruébala.'}
              </p>
              <Show
                when={revealed()}
                fallback={
                  <button
                    type="button"
                    class="btn-primary btn-sm"
                    disabled={selected() === null || busy()}
                    onClick={() => void check()}
                  >
                    Comprobar
                  </button>
                }
              >
                <Show
                  when={correct()}
                  fallback={
                    <button type="button" class="btn-outline btn-sm" onClick={retry}>
                      Intentar de nuevo
                    </button>
                  }
                >
                  <button type="button" class="btn-primary btn-sm" onClick={next}>
                    Siguiente reactivo <IconArrowRight size={15} />
                  </button>
                </Show>
              </Show>
            </div>
          </section>
        )}
      </Show>

      <Show when={me() === null && cards().length > 0}>
        <div class="mt-4 rounded-2xl border border-gold/30 bg-gold-50/70 p-4">
          <p class="text-sm font-bold text-navy">
            Guarda tu entrenador en tu cuenta
          </p>
          <p class="mt-1 text-xs leading-5 text-slate-600">
            Como invitado, tu cola vive en esta pestaña. Crea una cuenta gratis
            y migramos automáticamente tus errores y tu diagnóstico.
          </p>
          <button
            type="button"
            class="btn-primary btn-sm mt-3"
            onClick={() => setShowAuth(true)}
          >
            Crear cuenta gratis
          </button>
        </div>
      </Show>

      <AuthPromptDialog
        open={showAuth()}
        onClose={() => setShowAuth(false)}
        title="Tu entrenador merece una cuenta"
        message="Crea tu cuenta gratis para conservar tu cola de errores, tus rachas y tu diagnóstico entre dispositivos."
        nextPath="/repaso"
      />
    </main>
  );
}
