/**
 * Grabarse con el micrófono (MediaRecorder) para volver a escucharse. La grabación se queda en
 * la memoria de la página: no se guarda ni se envía a ningún sitio, y se borra al salir.
 */
import { stop as stopSpeaking } from './speech';

export const recorderSupported = () =>
  typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;

/** Mensaje en español para un fallo al pedir el micrófono. */
export function recorderMessage(e: unknown): string {
  const name = e instanceof DOMException ? e.name : '';
  if (name === 'NotAllowedError' || name === 'SecurityError')
    return 'No hay permiso para el micrófono. Permítelo en los ajustes del navegador para esta web y vuelve a intentarlo.';
  if (name === 'NotFoundError') return 'No se encuentra ningún micrófono.';
  if (name === 'NotReadableError') return 'El micrófono está ocupado. Cierra otras apps que lo usen e inténtalo otra vez.';
  return 'No se ha podido grabar. Inténtalo otra vez.';
}

export interface Recording {
  /** Para de grabar; da el audio grabado. */
  stop(): Promise<Blob>;
  /** Para y lo descarta. */
  cancel(): void;
}

/** El formato que entienda el navegador (Safari no graba en webm). */
function mimeType(): string | undefined {
  for (const t of ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg']) if (MediaRecorder.isTypeSupported?.(t)) return t;
  return undefined;
}

export async function startRecording(): Promise<Recording> {
  stopSpeaking();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const type = mimeType();
  const rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const release = () => stream.getTracks().forEach((t) => t.stop());
  rec.start();
  return {
    stop: () =>
      new Promise<Blob>((resolve) => {
        rec.onstop = () => {
          release();
          resolve(new Blob(chunks, { type: rec.mimeType || type || 'audio/webm' }));
        };
        if (rec.state === 'inactive') rec.onstop(new Event('stop'));
        else rec.stop();
      }),
    cancel: () => {
      rec.onstop = release;
      if (rec.state !== 'inactive') rec.stop();
      else release();
    },
  };
}
