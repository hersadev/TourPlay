/**
 * Arma los ejercicios de una sesión: una lección nueva, un juego de rol, el repaso de frases o
 * un simulacro de situaciones. Todo sale de los datos; el azar solo cambia el orden y las
 * opciones incorrectas.
 */
import { allPhrases, glossary, unitPhrases } from '../data';
import type { DialogueLine, Exercise, Lesson, NumberKind, Phrase, Respond, Unit } from '../types';
import { words } from './answer';
import { numberItems } from './numbers';
import { sample, shuffle } from './random';

export interface BuildOptions {
  /** Si hay voz inglesa en el dispositivo (para los ejercicios de escuchar). */
  speech: boolean;
  rnd?: () => number;
}

/** Las frases con las que se fabrican opciones incorrectas: primero la propia unidad. */
function pool(unit: Unit | undefined): Phrase[] {
  const own = unit ? unitPhrases(unit) : [];
  return own.length >= 6 ? own : [...own, ...allPhrases()];
}

const lower = (s: string) => s.toLowerCase();

function distinctOthers(p: Phrase, from: Phrase[], pick: (q: Phrase) => string, n: number, rnd: () => number): string[] {
  const seen = new Set([lower(pick(p))]);
  const out: string[] = [];
  for (const q of shuffle(from, rnd)) {
    const v = pick(q);
    if (q.id === p.id || seen.has(lower(v))) continue;
    seen.add(lower(v));
    out.push(v);
    if (out.length === n) break;
  }
  return out;
}

export function chooseEn(p: Phrase, unit: Unit | undefined, rnd: () => number): Exercise {
  return { type: 'choose-en', phrase: p, options: shuffle([p.en, ...distinctOthers(p, pool(unit), (q) => q.en, 2, rnd)], rnd) };
}

export function chooseEs(p: Phrase, unit: Unit | undefined, rnd: () => number): Exercise {
  return { type: 'choose-es', phrase: p, options: shuffle([p.es, ...distinctOthers(p, pool(unit), (q) => q.es, 2, rnd)], rnd) };
}

export function listen(p: Phrase, unit: Unit | undefined, rnd: () => number): Exercise {
  return { type: 'listen', phrase: p, options: shuffle([p.en, ...distinctOthers(p, pool(unit), (q) => q.en, 2, rnd)], rnd) };
}

export function gap(p: Phrase, unit: Unit | undefined, rnd: () => number): Exercise {
  return { type: 'gap', phrase: p, options: shuffle([p.key, ...distinctOthers(p, pool(unit), (q) => q.key, 3, rnd)], rnd) };
}

/** Las fichas: las palabras de la frase y dos o tres de otras frases que no están en ella. */
export function build(p: Phrase, unit: Unit | undefined, rnd: () => number): Exercise {
  const own = words(p.en);
  const inside = new Set(own.map(lower));
  const extra: string[] = [];
  for (const q of shuffle(pool(unit), rnd)) {
    if (q.id === p.id) continue;
    for (const w of shuffle(words(q.en), rnd)) {
      if (w.length < 3 || inside.has(lower(w)) || extra.some((e) => lower(e) === lower(w))) continue;
      extra.push(w);
      break;
    }
    if (extra.length === (own.length > 8 ? 2 : 3)) break;
  }
  return { type: 'build', phrase: p, tiles: shuffle([...own, ...extra], rnd) };
}

/** Frases largas se completan en vez de construirse: con más de doce fichas cuesta ver la frase. */
const buildable = (p: Phrase) => words(p.en).length <= 12;
/** Escribir la frase entera, solo si es corta: lo que se practica es escribirla bien, no memorizarla. */
const typeable = (p: Phrase) => words(p.en).length <= 10;

/**
 * Pasar a formal: se ve cómo lo diría alguien sin tacto y se construye la frase profesional. Las
 * fichas de más salen de la versión informal, que es la tentación.
 */
export function formalize(p: Phrase, rnd: () => number): Exercise {
  const own = words(p.en);
  const inside = new Set(own.map(lower));
  const extra = [...new Set(words(p.informal ?? '').filter((w) => !inside.has(lower(w))))];
  return { type: 'formalize', phrase: p, informal: p.informal ?? '', tiles: shuffle([...own, ...shuffle(extra, rnd).slice(0, 3)], rnd) };
}

