/**
 * Corregir la prueba de nivel. Un nivel se aprueba con tres de cuatro. Quien no aprueba el A2 o
 * el B1 empieza por el itinerario A2; quien aprueba también el B2 y el C1, por el C1; el resto,
 * el curso (B1–B2).
 */
import type { Level, PlacementQuestion } from '../types';

export type Band = PlacementQuestion['level'];
export const BANDS: Band[] = ['a2', 'b1', 'b2', 'c1'];
export const PASS = 3;

export function placementLevel(right: Record<Band, number>): Level {
  const passed = (b: Band) => right[b] >= PASS;
  if (!passed('a2') || !passed('b1')) return 'a2';
  return passed('b2') && passed('c1') ? 'c1' : 'b1';
}

/** Se para antes si un nivel sale muy mal (uno de cuatro o ninguno): las siguientes no hacen falta. */
export const stopsAfter = (rightInBand: number) => rightInBand <= 1;
