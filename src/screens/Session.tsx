/**
 * Una sesión de ejercicios: lección, juego de rol, repaso o simulacro. Lo que se falla a la
 * primera vuelve al final una vez, salvo un turno del juego de rol, que se repite enseguida para
 * no romper la conversación. La nota cuenta solo los primeros intentos. Hay cinco vidas: cada
 * fallo, también en una repetición, quita una, y sin vidas la sesión empieza otra vez desde el
 * principio sin guardar nada.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { ExerciseView, Foot, highlight, type CheckResult } from '../components/Exercises';
import { MicIcon, ProgressBar, Speak, Stamp, unitStyle } from '../components/ui';
import { isScored, phraseOf, retry } from '../engine/session';
import { heardOption } from '../engine/spoken';
import { canListen, recognitionMessage, recognize, RecognitionError } from '../services/recognition';
import { appUrl, share, stampImage, type ShareResult } from '../services/share';
import { isNative, speak, stop } from '../services/speech';
import { useWakeLock } from '../services/wakelock';
import { streak } from '../engine/dates';
import { useStore } from '../state/store';
import type { Exercise, Partner, Variety } from '../types';

export type SessionMode = 'lesson' | 'roleplay' | 'review' | 'situations' | 'dictation';

interface Entry {
  ex: Exercise;
  retry: boolean;
  /** Se falló a la primera y lo sigue su repetición (los turnos del juego de rol). */
  failed?: boolean;
}

interface Props {
  title: string;
  exercises: Exercise[];
  mode: SessionMode;
  color: string;
  lessonId?: string;
  stamp?: { label: string; icon: string };
  onExit: () => void;
  next?: { label: string; go: () => void };
}

const XP_PER = { lesson: 10, roleplay: 10, review: 5, situations: 5, dictation: 5 } as const;
export const PERFECT_BONUS = 20;
export const LIVES = 5;

/** Cada intento es una sesión nueva: empezar de nuevo la monta otra vez, con todo a cero. */
export function Session(props: Props) {
  const [attempt, setAttempt] = useState(0);
  return <Run key={attempt} {...props} onRestart={() => setAttempt((n) => n + 1)} />;
}

function Run({ title, exercises, mode, color, lessonId, stamp, onExit, next, onRestart }: Props & { onRestart: () => void }) {
  const { finishSession, progress } = useStore();
  const [queue, setQueue] = useState<Entry[]>(() => exercises.map((ex) => ({ ex, retry: false })));
  const [i, setI] = useState(0);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [firstRight, setFirstRight] = useState(0);
  const phraseResults = useRef<Record<string, boolean>>({});
  const [report, setReport] = useState<{ score: number; xp: number } | null>(null);
  const [lives, setLives] = useState(LIVES);
  const [out, setOut] = useState(false);
  const scoredTotal = useMemo(() => exercises.filter(isScored).length, [exercises]);

  useEffect(() => () => stop(), []);
  // Pantalla encendida mientras dura la sesión (se escucha y se habla sin tocarla).
  useWakeLock(!report && !out);

  const entry = queue[i];
  const answered = queue.slice(0, i).filter((e) => !e.retry && isScored(e.ex)).length + (result && !entry?.retry && isScored(entry.ex) ? 1 : 0);

  function check(r: CheckResult) {
    const { ex } = entry;
    if (!isScored(ex)) return advance();
    setResult(r);
    if (!r.correct) setLives((n) => n - 1);
    const p = phraseOf(ex);
    if (!entry.retry) {
      if (r.correct) setFirstRight((n) => n + 1);
      else if (ex.type === 'turn-me') setQueue((q) => [...q.slice(0, i), { ...q[i], failed: true }, { ex: retry(ex), retry: true }, ...q.slice(i + 1)]);
      else setQueue((q) => [...q, { ex: retry(ex, Math.random, r.missed), retry: true }]);
      if (p) phraseResults.current[p.id] = (phraseResults.current[p.id] ?? true) && r.correct;
    }
    if (r.correct && p && ex.type !== 'choose-es' && ex.type !== 'listen') void speak(p.en);
  }

  function advance() {
    stop();
    setResult(null);
    if (lives <= 0) {
      setOut(true);
      window.scrollTo(0, 0);
      return;
    }
    if (i + 1 < queue.length) {
      setI(i + 1);
      window.scrollTo(0, 0);
      return;
    }
    const score = scoredTotal ? Math.round((firstRight / scoredTotal) * 100) : 100;
    const xp = firstRight * XP_PER[mode] + (score === 100 && (mode === 'lesson' || mode === 'roleplay') ? PERFECT_BONUS : 0);
    finishSession({ lessonId, xp, score, phrases: phraseResults.current });
    setReport({ score, xp });
  }

  function exit() {
    if (i > 0 && !report && !window.confirm('¿Salir de la sesión? Lo que llevas de esta no se guardará.')) return;
    onExit();
  }

  if (report) return <Complete {...report} title={title} color={color} stamp={stamp} mode={mode} onExit={onExit} next={next} />;
  if (out) return <OutOfLives title={title} color={color} onRestart={onRestart} onExit={onExit} />;
  if (!entry) return null;

  const isChat = entry.ex.type === 'turn-npc' || entry.ex.type === 'turn-me';
  return (
    <div className={result ? 'session has-feedback' : 'session'} style={unitStyle(color)}>
      <header className="session-top">
        <button type="button" className="icon-btn" onClick={exit} aria-label="Salir">
          ✕
        </button>
        <ProgressBar value={scoredTotal ? answered / scoredTotal : i / queue.length} color={color} />
        {entry.retry && <span className="retry-tag">Otra vez</span>}
        <Lives left={lives} />
      </header>
      <main className="session-main" key={i}>
        {isChat ? (
          <Chat queue={queue} i={i} locked={!!result} onCheck={check} />
        ) : (
          <ExerciseView ex={entry.ex} locked={!!result} onCheck={check} />
        )}
      </main>
      {result && <Feedback ex={entry.ex} r={result} again={!entry.retry && lives > 0} lives={lives} onNext={advance} variety={progress.settings.variety} />}
    </div>
  );
}

