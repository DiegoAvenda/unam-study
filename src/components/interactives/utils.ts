/**
 * Utilidades puras compartidas por los motores interactivos.
 * No importan Solid ni tocan el DOM: son seguras para SSR.
 */

/** Hash FNV-1a de 32 bits. */
export function hashString(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Mezcla determinista basada en una semilla de texto.
 * Se usa en lugar de Math.random para que el servidor y el cliente
 * produzcan exactamente el mismo orden y no haya desajustes de hidratación.
 */
export function deterministicShuffle<T>(items: T[], seed: string): T[] {
  const result = [...items];
  let state = hashString(seed) || 1;

  for (let index = result.length - 1; index > 0; index -= 1) {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;

    const swapIndex = state % (index + 1);
    [result[index], result[swapIndex]] = [
      result[swapIndex],
      result[index],
    ];
  }

  return result;
}

const NO_SPACE_BEFORE = new Set([
  '.',
  ',',
  ';',
  ':',
  '!',
  '?',
  ')',
  ']',
  '}',
  '»',
  '”',
  '’',
  '…',
]);

const NO_SPACE_AFTER = new Set(['¿', '¡', '(', '[', '{', '«', '“', '‘']);

/**
 * Decide si hace falta un espacio de texto entre dos tokens.
 * Mantiene la puntuación pegada a la palabra que corresponde.
 */
export function needsSpaceBetween(previous: string, next: string): boolean {
  if (!previous) return false;

  const last = previous.slice(-1);
  const first = next.slice(0, 1);

  if (NO_SPACE_BEFORE.has(first)) return false;
  if (NO_SPACE_AFTER.has(last)) return false;
  if (last === '-' || last === '/' || last === "'" || last === '’') {
    return false;
  }

  return true;
}

/** Detecta tokens que son únicamente signos de puntuación. */
export function isPunctuationToken(text: string): boolean {
  return /^[.,;:!?¿¡()[\]{}«»"“”'’…-]+$/.test(text);
}
