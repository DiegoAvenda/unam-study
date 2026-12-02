import { BrandMark } from './Brand';

export default function PageLoader() {
  return (
    <div class="flex min-h-screen flex-col items-center justify-center gap-5 bg-cream">
      <div class="animate-pulse-soft">
        <BrandMark size={58} />
      </div>
      <div class="text-center">
        <p class="font-display text-lg font-bold text-navy">Preparando tu ruta</p>
        <p class="mt-1 text-sm text-slate-500">
          Cargando reactivos y progreso…
        </p>
      </div>
      <div class="h-1.5 w-40 overflow-hidden rounded-full bg-slate-200">
        <div class="h-full w-1/2 animate-[float_1.8s_ease-in-out_infinite] rounded-full bg-gold" />
      </div>
    </div>
  );
}

export function FatalError(props: { message: string; onRetry: () => void }) {
  return (
    <div class="flex min-h-screen items-center justify-center bg-cream px-4">
      <div class="card w-full max-w-lg p-8 text-center">
        <BrandMark size={52} class="mx-auto" />
        <h1 class="mt-5 font-display text-2xl font-bold text-navy">
          Algo salió mal
        </h1>
        <p class="mt-3 text-sm leading-6 text-slate-600">
          No pudimos cargar esta sección. Revisa tu conexión e inténtalo de
          nuevo.
        </p>
        <p class="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-400">
          {props.message}
        </p>
        <button
          type="button"
          class="btn-primary mt-6"
          onClick={() => props.onRetry()}
        >
          Reintentar
        </button>
      </div>
    </div>
  );
}
