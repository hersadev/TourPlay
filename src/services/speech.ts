/**
 * Voz inglesa con la síntesis del propio dispositivo (Web Speech API). Las frases del curso se
 * oyen en el inglés de referencia elegido (británico o americano). Cada cliente de un juego de
 * rol habla con su acento: los nativos con una voz de su país si la hay (irlandesa,
 * canadiense…), y los no nativos con una voz de su idioma leyendo en inglés, que es como suena
 * un alemán o un sueco hablando inglés; si el dispositivo no la tiene, con la de referencia.
 * Los personajes masculinos usan otra voz si existe, o la misma algo más grave.
 */
import { useEffect, useState } from 'react';
import type { Accent, Variety } from '../types';

let enabled = true;
let speed = 1;
let variety: Variety = 'gb';

export function configureSpeech(opts: { enabled: boolean; rate: number; variety: Variety }) {
  enabled = opts.enabled;
  speed = opts.rate;
  if (opts.variety !== variety) {
    variety = opts.variety;
    cache.clear();
    listeners.forEach((l) => l());
  }
  if (!enabled) stop();
}

/** El inglés de referencia, como etiqueta de idioma (para el reconocimiento de voz). */
export const englishTag = () => (variety === 'us' ? 'en-US' : 'en-GB');

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
const listeners = new Set<() => void>();

const MALE = /daniel|arthur|oliver|george|ryan|thomas|alfie|aaron|fred|alex\b|tom\b|evan|nathan|reed|rocko|eddy|grandpa|markus|yannick|xander|alva\b|\bmale\b|\bman\b/i;
const FEMALE = /kate|serena|stephanie|martha|hazel|susan|libby|sonia|maisie|samantha|allison|ava|zoe|karen|moira|tessa|anna|petra|ellen|claire|female|woman/i;
const score = (v: SpeechSynthesisVoice) =>
  (/google/i.test(v.name) ? 2 : 0) + (/enhanced|premium|natural|mejorad/i.test(v.name) ? 3 : 0) + (v.localService ? 1 : 0);
const tag = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase();

/** Idiomas que se prueban para cada acento, en orden. Los no nativos no caen a otro idioma. */
const ACCENT_LANGS: Record<Accent, string[]> = {
  gb: ['en-gb'],
  ie: ['en-ie', 'en-gb'],
  us: ['en-us'],
  ca: ['en-ca', 'en-us'],
  de: ['de'],
  nl: ['nl'],
  sv: ['sv'],
  fr: ['fr'],
};
const NATIVE: Accent[] = ['gb', 'ie', 'us', 'ca'];

/** Idiomas del inglés de referencia: el elegido y, si no, el más parecido. */
const referenceLangs = () => (variety === 'us' ? ['en-us', 'en-ca'] : ['en-gb', 'en-ie', 'en-au', 'en-nz', 'en-za']);

interface Pair {
  f: SpeechSynthesisVoice | null;
  m: SpeechSynthesisVoice | null;
}
const cache = new Map<string, Pair>();

/** Las voces de los primeros idiomas de la lista que tengan alguna, por calidad. */
function pairFor(langs: string[]): Pair {
  const key = langs.join(',');
  const hit = cache.get(key);
  if (hit) return hit;
  const all = supported ? window.speechSynthesis.getVoices() : [];
  let pool: SpeechSynthesisVoice[] = [];
  for (const l of langs) {
    pool = all.filter((v) => tag(v).startsWith(l));
    if (pool.length) break;
  }
  const ranked = [...pool].sort((a, b) => score(b) - score(a));
  const f = ranked.find((v) => FEMALE.test(v.name) && !MALE.test(v.name)) ?? ranked[0] ?? null;
  const m = ranked.find((v) => MALE.test(v.name) && v !== f) ?? null;
  const pair = { f, m };
  if (all.length) cache.set(key, pair);
  return pair;
}

/** La voz de referencia; si no hay ninguna de esa variante, cualquier inglesa. */
function reference(): Pair {
  const p = pairFor(referenceLangs());
  return p.f ? p : pairFor(['en']);
}

function refresh() {
  cache.clear();
  listeners.forEach((l) => l());
}

if (supported) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refresh);
}

let playId = 0;

export function stop() {
  playId++;
  if (supported) window.speechSynthesis.cancel();
}

export interface SpeakOptions {
  slow?: boolean;
  voice?: 'f' | 'm';
  /** Acento del personaje; sin él, el inglés de referencia. */
  accent?: Accent;
  /** Suena aunque el audio esté desactivado (botón «Probar la voz»). */
  force?: boolean;
}

/** La voz con la que sonará un acento: la suya si la hay; si no, la de referencia. */
function voiceFor(accent: Accent | undefined, gender: 'f' | 'm'): { v: SpeechSynthesisVoice | null; deeper: boolean } {
  const own = accent && !(accent === 'gb' && variety === 'gb') && !(accent === 'us' && variety === 'us') ? pairFor(ACCENT_LANGS[accent]) : null;
  const pair = own?.f ? own : reference();
  const v = pair[gender] ?? pair.f;
  return { v, deeper: gender === 'm' && !pair.m };
}

/** ¿El dispositivo tiene voz propia para este acento? (para avisar en el perfil del cliente). */
export const hasAccentVoice = (accent: Accent) => !!pairFor(ACCENT_LANGS[accent]).f;
export const isNative = (accent: Accent | undefined) => !accent || NATIVE.includes(accent);

/** Pronuncia un texto en inglés. La promesa se cumple al terminar o al interrumpirse. */
export function speak(text: string, opts: SpeakOptions = {}): Promise<void> {
  if (!supported || (!enabled && !opts.force)) return Promise.resolve();
  stop();
  const id = playId;
  const synth = window.speechSynthesis;
  const u = new SpeechSynthesisUtterance(text);
  const { v, deeper } = voiceFor(opts.accent, opts.voice ?? 'f');
  u.lang = v?.lang ?? englishTag();
  if (v) u.voice = v;
  if (deeper) u.pitch = 0.75;
  u.rate = opts.slow ? 0.65 * speed : 0.95 * speed;
  return new Promise((resolve) => {
    u.onend = () => resolve();
    u.onerror = () => resolve();
    // Chrome en Android a veces ignora un speak() justo después de cancel().
    setTimeout(() => {
      if (id === playId) synth.speak(u);
      else resolve();
    }, 60);
  });
}

export const speechSupported = () => supported;

/**
 * Si hay alguna voz inglesa. Que exista la síntesis de voz no basta: hay dispositivos que solo
 * traen voces de su idioma, y con ellas no se puede hacer un ejercicio de escuchar.
 */
export const hasEnglishVoice = () => reference().f !== null;

/** Si hay voz inglesa de referencia (se actualiza al cargar las voces o cambiar la variante). */
export function useEnglishVoice(): boolean {
  const [ok, setOk] = useState(hasEnglishVoice);
  useEffect(() => {
    const l = () => setOk(hasEnglishVoice());
    listeners.add(l);
    l();
    return () => {
      listeners.delete(l);
    };
  }, []);
  return ok;
}

/** La voz de referencia en uso, para enseñarla en el perfil. */
export const referenceVoiceName = () => reference().f?.name ?? null;
