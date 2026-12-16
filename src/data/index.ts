import type { Lesson, Phrase, Respond, Sector, Unit } from '../types';
import { beach } from './units/beach';
import { cruise } from './units/cruise';
import { fiesta } from './units/fiesta';
import { food } from './units/food';
import { golf } from './units/golf';
import { heritage } from './units/heritage';
import { hotel } from './units/hotel';
import { info } from './units/info';
import { museum } from './units/museum';

/** La ruta, en el orden recomendado para quien no elige sector. */
export const units: Unit[] = [info, heritage, cruise, museum, golf, beach, food, hotel, fiesta];

export const sectorNames: Record<Sector, string> = {
  info: 'Información turística',
  heritage: 'Guía de patrimonio',
  cruise: 'Cruceros y puerto',
  golf: 'Golf',
  museum: 'Museos',
  beach: 'Sol, playa y naturaleza',
  food: 'Restauración',
  hotel: 'Hotel',
  fiesta: 'Fiestas e interior',
};

const lessonIndex = new Map<string, { unit: Unit; lesson: Lesson; index: number }>();
const phraseIndex = new Map<string, { phrase: Phrase; unit: Unit; lesson: Lesson }>();
for (const unit of units) {
  unit.lessons.forEach((lesson, index) => {
    lessonIndex.set(lesson.id, { unit, lesson, index });
    for (const phrase of lesson.phrases ?? []) phraseIndex.set(phrase.id, { phrase, unit, lesson });
  });
}

export const unitById = (id: string) => units.find((u) => u.id === id);
export const findLesson = (id: string) => lessonIndex.get(id);
export const findPhrase = (id: string) => phraseIndex.get(id);
export const allPhrases = (): Phrase[] => [...phraseIndex.values()].map((p) => p.phrase);
export const allLessons = (): Lesson[] => units.flatMap((u) => u.lessons);

export const unitPhrases = (unit: Unit): Phrase[] => unit.lessons.flatMap((l) => l.phrases ?? []);
export const unitResponds = (unit: Unit): Respond[] => unit.lessons.flatMap((l) => l.respond ?? []);

/** La lección siguiente dentro de la ruta (o null al final). */
export function nextLesson(id: string): Lesson | null {
  const all = allLessons();
  const i = all.findIndex((l) => l.id === id);
  return i >= 0 && i + 1 < all.length ? all[i + 1] : null;
}

export { glossary } from './glossary';
export { curiosities } from './curiosities';
