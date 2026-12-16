/**
 * Números en inglés, como se dicen en turismo: horas («half past five», «seventeen forty-five»),
 * precios («twenty-four euros fifty»), años («nineteen oh six»), teléfonos cifra a cifra
 * («double four»), fechas («the twenty-first of March») y números sueltos, con los pares que
 * se confunden de oído (fifteen / fifty). De aquí sale el dictado: se oye la frase y se escribe
 * el número en cifras.
 */
import type { NumberItem, NumberKind } from '../types';

const ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** Un número de 0 a 999 999 en palabras, a la británica («one hundred and five»). */
export function numberWords(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999_999) throw new Error(`numberWords: ${n}`);
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  if (n < 1000) {
    const r = n % 100;
    return `${ONES[Math.floor(n / 100)]} hundred${r ? ' and ' + numberWords(r) : ''}`;
  }
  const r = n % 1000;
  return `${numberWords(Math.floor(n / 1000))} thousand${r ? (r < 100 ? ' and ' : ' ') + numberWords(r) : ''}`;
}

const ORDINAL_ONES: Record<number, string> = {
  1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth', 7: 'seventh', 8: 'eighth', 9: 'ninth',
  10: 'tenth', 11: 'eleventh', 12: 'twelfth', 13: 'thirteenth', 14: 'fourteenth', 15: 'fifteenth', 16: 'sixteenth',
  17: 'seventeenth', 18: 'eighteenth', 19: 'nineteenth', 20: 'twentieth', 30: 'thirtieth',
};

/** Ordinal de 1 a 31, para las fechas. */
export function ordinalWords(n: number): string {
  if (ORDINAL_ONES[n]) return ORDINAL_ONES[n];
  return `${TENS[Math.floor(n / 10)]}-${ORDINAL_ONES[n % 10]}`;
}

export type TimeStyle = 'past' | 'digital' | '24h';

/**
 * Una hora en palabras. «past»: half past five, quarter to ten (los minutos de cinco en cinco);
 * «digital»: five fifteen, ten oh five; «24h»: seventeen forty-five, como en estaciones y barcos.
 */
export function timeWords(h24: number, m: number, style: TimeStyle): string {
  const h12 = h24 % 12 || 12;
  const next = (h24 + 1) % 12 || 12;
  const mins = (x: number) => (x < 10 ? `oh ${ONES[x]}` : numberWords(x));
  if (style === '24h') return m === 0 ? `${numberWords(h24)} hundred` : `${numberWords(h24)} ${mins(m)}`;
  if (style === 'digital') return m === 0 ? `${ONES[h12]} o'clock` : `${ONES[h12]} ${mins(m)}`;
  if (m === 0) return `${ONES[h12]} o'clock`;
  if (m === 15) return `quarter past ${ONES[h12]}`;
  if (m === 30) return `half past ${ONES[h12]}`;
  if (m === 45) return `quarter to ${ONES[next]}`;
  return m < 30 ? `${numberWords(m)} past ${ONES[h12]}` : `${numberWords(60 - m)} to ${ONES[next]}`;
}

/** Un año en palabras: nineteen eighty-eight, nineteen oh six, two thousand and nine, twenty twenty-six. */
export function yearWords(y: number): string {
  if (y >= 2000 && y < 2010) return y === 2000 ? 'two thousand' : `two thousand and ${ONES[y - 2000]}`;
  const hi = Math.floor(y / 100);
  const lo = y % 100;
  if (lo === 0) return `${numberWords(hi)} hundred`;
  return `${numberWords(hi)} ${lo < 10 ? 'oh ' + ONES[lo] : numberWords(lo)}`;
}

/** Cifras dichas una a una, con «oh» para el cero y «double» para dos iguales seguidas. */
export function digitsWords(digits: string): string {
  const out: string[] = [];
  for (let i = 0; i < digits.length; i++) {
    const d = digits[i] === '0' ? 'oh' : ONES[+digits[i]];
    if (digits[i + 1] === digits[i] && digits[i + 2] !== digits[i]) {
      out.push(`double ${d}`);
      i++;
    } else out.push(d);
  }
  return out.join(' ');
}

/** Un teléfono de nueve cifras en grupos de tres, como se dicta. */
export const phoneWords = (digits: string) => [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)].map(digitsWords).join(', ');

