/**
 * Comparar lo que entiende el reconocimiento de voz con las frases posibles. El reconocimiento
 * escribe cifras («a 5-minute walk», «at 5:30»), contracciones a su manera y no puntúa, así que
 * se compara la forma oral: en palabras, sin espacios ni apóstrofos, y por parecido, no exacta.
 */
import { canon, distance } from './answer';
import { numberWords } from './numbers';

/** Cifras en palabras: 5:30 → five thirty; 25 → twenty-five. */
function spellNumbers(text: string): string {
  return text
    .replace(/(\d{1,2}):(\d{2})/g, (_, h: string, m: string) => `${numberWords(+h)} ${+m ? (+m < 10 ? 'oh ' : '') + numberWords(+m) : "o'clock"}`)
    .replace(/€\s?(\d+)/g, '$1 euros')
    .replace(/\d{1,6}/g, (d) => numberWords(+d));
}

/** La forma oral de un texto, para medir el parecido. */
export const oral = (text: string) => canon(spellNumbers(text)).replace(/[\s'-]/g, '');

/** Parecido de 0 a 1 entre lo oído y una frase. */
export function similarity(heard: string, target: string): number {
  const a = oral(heard);
  const b = oral(target);
  if (!a || !b) return 0;
  return 1 - distance(a, b) / Math.max(a.length, b.length);
}

/** Parecido mínimo para entender que se ha dicho una frase (el reconocimiento no es perfecto). */
export const HEARD_THRESHOLD = 0.72;

/**
 * Cuál de las opciones se ha dicho, mirando todas las transcripciones posibles; null si no se
 * parece lo bastante a ninguna.
 */
export function heardOption(transcripts: readonly string[], options: readonly string[]): { option: string; score: number } | null {
  let best: { option: string; score: number } | null = null;
  for (const t of transcripts) {
    for (const o of options) {
      const score = similarity(t, o);
      if (!best || score > best.score) best = { option: o, score };
    }
  }
  return best && best.score >= HEARD_THRESHOLD ? best : null;
}

/** ¿Se ha dicho la palabra (o una de sus formas)? Para la pronunciación de palabras sueltas. */
export function saidWord(transcripts: readonly string[], forms: readonly string[]): boolean {
  const wanted = forms.map(oral);
  return transcripts.some((t) => {
    const words = canon(spellNumbers(t)).split(' ');
    const joined = oral(t);
    return wanted.some((w) => joined === w || words.some((x) => oral(x) === w) || joined.includes(w));
  });
}
