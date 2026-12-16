import { emptyProgress, parseBackup } from '../engine/progress';
import type { Progress } from '../types';

/** La clave no cambia con la versión del progreso (va dentro, en `v`); index.html la lee para el tema. */
export const STORAGE_KEY = 'tourplay:v1';

export function load(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    return parseBackup(JSON.parse(raw)) ?? emptyProgress();
  } catch {
    return emptyProgress();
  }
}

export function save(p: Progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // Sin espacio o en modo privado: el progreso se mantiene mientras la app siga abierta.
  }
}

/** Descarga una copia del progreso como fichero JSON. */
export function downloadBackup(p: Progress) {
  const blob = new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tourplay-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Pide al navegador que no borre lo guardado para liberar espacio (ni, en Safari, tras 7 días
 * sin abrir la web). No pregunta nada: Chrome lo concede según el uso, y Safari, a las apps
 * instaladas. Se pide al empezar y tras cada sesión; si ya está concedido, no hace nada.
 */
export async function requestPersistence(): Promise<boolean> {
  const s = typeof navigator !== 'undefined' ? navigator.storage : undefined;
  if (!s?.persist) return false;
  try {
    return (await s.persisted()) || (await s.persist());
  } catch {
    return false;
  }
}

/** Si lo guardado está protegido: true o false; null si el navegador no lo dice. */
export async function isPersisted(): Promise<boolean | null> {
  const s = typeof navigator !== 'undefined' ? navigator.storage : undefined;
  if (!s?.persisted) return null;
  try {
    return await s.persisted();
  } catch {
    return null;
  }
}
