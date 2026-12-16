/**
 * Migraciones del progreso guardado. La v1 tenía todo el contenido en el núcleo; en la v2 lo
 * propio de la Región de Murcia pasó a su paquete, con ids nuevos. Lo que se llevaba aprendido
 * se traslada a los ids nuevos para no perder el repaso.
 */
import type { LessonResult, SrsItem } from '../types';

/** Frases que se mudaron al paquete de Murcia (id v1 → id v2). */
const PHRASES_V2: Record<string, string> = {
  'info-2-1': 'murcia-info-1-1', 'info-2-4': 'murcia-info-1-2', 'info-3-2': 'murcia-info-1-3', 'info-3-3': 'murcia-info-1-4',
  'info-3-6': 'murcia-info-1-5', 'heritage-1-1': 'murcia-heritage-1-1', 'heritage-1-2': 'murcia-heritage-1-2',
  'heritage-1-3': 'murcia-heritage-1-3', 'heritage-1-5': 'murcia-heritage-1-4', 'heritage-3-2': 'murcia-heritage-1-5',
  'heritage-3-3': 'murcia-heritage-1-6', 'museum-2-2': 'murcia-museum-1-1', 'museum-2-3': 'murcia-museum-1-2',
  'museum-3-2': 'murcia-museum-1-4', 'golf-3-1': 'murcia-golf-1-1', 'beach-1-1': 'murcia-beach-1-1', 'beach-1-2': 'murcia-beach-1-2',
  'beach-1-5': 'murcia-beach-1-3', 'beach-3-1': 'murcia-beach-1-4', 'beach-3-3': 'murcia-beach-1-5', 'beach-3-6': 'murcia-beach-1-6',
  'food-2-1': 'murcia-food-1-1', 'food-2-2': 'murcia-food-1-2', 'food-2-3': 'murcia-food-1-3', 'food-2-4': 'murcia-food-1-4',
  'food-2-5': 'murcia-food-1-5', 'food-2-6': 'murcia-food-1-6', 'food-3-1': 'murcia-food-2-1', 'food-3-2': 'murcia-food-2-2',
  'food-3-3': 'murcia-food-2-3', 'food-3-4': 'murcia-food-2-4', 'food-3-6': 'murcia-food-2-5', 'hotel-3-6': 'murcia-hotel-1-1',
  'fiesta-1-1': 'murcia-fiesta-1-1', 'fiesta-1-2': 'murcia-fiesta-1-2', 'fiesta-1-3': 'murcia-fiesta-1-3', 'fiesta-1-4': 'murcia-fiesta-1-4',
  'fiesta-1-5': 'murcia-fiesta-1-5', 'fiesta-1-6': 'murcia-fiesta-1-6', 'fiesta-2-1': 'murcia-fiesta-2-1', 'fiesta-2-2': 'murcia-fiesta-2-2',
  'fiesta-2-3': 'murcia-fiesta-2-3', 'fiesta-2-4': 'murcia-fiesta-2-4', 'fiesta-2-5': 'murcia-fiesta-2-5', 'fiesta-3-1': 'murcia-fiesta-2-6',
  'fiesta-3-2': 'murcia-fiesta-3-1', 'fiesta-3-3': 'murcia-fiesta-3-2', 'fiesta-3-4': 'murcia-fiesta-3-3', 'fiesta-3-6': 'murcia-fiesta-3-4',
};

/** Los juegos de rol (lección 4 de cada sector) pasaron al paquete. */
const SECTORS = ['info', 'heritage', 'cruise', 'museum', 'golf', 'beach', 'food', 'hotel', 'fiesta'];
const LESSONS_V2: Record<string, string> = Object.fromEntries(SECTORS.map((s) => [`${s}-4`, `murcia-${s}-rp`]));

const rename = <T,>(rec: Record<string, T>, map: Record<string, string>): Record<string, T> =>
  Object.fromEntries(Object.entries(rec).map(([k, v]) => [map[k] ?? k, v]));

export interface V1Shape {
  v: 1;
  srs: Record<string, SrsItem>;
  lessons: Record<string, LessonResult>;
  curiosities?: Record<string, boolean>;
}

/** Progreso v1 → v2 (los campos que no cambian se conservan tal cual). */
export function migrateV1<T extends V1Shape>(p: T) {
  return {
    ...p,
    v: 2 as const,
    packs: ['murcia'],
    srs: rename(p.srs, PHRASES_V2),
    lessons: rename(p.lessons, LESSONS_V2),
    curiosities: Object.fromEntries(Object.entries(p.curiosities ?? {}).map(([k, v]) => [`murcia-${k}`, v])),
  };
}

export const MIGRATION_V2 = { phrases: PHRASES_V2, lessons: LESSONS_V2 };
