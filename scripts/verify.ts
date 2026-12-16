/**
 * Valida el contenido y simula sesiones y un recorrido completo.
 * Uso: npm run verify (sale con código 1 si algo falla).
 */
import { allLessons, allPhrases, curiositiesOf, findLesson, findPhrase, glossary, loadedPack, loadPacks, packList, sectorUnits, units, unitLessons } from '../src/data';
import { americanWords, checkSentence, checkTyped, matchesPhrase, normalize, words } from '../src/engine/answer';
import { hardWords } from '../src/data/pronunciation';
import { placement } from '../src/data/placement';
import { informal } from '../src/data/register';
import { isReviewed, nativeReviews } from '../src/data/review';
import { digitsWords, numberWords, parseAnswer, priceWords, timeWords, yearWords } from '../src/engine/numbers';
import { BANDS, placementLevel } from '../src/engine/placement';
import { heardOption, saidWord } from '../src/engine/spoken';
import { addDays, streak } from '../src/engine/dates';
import { MIGRATION_V2 } from '../src/engine/migrate';
import { emptyProgress, isUnlocked, nextUp, parseBackup, rank, unitComplete } from '../src/engine/progress';
import { seeded } from '../src/engine/random';
import { buildDictation, buildLesson, buildReview, buildSituations, isScored, retry, withGap } from '../src/engine/session';
import { schedule } from '../src/engine/srs';
import type { Exercise, Lesson, Progress, Unit } from '../src/types';

// Todos los paquetes, para comprobarlos a la vez.
const packIds = packList.map((p) => p.id);
await loadPacks(packIds);
const lessons = allLessons(packIds);
const curiosities = curiositiesOf(packIds);

const errors: string[] = [];
const fail = (msg: string) => errors.push(msg);
const warnings: string[] = [];
const ACCENTS = ['gb', 'ie', 'us', 'ca', 'de', 'nl', 'sv', 'fr'];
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
  if (u.lessons.some((l) => l.pack)) fail(`${u.id}: el núcleo no lleva lecciones de paquete`);
  // Los juegos de rol del núcleo solo en las habilidades: los de un sector son del destino.
  if (!u.skill && u.lessons.some((l) => l.kind !== 'learn')) fail(`${u.id}: el núcleo de un sector solo lleva lecciones de frases`);
  if (u.lessons[0]?.kind !== 'learn') fail(`${u.id}: debe empezar por una lección de frases`);
  if (u.level && !u.skill) fail(`${u.id}: un itinerario de nivel tiene que ser una habilidad (sin lecciones locales)`);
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
    const rp = l.roleplay;
    if (rp) {
      noPlaces(`${l.id} (juego de rol)`, rp.scene, rp.partner.from);
      for (const t of rp.turns) {
        if ('npc' in t) noPlaces(`${l.id} (turno)`, t.npc, t.es);
        else noPlaces(`${l.id} (turno)`, t.me.answer, t.me.hint, ...t.me.wrong);
      }
    }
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
      if (rp.partner.accent && !ACCENTS.includes(rp.partner.accent)) fail(`${l.id}: acento desconocido (${rp.partner.accent})`);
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

// ---------- Versiones informales ----------
for (const [id, text] of Object.entries(informal)) {
  const f = findPhrase(id);
  if (!f) {
    fail(`informal: la frase ${id} no existe`);
    continue;
  }
  if (f.lesson.pack) fail(`informal: ${id} es de un paquete (solo núcleo)`);
  if (f.phrase.informal !== text) fail(`informal: ${id} no se ha aplicado a su frase`);
  if (n(text) === n(f.phrase.en) || matchesPhrase(text, f.phrase)) fail(`informal: ${id} es igual que la frase formal`);
  if (!/[.?!]$/.test(text)) fail(`informal: ${id} no acaba en punto`);
  if (words(f.phrase.en).length > 12) fail(`informal: ${id} es demasiado larga para construirla con fichas`);
}
if (Object.keys(informal).length < 40) fail('informal: muy pocas frases para el ejercicio de pasar a formal');