/** Dictado: frases con números, horas y precios para escribir en cifras. */
export function buildDictation(n: number, rnd: () => number = Math.random, kinds?: readonly NumberKind[]): Exercise[] {
  return numberItems(n, rnd, kinds).map((item) => ({ type: 'dictation', item }));
}

/** Sectores cuyas lecciones llevan también dictado de números. */
const NUMBER_SECTORS = new Set(['phone', 'basics']);

export function respond(item: Respond, rnd: () => number): Exercise {
  return { type: 'respond', item, options: shuffle([item.answer, ...item.wrong], rnd) };
}

/** Parejas del glosario del sector de la unidad. */
function match(unit: Unit, rnd: () => number): Exercise | null {
  const group = glossary.find((g) => g.sector === unit.sector);
  if (!group || group.terms.length < 4) return null;
  return { type: 'match', pairs: sample(group.terms, 4, rnd).map((t) => ({ en: t.en, es: t.es })) };
}

export type PracticeKind = 'build' | 'gap' | 'type-gap' | 'type-full' | 'formalize' | 'listen' | 'choose-en';

/** Un ejercicio de práctica de una frase ya presentada, del tipo que toque (o el que le quepa). */
export function practice(kind: PracticeKind, p: Phrase, unit: Unit | undefined, opts: BuildOptions): Exercise {
  const rnd = opts.rnd ?? Math.random;
  if (kind === 'formalize' && (!p.informal || !buildable(p))) kind = 'build';
  if (kind === 'type-full' && !typeable(p)) kind = 'type-gap';
  if (kind === 'listen' && !opts.speech) kind = 'choose-en';
  if (kind === 'build' && !buildable(p)) kind = 'gap';
  switch (kind) {
    case 'formalize':
      return formalize(p, rnd);
    case 'type-full':
      return { type: 'type-full', phrase: p };
    case 'build':
      return build(p, unit, rnd);
    case 'gap':
      return gap(p, unit, rnd);
    case 'type-gap':
      return { type: 'type-gap', phrase: p };
    case 'listen':
      return listen(p, unit, rnd);
    case 'choose-en':
      return chooseEn(p, unit, rnd);
  }
}

/**
 * Lección nueva: cada frase se presenta y se reconoce enseguida; luego, una ronda de
 * producción (construir, completar, escribir, escuchar) mezclada con las situaciones.
 */
export function buildLesson(lesson: Lesson, unit: Unit, opts: BuildOptions): Exercise[] {
  const rnd = opts.rnd ?? Math.random;
  if (lesson.kind === 'roleplay') return buildRoleplay(lesson, rnd);
  const phrases = lesson.phrases ?? [];
  const first: Exercise[] = [];
  phrases.forEach((p, i) => {
    first.push({ type: 'intro', phrase: p });
    first.push(i % 2 === 0 ? chooseEs(p, unit, rnd) : chooseEn(p, unit, rnd));
  });

  const kinds = ['build', 'gap', 'type-gap', 'listen', 'type-full'] as const;
  const offset = Math.floor(rnd() * kinds.length);
  // Las frases con versión informal se practican pasándolas a formal.
  const second = shuffle(phrases, rnd).map((p, i) => practice(p.informal ? 'formalize' : kinds[(i + offset) % kinds.length], p, unit, opts));
  const situations: Exercise[] = [
    ...(lesson.respond ?? []).map((r) => respond(r, rnd)),
    ...(NUMBER_SECTORS.has(unit.sector) ? buildDictation(2, rnd) : []),
  ];
  // Las situaciones, repartidas entre la segunda ronda y no todas al final.
  const mixed: Exercise[] = [];
  const step = Math.max(1, Math.ceil(second.length / (situations.length + 1)));
  second.forEach((e, i) => {
    mixed.push(e);
    if ((i + 1) % step === 0 && situations.length) mixed.push(situations.shift()!);
  });
  mixed.push(...situations);

  const m = match(unit, rnd);
  return [...first, ...(m ? [m] : []), ...mixed];
}

/** Cuántas líneas seguidas se ordenan al final de un juego de rol. */
export const ORDER_LINES = 5;

/**
 * Ordenar un trozo de la conversación: unas líneas seguidas, desordenadas. Cada una lleva quién
 * la dice, así que el orden sale del sentido.
 */
