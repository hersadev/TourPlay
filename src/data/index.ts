/**
 * El contenido: el núcleo (un destino de la ruta por sector, con inglés que vale en cualquier
 * sitio) y los paquetes de destino que se hayan cargado, que añaden a cada sector sus lecciones
 * locales y sus curiosidades.
 */
import type { Curiosity, Lesson, Pack, Phrase, Respond, Sector, Unit } from '../types';
import { LOADERS } from './packs/meta';
import { beach } from './units/beach';
import { cruise } from './units/cruise';
import { fiesta } from './units/fiesta';
import { food } from './units/food';
import { golf } from './units/golf';
import { heritage } from './units/heritage';
import { hotel } from './units/hotel';
import { info } from './units/info';
import { museum } from './units/museum';
import { transport } from './units/transport';
import { health } from './units/health';
import { rural } from './units/rural';
import { active } from './units/active';
import { mice } from './units/mice';
import { phone } from './units/phone';
import { writing } from './units/writing';
import { sales } from './units/sales';
import { world } from './units/world';
import { basics } from './units/basics';
import { guide } from './units/guide';
import { informal } from './register';

/**
 * La ruta, en el orden recomendado para quien no elige sector: los sectores, las habilidades y
 * los itinerarios de nivel (que progress.orderedUnits pone delante a quien tiene ese nivel).
 */
export const units: Unit[] = [
  info, heritage, cruise, museum, golf, beach, active, food, rural, hotel, transport, health, fiesta, mice,
  phone, sales, writing, world, basics, guide,
];
export const sectorUnits = units.filter((u) => !u.skill);
export const skillUnits = units.filter((u) => u.skill);

export const sectorNames: Record<Sector, string> = {
  info: 'Información turística',
  heritage: 'Guía de patrimonio',
  cruise: 'Cruceros y puerto',
  golf: 'Golf',
  museum: 'Museos',
  beach: 'Sol, playa y naturaleza',
  food: 'Restauración',
  hotel: 'Hotel',
  fiesta: 'Fiestas y tradiciones',
  transport: 'Transporte',
  health: 'Emergencias y salud',
  rural: 'Enoturismo y turismo rural',
  active: 'Turismo activo',
  mice: 'Congresos y eventos',
  phone: 'Teléfono y reservas',
  writing: 'Escrito profesional',
  sales: 'Quejas y ventas',
  world: 'Clientes de todo el mundo',
  basics: 'Primeros pasos (A2)',
  guide: 'Guía oficial (C1)',
};

// ---------- Paquetes cargados ----------

const packs = new Map<string, Pack>();
const lessonIndex = new Map<string, { unit: Unit; lesson: Lesson; pack?: Pack }>();
const phraseIndex = new Map<string, { phrase: Phrase; unit: Unit; lesson: Lesson }>();

function index(unit: Unit, lesson: Lesson, pack?: Pack) {
  lessonIndex.set(lesson.id, { unit, lesson, pack });
  for (const phrase of lesson.phrases ?? []) phraseIndex.set(phrase.id, { phrase, unit, lesson });
}
for (const unit of units) for (const lesson of unit.lessons) index(unit, lesson);

// Las versiones informales, en su frase.
for (const [id, text] of Object.entries(informal)) {
  const found = phraseIndex.get(id);
  if (found) found.phrase.informal = text;
}

/** Da de alta un paquete ya descargado: sus lecciones quedan marcadas con su id. */
export function registerPack(pack: Pack) {
  if (packs.has(pack.id)) return;
  for (const unit of units) for (const lesson of pack.lessons[unit.sector] ?? []) {
    lesson.pack = pack.id;
    index(unit, lesson, pack);
  }
  packs.set(pack.id, pack);
}

/** Descarga y registra los paquetes que falten. Los ids desconocidos se ignoran. */
export async function loadPacks(ids: readonly string[]): Promise<void> {
  await Promise.all(
    ids.filter((id) => !packs.has(id) && LOADERS[id]).map(async (id) => registerPack((await LOADERS[id]()).default)),
  );
}

export const isLoaded = (ids: readonly string[]) => ids.every((id) => packs.has(id) || !LOADERS[id]);
export const loadedPack = (id: string) => packs.get(id);

// ---------- Consultas ----------

export const unitById = (id: string) => units.find((u) => u.id === id);
export const findLesson = (id: string) => lessonIndex.get(id);
export const findPhrase = (id: string) => phraseIndex.get(id);

/** Lecciones locales de un sector en los paquetes indicados (cargados), en ese orden. */
export function packLessons(unit: Unit, packIds: readonly string[]): { pack: Pack; lessons: Lesson[] }[] {
  return packIds.flatMap((id) => {
    const pack = packs.get(id);
    const lessons = pack?.lessons[unit.sector] ?? [];
    return pack && lessons.length ? [{ pack, lessons }] : [];
  });
}

/** Todas las lecciones de un sector: primero el núcleo, después cada paquete. */
export const unitLessons = (unit: Unit, packIds: readonly string[]): Lesson[] => [
  ...unit.lessons,
  ...packLessons(unit, packIds).flatMap((p) => p.lessons),
];

export const allLessons = (packIds: readonly string[]): Lesson[] => units.flatMap((u) => unitLessons(u, packIds));
export const allPhrases = (): Phrase[] => [...phraseIndex.values()].map((p) => p.phrase);

/** Frases de un sector (núcleo y paquetes cargados): de aquí salen las opciones incorrectas. */
export const unitPhrases = (unit: Unit): Phrase[] =>
  [...phraseIndex.values()].filter((p) => p.unit.id === unit.id).map((p) => p.phrase);

export const respondsOf = (lessons: readonly Lesson[]): Respond[] => lessons.flatMap((l) => l.respond ?? []);

export const curiositiesOf = (packIds: readonly string[]): Curiosity[] =>
  packIds.flatMap((id) => packs.get(id)?.curiosities ?? []);

/** Sector de una curiosidad → su color en la ruta. */
export const sectorColor = (sector: Sector) => units.find((u) => u.sector === sector)?.color ?? '#b0472a';

/** La lección que sigue a esta dentro de su sector (o null si es la última). */
export function nextInUnit(id: string, packIds: readonly string[]): Lesson | null {
  const found = lessonIndex.get(id);
  if (!found) return null;
  const list = unitLessons(found.unit, packIds);
  const i = list.findIndex((l) => l.id === id);
  return i >= 0 && i + 1 < list.length ? list[i + 1] : null;
}

export { glossary } from './glossary';
export { packList, packMeta, DEFAULT_PACKS } from './packs/meta';
