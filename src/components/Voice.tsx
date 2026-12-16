/**
 * Piezas con micrófono: la grabadora para contar una curiosidad como un guía y el botón para
 * comprobar si un oído inglés entiende una palabra.
 */
import { useEffect, useRef, useState } from 'react';
import { saidWord } from '../engine/spoken';
import { canListen, recognitionMessage, recognize, RecognitionError } from '../services/recognition';
import { recorderMessage, recorderSupported, startRecording, type Recording } from '../services/recorder';
import { speak, stop } from '../services/speech';
import { MicIcon } from './ui';

/** Ritmo de un guía: unas 140 palabras por minuto, con pausas. */
const WORDS_PER_SECOND = 140 / 60;
const MAX_SECONDS = 180;

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * Grabarse contando un texto y volver a escucharse, con el original al lado. La grabación no se
 * guarda: se borra al salir de la pantalla.
 */
export function Recorder({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'recording' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const rec = useRef<Recording | null>(null);
  const started = useRef(0);
  const target = Math.round(text.split(/\s+/).length / WORDS_PER_SECOND);

  useEffect(() => {
    if (state !== 'recording') return;
    const t = setInterval(() => {
      const s = (Date.now() - started.current) / 1000;
      setSeconds(s);
      if (s >= MAX_SECONDS) void finish();
    }, 250);
    return () => clearInterval(t);
  }, [state]);

  // Al salir: se para la grabación y se libera el audio.
  const urlRef = useRef<string | null>(null);
  urlRef.current = url;
  useEffect(
    () => () => {
      rec.current?.cancel();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  if (!recorderSupported()) return null;

  async function begin() {
    setError(null);
    stop();
    try {
      rec.current = await startRecording();
      started.current = Date.now();
      setSeconds(0);
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      setUrl(null);
      setState('recording');
    } catch (e) {
      setError(recorderMessage(e));
    }
  }

  async function finish() {
    const r = rec.current;
    if (!r) return;
    rec.current = null;
    const blob = await r.stop();
    setUrl(URL.createObjectURL(blob));
    setState('done');
  }

  const pace = seconds < target * 0.75 ? 'Vas muy deprisa: un guía hace pausas para que el grupo le siga.' : seconds > target * 1.6 ? 'Has ido despacio. Está bien al principio; luego prueba a contarlo con más soltura.' : 'Buen ritmo de guía.';

  return (
    <div className="recorder">
      <p className="muted small">
        Léelo o, mejor, cuéntalo con tus palabras, como si tuvieras delante al grupo. Un guía lo contaría en unos {clock(target)}.
      </p>
      <div className="mic-row">
        <button
          type="button"
          className={state === 'recording' ? 'mic-btn on' : 'mic-btn'}
          onClick={() => void (state === 'recording' ? finish() : begin())}
          aria-label={state === 'recording' ? 'Parar la grabación' : 'Grabarme'}
        >
          {state === 'recording' ? <span className="rec-stop" aria-hidden="true" /> : <MicIcon />}
        </button>
        {state !== 'idle' && (
          <span className="rec-time" aria-live="off">
            {state === 'recording' ? `● ${clock(seconds)}` : clock(seconds)}
          </span>
        )}
      </div>
      {error && <p className="mic-status">{error}</p>}
      {state === 'idle' && !error && <p className="mic-status">Toca el micrófono para grabarte.</p>}
      {state === 'recording' && <p className="mic-status">Grabando… toca otra vez para parar.</p>}
      {state === 'done' && url && (
        <>
          <p className="mic-status">{pace}</p>
          <audio className="rec-audio" src={url} controls />
          <div className="setting-row wrap no-line">
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => void speak(text)}>
              ▶ Escuchar el original
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => void begin()}>
              Volver a grabar
            </button>
          </div>
        </>
      )}
      <p className="muted small">La grabación no sale de tu dispositivo y se borra al salir.</p>
    </div>
  );
}

/**
 * Di una palabra y mira si el reconocimiento de voz inglés la entiende: si te entiende a ti, te
 * entenderá un cliente.
 */
export function SayIt({ forms, label }: { forms: string[]; label: string }) {
  const [state, setState] = useState<'idle' | 'listening' | 'ok' | 'miss' | 'error'>('idle');
  const [heard, setHeard] = useState('');
  const rec = useRef<{ abort: () => void } | null>(null);
  useEffect(() => () => rec.current?.abort(), []);
  if (!canListen()) return null;

  const listen = () => {
    if (state === 'listening') return rec.current?.abort();
    setState('listening');
    const r = recognize();
    rec.current = r;
    r.result.then(
      (alts) => {
        setHeard(alts[0] ?? '');
        setState(saidWord(alts, forms) ? 'ok' : 'miss');
      },
      (err: unknown) => {
        const code = err instanceof RecognitionError ? err.code : '';
        if (code === 'aborted') return setState('idle');
        setHeard(recognitionMessage(code));
        setState('error');
      },
    );
  };

  return (
    <span className="say-it">
      <button type="button" className={state === 'listening' ? 'speak-btn mic on' : 'speak-btn mic'} onClick={listen} aria-label={`Decir «${label}»`} title="Pruébalo tú">
        <MicIcon />
      </button>
      <span className={`say-result ${state}`} aria-live="polite">
        {state === 'listening' && 'Te escucho…'}
        {state === 'ok' && '✓ Te ha entendido'}
        {state === 'miss' && <>Ha entendido «<span lang="en">{heard}</span>»</>}
        {state === 'error' && heard}
      </span>
    </span>
  );
}
