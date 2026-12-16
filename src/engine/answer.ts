/**
 * Comparar lo que se escribe o se construye con la frase: sin mayúsculas, sin puntuación y
 * con las contracciones desplegadas, para que «I'm afraid» y «I am afraid» valgan igual.
 */
import type { Phrase } from '../types';

const CONTRACTIONS: [RegExp, string][] = [
  [/\bcan't\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\blet's\b/g, 'let us'],
  [/\b(i)'m\b/g, '$1 am'],
  [/\b(\w+)n't\b/g, '$1 not'],
  [/\b(you|we|they)'re\b/g, '$1 are'],
  [/\b(i|you|we|they)'ve\b/g, '$1 have'],
  [/\b(i|you|he|she|we|they|it|there|that)'ll\b/g, '$1 will'],
  [/\b(i|you|he|she|we|they)'d\b/g, '$1 would'],
  [/\b(it|there|that|what|here|where|he|she|who)'s\b/g, '$1 is'],
];

export function normalize(text: string): string {
  let t = text
    .toLowerCase()
    .normalize('NFC')
    .replace(/[’‘`´]/g, "'")
    .replace(/[“”"«»]/g, '')
    .replace(/[—–]/g, ' ')
    .trim();
  for (const [re, to] of CONTRACTIONS) t = t.replace(re, to);
  return t
    .replace(/[.,!?;:()¡¿]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Las formas que valen para una frase. */
export const accepted = (p: Phrase): string[] => [p.en, ...(p.accept ?? [])];

export function matchesPhrase(input: string, p: Phrase): boolean {
  const n = normalize(input);
  return accepted(p).some((a) => normalize(a) === n);
}

/** Distancia de edición (Levenshtein). */
export function distance(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return prev[b.length];
}

export type TypeVerdict = 'exact' | 'typo' | 'wrong';

/**
 * Lo escrito frente al término esperado. Una errata en una palabra larga (seis letras o más)
 * se da por buena, pero se avisa: en el trabajo, un folleto con faltas no vale.
 */
export function checkTyped(input: string, expected: string): TypeVerdict {
  const a = normalize(input);
  const b = normalize(expected);
  if (a === b) return 'exact';
  if (b.replace(/\s/g, '').length >= 6 && distance(a, b) <= 1) return 'typo';
  return 'wrong';
}

/** Palabras de una frase para construirla con fichas (sin la puntuación). */
export function words(en: string): string[] {
  return en
    .replace(/[—–]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^[¡¿"'“(]+|[.,!?;:"”)]+$/g, ''))
    .filter(Boolean);
}