// ---------- Vidas ----------

function Lives({ left }: { left: number }) {
  return (
    <span className={left <= 1 ? 'lives last' : 'lives'} role="img" aria-label={left === 1 ? 'Te queda 1 vida' : `Te quedan ${left} vidas`}>
      <span aria-hidden="true">♥</span> {left}
    </span>
  );
}

function OutOfLives({ title, color, onRestart, onExit }: { title: string; color: string; onRestart: () => void; onExit: () => void }) {
  return (
    <div className="complete out-of-lives" style={unitStyle(color)}>
      <div className="complete-body">
        <div className="complete-emoji" aria-hidden="true">
          💔
        </div>
        <h1>Sin vidas</h1>
        <p className="muted">{title}</p>
        <p>Has fallado {LIVES} veces. Toca empezar esta sesión desde el principio.</p>
        <p className="muted small">De este intento no se guarda nada.</p>
      </div>
      <Foot>
        <button type="button" className="btn btn-ink btn-block" onClick={onRestart} autoFocus>
          Empezar de nuevo
        </button>
        <button type="button" className="btn btn-secondary btn-block" onClick={onExit}>
          Salir
        </button>
      </Foot>
    </div>
  );
}

// ---------- Corrección ----------

/** `again`: lo fallado volverá (no se repite lo que ya era una repetición). `lives`: las que quedan. */
function Feedback({ ex, r, again, lives, onNext, variety }: { ex: Exercise; r: CheckResult; again: boolean; lives: number; onNext: () => void; variety: Variety }) {
  const solution = solutionOf(ex);
  const explain = ex.type === 'respond' ? ex.item.why : ex.type === 'formalize' ? ex.phrase.note : null;
  const alwaysShow = ex.type === 'gap' || ex.type === 'type-gap' || ex.type === 'respond' || ex.type === 'dictation' || ex.type === 'formalize';
  const good = r.correct
    ? r.typo
      ? 'Casi perfecto'
      : ex.type === 'match'
        ? r.mistakes
          ? 'Bien, con un fallo'
          : '¡Todas bien!'
        : pick(PRAISE)
    : ex.type === 'match'
      ? `Hecho, con ${r.mistakes} fallos`
      : ex.type === 'order'
        ? 'No es ese orden'
        : ex.type === 'dictation'
          ? 'No es ese número'
          : 'No es esa';
  return (
    <div className={`feedback ${r.correct ? 'ok' : 'bad'}`} role="status">
      <div className="feedback-inner">
        <p className="feedback-title">
          <span aria-hidden="true">{r.correct ? '✓ ' : '✗ '}</span>
          {good}
        </p>
        {r.typo && (
          <p>
            Se escribe <strong lang="en">{r.typo}</strong>. En un cartel o un correo, cuenta.
          </p>
        )}
        {r.american && variety === 'gb' && (
          <p>
            Vale, pero es ortografía americana. En británico: <strong lang="en">{r.american.join(', ')}</strong>.
          </p>
        )}
        {r.heard && (
          <p className="small">
            Has dicho: «<span lang="en">{r.heard}</span>»
          </p>
        )}
        {r.typed && !r.correct && <p className="small">Has escrito «{r.typed}».</p>}
        {ex.type === 'match' && !r.correct && again && <p className="small">Al final repetirás las que se te han cruzado.</p>}
        {ex.type === 'turn-me' && !r.correct && again && <p className="small">Ahora contéstale bien para seguir la conversación.</p>}
        {solution && (!r.correct || alwaysShow) && (
          <p className="feedback-solution" lang="en">
            {!r.correct && <span className="muted small">Solución: </span>}
            {solution}
          </p>
        )}
        {explain && <p className="feedback-why">{explain}</p>}
        {!r.correct && <p className="feedback-lives small">{lives === 0 ? 'Era tu última vida.' : lives === 1 ? 'Te queda 1 vida.' : `Te quedan ${lives} vidas.`}</p>}
        <button type="button" className={`btn btn-block ${r.correct ? 'btn-ok' : 'btn-bad'}`} onClick={onNext} autoFocus>
          Continuar
        </button>
      </div>
    </div>
  );
}