// ---------- Revisión nativa ----------
for (const r of nativeReviews) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date) || !r.reviewer) fail(`revisión: falta fecha o revisor (${r.items.join(', ')})`);
  for (const id of r.items) if (!findLesson(id) && !curiosities.some((c) => c.id === id)) fail(`revisión: ${id} no es una lección ni una curiosidad`);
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
let pendingFacts = 0;
for (const c of curiosities) {
  if (!c.facts?.length) fail(`${c.id}: sin datos con fuente`);
  for (const f of c.facts ?? []) {
    if (!f.claim.trim()) fail(`${c.id}: dato vacío`);
    if (f.source && (!/^https:\/\//.test(f.source.url) || !f.source.title)) fail(`${c.id}: fuente sin título o sin enlace https («${f.claim}»)`);
    if (!f.source) pendingFacts++;
  }
  // Cada cifra del texto (años, fechas) tiene que estar en algún dato.
  for (const num of c.en.match(/\d+/g) ?? []) {
    if (!c.facts?.some((f) => f.claim.includes(num))) fail(`${c.id}: la cifra ${num} del texto no está en ningún dato`);
  }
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

// Ortografía americana: vale, y se dice cuál era la británica.
{
  const centre = findPhrase('info-1-2')!.phrase;
  if (!matchesPhrase('Would you like a free map of the city center?', centre)) fail('spelling: «center» debería valer por «centre»');
  if (americanWords('the city center').join() !== 'centre') fail('spelling: no se detecta «center»');
  if (americanWords('the city centre').length) fail('spelling: «centre» no es americano');
  if (checkTyped('color', 'colour') !== 'exact') fail('spelling: «color» debería valer por «colour»');
}

// Frase entera: erratas en palabras largas sí, en las cortas no.
{
  const p = findPhrase('info-1-5')!.phrase; // I'm afraid the museum is closed on Mondays.
  if (checkSentence("I'm afraid the museum is closed on Mondays", p) !== 'exact') fail('checkSentence: la frase exacta no vale');
  if (checkSentence('I am afraid the musem is closed on Mondays.', p) !== 'typo') fail('checkSentence: una errata en una palabra larga debería valer');
  if (checkSentence("I'm afraid the museum is close on Mondays.", p) !== 'wrong') fail('checkSentence: «close» por «closed» no debería valer');
  if (checkSentence("I'm afraid the museum is closed.", p) !== 'wrong') fail('checkSentence: le falta un trozo');
}

// ---------- Números y dictado ----------
const numberCases: [string, string][] = [
  [numberWords(115), 'one hundred and fifteen'],
  [numberWords(2500), 'two thousand five hundred'],
  [numberWords(1005), 'one thousand and five'],
  [numberWords(40), 'forty'],
  [timeWords(17, 45, 'past'), 'quarter to six'],
  [timeWords(9, 30, 'past'), 'half past nine'],
  [timeWords(10, 5, 'digital'), 'ten oh five'],
  [timeWords(17, 30, '24h'), 'seventeen thirty'],
  [timeWords(12, 35, 'past'), 'twenty-five to one'],
  [yearWords(1906), 'nineteen oh six'],
  [yearWords(1988), 'nineteen eighty-eight'],
  [yearWords(2009), 'two thousand and nine'],
  [yearWords(2026), 'twenty twenty-six'],
  [digitsWords('4412'), 'double four one two'],
  [digitsWords('0601'), 'oh six oh one'],
  [priceWords(2450, false), 'twenty-four euros fifty'],
  [priceWords(10000, false), 'a hundred euros'],
];
for (const [got, want] of numberCases) if (got !== want) fail(`números: «${got}» en vez de «${want}»`);
const parseCases: [Parameters<typeof parseAnswer>[0], string, string | null][] = [
  ['time', '17:30', '17:30'], ['time', '17.30', '17:30'], ['time', '1730', '17:30'], ['time', '9:05', '9:05'], ['time', '5', '5:00'],
  ['time', '25:00', null], ['price', '24,50 €', '24.50'], ['price', '€24.5', '24.50'], ['price', '120', '120.00'], ['price', 'veinte', null],
  ['date', '21/3', '21/3'], ['date', '21-03', '21/3'], ['date', '32/1', null], ['phone', '612 34 56 78', '612345678'], ['number', '2.500', '2500'],
];
for (const [kind, input, want] of parseCases) if (parseAnswer(kind, input) !== want) fail(`parseAnswer(${kind}, «${input}») → ${parseAnswer(kind, input)}, no ${want}`);
let dictations = 0;
for (let seed = 1; seed <= 60; seed++) {
  for (const ex of buildDictation(12, seeded(seed))) {
    if (ex.type !== 'dictation') continue;
    dictations++;
    const { item } = ex;
    const typed = item.shown.replace(/\s*\(.*\)$/, '');
    if (!item.accept.length) fail(`dictado: sin respuestas válidas («${item.say}»)`);
    if (!item.accept.includes(parseAnswer(item.kind, typed) ?? '')) fail(`dictado: la solución que se enseña no vale («${item.say}» → ${item.shown})`);
    if (/\d/.test(item.say)) fail(`dictado: la frase lleva cifras («${item.say}»)`);
    if (!/[.?!]$/.test(item.say)) fail(`dictado: la frase no acaba en punto («${item.say}»)`);
  }
}

// ---------- Voz: reconocer cuál de las opciones se ha dicho ----------
{
  const opts = ['Not at all, it\'s about five minutes on foot.', "No, it's near of here. Five minutes.", "No, it's five minutes walking far."];
  if (heardOption(["not at all it's about 5 minutes on foot"], opts)?.option !== opts[0]) fail('voz: no reconoce la respuesta con cifras');
  if (heardOption(["no it's near of here 5 minutes"], opts)?.option !== opts[1]) fail('voz: no reconoce la opción equivocada');
  if (heardOption(['what time is it'], opts)) fail('voz: da por dicha una opción que no se ha dicho');
  if (!saidWord(['key'], ['quay', 'key'])) fail('voz: «key» debería valer por «quay»');
  if (saidWord(['cathedral'], ['museum'])) fail('voz: palabra equivocada dada por buena');
}

// ---------- Prueba de nivel ----------
for (const b of BANDS) if (placement.filter((q) => q.level === b).length !== 4) fail(`nivel: ${b} debería tener 4 preguntas`);
for (const q of placement) {
  if (!q.q.includes('___')) fail(`nivel: «${q.q}» sin hueco`);
  if (q.wrong.some((w) => n(w) === n(q.answer)) || new Set(q.wrong.map(n)).size !== q.wrong.length) fail(`nivel: opciones repetidas en «${q.q}»`);
}
if (BANDS.some((b, i) => i > 0 && placement.findIndex((q) => q.level === b) < placement.findIndex((q) => q.level === BANDS[i - 1]))) fail('nivel: las preguntas deben ir de A2 a C1');
const lv = (a2: number, b1: number, b2: number, c1: number) => placementLevel({ a2, b1, b2, c1 });
if (lv(2, 0, 0, 0) !== 'a2' || lv(4, 2, 0, 0) !== 'a2' || lv(4, 3, 1, 0) !== 'b1' || lv(4, 4, 3, 2) !== 'b1' || lv(4, 4, 4, 3) !== 'c1') fail('nivel: la corrección de la prueba no da el nivel esperado');

// ---------- Pronunciación ----------
unique('Palabra de pronunciación', hardWords.map((w) => w.en.toLowerCase()));
for (const w of hardWords) if (!w.say || !w.tip || !w.es) fail(`pronunciación: «${w.en}» incompleta`);
for (const id of packIds) {
  const pack = loadedPack(id)!;
  if (pack.names.length < 8) fail(`${id}: pocos nombres con pronunciación`);
  unique(`Nombre de ${id}`, pack.names.map((x) => x.name));
  for (const x of pack.names) {
    if (!x.heard || !x.tip) fail(`${id}: pronunciación de «${x.name}» incompleta`);
    const words = x.name.split(' ');
    if (!pack.placeNames.some((pn) => x.name.includes(pn) || words.includes(pn))) fail(`${id}: «${x.name}» no está en placeNames`);
  }
}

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
    case 'formalize': {
      const need = words(ex.phrase.en);
      const bank = [...ex.tiles];
      for (const w of need) {
        const i = bank.indexOf(w);
        if (i < 0) fail(`${where}: falta la ficha «${w}»`);
        else bank.splice(i, 1);
      }
      if (!matchesPhrase(need.join(' '), ex.phrase)) fail(`${where}: la frase formal construida no se acepta`);
      if (!ex.informal) fail(`${where}: pasar a formal sin versión informal`);
      break;
    }
    case 'type-full':
      if (checkSentence(ex.phrase.en, ex.phrase) !== 'exact') fail(`${where}: la frase entera no se acepta escrita`);
      break;
    case 'order': {
      if (ex.lines.length < 3) fail(`${where}: diálogo para ordenar demasiado corto`);
      if ([...ex.shuffled].sort((a, b) => a - b).join() !== ex.lines.map((_, i) => i).join()) fail(`${where}: el orden barajado no es una permutación`);
      if (ex.shuffled.every((v, i) => v === i)) fail(`${where}: el diálogo ya sale ordenado`);
      if (new Set(ex.lines.map((l) => n(l.text))).size !== ex.lines.length) fail(`${where}: líneas repetidas en el diálogo`);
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
      if (l.kind === 'roleplay' && exs[exs.length - 1]?.type !== 'order') fail(`${l.id}: el juego de rol debería acabar ordenando el diálogo`);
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

// ---------- Repetir las parejas ----------
{
  const m = lessons.map((l) => buildLesson(l, findLesson(l.id)!.unit, { speech: false, rnd: seeded(1) }).find((e) => e.type === 'match')).find((e) => !!e);
  if (!m || m.type !== 'match') fail('parejas: ninguna lección tiene parejas');
  else {
    const crossed = [m.pairs[0].en, m.pairs[2].en];
    const again = retry(m, seeded(1), crossed);
    if (again.type !== 'match' || again.pairs.map((p) => p.en).sort().join() !== [...crossed].sort().join()) fail('parejas: la repetición no trae solo las cruzadas');
    const none = retry(m, seeded(1), []);
    if (none.type !== 'match' || none.pairs.length !== 2) fail('parejas: la repetición debe traer al menos dos');
  }
}

// ---------- Recorrido completo ----------
/** Hace todas las lecciones que propone nextUp, una al día, y devuelve el progreso final. */
function playthrough(packs: string[], level: Progress['level'] = 'b1'): { p: Progress; steps: number; day: string } {
  let p: Progress = { ...emptyProgress(), onboarded: true, profile: ['golf', 'cruise'], packs, level };
  let day = '2026-01-05';
  const first = nextUp(p);
  if (level === 'b1' && (!first || !p.profile.includes(first.unit.sector))) fail('La primera lección debería ser de un sector del perfil');
  if (level === 'a2' && first?.unit.id !== 'basics') fail('Con nivel A2 debería empezar por «Primeros pasos»');
  if (level === 'c1' && first?.unit.id !== 'guide') fail('Con nivel C1 debería empezar por «Guía oficial»');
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
playthrough(['murcia'], 'a2');
playthrough(['murcia'], 'c1');
playthrough(['murcia'], null);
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
console.log(`${exerciseCount} ejercicios generados y comprobados, y ${dictations} dictados.`);
const facts = curiosities.reduce((k, c) => k + c.facts.length, 0);
console.log(`Rigor: ${facts - pendingFacts} de ${facts} datos de las curiosidades con fuente.`);
const reviewedCount = lessons.filter((l) => isReviewed(l.id)).length;
console.log(`Revisión nativa: ${reviewedCount} de ${lessons.length} lecciones (npm run review-sheet para preparar la siguiente).`);
if (pendingFacts) warnings.push(`${pendingFacts} dato(s) de curiosidades pendientes de fuente (ver «facts» sin «source»)`);
for (const w of warnings) console.warn('  aviso: ' + w);
if (errors.length) {
  console.error(`\n✗ ${errors.length} problema(s):`);
  for (const e of [...new Set(errors)].slice(0, 80)) console.error('  - ' + e);
  process.exit(1);
}
console.log('✓ Todo correcto.');
