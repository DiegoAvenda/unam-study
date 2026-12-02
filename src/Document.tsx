import type { ParentProps } from 'solid-js';
import { HydrationScript } from '@solidjs/web';

export default function Document(props: ParentProps) {
  return (
    <html lang="es-MX">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Diagnóstico gratis, lecciones interactivas y entrenador de errores para el Concurso de Selección de la UNAM. Ruta personalizada por carrera y área."
        />
        <meta name="theme-color" content="#002B7A" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <title>Acierto UNAM</title>
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  );
}
