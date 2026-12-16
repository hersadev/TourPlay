/**
 * Valida el contenido y simula sesiones y un recorrido completo.
 * Uso: npm run verify (sale con código 1 si algo falla).
 */
import { allLessons, allPhrases, curiositiesOf, findLesson, findPhrase, glossary, loadedPack, loadPacks, packList, sectorUnits, units, unitLessons } from '../src/data';
import { checkTyped, matchesPhrase, normalize, words } from '../src/engine/answer';
import { addDays, streak } from '../src/engine/dates';
import { MIGRATION_V2 } from '../src/engine/migrate';
import { emptyProgress, isUnlocked, nextUp, parseBackup, rank, unitComplete } from '../src/engine/progress';
import { seeded } from '../src/engine/random';
import { buildLesson, buildReview, buildSituations, isScored, withGap } from '../src/engine/session';
import { schedule } from '../src/engine/srs';
import type { Exercise, Lesson, Progress, Unit } from '../src/types';

// Todos los paquetes, para comprobarlos a la vez.
const packIds = packList.map((p) => p.id);
await loadPacks(packIds);
const lessons = allLessons(packIds);
const curiosities = curiositiesOf(packIds);

const errors: string[] = [];
const fail = (msg: string) => errors.push(msg);
const n = (s: string) => normalize(s);

// ---------- Identificadores ----------
function unique(label: string, ids: string[]) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) fail(`${label} repetido: ${id}`);
    seen.add(id);
  }
}
unique('Destino', units.map((u) => u.id));
unique('Sector', units.map((u) => u.sector));
unique('Lección', lessons.map((l) => l.id));
unique('Paquete', packIds);
unique('Frase', allPhrases().map((p) => p.id));
unique('Curiosidad', curiosities.map((c) => c.id));

