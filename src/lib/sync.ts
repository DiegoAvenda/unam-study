import { syncGuestData } from './progress';
import { clearGuestPayload, readGuestPayload } from './guest';

/**
 * Envía a MongoDB el avance guardado en sessionStorage y limpia el almacenamiento
 * local solo si el servidor confirmó la sincronización.
 */
export async function syncGuestProgress(): Promise<boolean> {
  const payload = readGuestPayload();
  if (!payload) return false;
  try {
    const result = await syncGuestData(payload);
    if (result.ok) {
      clearGuestPayload();
      return true;
    }
  } catch (error) {
    console.error('[Acierto UNAM] No se pudo sincronizar el avance:', error);
  }
  return false;
}
