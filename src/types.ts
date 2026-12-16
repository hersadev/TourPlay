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
  | 'sales'
  | 'world'
  | 'basics'
  | 'guide';

/**
 * Nivel del itinerario: «a2» para quien empieza, «b1» para el grueso del curso (B1–B2) y «c1»
 * para guías oficiales.
 */
export type Level = 'a2' | 'b1' | 'c1';

/** Inglés de referencia: la voz que se oye y la ortografía que se da por buena sin avisar. */
export type Variety = 'gb' | 'us';

/**
 * Cómo habla un personaje. Los nativos usan una voz de su país si el dispositivo la tiene; los
 * no nativos, una voz de su idioma leyendo en inglés (así suena con su acento), o la británica.
 */
export type Accent = 'gb' | 'ie' | 'us' | 'ca' | 'de' | 'nl' | 'sv' | 'fr';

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
  /**
   * Lo mismo dicho de manera informal o brusca, como no se le habla a un cliente: el punto de
   * partida del ejercicio de pasar a formal. Lo pone el registro (data/register.ts).
   */
  informal?: string;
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
  /** Sin él, británico. */
  accent?: Accent;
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
   * Habilidad transversal (teléfono, escrito, quejas y ventas…): vale igual en todas partes, así
   * que los paquetes de destino no le añaden lecciones locales. Es la única que puede llevar
   * juegos de rol en el núcleo.
   */
  skill?: boolean;
  /** Itinerario de nivel (A2 o C1): sale primero a quien tiene ese nivel. Siempre es una habilidad. */
  level?: Level;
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
  /** Cómo decir los nombres de la zona para que un cliente extranjero los entienda. */
  names: NameTip[];
}

/** Pronunciación de un nombre propio del destino. */
export interface NameTip {
  name: string;
  /** Cómo lo suele decir un británico, escrito a la española («car-ta-JEI-na»). */
  heard: string;
  /** Qué hacer para que te entienda, en español. */
  tip: string;
}

/** Palabra inglesa difícil de pronunciar para un hispanohablante. */
export interface HardWord {
  en: string;
  es: string;
  /** Cómo suena, escrito a la española, con la sílaba fuerte en mayúsculas («ki»). */
  say: string;
  tip: string;
  /** Lo que puede escribir el reconocimiento de voz si se dice bien (quay → key). */
  heardAs?: string[];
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
  /** Cada dato del texto con su fuente. verify exige que cada cifra del texto salga en alguno. */
  facts: Fact[];
}

/** Un dato de una curiosidad y de dónde sale. */
export interface Fact {
  /** El dato, en español, con sus cifras tal cual aparecen en el texto. */
  claim: string;
  /**
   * La fuente. Sin ella, el dato queda pendiente de comprobar (conocimiento del sector, cifras
   * aproximadas) y verify lo cuenta como aviso.
   */
  source?: { title: string; url: string };
}

// ---------- Dictado de números ----------

export type NumberKind = 'time' | 'price' | 'number' | 'year' | 'phone' | 'date';

/** Un número dicho dentro de una frase, que se escribe en cifras. */
export interface NumberItem {
  kind: NumberKind;
  /** La frase completa, en inglés, tal como se oye. */
  say: string;
  /** La respuesta en cifras, como se enseña al corregir («17:30», «24,50 €»). */
  shown: string;
  /** Formas normalizadas que valen (ver engine/numbers.ts: parseAnswer). */
  accept: string[];
  /** Qué hay que escribir, en español («la hora», «el precio»). */
  ask: string;
}

// ---------- Prueba de nivel ----------

export interface PlacementQuestion {
  level: 'a2' | 'b1' | 'b2' | 'c1';
  /** Situación en español (opcional). */
  context?: string;
  /** La frase con un hueco (___) o la pregunta, en inglés. */
  q: string;
  answer: string;
  wrong: string[];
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
  | { type: 'type-full'; phrase: Phrase }
  | { type: 'formalize'; phrase: Phrase; informal: string; tiles: string[] }
  | { type: 'dictation'; item: NumberItem }
  | { type: 'order'; lines: DialogueLine[]; shuffled: number[]; partner: Partner }
  | { type: 'respond'; item: Respond; options: string[] }
  | { type: 'match'; pairs: { en: string; es: string }[] }
  | { type: 'turn-npc'; text: string; es: string; partner: Partner }
  | { type: 'turn-me'; answer: string; options: string[]; hint: string; partner: Partner; prompt: string };

/** Una línea de un diálogo para ordenar: la dice el cliente o tú. */
export interface DialogueLine {
  who: 'npc' | 'me';
  text: string;
}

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
  /** Inglés de referencia (voz y ortografía). */
  variety: Variety;
  /** En los juegos de rol, decir la respuesta en voz alta en vez de tocarla (si hay micrófono). */
  speakTurns: boolean;
}

export interface Progress {
  v: 2;
  onboarded: boolean;
  profile: Sector[];
  /** Paquetes de destino elegidos (al menos uno). */
  packs: string[];
  /** Nivel elegido o sacado en la prueba; null si aún no se ha dicho. */
  level: Level | null;
  /** Resultado de la última prueba de nivel. */
  placement?: { level: Level; right: number; total: number; at: string };
  xp: number;
  /** Días con actividad (AAAA-MM-DD), para la racha. */
  days: string[];
  lessons: Record<string, LessonResult>;
  srs: Record<string, SrsItem>;
  /** Curiosidades leídas, por id (con el prefijo de su paquete: «murcia-asiatico»). */
  curiosities: Record<string, boolean>;
  settings: Settings;
}
