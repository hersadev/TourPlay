/**
 * Cálculos sobre el progreso guardado: qué lección toca, qué está desbloqueado, el rango del
 * guía según su XP y los sellos del pasaporte.
 */
import { curiositiesOf, DEFAULT_PACKS, findLesson, findPhrase, packLessons, unitLessons, units } from '../data';
import type { Lesson, Level, Progress, Sector, Unit } from '../types';
import { dayKey } from './dates';
import { migrateV1, type V1Shape } from './migrate';
import { isDue, isMastered } from './srs';

export const emptyProgress = (): Progress => ({
  v: 2,
  onboarded: false,
  profile: [],
  packs: [...DEFAULT_PACKS],
  level: null,
  xp: 0,
  days: [],
  lessons: {},
  srs: {},
  curiosities: {},
  settings: { sound: true, rate: 1, theme: 'auto', variety: 'gb', speakTurns: true },
});

export const LEVELS: Level[] = ['a2', 'b1', 'c1'];
export const levelNames: Record<Level, string> = { a2: 'A2', b1: 'B1–B2', c1: 'C1' };

export const isDone = (p: Progress, lessonId: string) => !!p.lessons[lessonId];

export const lessonsOf = (p: Progress, unit: Unit) => unitLessons(unit, p.packs);

/**
 * La lección que hay que tener hecha para abrir esta. Los sectores están abiertos desde el
 * principio (cada profesional va a lo suyo); dentro de cada uno, el núcleo va en orden y las
 * lecciones de cada destino empiezan al terminarlo.
 */
export function prerequisite(unit: Unit, lesson: Lesson, packIds: readonly string[]): Lesson | null {
  const core = unit.lessons;
  if (!lesson.pack) {
    const i = core.indexOf(lesson);
    return i > 0 ? core[i - 1] : null;
  }
  const own = packLessons(unit, packIds).find((g) => g.pack.id === lesson.pack)?.lessons ?? [];
  const i = own.indexOf(lesson);
  return i > 0 ? own[i - 1] : (core[core.length - 1] ?? null);
}

export function isUnlocked(p: Progress, unit: Unit, lesson: Lesson): boolean {
  const before = prerequisite(unit, lesson, p.packs);
  return !before || isDone(p, before.id);
}

export function unitProgress(p: Progress, unit: Unit): { done: number; total: number } {
  const all = lessonsOf(p, unit);
  return { done: all.filter((l) => isDone(p, l.id)).length, total: all.length };
}

export const unitComplete = (p: Progress, unit: Unit) => lessonsOf(p, unit).every((l) => isDone(p, l.id));

/**
 * La ruta en orden: el itinerario del propio nivel delante (A2 o C1), luego los sectores del
 * perfil, el resto y, al final, los itinerarios de los otros niveles.
 */
export function orderedUnits(profile: readonly Sector[], level: Level | null = null): Unit[] {
  const plain = units.filter((u) => !u.level);
  return [
    ...units.filter((u) => u.level && u.level === level),
    ...plain.filter((u) => profile.includes(u.sector)),
    ...plain.filter((u) => !profile.includes(u.sector)),
    ...units.filter((u) => u.level && u.level !== level),
  ];
}

/** La siguiente lección por hacer: primero el itinerario de su nivel y los sectores del perfil. */
export function nextUp(p: Progress): { unit: Unit; lesson: Lesson } | null {
  for (const unit of orderedUnits(p.profile, p.level)) {
    const lesson = lessonsOf(p, unit).find((l) => !isDone(p, l.id) && isUnlocked(p, unit, l));
    if (lesson) return { unit, lesson };
  }
  return null;
}

/** Frases que tocan hoy: solo las del núcleo y los paquetes elegidos (y cargados). */
function activeIds(p: Progress): string[] {
  return Object.keys(p.srs).filter((id) => {
    const f = findPhrase(id);
    return !!f && (!f.lesson.pack || p.packs.includes(f.lesson.pack));
  });
}

export const dueIds = (p: Progress, today: string = dayKey()) => activeIds(p).filter((id) => isDue(p.srs[id], today));
export const learnedIds = (p: Progress) => activeIds(p);
export const masteredCount = (p: Progress) => activeIds(p).filter((id) => isMastered(p.srs[id])).length;
export const doneLessons = (p: Progress) =>
  Object.keys(p.lessons).filter((id) => {
    const f = findLesson(id);
    return !!f && (!f.lesson.pack || p.packs.includes(f.lesson.pack));
  });

export interface Rank {
  title: string;
  min: number;
  next: number | null;
}

const RANKS: { title: string; min: number }[] = [
  { title: 'Visitante', min: 0 },
  { title: 'Guía en prácticas', min: 150 },
  { title: 'Informador turístico', min: 500 },
  { title: 'Guía local', min: 1100 },
  { title: 'Guía oficial', min: 2000 },
  { title: 'Embajador del destino', min: 3200 },
];

export function rank(xp: number): Rank {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].min) i++;
  return { ...RANKS[i], next: RANKS[i + 1]?.min ?? null };
}

export const curiositiesRead = (p: Progress) => curiositiesOf(p.packs).filter((c) => p.curiosities[c.id]).length;

/** Completa un día de actividad (para la racha). */
export function touchDay(p: Progress, today: string = dayKey()): string[] {
  return p.days.includes(today) ? p.days : [...p.days, today].slice(-400);
}

/**
 * Valida un progreso guardado o importado y lo lleva a la versión actual; null si no lo
 * parece. `onboarded` se conserva tal cual.
 */
export function parseBackup(raw: unknown): Progress | null {
  if (!raw || typeof raw !== 'object') return null;
  const version = (raw as { v?: unknown }).v;
  let r = raw as Partial<Progress>;
  if (typeof r.xp !== 'number' || typeof r.lessons !== 'object' || typeof r.srs !== 'object') return null;
  if (version === 1) r = migrateV1(raw as V1Shape) as unknown as Partial<Progress>;
  else if (version !== 2) return null;
  const base = emptyProgress();
  const packs = Array.isArray(r.packs) ? r.packs.filter((x): x is string => typeof x === 'string') : [];
  return {
    ...base,
    ...r,
    v: 2,
    onboarded: !!r.onboarded,
    profile: Array.isArray(r.profile) ? r.profile : [],
    packs: packs.length ? packs : base.packs,
    level: LEVELS.includes(r.level as Level) ? r.level : null,
    days: Array.isArray(r.days) ? r.days.filter((d) => typeof d === 'string') : [],
    curiosities: r.curiosities && typeof r.curiosities === 'object' ? r.curiosities : {},
    settings: { ...base.settings, ...(r.settings ?? {}) },
  } as Progress;
}
