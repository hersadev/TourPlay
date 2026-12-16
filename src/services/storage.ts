import { emptyProgress, parseBackup } from '../engine/progress';
import type { Progress } from '../types';

export const STORAGE_KEY = 'tourplay:v1';

export function load(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = parseBackup(JSON.parse(raw));
    if (!parsed) return emptyProgress();
    // parseBackup da por hecha la bienvenida (es para importar); aquí se respeta lo guardado.
    return { ...parsed, onboarded: !!(JSON.parse(raw) as Progress).onboarded };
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
