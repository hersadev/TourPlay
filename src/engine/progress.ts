/**
 * Cálculos sobre el progreso guardado: qué lección toca, qué está desbloqueado, el rango del
 * guía según su XP y los sellos del pasaporte.
 */
import { curiosities, findPhrase, units } from '../data';
import type { Lesson, Progress, Sector, Unit } from '../types';
import { dayKey } from './dates';
import { isDue, isMastered } from './srs';

export const emptyProgress = (): Progress => ({
  v: 1,
  onboarded: false,
  profile: [],
  xp: 0,
  days: [],
  lessons: {},
  srs: {},
  curiosities: {},
  settings: { sound: true, rate: 1, theme: 'auto' },
});

export const isDone = (p: Progress, lessonId: string) => !!p.lessons[lessonId];

/**
 * Los destinos están abiertos desde el principio (cada profesional va a lo suyo); dentro de
 * cada uno, las lecciones se abren en orden.
 */
export function isUnlocked(p: Progress, unit: Unit, lesson: Lesson): boolean {
  const i = unit.lessons.indexOf(lesson);
  return i <= 0 || isDone(p, unit.lessons[i - 1].id);
}

export function unitProgress(p: Progress, unit: Unit): { done: number; total: number } {
  return { done: unit.lessons.filter((l) => isDone(p, l.id)).length, total: unit.lessons.length };
}

export const unitComplete = (p: Progress, unit: Unit) => unit.lessons.every((l) => isDone(p, l.id));

/** Los destinos en el orden de la ruta, con los del perfil delante. */
export function orderedUnits(profile: readonly Sector[]): Unit[] {
  if (!profile.length) return units;
  return [...units.filter((u) => profile.includes(u.sector)), ...units.filter((u) => !profile.includes(u.sector))];
}

/** La siguiente lección por hacer: primero en los destinos del perfil. */
export function nextUp(p: Progress): { unit: Unit; lesson: Lesson } | null {
  for (const unit of orderedUnits(p.profile)) {
    const lesson = unit.lessons.find((l) => !isDone(p, l.id));
    if (lesson) return { unit, lesson };
  }
  return null;
}

export function dueIds(p: Progress, today: string = dayKey()): string[] {
  return Object.entries(p.srs)
    .filter(([id, item]) => isDue(item, today) && findPhrase(id))
    .map(([id]) => id);
}

export const learnedIds = (p: Progress) => Object.keys(p.srs).filter((id) => findPhrase(id));
export const masteredCount = (p: Progress) => Object.values(p.srs).filter(isMastered).length;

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
  { title: 'Embajador de la Región', min: 3200 },
];

export function rank(xp: number): Rank {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].min) i++;
  return { ...RANKS[i], next: RANKS[i + 1]?.min ?? null };
}

export const curiositiesRead = (p: Progress) => curiosities.filter((c) => p.curiosities[c.id]).length;

/** Completa un día de actividad (para la racha). */
export function touchDay(p: Progress, today: string = dayKey()): string[] {
  return p.days.includes(today) ? p.days : [...p.days, today].slice(-400);
}

/** Valida una copia de seguridad importada; devuelve null si no lo parece. */
export function parseBackup(raw: unknown): Progress | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<Progress>;
  if (r.v !== 1 || typeof r.xp !== 'number' || typeof r.lessons !== 'object' || typeof r.srs !== 'object') return null;
  const base = emptyProgress();
  return {
    ...base,
    ...r,
    onboarded: true,
    profile: Array.isArray(r.profile) ? r.profile : [],
    days: Array.isArray(r.days) ? r.days.filter((d) => typeof d === 'string') : [],
    curiosities: r.curiosities && typeof r.curiosities === 'object' ? r.curiosities : {},
    settings: { ...base.settings, ...(r.settings ?? {}) },
  } as Progress;
}
