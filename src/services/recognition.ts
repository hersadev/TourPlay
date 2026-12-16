/**
 * Reconocimiento de voz (Web Speech API), en el inglés de referencia elegido, para decir la
 * respuesta en los juegos de rol y probar la pronunciación. En Chrome (Android y escritorio)
 * funciona con conexión: el audio se procesa en los servidores del navegador. Firefox no lo
 * tiene. Viene de SayPlay.
 */
import { englishTag, stop as stopSpeaking } from './speech';

interface Alternative {
  transcript: string;
}
interface RecognitionEvent {
  results: ArrayLike<ArrayLike<Alternative>>;
}
interface Recognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}
type RecognitionCtor = new () => Recognition;

const Ctor: RecognitionCtor | undefined =
  typeof window === 'undefined'
    ? undefined
    : ((window as unknown as { SpeechRecognition?: RecognitionCtor }).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: RecognitionCtor }).webkitSpeechRecognition);

export const recognitionSupported = () => !!Ctor;

/** Se puede escuchar ahora: hay reconocimiento y conexión. */
export const canListen = () => !!Ctor && (typeof navigator === 'undefined' || navigator.onLine);

/** Error del reconocimiento: `code` es el de la API (no-speech, not-allowed, network…). */
export class RecognitionError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent;
const isIOS = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && typeof document !== 'undefined' && 'ontouchend' in document);
/** Navegador metido dentro de otra app (Instagram, Facebook, TikTok, WebView de Android…): no puede pedir el micrófono. */
const inAppBrowser = /FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|musical_ly|Bytedance|Snapchat|; wv\)/i.test(ua);
const standalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true);

/** Mensaje para cada error, en español, con los pasos para arreglarlo en este dispositivo. */
export function recognitionMessage(code: string): string {
  switch (code) {
    case 'not-allowed':
    case 'service-not-allowed':
      if (inAppBrowser)
        return 'Este navegador dentro de la app no deja usar el micrófono. Abre la página en Chrome o Safari (menú ⋯ → «Abrir en el navegador»).';
      if (isIOS && code === 'service-not-allowed')
        return 'En iPhone el reconocimiento de voz necesita el Dictado: actívalo en Ajustes → General → Teclado → Dictado y vuelve a intentarlo.';
      if (isIOS)
        return 'No hay permiso para el micrófono. Ve a Ajustes → Safari → Micrófono, elige «Preguntar» o «Permitir» y recarga la página.';
      if (standalone())
        return 'No hay permiso para el micrófono. En Chrome, ve a ⋮ → Ajustes → Configuración de sitios → Micrófono, permite esta web y vuelve a abrir la app.';
      return 'No hay permiso para el micrófono. Toca el icono junto a la dirección (candado o ajustes) → Permisos → Micrófono → Permitir, y recarga la página.';
    case 'network':
      return 'El reconocimiento de voz necesita conexión a internet.';
    case 'audio-capture':
      return 'No se encuentra ningún micrófono.';
    case 'mic-busy':
      return 'El micrófono está ocupado. Cierra otras apps que lo usen (llamadas, grabadora…) e inténtalo otra vez.';
    case 'mic-ready':
      return 'Micrófono listo. Toca otra vez y habla.';
    case 'no-speech':
      return 'No te he oído. Toca el micrófono y habla cerca del móvil.';
    case 'not-supported':
      return 'Este navegador no reconoce la voz. Prueba con Chrome o Safari.';
    default:
      return 'No se ha podido escuchar. Inténtalo otra vez.';
  }
}

/** Ya se ha comprobado el permiso en esta visita: no hace falta volver a pedirlo. */
let micReady = false;

async function micPermission(): Promise<PermissionState | 'unknown'> {
  try {
    return (await navigator.permissions.query({ name: 'microphone' as PermissionName })).state;
  } catch {
    return 'unknown';
  }
}

/**
 * Pide el micrófono con getUserMedia antes de escuchar. El reconocimiento de voz no
 * siempre muestra el aviso de permiso por sí solo (y en algunos móviles falla sin
 * preguntar); getUserMedia sí lo muestra. Devuelve true si ha tenido que preguntar.
 */
async function ensureMic(): Promise<boolean> {
  if (micReady) return false;
  const state = await micPermission();
  if (state === 'granted') {
    micReady = true;
    return false;
  }
  if (state === 'denied') throw new RecognitionError('not-allowed');
  if (!navigator.mediaDevices?.getUserMedia) return false; // que lo pida el propio reconocimiento
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((t) => t.stop());
    micReady = true;
    return true;
  } catch (e) {
    const name = e instanceof DOMException ? e.name : '';
    if (name === 'NotAllowedError' || name === 'SecurityError') throw new RecognitionError('not-allowed');
    if (name === 'NotFoundError') throw new RecognitionError('audio-capture');
    if (name === 'NotReadableError') throw new RecognitionError('mic-busy');
    return false; // otro fallo: se intenta igualmente con el reconocimiento
  }
}

/**
 * Escucha una frase. La promesa da las transcripciones posibles (la más probable
 * primero) o falla con un RecognitionError.
 */
export function recognize(): { result: Promise<string[]>; abort: () => void } {
  if (!Ctor) return { result: Promise.reject(new RecognitionError('not-supported')), abort: () => {} };
  stopSpeaking();
  let rec: Recognition | null = null;
  let aborted = false;
  const result = ensureMic().then((asked) => {
    if (aborted) throw new RecognitionError('aborted');
    const r = new Ctor();
    rec = r;
    r.lang = englishTag();
    r.interimResults = false;
    r.maxAlternatives = 5;
    r.continuous = false;
    return new Promise<string[]>((resolve, reject) => {
      let heard: string[] | null = null;
      r.onresult = (e) => {
        const first = e.results[0];
        heard = first ? Array.from(first, (a) => a.transcript) : [];
      };
      r.onerror = (e) => reject(new RecognitionError(e.error));
      r.onend = () => (heard?.length ? resolve(heard) : reject(new RecognitionError('no-speech')));
      try {
        r.start();
      } catch {
        // Tras el aviso de permiso, algún navegador ya no acepta empezar sin otro toque.
        reject(new RecognitionError(asked ? 'mic-ready' : 'busy'));
      }
    });
  });
  return {
    result,
    abort: () => {
      aborted = true;
      rec?.abort();
    },
  };
}