// ---------- Núcleo por sector ----------
for (const u of units) {
  if (!/^#[0-9a-f]{6}$/i.test(u.color)) fail(`${u.id}: color no válido`);
  if (u.id !== u.sector) fail(`${u.id}: el id del sector no coincide con su sector`);
  if (u.lessons.length < 3) fail(`${u.id}: el núcleo tiene pocas lecciones`);
  if (u.lessons.some((l) => l.kind !== 'learn' || l.pack)) fail(`${u.id}: el núcleo solo lleva lecciones de frases`);
  if (!glossary.some((g) => g.sector === u.sector)) fail(`${u.id}: sin glosario de su sector`);
}

// ---------- Paquetes de destino ----------
for (const meta of packList) {
  const pack = loadedPack(meta.id);
  if (!pack) {
    fail(`${meta.id}: el paquete no se ha podido cargar`);
    continue;
  }
  if (pack.id !== meta.id || pack.name !== meta.name) fail(`${meta.id}: los datos del paquete no coinciden con su ficha`);
  if (!/^#[0-9a-f]{6}$/i.test(pack.color)) fail(`${pack.id}: color no válido`);
  if (pack.placeNames.length < 5) fail(`${pack.id}: lista de nombres propios demasiado corta`);
  for (const u of units.filter((x) => x.skill)) {
    if (pack.lessons[u.sector]?.length) fail(`${pack.id}: ${u.id} es una habilidad transversal y no lleva lecciones locales`);
  }
  for (const u of sectorUnits) {
    const own = pack.lessons[u.sector] ?? [];
    if (!own.length) {
      fail(`${pack.id}: no cubre el sector ${u.id}`);
      continue;
    }
    if (!own.some((l) => l.kind === 'learn')) fail(`${pack.id}/${u.id}: sin lección local de frases`);
    if (own[own.length - 1].kind !== 'roleplay') fail(`${pack.id}/${u.id}: debería acabar en un juego de rol`);
  }
  for (const c of pack.curiosities) if (!c.id.startsWith(pack.id + '-')) fail(`${c.id}: la curiosidad no lleva el id de su paquete`);
  if (!sectorUnits.every((u) => pack.curiosities.some((c) => c.sector === u.sector))) {
    const missing = sectorUnits.filter((u) => !pack.curiosities.some((c) => c.sector === u.sector)).map((u) => u.id);
    console.warn(`  aviso: ${pack.id} no tiene curiosidades de ${missing.join(', ')}`);
  }
}

// ---------- El núcleo no nombra lugares ----------
const placeNames = [...new Set(packIds.flatMap((id) => loadedPack(id)?.placeNames ?? []))];
const placeRe = placeNames.map((name) => ({
  name,
  re: new RegExp(`(?<![\\p{L}])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'u'),
}));
function noPlaces(where: string, ...texts: (string | undefined)[]) {
  for (const t of texts) {
    if (!t) continue;
    for (const { name, re } of placeRe) if (re.test(t)) fail(`${where}: el núcleo nombra «${name}» («${t}»)`);
  }
}
for (const u of units) {
  noPlaces(u.id, u.title, u.intro);
  for (const l of u.lessons) {
    noPlaces(l.id, l.title, l.goal);
    for (const ph of l.phrases ?? []) noPlaces(ph.id, ph.en, ph.es, ph.note, ...(ph.accept ?? []));
    for (const r of l.respond ?? []) noPlaces(`${l.id} (situación)`, r.context, r.npc, r.npcEs, r.answer, r.why, ...r.wrong);
  }
}

// ---------- Lecciones ----------
for (const u of units) {
  for (const l of unitLessons(u, packIds)) {
    const prefix = l.pack ? `${l.pack}-${u.sector}-` : `${u.id}-`;
    if (!l.id.startsWith(prefix)) fail(`${l.id}: el id debería empezar por «${prefix}»`);
    if (l.kind === 'learn') {
      const phrases = l.phrases ?? [];
      if (phrases.length < 4) fail(`${l.id}: menos de 4 frases`);
      if ((l.respond ?? []).length < 1) fail(`${l.id}: sin situaciones`);
      for (const p of phrases) {
        if (!p.id.startsWith(l.id + '-')) fail(`${p.id}: el id no empieza por el de su lección`);
        if (!p.en.includes(p.key)) fail(`${p.id}: el término «${p.key}» no está en «${p.en}»`);
        else if (p.en.indexOf(p.key) !== p.en.lastIndexOf(p.key)) fail(`${p.id}: el término «${p.key}» aparece dos veces`);
        if (!/[.?!]$/.test(p.en)) fail(`${p.id}: la frase inglesa no acaba en punto`);
        if (!/[.?!]$/.test(p.es)) fail(`${p.id}: la traducción no acaba en punto`);
        if (/\s{2}|^\s|\s$/.test(p.en)) fail(`${p.id}: espacios sobrantes`);
        if (/[áéíóúñ¿¡]/i.test(p.key) && !/[A-Z]/.test(p.key[0])) fail(`${p.id}: el término parece español`);
        if (!matchesPhrase(p.en, p)) fail(`${p.id}: la propia frase no se acepta`);
        for (const a of p.accept ?? []) if (n(a) === n(p.en)) fail(`${p.id}: alternativa idéntica a la frase («${a}»)`);
        if (checkTyped(p.key, p.key) !== 'exact') fail(`${p.id}: el término no se acepta escrito`);
      }
      for (const r of l.respond ?? []) {
        if (r.wrong.length < 2) fail(`${l.id}: situación con menos de 2 opciones falsas`);
        if (r.wrong.some((w) => n(w) === n(r.answer))) fail(`${l.id}: una opción falsa es la correcta («${r.answer}»)`);
        if (new Set(r.wrong.map(n)).size !== r.wrong.length) fail(`${l.id}: opciones falsas repetidas`);
        if (!r.why || !r.context || !r.npcEs) fail(`${l.id}: situación sin explicación, contexto o traducción`);
      }
    } else {
      const rp = l.roleplay;
      if (!rp) {
        fail(`${l.id}: juego de rol vacío`);
        continue;
      }
      if (rp.turns.length < 6) fail(`${l.id}: juego de rol muy corto`);
      if (!('npc' in rp.turns[0])) fail(`${l.id}: el juego de rol debe empezar el turista`);
      rp.turns.forEach((t, i) => {
        const prev = rp.turns[i - 1];
        if (prev && 'npc' in prev === 'npc' in t) fail(`${l.id}: dos turnos seguidos del mismo (turno ${i + 1})`);
        if ('me' in t) {
          if (t.me.wrong.length < 2) fail(`${l.id}: turno ${i + 1} con menos de 2 opciones falsas`);
          if (t.me.wrong.some((w) => n(w) === n(t.me.answer))) fail(`${l.id}: turno ${i + 1}: una falsa es la correcta`);
          if (!t.me.hint) fail(`${l.id}: turno ${i + 1} sin pista`);
        } else if (!t.es) fail(`${l.id}: turno ${i + 1} sin traducción`);
      });
    }
  }
}

// ---------- Glosario ----------
let termCount = 0;
for (const g of glossary) {
  unique(`Término de ${g.title}`, g.terms.map((t) => t.en.toLowerCase()));
  for (const t of g.terms) {
    termCount++;
    if (!t.en || !t.es || !t.def) fail(`${g.title}: término incompleto (${t.en})`);
    if (!/[.!?]$/.test(t.def)) fail(`${g.title}: la definición de «${t.en}» no acaba en punto`);
  }
}

// ---------- Curiosidades ----------
for (const c of curiosities) {
  if (!units.some((u) => u.sector === c.sector)) fail(`${c.id}: sector desconocido`);
  if (c.question.wrong.some((w) => n(w) === n(c.question.answer))) fail(`${c.id}: una opción falsa es la correcta`);
  if (c.words.length < 3) fail(`${c.id}: poco vocabulario`);
  if (c.en.split(/\s+/).length < 40) fail(`${c.id}: texto demasiado corto para un guía`);
}

// ---------- Corrección de respuestas ----------
const cases: [string, string, boolean][] = [
  ["I'm afraid the museum is closed on Mondays.", 'i am afraid the museum is closed on mondays', true],
  ["You can't miss it.", 'you cannot miss it', true],
  ["Don't worry, we'll get you back.", 'do not worry we will get you back', true],
  ['It’s just opposite the Real Casino.', 'it is just opposite the real casino', true],
  ["Lunch isn't included.", 'lunch is not included', true],
  ["It's its own.", 'it is its own', true],
];
for (const [a, b, same] of cases) if ((n(a) === n(b)) !== same) fail(`normalize: «${a}» → «${n(a)}»`);
if (checkTyped('reservaton', 'reservation') !== 'typo') fail('Una errata en una palabra larga debería valer');
if (checkTyped('map', 'mop') !== 'wrong') fail('Una palabra corta mal escrita no debería valer');
if (checkTyped('Tee Time', 'tee time') !== 'exact') fail('Las mayúsculas no deberían contar');

// ---------- Sesiones ----------
function checkExercise(ex: Exercise, where: string) {
  const opts = 'options' in ex ? ex.options : null;
  if (opts) {
    if (opts.length < 3) fail(`${where}: ${ex.type} con ${opts.length} opciones`);
    if (new Set(opts.map((o) => o.toLowerCase())).size !== opts.length) fail(`${where}: ${ex.type} con opciones repetidas`);
  }
  switch (ex.type) {
    case 'choose-en':
    case 'listen':
      if (!opts!.includes(ex.phrase.en)) fail(`${where}: falta la correcta`);
      break;
    case 'choose-es':
      if (!opts!.includes(ex.phrase.es)) fail(`${where}: falta la correcta`);
      break;
    case 'gap': {
      if (!opts!.includes(ex.phrase.key)) fail(`${where}: falta el término`);
      const { before, after } = withGap(ex.phrase);
      if (before + ex.phrase.key + after !== ex.phrase.en) fail(`${where}: el hueco no reconstruye la frase`);
      break;
    }
    case 'build': {
      const need = words(ex.phrase.en);
      const bank = [...ex.tiles];
      for (const w of need) {
        const i = bank.indexOf(w);
        if (i < 0) fail(`${where}: falta la ficha «${w}»`);
        else bank.splice(i, 1);
      }
      if (!matchesPhrase(need.join(' '), ex.phrase)) fail(`${where}: la frase construida con sus fichas no se acepta («${ex.phrase.en}»)`);
      if (need.length > 12) fail(`${where}: frase de ${need.length} fichas para construir`);
      break;
    }
    case 'respond':
      if (!opts!.includes(ex.item.answer)) fail(`${where}: falta la respuesta correcta`);
      break;
    case 'turn-me':
      if (!opts!.includes(ex.answer)) fail(`${where}: falta la respuesta correcta`);
      break;
    case 'match':
      if (ex.pairs.length !== 4) fail(`${where}: parejas incompletas`);
      if (new Set(ex.pairs.map((p) => p.es)).size !== ex.pairs.length) fail(`${where}: traducciones repetidas en las parejas`);
      break;
    default:
      break;
  }
}

let exerciseCount = 0;
for (let seed = 1; seed <= 25; seed++) {
  for (const l of lessons) {
    const { unit } = findLesson(l.id)!;
    for (const speech of [true, false]) {
      const exs = buildLesson(l, unit, { speech, rnd: seeded(seed) });
      exerciseCount += exs.length;
      if (!exs.some(isScored)) fail(`${l.id}: sesión sin ejercicios puntuables`);
      if (!speech && exs.some((e) => e.type === 'listen')) fail(`${l.id}: escuchar sin voz`);
      exs.forEach((e, i) => checkExercise(e, `${l.id}#${i} (semilla ${seed})`));
      if (l.kind === 'learn') {
        // Cada frase se presenta antes de practicarse.
        const introduced = new Set<string>();
        for (const e of exs) {
          if (e.type === 'intro') introduced.add(e.phrase.id);
          else if ('phrase' in e && !introduced.has(e.phrase.id)) fail(`${l.id}: «${e.phrase.id}» se practica antes de presentarse`);
        }
        const practised = new Set(exs.filter((e) => 'phrase' in e && e.type !== 'intro').map((e) => (e as { phrase: { id: string } }).phrase.id));
        for (const p of l.phrases ?? []) if (!practised.has(p.id)) fail(`${l.id}: «${p.id}» no se practica`);
        if (exs.filter((e) => e.type === 'respond').length !== (l.respond ?? []).length) fail(`${l.id}: faltan situaciones en la sesión`);
      }
    }
  }
  const all = allPhrases().map((phrase) => ({ phrase, unit: findPhrase(phrase.id)!.unit }));
  buildReview(all, { speech: true, rnd: seeded(seed) }).forEach((e, i) => checkExercise(e, `repaso#${i}`));
  buildSituations(lessons.flatMap((l) => l.respond ?? []), seeded(seed)).forEach((e, i) => checkExercise(e, `simulacro#${i}`));
}

// ---------- Recorrido completo ----------
/** Hace todas las lecciones que propone nextUp, una al día, y devuelve el progreso final. */
function playthrough(packs: string[]): { p: Progress; steps: number; day: string } {
  let p: Progress = { ...emptyProgress(), onboarded: true, profile: ['golf', 'cruise'], packs };
  let day = '2026-01-05';
  const first = nextUp(p);
  if (!first || !p.profile.includes(first.unit.sector)) fail('La primera lección debería ser de un sector del perfil');
  if (first?.lesson.pack) fail('La primera lección debería ser del núcleo');
  let steps = 0;
  while (true) {
    const up = nextUp(p);
    if (!up) break;
    if (!isUnlocked(p, up.unit, up.lesson)) fail(`${up.lesson.id}: propuesta pero bloqueada`);
    if (up.lesson.pack && !up.unit.lessons.every((l) => p.lessons[l.id])) fail(`${up.lesson.id}: local antes de terminar el núcleo`);
    const srs = { ...p.srs };
    for (const ph of up.lesson.phrases ?? []) srs[ph.id] = schedule(srs[ph.id], true, day);
    p = { ...p, xp: p.xp + 80, srs, lessons: { ...p.lessons, [up.lesson.id]: { best: 100, perfect: true, at: day } }, days: [...p.days, day] };
    day = addDays(day, 1);
    if (++steps > 500) {
      fail('El recorrido no termina');
      break;
    }
  }
  const total = allLessons(packs).length;
  if (steps !== total) fail(`El recorrido con [${packs}] ha hecho ${steps} lecciones de ${total}`);
  if (!units.every((u) => unitComplete(p, u))) fail(`Con [${packs}] quedan sectores sin sellar`);
  return { p, steps, day };
}
const { p, steps, day } = playthrough(['murcia']);
playthrough([]);
if (streak(p.days, addDays(day, -1)) !== steps) fail('La racha no cuenta los días seguidos');
if (rank(p.xp).title === 'Visitante') fail('El rango no sube');

// Una lección local está cerrada hasta acabar el núcleo de su sector.
{
  const golf = units.find((u) => u.sector === 'golf')!;
  const local = unitLessons(golf, ['murcia']).find((l: Lesson) => l.pack)!;
  const fresh: Progress = { ...emptyProgress(), packs: ['murcia'] };
  if (isUnlocked(fresh, golf, local)) fail(`${local.id}: abierta sin hacer el núcleo`);
  const coreDone = { ...fresh, lessons: Object.fromEntries(golf.lessons.map((l) => [l.id, { best: 100, perfect: true, at: day }])) };
  if (!isUnlocked(coreDone, golf, local)) fail(`${local.id}: cerrada con el núcleo hecho`);
}

// ---------- Migración del progreso v1 → v2 ----------
for (const [from, to] of Object.entries(MIGRATION_V2.phrases)) {
  if (!findPhrase(to)) fail(`migración: la frase ${from} → ${to} no existe`);
}
for (const [from, to] of Object.entries(MIGRATION_V2.lessons)) if (!findLesson(to)) fail(`migración: la lección ${from} → ${to} no existe`);
{
  const item = { box: 3, due: '2026-02-01' };
  const result = { best: 90, perfect: false, at: '2026-01-10' };
  const v1 = {
    v: 1,
    onboarded: true,
    profile: ['golf'],
    xp: 1234,
    days: ['2026-01-10'],
    srs: { ...Object.fromEntries(Object.keys(MIGRATION_V2.phrases).map((id) => [id, item])), 'golf-1-1': item },
    lessons: { ...Object.fromEntries(Object.keys(MIGRATION_V2.lessons).map((id) => [id, result])), 'golf-1': result },
    curiosities: { asiatico: true },
    settings: emptyProgress().settings,
  };
  const m = parseBackup(JSON.parse(JSON.stringify(v1)));
  if (!m) fail('migración: un progreso v1 no se acepta');
  else {
    if (m.v !== 2 || m.packs.join() !== 'murcia') fail('migración: no queda en v2 con el paquete de Murcia');
    if (m.xp !== 1234 || !m.onboarded || m.profile.join() !== 'golf') fail('migración: se pierden datos del perfil');
    if (Object.keys(m.srs).length !== Object.keys(v1.srs).length) fail('migración: se pierden frases del repaso');
    for (const id of Object.keys(m.srs)) if (!findPhrase(id)) fail(`migración: repaso con una frase que no existe (${id})`);
    for (const id of Object.keys(m.lessons)) if (!findLesson(id)) fail(`migración: lección que no existe (${id})`);
    for (const id of Object.keys(m.curiosities)) if (!curiosities.some((c) => c.id === id)) fail(`migración: curiosidad que no existe (${id})`);
    if (parseBackup(JSON.parse(JSON.stringify(m)))?.xp !== 1234) fail('migración: el progreso v2 no se vuelve a leer');
  }
  if (parseBackup({ v: 9, xp: 1, lessons: {}, srs: {} })) fail('migración: una versión desconocida no debería aceptarse');
}
const s1 = schedule(undefined, true, day);
if (s1.box !== 1 || s1.due !== addDays(day, 1)) fail('srs: el primer acierto debería volver mañana');
if (schedule(s1, false, day).due !== day) fail('srs: un fallo debería volver hoy');

// ---------- Resumen ----------
const learn = lessons.filter((l) => l.kind === 'learn').length;
const core = units.reduce((k, u: Unit) => k + u.lessons.length, 0);
const situations = lessons.reduce((m, l) => m + (l.respond?.length ?? 0), 0);
console.log(
  `${units.length} sectores · ${packIds.length} paquete(s) · ${lessons.length} lecciones (${core} del núcleo, ${lessons.length - core} locales; ` +
    `${learn} de frases, ${lessons.length - learn} juegos de rol) · ${allPhrases().length} frases · ${situations} situaciones · ` +
    `${termCount} términos · ${curiosities.length} curiosidades`,
);
console.log(`${exerciseCount} ejercicios generados y comprobados.`);
if (errors.length) {
  console.error(`\n✗ ${errors.length} problema(s):`);
  for (const e of [...new Set(errors)].slice(0, 80)) console.error('  - ' + e);
  process.exit(1);
}
console.log('✓ Todo correcto.');