const PRAISE = ['¡Bien!', '¡Correcto!', '¡Eso es!', '¡Perfecto!', '¡Muy bien!'];
const pick = (a: string[]) => a[Math.floor(Math.random() * a.length)];

function solutionOf(ex: Exercise): React.ReactNode {
  switch (ex.type) {
    case 'choose-es':
      return ex.phrase.es;
    case 'choose-en':
    case 'listen':
    case 'build':
      return ex.phrase.en;
    case 'gap':
    case 'type-gap':
      return highlight(ex.phrase.en, ex.phrase.key);
    case 'respond':
      return ex.item.answer;
    case 'turn-me':
      return ex.answer;
    case 'type-full':
    case 'formalize':
      return ex.phrase.en;
    case 'dictation':
      return (
        <>
          <strong>{ex.item.shown}</strong> · <span className="muted">{ex.item.say}</span>
        </>
      );
    case 'order':
      return (
        <ol className="order-solution">
          {ex.lines.map((l, k) => (
            <li key={k}>
              <strong>{l.who === 'npc' ? ex.partner.name : 'Tú'}:</strong> {l.text}
            </li>
          ))}
        </ol>
      );
    default:
      return null;
  }
}

// ---------- Juego de rol ----------

function Chat({ queue, i, locked, onCheck }: { queue: Entry[]; i: number; locked: boolean; onCheck: (r: CheckResult) => void }) {
  const current = queue[i].ex as Extract<Exercise, { type: 'turn-npc' | 'turn-me' }>;
  const partner = current.partner;
  // El hilo hasta aquí: lo que dijo el turista y tus respuestas (un turno fallado, ya en su repetición).
  const history = queue.slice(0, i).filter((e) => e.ex.type === 'turn-npc' || (e.ex.type === 'turn-me' && !e.failed));
  const endRef = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const { progress } = useStore();
  // Decir la respuesta en vez de tocarla, si se quiere y se puede; «Prefiero tocar» lo quita en este turno.
  const [tap, setTap] = useState(false);
  const spoken = current.type === 'turn-me' && progress.settings.speakTurns && canListen() && !tap;

  useEffect(() => {
    if (current.type === 'turn-npc') void speak(current.text, { voice: partner.voice, accent: partner.accent });
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [current, partner.voice, partner.accent]);

  return (
    <>
      <div className="ex-body chat">
        <PartnerCard partner={partner} />
        {history.map((e, k) =>
          e.ex.type === 'turn-npc' ? (
            <NpcBubble key={k} text={e.ex.text} es={e.ex.es} partner={partner} />
          ) : e.ex.type === 'turn-me' ? (
            <div key={k} className="bubble me" lang="en">
              {e.ex.answer}
            </div>
          ) : null,
        )}
        {current.type === 'turn-npc' ? (
          <NpcBubble text={current.text} es={current.es} partner={partner} fresh />
        ) : (
          <>
            <p className="ex-kicker">Tu turno · {current.hint}</p>
            {spoken && !locked ? (
              <SpokenTurn
                options={current.options}
                onHeard={(option, heard) => {
                  setPicked(option);
                  onCheck({ correct: option === current.answer, heard });
                }}
                onTap={() => setTap(true)}
              />
            ) : (
            <div className="options" role="radiogroup">
              {current.options.map((o) => {
                const state = locked ? (o === current.answer ? 'right' : o === picked ? 'wrong' : 'dim') : o === picked ? 'picked' : '';
                return (
                  <button key={o} type="button" role="radio" aria-checked={o === picked} className={`option ${state}`} disabled={locked} onClick={() => setPicked(o)} lang="en">
                    {o}
                  </button>
                );
              })}
            </div>
            )}
          </>
        )}
        <div ref={endRef} />
      </div>
      {!locked && !spoken && (
        <Foot>
          {current.type === 'turn-npc' ? (
            <button type="button" className="btn btn-ink btn-block" onClick={() => onCheck({ correct: true })} autoFocus>
              Continuar
            </button>
          ) : (
            <button type="button" className="btn btn-ink btn-block" disabled={!picked} onClick={() => picked && onCheck({ correct: picked === current.answer })}>
              Responder
            </button>
          )}
        </Foot>
      )}
    </>
  );
}

/**
 * Tu turno, en voz alta: se ven las respuestas posibles y se dice la que se elige. Lo que se oye
 * se compara con todas; si no se parece a ninguna, se pide repetir sin contar fallo.
 */
function SpokenTurn({ options, onHeard, onTap }: { options: string[]; onHeard: (option: string, heard: string) => void; onTap: () => void }) {
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [misses, setMisses] = useState(0);
  const rec = useRef<{ abort: () => void } | null>(null);
  useEffect(() => () => rec.current?.abort(), []);

  const listen = () => {
    if (listening) return rec.current?.abort();
    setListening(true);
    setMessage(null);
    const r = recognize();
    rec.current = r;
    r.result.then(
      (alts) => {
        setListening(false);
        const hit = heardOption(alts, options);
        if (hit) return onHeard(hit.option, alts[0]);
        setMisses((n) => n + 1);
        setMessage(`No lo he entendido bien. He oído «${alts[0]}». Dilo otra vez, despacio y claro.`);
      },
      (err: unknown) => {
        setListening(false);
        const code = err instanceof RecognitionError ? err.code : '';
        if (code !== 'aborted') setMessage(recognitionMessage(code));
      },
    );
  };

  return (
    <div className="spoken-turn">
      <p className="muted small">Elige qué contestar y dilo en voz alta:</p>
      <ul className="spoken-options" lang="en">
        {options.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
      <div className="mic-row">
        <button type="button" className={listening ? 'mic-btn on' : 'mic-btn'} onClick={listen} aria-label={listening ? 'Dejar de escuchar' : 'Hablar'}>
          <MicIcon />
        </button>
      </div>
      <p className="mic-status" aria-live="polite">
        {listening ? 'Te escucho…' : (message ?? 'Toca el micrófono y habla.')}
      </p>
      <button type="button" className={misses >= 2 ? 'btn btn-secondary btn-block' : 'link small center-block'} onClick={onTap}>
        Prefiero tocar la respuesta
      </button>
    </div>
  );
}

function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <div className="partner">
      <span className="avatar" aria-hidden="true">
        {partner.avatar}
      </span>
      <div>
        <strong>{partner.name}</strong>
        <div className="muted small">
          {partner.from}
          {!isNative(partner.accent) && ' · el inglés no es su lengua materna'}
        </div>
      </div>
    </div>
  );
}

