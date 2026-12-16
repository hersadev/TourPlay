import type { Phrase } from '../types';

/** Frase en una línea: id, inglés, español, término técnico y nota opcional. */
export function ph(id: string, en: string, es: string, key: string, note?: string, accept?: string[]): Phrase {
  return { id, en, es, key, ...(note ? { note } : {}), ...(accept ? { accept } : {}) };
}
