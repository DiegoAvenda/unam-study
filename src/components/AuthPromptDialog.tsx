import { BrandMark } from './Brand';
import { IconCheck, IconClose, IconSparkles } from './Icons';
import ModalShell from './ModalShell';

export interface AuthPromptDialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  nextPath?: string;
}

export default function AuthPromptDialog(props: AuthPromptDialogProps) {
  const next = () => encodeURIComponent(props.nextPath ?? '/ruta');

  return (
    <ModalShell open={props.open} onClose={props.onClose} labelledBy="auth-prompt-title">
      <div class="relative overflow-hidden rounded-t-3xl bg-navy p-6 text-white sm:rounded-t-3xl">
        <div class="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold/15" />
        <button
          type="button"
          class="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white/80 transition hover:bg-white/20"
          aria-label="Cerrar"
          onClick={() => props.onClose()}
        >
          <IconClose size={18} />
        </button>
        <div class="relative flex items-start gap-4">
          <BrandMark size={46} class="shrink-0" />
          <div>
            <span class="badge-gold">
              <IconSparkles size={12} />
              Guarda tu avance
            </span>
            <h2 id="auth-prompt-title" class="mt-3 font-display text-2xl font-extrabold">
              {props.title ?? 'Tu diagnóstico ya tiene dueño'}
            </h2>
            <p class="mt-2 text-sm leading-6 text-white/70">
              {props.message ??
                'Crea tu cuenta gratis para guardar tus resultados, tus errores y tu ruta personalizada. Pasamos todo lo que hiciste como invitado.'}
            </p>
          </div>
        </div>
      </div>

      <div class="p-6">
        <ul class="space-y-2.5 text-sm text-slate-600">
          <li class="flex items-start gap-2">
            <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <IconCheck size={12} />
            </span>
            Tu diagnóstico y tu cola de errores se migran automáticamente.
          </li>
          <li class="flex items-start gap-2">
            <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <IconCheck size={12} />
            </span>
            Marca tus lecciones completadas y gana XP desde el primer día.
          </li>
          <li class="flex items-start gap-2">
            <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <IconCheck size={12} />
            </span>
            Es gratis y no pedimos tarjeta.
          </li>
        </ul>

        <div class="mt-6 grid gap-2 sm:grid-cols-2">
          <a href={`/registro?next=${next()}`} class="btn-primary">
            Crear cuenta gratis
          </a>
          <a href={`/login?next=${next()}`} class="btn-outline">
            Ya tengo cuenta
          </a>
        </div>
        <button
          type="button"
          class="mt-3 w-full text-center text-xs font-semibold text-slate-400 hover:text-slate-600"
          onClick={() => props.onClose()}
        >
          Seguir explorando sin cuenta
        </button>
      </div>
    </ModalShell>
  );
}