export function orderDialogue(lesson: Lesson, rnd: () => number = Math.random): Exercise | null {
  const rp = lesson.roleplay;
  if (!rp) return null;
  const all: DialogueLine[] = rp.turns.map((t) => ('npc' in t ? { who: 'npc', text: t.npc } : { who: 'me', text: t.me.answer }));
  const size = Math.min(ORDER_LINES, all.length);
  if (size < 3) return null;
  const start = Math.floor(rnd() * (all.length - size + 1));
  const lines = all.slice(start, start + size);
  const order = lines.map((_, i) => i);
  let shuffled = shuffle(order, rnd);
  while (shuffled.every((v, i) => v === i)) shuffled = shuffle(order, rnd);
  return { type: 'order', lines, shuffled, partner: rp.partner };
}

export function buildRoleplay(lesson: Lesson, rnd: () => number = Math.random): Exercise[] {
  const rp = lesson.roleplay;
  if (!rp) return [];
  const order = orderDialogue(lesson, rnd);
  return [...chat(lesson, rnd), ...(order ? [order] : [])];
}

function chat(lesson: Lesson, rnd: () => number): Exercise[] {
  const rp = lesson.roleplay!;
  return rp.turns.map((t): Exercise => {
    if ('npc' in t) return { type: 'turn-npc', text: t.npc, es: t.es, partner: rp.partner };
    return {
      type: 'turn-me',
      answer: t.me.answer,
      options: shuffle([t.me.answer, ...t.me.wrong], rnd),
      hint: t.me.hint,
      partner: rp.partner,
    };
  });
}

/** Repaso: un ejercicio de producción por frase, de tipos variados. */
export function buildReview(phrases: { phrase: Phrase; unit: Unit }[], opts: BuildOptions): Exercise[] {
  const rnd = opts.rnd ?? Math.random;
  const kinds = ['build', 'gap', 'type-gap', 'type-full', 'listen', 'choose-en', 'formalize'] as const;
  return shuffle(phrases, rnd).map(({ phrase, unit }) => practice(kinds[Math.floor(rnd() * kinds.length)], phrase, unit, opts));
}

/** Simulacro: solo situaciones de cliente, para practicar el registro. */
export function buildSituations(items: Respond[], rnd: () => number = Math.random): Exercise[] {
  return shuffle(items, rnd).map((r) => respond(r, rnd));
}

/**
 * El mismo ejercicio para volver a intentarlo, con las opciones en otro orden. De las parejas
 * vuelven solo las que se han cruzado (`missed`, en inglés), y al menos dos.
 */
export function retry(ex: Exercise, rnd: () => number = Math.random, missed: readonly string[] = []): Exercise {
  switch (ex.type) {
    case 'match': {
      const again = ex.pairs.filter((p) => missed.includes(p.en));
      for (const p of shuffle(ex.pairs, rnd)) if (again.length < 2 && !again.includes(p)) again.push(p);
      return { ...ex, pairs: again };
    }
    case 'choose-en':
    case 'choose-es':
    case 'listen':
    case 'gap':
    case 'respond':
    case 'turn-me':
      return { ...ex, options: shuffle(ex.options, rnd) };
    case 'build':
    case 'formalize':
      return { ...ex, tiles: shuffle(ex.tiles, rnd) };
    case 'order': {
      let shuffled = shuffle(ex.shuffled, rnd);
      while (shuffled.every((v, i) => v === i)) shuffled = shuffle(ex.shuffled, rnd);
      return { ...ex, shuffled };
    }
    default:
      return ex;
  }
}

/** Ejercicios que cuentan para la nota (no las presentaciones ni lo que dice el turista). */
export const isScored = (ex: Exercise) => ex.type !== 'intro' && ex.type !== 'turn-npc';

/** La frase del curso que practica un ejercicio, para el repaso. */
export function phraseOf(ex: Exercise): Phrase | undefined {
  return 'phrase' in ex ? ex.phrase : undefined;
}

/** El hueco de la frase: el término sustituido por una raya. */
export function withGap(p: Phrase): { before: string; after: string } {
  const i = p.en.indexOf(p.key);
  return { before: p.en.slice(0, i), after: p.en.slice(i + p.key.length) };
}
