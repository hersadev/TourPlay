/**
 * Revisión por un nativo. El inglés del curso lo ha escrito un no nativo, así que cada lección
 * debe pasar por un revisor nativo antes de darla por buena. Para revisar:
 *
 * 1. `npm run review-sheet` crea review/tourplay-revision.csv con todo el inglés (frases,
 *    situaciones, opciones falsas, juegos de rol, versiones informales, curiosidades y glosario).
 * 2. El revisor marca cada fila y comenta lo que no suene natural.
 * 3. Se corrige el contenido y se añaden aquí las lecciones revisadas, con quién y cuándo.
 *
 * verify comprueba que los ids existen y cuenta cuántas lecciones faltan; la app marca las
 * revisadas en su sector.
 */
export interface NativeReview {
  /** Ids de lección (o de curiosidad) revisados. */
  items: string[];
  /** Nombre o iniciales del revisor, y de dónde es su inglés («J. S., Reino Unido»). */
  reviewer: string;
  /** AAAA-MM-DD. */
  date: string;
  note?: string;
}

export const nativeReviews: NativeReview[] = [];

const reviewed = new Set(nativeReviews.flatMap((r) => r.items));
export const isReviewed = (id: string) => reviewed.has(id);
