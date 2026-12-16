/**
 * Una sesión de ejercicios: lección, juego de rol, repaso o simulacro. Lo que se falla a la
 * primera vuelve al final una vez; la nota cuenta solo los primeros intentos.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { ExerciseView, Foot, highlight, type CheckResult } from '../components/Exercises';
import { ProgressBar, Speak, Stamp, unitStyle } from '../components/ui';
import { isScored, phraseOf, retry } from '../engine/session';
import { speak, stop } from '../services/speech';
import { useStore } from '../state/store';
import type { Exercise, Partner } from '../types';

export type SessionMode = 'lesson' | 'roleplay' | 'review' | 'situations';

interface Entry {
  ex: Exercise;
  retry: boolean;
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

const XP_PER = { lesson: 10, roleplay: 10, review: 5, situations: 5 } as const;
export const PERFECT_BONUS = 20;

export function Session({ title, exercises, mode, color, lessonId, stamp, onExit, next }: Props) {
  const { finishSession } = useStore();
  const [queue, setQueue] = useState<Entry[]>(() => exercises.map((ex) => ({ ex, retry: false })));
  const [i, setI] = useState(0);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [firstRight, setFirstRight] = useState(0);
  const phraseResults = useRef<Record<string, boolean>>({});
  const [report, setReport] = useState<{ score: number; xp: number } | null>(null);
  const scoredTotal = useMemo(() => exercises.filter(isScored).length, [exercises]);

  useEffect(() => () => stop(), []);

  const entry = queue[i];
  const answered = queue.slice(0, i).filter((e) => !e.retry && isScored(e.ex)).length + (result && !entry?.retry && isScored(entry.ex) ? 1 : 0);

  function check(r: CheckResult) {
    const { ex } = entry;
    if (!isScored(ex)) return advance();
    setResult(r);
    const p = phraseOf(ex);
    if (!entry.retry) {
      if (r.correct) setFirstRight((n) => n + 1);
      else setQueue((q) => [...q, { ex: retry(ex), retry: true }]);
      if (p) phraseResults.current[p.id] = (phraseResults.current[p.id] ?? true) && r.correct;
    }
    if (r.correct && p && ex.type !== 'choose-es' && ex.type !== 'listen') void speak(p.en);
  }

  function advance() {
    stop();
    setResult(null);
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
      </header>
      <main className="session-main" key={i}>
        {isChat ? (
          <Chat queue={queue} i={i} locked={!!result} onCheck={check} />
        ) : (
          <ExerciseView ex={entry.ex} locked={!!result} onCheck={check} />
        )}
      </main>
      {result && <Feedback ex={entry.ex} r={result} onNext={advance} />}
    </div>
  );
}

// ---------- Corrección ----------

function Feedback({ ex, r, onNext }: { ex: Exercise; r: CheckResult; onNext: () => void }) {
  const solution = solutionOf(ex);
  const explain = ex.type === 'respond' ? ex.item.why : null;
  const good = r.correct ? (r.typo ? 'Casi perfecto' : ex.type === 'match' ? '¡Todas bien!' : pick(PRAISE)) : ex.type === 'match' ? `Hecho, con ${r.mistakes} fallo${r.mistakes === 1 ? '' : 's'}` : 'No es esa';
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
        {solution && (!r.correct || ex.type === 'gap' || ex.type === 'type-gap' || ex.type === 'respond') && (
          <p className="feedback-solution" lang="en">
            {!r.correct && <span className="muted small">Solución: </span>}
            {solution}
          </p>
        )}
        {explain && <p className="feedback-why">{explain}</p>}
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
    default:
      return null;
  }
}

// ---------- Juego de rol ----------

function Chat({ queue, i, locked, onCheck }: { queue: Entry[]; i: number; locked: boolean; onCheck: (r: CheckResult) => void }) {
  const current = queue[i].ex as Extract<Exercise, { type: 'turn-npc' | 'turn-me' }>;
  const partner = current.partner;
  // El hilo hasta aquí: lo que dijo el turista y lo que se contestó bien (sin las repeticiones).
  const history = queue.slice(0, i).filter((e) => !e.retry && (e.ex.type === 'turn-npc' || e.ex.type === 'turn-me'));
  const endRef = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    if (current.type === 'turn-npc') void speak(current.text, { voice: partner.voice });
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [current, partner.voice]);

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
            {queue[i].retry && <NpcBubble text={current.prompt} es="" partner={partner} />}
            <p className="ex-kicker">Tu turno · {current.hint}</p>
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
          </>
        )}
        <div ref={endRef} />
      </div>
      {!locked && (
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

function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <div className="partner">
      <span className="avatar" aria-hidden="true">
        {partner.avatar}
      </span>
      <div>
        <strong>{partner.name}</strong>
        <div className="muted small">{partner.from}</div>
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
        <Speak text={text} voice={partner.voice} />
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
  const heading = mode === 'review' ? 'Repaso hecho' : mode === 'situations' ? 'Simulacro terminado' : perfect ? 'Sin fallos' : 'Lección completada';
  return (
    <div className="complete" style={unitStyle(color)}>
      <div className="complete-body">
        {stamp ? (
          <div className="complete-stamp">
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
        {!perfect && mode !== 'review' && <p className="muted small">Lo que has fallado entra en tu repaso de hoy.</p>}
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

