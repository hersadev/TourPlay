/**
 * Sector turístico: agrupa los destinos de la ruta, el glosario y el perfil profesional
 * que se elige al empezar.
 */
export type Sector =
  | 'info'
  | 'heritage'
  | 'cruise'
  | 'golf'
  | 'museum'
  | 'beach'
  | 'food'
  | 'hotel'
  | 'fiesta';

/** Registro de una frase: lo formal es lo habitual al atender a un cliente. */
export type Register = 'formal' | 'neutral' | 'informal';

/** Frase que se aprende y se repasa. */
export interface Phrase {
  id: string;
  en: string;
  es: string;
  /**
   * Término técnico de la frase, tal cual aparece en `en`: es el hueco del ejercicio de
   * completar y la palabra que se escribe.
   */
  key: string;
  /** Nota de uso (registro, inglés británico frente a americano, falsos amigos…). */
  note?: string;
  /** Otras formas que también valen al construirla o escribirla. */
  accept?: string[];
}

/** Situación: un turista te dice algo y eliges la respuesta profesional. */
export interface Respond {
  /** Dónde estás y qué pasa, en español. */
  context: string;
  npc: string;
  npcEs: string;
  answer: string;
  wrong: string[];
  /** Por qué las otras no valen: el error típico que enseña. */
  why: string;
}

export interface Partner {
  name: string;
  /** De dónde viene (se muestra bajo el nombre). */
  from: string;
  avatar: string;
  voice: 'f' | 'm';
}

export type Turn =
  | { npc: string; es: string }
  | { me: { answer: string; wrong: string[]; hint: string } };

export interface RolePlay {
  scene: string;
  partner: Partner;
  turns: Turn[];
}

export interface Lesson {
  id: string;
  title: string;
  /** Lo que se aprende, en una línea. */
  goal: string;
  kind: 'learn' | 'roleplay';
  phrases?: Phrase[];
  respond?: Respond[];
  roleplay?: RolePlay;
}

/** Un destino de la ruta: un lugar y un sector. */
export interface Unit {
  id: string;
  sector: Sector;
  place: string;
  title: string;
  icon: string;
  color: string;
  intro: string;
  lessons: Lesson[];
}

/** Palabra del glosario técnico. */
export interface Term {
  en: string;
  es: string;
  /** Definición en inglés sencillo, como en un diccionario para estudiantes. */
  def: string;
  /** Nota en español: británico frente a americano, pronunciación, trampas. */
  note?: string;
}

export interface TermGroup {
  sector: Sector | 'false-friends';
  title: string;
  terms: Term[];
}

/** Curiosidad de la zona, escrita como la contaría un guía. */
export interface Curiosity {
  id: string;
  place: string;
  title: string;
  sector: Sector;
  /** El texto del guía, en inglés. */
  en: string;
  es: string;
  words: { en: string; es: string }[];
  question: { q: string; answer: string; wrong: string[] };
}

// ---------- Ejercicios de una sesión ----------

export type Exercise =
  | { type: 'intro'; phrase: Phrase }
  | { type: 'choose-en'; phrase: Phrase; options: string[] }
  | { type: 'choose-es'; phrase: Phrase; options: string[] }
  | { type: 'listen'; phrase: Phrase; options: string[] }
  | { type: 'build'; phrase: Phrase; tiles: string[] }
  | { type: 'gap'; phrase: Phrase; options: string[] }
  | { type: 'type-gap'; phrase: Phrase }
  | { type: 'respond'; item: Respond; options: string[] }
  | { type: 'match'; pairs: { en: string; es: string }[] }
  | { type: 'turn-npc'; text: string; es: string; partner: Partner }
  | { type: 'turn-me'; answer: string; options: string[]; hint: string; partner: Partner; prompt: string };

/** Lo que devuelve un ejercicio al contestarse. */
export interface Outcome {
  correct: boolean;
  /** Frase del curso a la que cuenta (para el repaso). */
  phraseId?: string;
}

// ---------- Progreso ----------

export interface LessonResult {
  /** Mejor porcentaje de aciertos. */
  best: number;
  perfect: boolean;
  at: string;
}

export interface SrsItem {
  /** Caja de Leitner: 0 recién fallada … 5 dominada. */
  box: number;
  /** Día (AAAA-MM-DD) en que vuelve a tocar. */
  due: string;
}

export type Theme = 'auto' | 'light' | 'dark';

export interface Settings {
  sound: boolean;
  rate: number;
  theme: Theme;
}

export interface Progress {
  v: 1;
  onboarded: boolean;
  profile: Sector[];
  xp: number;
  /** Días con actividad (AAAA-MM-DD), para la racha. */
  days: string[];
  lessons: Record<string, LessonResult>;
  srs: Record<string, SrsItem>;
  curiosities: Record<string, boolean>;
  settings: Settings;
}