function NpcBubble({ text, es, partner, fresh = false }: { text: string; es: string; partner: Partner; fresh?: boolean }) {
  const [showEs, setShowEs] = useState(false);
  return (
    <div className={fresh ? 'npc-wrap fresh' : 'npc-wrap'}>
      <div className="bubble npc" lang="en">
        <span>{text}</span>
        <Speak text={text} voice={partner.voice} accent={partner.accent} />
      </div>
      {es && (
        <button type="button" className="link small" onClick={() => setShowEs((s) => !s)}>
          {showEs ? es : 'Ver traducción'}
        </button>
      )}
    </div>
  );
}

// ---------- Final ----------

function Complete({
  score,
  xp,
  title,
  color,
  stamp,
  mode,
  onExit,
  next,
}: {
  score: number;
  xp: number;
  title: string;
  color: string;
  stamp?: { label: string; icon: string };
  mode: SessionMode;
  onExit: () => void;
  next?: { label: string; go: () => void };
}) {
  const perfect = score === 100;
  const { progress } = useStore();
  const stampRef = useRef<HTMLDivElement>(null);
  const [shared, setShared] = useState<ShareResult | null>(null);
  const days = streak(progress.days);
  const shareStamp = async () => {
    if (!stamp) return;
    const svg = stampRef.current?.querySelector('svg');
    const css = getComputedStyle(document.documentElement);
    const line = days > 1 ? `🔥 ${days} días de racha · TourPlay` : 'TourPlay · inglés para turismo';
    const image = svg ? await stampImage(svg, `Sello: ${stamp.label}`, line, { paper: css.getPropertyValue('--paper').trim() || '#f5efe3', ink: css.getPropertyValue('--ink').trim() || '#1d2b36', muted: css.getPropertyValue('--muted').trim() || '#5f6870' }) : null;
    const streakText = days > 1 ? ` Llevo ${days} días seguidos.` : '';
    setShared(await share({ title: 'TourPlay', text: `He sellado «${stamp.label}» en TourPlay, inglés profesional para turismo.${streakText}`, image }));
  };
  const heading = { review: 'Repaso hecho', situations: 'Simulacro terminado', dictation: 'Dictado terminado', lesson: perfect ? 'Sin fallos' : 'Lección completada', roleplay: perfect ? 'Sin fallos' : 'Lección completada' }[mode];
  return (
    <div className="complete" style={unitStyle(color)}>
      <div className="complete-body">
        {stamp ? (
          <div className="complete-stamp" ref={stampRef}>
            <Stamp label={stamp.label} icon={stamp.icon} color={color} done size={140} rotate={-12} />
          </div>
        ) : (
          <div className="complete-emoji" aria-hidden="true">
            {perfect ? '🏅' : '✅'}
          </div>
        )}
        <h1>{heading}</h1>
        <p className="muted">{title}</p>
        <div className="complete-stats">
          <div>
            <strong>{score}%</strong>
            <span>aciertos a la primera</span>
          </div>
          <div>
            <strong>+{xp}</strong>
            <span>XP</span>
          </div>
        </div>
        {!perfect && (mode === 'lesson' || mode === 'roleplay' || mode === 'situations') && <p className="muted small">Lo que has fallado entra en tu repaso de hoy.</p>}
        {stamp && (
          <div className="share-row">
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => void shareStamp()}>
              Compartir el sello
            </button>
            <p className="muted small" aria-live="polite">
              {shared === 'copied' ? `Copiado. Pégalo donde quieras: ${appUrl()}` : shared === 'failed' ? 'No se ha podido compartir en este dispositivo.' : ''}
            </p>
          </div>
        )}
      </div>
      <Foot>
        {next && (
          <button type="button" className="btn btn-ink btn-block" onClick={next.go} autoFocus>
            {next.label}
          </button>
        )}
        <button type="button" className={next ? 'btn btn-secondary btn-block' : 'btn btn-ink btn-block'} onClick={onExit}>
          Volver
        </button>
      </Foot>
    </div>
  );
}

