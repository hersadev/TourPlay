/**
 * Voz inglesa con la síntesis del propio dispositivo (Web Speech API). Se prefiere una voz
 * británica, como la que oirá el alumno en la mayoría de sus clientes; si no la hay, cualquier
 * otra inglesa. Los personajes masculinos usan otra voz si existe, o la misma algo más grave.
 */
import { useEffect, useState } from 'react';

let enabled = true;
let speed = 1;

export function configureSpeech(opts: { enabled: boolean; rate: number }) {
  enabled = opts.enabled;
  speed = opts.rate;
  if (!enabled) stop();
}

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
const voices: { f: SpeechSynthesisVoice | null; m: SpeechSynthesisVoice | null } = { f: null, m: null };
const listeners = new Set<() => void>();

const MALE = /daniel|arthur|oliver|george|ryan|thomas|alfie|\bmale\b|\bman\b/i;
const FEMALE = /kate|serena|stephanie|martha|hazel|susan|libby|sonia|maisie|female|woman/i;
const score = (v: SpeechSynthesisVoice) =>
  (/google/i.test(v.name) ? 2 : 0) + (/enhanced|premium|natural|mejorad/i.test(v.name) ? 3 : 0) + (v.localService ? 1 : 0);

function pickVoice() {
  if (!supported) return;
  const lang = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase();
  const en = window.speechSynthesis.getVoices().filter((v) => lang(v).startsWith('en'));
  const british = en.filter((v) => lang(v).startsWith('en-gb'));
  const near = en.filter((v) => /^en-(ie|au|nz|za)/.test(lang(v)));
  const ranked = [...(british.length ? british : near.length ? near : en)].sort((a, b) => score(b) - score(a));
  voices.f = ranked.find((v) => FEMALE.test(v.name) && !MALE.test(v.name)) ?? ranked[0] ?? null;
  voices.m = ranked.find((v) => MALE.test(v.name) && v !== voices.f) ?? null;
  listeners.forEach((l) => l());
}

if (supported) {
  pickVoice();
  window.speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
}

let playId = 0;

export function stop() {
  playId++;
  if (supported) window.speechSynthesis.cancel();
}

export interface SpeakOptions {
  slow?: boolean;
  voice?: 'f' | 'm';
  /** Suena aunque el audio esté desactivado (botón «Probar la voz»). */
  force?: boolean;
}

/** Pronuncia un texto en inglés. La promesa se cumple al terminar o al interrumpirse. */
export function speak(text: string, opts: SpeakOptions = {}): Promise<void> {
  if (!supported || (!enabled && !opts.force)) return Promise.resolve();
  stop();
  const id = playId;
  const synth = window.speechSynthesis;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-GB';
  const voice = opts.voice ?? 'f';
  const v = voices[voice] ?? voices.f;
  if (v) u.voice = v;
  if (voice === 'm' && !voices.m) u.pitch = 0.75;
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

export function useEnglishVoice(): boolean {
  const [ok, setOk] = useState(voices.f !== null);
  useEffect(() => {
    const l = () => setOk(voices.f !== null);
    listeners.add(l);
    pickVoice();
    return () => {
      listeners.delete(l);
    };
  }, []);
  return ok;
}
