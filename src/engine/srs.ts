/**
 * Repaso espaciado (cajas de Leitner): cada acierto pasa la frase a la caja siguiente y la
 * aleja en el tiempo; un fallo la devuelve a la primera, para hoy mismo.
 */
import type { SrsItem } from '../types';
import { addDays, dayKey } from './dates';

/** Días hasta el siguiente repaso según la caja. */
export const INTERVALS = [0, 1, 3, 7, 14, 30];
export const MAX_BOX = INTERVALS.length - 1;

export function schedule(prev: SrsItem | undefined, correct: boolean, today: string = dayKey()): SrsItem {
  if (!correct) return { box: 0, due: today };
  const box = Math.min(MAX_BOX, (prev?.box ?? 0) + 1);
  return { box, due: addDays(today, INTERVALS[box]) };
}

export const isDue = (item: SrsItem, today: string = dayKey()) => item.due <= today;

/** Frase que ya se domina: ha pasado varias veces el repaso. */
export const isMastered = (item: SrsItem) => item.box >= 4;
