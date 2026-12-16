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
