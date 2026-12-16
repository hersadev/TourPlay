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
  | 'fiesta'
  | 'transport'
  | 'health'
  | 'rural'
  | 'active'
  | 'mice'
  | 'phone'
  | 'writing'
  | 'sales';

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
  /** Paquete de destino al que pertenece (lo pone el registro al cargarlo); sin él, es del núcleo. */
  pack?: string;
  phrases?: Phrase[];
  respond?: Respond[];
  roleplay?: RolePlay;
}

/**
 * Un sector de la ruta. Sus lecciones son el núcleo: inglés que vale en cualquier destino, sin
 * nombres de lugares. Los paquetes de destino le añaden lecciones locales.
 */
export interface Unit {
  id: string;
  sector: Sector;
  title: string;
  icon: string;
  color: string;
  intro: string;
  /**
   * Habilidad transversal (teléfono, escrito, quejas y ventas): vale igual en todas partes, así
   * que los paquetes de destino no le añaden lecciones locales.
   */
  skill?: boolean;
  lessons: Lesson[];
}

/** Lo que se sabe de un paquete sin descargarlo: para elegirlo en la bienvenida. */
export interface PackMeta {
  id: string;
  name: string;
  /** Zonas que cubre, para enseñarlo («Murcia, Cartagena, el Mar Menor…»). */
  area: string;
  icon: string;
  color: string;
}

/**
 * Paquete de destino: las lecciones locales de cada sector (la última, un juego de rol) y las
 * curiosidades de la zona. Se carga aparte, solo si se elige.
 */
export interface Pack extends PackMeta {
  /** Una entrada por sector (todos menos las habilidades transversales). */
  lessons: Partial<Record<Sector, Lesson[]>>;
  curiosities: Curiosity[];
  /**
   * Nombres propios de la zona. verify comprueba que ninguno aparece en el núcleo, que debe
   * valer para cualquier destino.
   */
  placeNames: string[];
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
  v: 2;
  onboarded: boolean;
  profile: Sector[];
  /** Paquetes de destino elegidos (al menos uno). */
  packs: string[];
  xp: number;
  /** Días con actividad (AAAA-MM-DD), para la racha. */
  days: string[];
  lessons: Record<string, LessonResult>;
  srs: Record<string, SrsItem>;
  /** Curiosidades leídas, por id (con el prefijo de su paquete: «murcia-asiatico»). */
  curiosities: Record<string, boolean>;
  settings: Settings;
}
