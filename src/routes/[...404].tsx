import { Title } from '@solidjs/meta';
import type { RouteDefinition } from '@solidjs/router';
import { httpStatus } from '@solidjs/web';

export const route = {
  preload: () => httpStatus(404),
} satisfies RouteDefinition;

export default function NotFound() {
  return (
    <main class="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <Title>Página no encontrada · Acierto UNAM</Title>
      <p class="font-display text-6xl font-extrabold text-navy">404</p>
      <h1 class="mt-3 font-display text-2xl font-extrabold text-navy">
        Esta página no existe
      </h1>
      <p class="mt-2 max-w-md text-sm leading-6 text-slate-600">
        Puede que el enlace esté mal escrito o que la página se haya movido.
        Vuelve al inicio y retoma tu ruta de estudio.
      </p>
      <div class="mt-6 flex flex-wrap justify-center gap-2">
        <a href="/" class="btn-primary">
          Volver al inicio
        </a>
        <a href="/ruta" class="btn-outline">
          Ir a mi ruta
        </a>
      </div>
    </main>
  );
}