/** Un precio en euros: twenty-four euros fifty, o twenty-four euros and fifty cents. */
export function priceWords(cents: number, long: boolean): string {
  const e = Math.floor(cents / 100);
  const c = cents % 100;
  const euros = `${e === 100 ? 'a hundred' : numberWords(e)} euro${e === 1 ? '' : 's'}`;
  if (!c) return euros;
  return long ? `${euros} and ${numberWords(c)} cents` : `${euros} ${numberWords(c)}`;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// ---------- Corrección ----------

/**
 * Lo escrito, en una forma común para comparar; null si no se entiende. Horas «17:30»
 * (vale 17.30, 1730, 17h30), precios «24.50» (vale 24,50 €, 24.5), fechas «21/3» (vale
 * 21-03) y el resto, solo las cifras (vale 2.500, 2 500, 612 34 56 78).
 */
export function parseAnswer(kind: NumberKind, input: string): string | null {
  const s = input.trim().toLowerCase();
  if (!s) return null;
  switch (kind) {
    case 'time': {
      const m = /^(\d{1,2})\s*(?:[:.h,]\s*)?(\d{2})?\s*(?:h|hrs?|horas?)?$/.exec(s.replace(/\s+/g, ' '));
      if (!m) return null;
      const h = +m[1];
      const min = m[2] ?? '00';
      return h <= 24 && +min < 60 ? `${h}:${min}` : null;
    }
    case 'price': {
      const t = s.replace(/€|eur(os?)?|\s/g, '');
      const m = /^(\d+)(?:[.,](\d{1,2}))?$/.exec(t);
      if (!m) return null;
      const cents = (m[2] ?? '').padEnd(2, '0');
      return `${+m[1]}.${cents}`;
    }
    case 'date': {
      const m = /^(\d{1,2})\s*[/\-. ]\s*(\d{1,2})$/.exec(s);
      if (!m) return null;
      const d = +m[1];
      const mo = +m[2];
      return d >= 1 && d <= 31 && mo >= 1 && mo <= 12 ? `${d}/${mo}` : null;
    }
    default: {
      const t = s.replace(/[\s.,]/g, '');
      return /^\d+$/.test(t) ? t : null;
    }
  }
}

export const checkNumber = (item: NumberItem, input: string) => {
  const v = parseAnswer(item.kind, input);
  return v !== null && item.accept.includes(v);
};

// ---------- Generador ----------

type Rnd = () => number;
const int = (rnd: Rnd, lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
const pick = <T,>(rnd: Rnd, a: readonly T[]): T => a[Math.floor(rnd() * a.length)];
const pad = (m: number) => String(m).padStart(2, '0');

/** Frases con hora: rango de horas plausible y si se dice en formato de 24 horas. */
const TIMES: { say: string; from: number; to: number; h24?: boolean }[] = [
  { say: 'The walking tour starts at {}.', from: 9, to: 18 },
  { say: 'Breakfast is served from {}.', from: 7, to: 9 },
  { say: 'Check-out is at {}.', from: 10, to: 12 },
  { say: 'Your table is booked for {}.', from: 13, to: 22 },
  { say: 'The museum closes at {} today.', from: 14, to: 20 },
  { say: 'All aboard time is {}.', from: 16, to: 19, h24: true },
  { say: 'The next train to the airport leaves at {}.', from: 6, to: 23, h24: true },
  { say: 'Your tee time is {}.', from: 8, to: 16 },
  { say: 'The coach will pick you up at {}.', from: 7, to: 19 },
];

const PRICES: { say: string; lo: number; hi: number }[] = [
  { say: "That's {}, please.", lo: 3, hi: 40 },
  { say: 'The guided tour costs {} per person.', lo: 8, hi: 45 },
  { say: 'The green fee is {} in high season.', lo: 45, hi: 120 },
  { say: 'There is a deposit of {} for the bike.', lo: 20, hi: 100 },
  { say: 'Your total comes to {}.', lo: 12, hi: 99 },
  { say: 'A single ticket is {}.', lo: 1, hi: 12 },
];

/** Los que se confunden de oído: el acento va al final en los -teen y al principio en los -ty. */
const TRICKY = [13, 14, 15, 16, 17, 18, 19, 30, 40, 50, 60, 70, 80, 90];
const NUMBERS: { say: string; make: (rnd: Rnd) => { n: string; words: string } }[] = [
  { say: 'The coach for the excursion leaves from bay {}.', make: (r) => { const n = pick(r, TRICKY); return { n: String(n), words: numberWords(n) }; } },
  { say: 'We have a group of {} people this afternoon.', make: (r) => { const n = pick(r, TRICKY); return { n: String(n), words: numberWords(n) }; } },
  { say: 'Your room is on the fourth floor, room {}.', make: (r) => { const n = `4${int(r, 0, 2)}${int(r, 1, 9)}`; return { n, words: digitsWords(n) }; } },
  { say: 'The beach is about {} kilometres from the hotel.', make: (r) => { const n = pick(r, TRICKY); return { n: String(n), words: numberWords(n) }; } },
  { say: 'The auditorium seats {} people.', make: (r) => { const n = int(r, 3, 25) * 100; return { n: String(n), words: numberWords(n) }; } },
  { say: 'The walk is {} metres long, all on the flat.', make: (r) => { const n = int(r, 11, 49) * 50; return { n: String(n), words: numberWords(n) }; } },
];

const YEARS = ['It was built in {}.', 'The festival dates back to {}.', 'The museum opened in {}.', 'The ship sank in {}.'];
const PHONES = ['You can call us on {}.', 'The number for a taxi is {}.', 'If you have any problems, ring reception on {}.'];
const DATES = ['Your booking is for the {}.', 'The festival starts on the {}.', 'We are fully booked until the {}.'];

const ASK: Record<NumberKind, string> = {
  time: 'la hora',
  price: 'el precio',
  number: 'el número',
  year: 'el año',
  phone: 'el teléfono',
  date: 'la fecha (día/mes)',
};

function makeItem(kind: NumberKind, rnd: Rnd): NumberItem {
  const ask = `Escribe ${ASK[kind]} en cifras`;
  switch (kind) {
    case 'time': {
      const t = pick(rnd, TIMES);
      const h = int(rnd, t.from, t.to);
      const m = int(rnd, 0, 11) * 5;
      const style: TimeStyle = t.h24 ? '24h' : rnd() < 0.6 ? 'past' : 'digital';
      // En 12 horas vale la hora tal cual o en formato de 24 (half past seven = 7:30 o 19:30).
      const h12 = h % 12 || 12;
      const hours = style === '24h' ? [h] : h12 === 12 ? [12] : [h12, h12 + 12];
      const accept = hours.map((x) => `${x}:${pad(m)}`);
      return { kind, say: t.say.replace('{}', timeWords(h, m, style)), shown: `${h}:${pad(m)}`, accept, ask };
    }
    case 'price': {
      const p = pick(rnd, PRICES);
      const cents = int(rnd, p.lo, p.hi) * 100 + (rnd() < 0.5 ? 0 : pick(rnd, [50, 20, 75, 95, 40, 10]));
      const value = `${Math.floor(cents / 100)}.${pad(cents % 100)}`;
      const shown = `${Math.floor(cents / 100)}${cents % 100 ? ',' + pad(cents % 100) : ''} €`;
      return { kind, say: p.say.replace('{}', priceWords(cents, rnd() < 0.4)), shown, accept: [value], ask };
    }
    case 'number': {
      const t = pick(rnd, NUMBERS);
      const { n, words } = t.make(rnd);
      return { kind, say: t.say.replace('{}', words), shown: n, accept: [n], ask };
    }
    case 'year': {
      const y = rnd() < 0.25 ? int(rnd, 2000, 2025) : int(rnd, 1100, 1999);
      return { kind, say: pick(rnd, YEARS).replace('{}', yearWords(y)), shown: String(y), accept: [String(y)], ask };
    }
    case 'phone': {
      let d = pick(rnd, ['6', '9']);
      while (d.length < 9) d += rnd() < 0.15 ? d[d.length - 1] : String(int(rnd, 0, 9));
      return { kind, say: pick(rnd, PHONES).replace('{}', phoneWords(d)), shown: `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`, accept: [d], ask };
    }
    case 'date': {
      const mo = int(rnd, 1, 12);
      const day = int(rnd, 1, mo === 2 ? 28 : 30);
      return {
        kind,
        say: pick(rnd, DATES).replace('{}', `${ordinalWords(day)} of ${MONTHS[mo - 1]}`),
        shown: `${day}/${mo} (${day} de ${MESES[mo - 1]})`,
        accept: [`${day}/${mo}`],
        ask,
      };
    }
  }
}

const KINDS: NumberKind[] = ['time', 'price', 'number', 'year', 'phone', 'date'];

/** `n` frases para el dictado, de tipos variados (o solo de los indicados) y sin repetir. */
export function numberItems(n: number, rnd: Rnd = Math.random, kinds: readonly NumberKind[] = KINDS): NumberItem[] {
  const out: NumberItem[] = [];
  const seen = new Set<string>();
  for (let guard = 0; out.length < n && guard < n * 20; guard++) {
    const item = makeItem(kinds[(out.length + Math.floor(rnd() * kinds.length)) % kinds.length], rnd);
    if (seen.has(item.say)) continue;
    seen.add(item.say);
    out.push(item);
  }
  return out;
}
