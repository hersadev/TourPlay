import { useMemo, useState } from 'react';
import { Foot } from '../components/Exercises';
import { ProgressBar } from '../components/ui';
import { placement } from '../data/placement';
import { dayKey } from '../engine/dates';
import { BANDS, placementLevel, stopsAfter, type Band } from '../engine/placement';
import { levelNames } from '../engine/progress';
import { shuffle } from '../engine/random';
import { goBack } from '../state/router';
import { useStore } from '../state/store';
import type { Level, Progress } from '../types';

export type PlacementResult = NonNullable<Progress['placement']>;

/** Qué significa cada resultado, para enseñarlo al terminar. */
export const LEVEL_ADVICE: Record<Level, string> = {
  a2: 'Empieza por «Primeros pasos»: saludar, números, precios y las frases que te salvan. Después, los sectores.',
  b1: 'El curso está pensado para ti: los sectores, las habilidades y los juegos de rol. Cuando quieras más, tienes el itinerario C1.',
  c1: 'Empieza por «Guía oficial»: matices, manejo del grupo y preguntas difíciles. Los sectores te servirán de repaso técnico.',
};

/**
 * La prueba: preguntas de A2 a C1, sin corregir una a una (para que sea rápida). Si un nivel
 * sale muy mal, se para ahí.
 */
export function PlacementTest({ onDone, onCancel }: { onDone: (r: PlacementResult) => void; onCancel: () => void }) {
  const questions = useMemo(() => placement.map((q) => ({ ...q, options: shuffle([q.answer, ...q.wrong]) })), []);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState<Record<Band, number>>({ a2: 0, b1: 0, b2: 0, c1: 0 });
  const q = questions[i];

  const next = () => {
    if (!picked) return;
    const r = { ...right, [q.level]: right[q.level] + (picked === q.answer ? 1 : 0) };
    setRight(r);
    setPicked(null);
    const lastOfBand = questions[i + 1]?.level !== q.level;
    if (i + 1 >= questions.length || (lastOfBand && stopsAfter(r[q.level]))) {
      const total = BANDS.reduce((n, b) => n + r[b], 0);
      onDone({ level: placementLevel(r), right: total, total: i + 1, at: dayKey() });
      return;
    }
    setI(i + 1);
  };

  return (
    <div className="session">
      <header className="session-top">
        <button type="button" className="icon-btn" onClick={onCancel} aria-label="Salir de la prueba">
          ✕
        </button>
        <ProgressBar value={i / questions.length} />
      </header>
      <main className="session-main">
        <div className="ex-body">
          <p className="ex-kicker">
            Prueba de nivel · {i + 1} de {questions.length}
          </p>
          {q.context && <p className="context">{q.context}</p>}
          <p className="prompt-en" lang="en">
            {q.q.split('___').map((part, k) => (
              <span key={k}>
                {k > 0 && <span className="blank">_____</span>}
                {part}
              </span>
            ))}
          </p>
          <div className="options" role="radiogroup">
            {q.options.map((o) => (
              <button key={o} type="button" role="radio" aria-checked={o === picked} className={`option ${o === picked ? 'picked' : ''}`} onClick={() => setPicked(o)} lang="en">
                {o}
              </button>
            ))}
          </div>
          <p className="muted small">Si no lo sabes, elige la que te suene mejor: la prueba se adapta y no cuenta para tu progreso.</p>
        </div>
      </main>
      <Foot>
        <button type="button" className="btn btn-ink btn-block" disabled={!picked} onClick={next}>
          Siguiente
        </button>
      </Foot>
    </div>
  );
}

/** El resultado, con lo que se recomienda hacer. */
export function PlacementSummary({ result }: { result: PlacementResult }) {
  return (
    <div className="placement-result">
      <p className="hero-kicker">Tu nivel</p>
      <h2>{levelNames[result.level]}</h2>
      <p className="muted small">
        {result.right} aciertos de {result.total}
      </p>
      <p>{LEVEL_ADVICE[result.level]}</p>
    </div>
  );
}

/** La prueba desde el perfil o la ruta (#/nivel): al terminar, guarda el nivel. */
export function PlacementRoute() {
  const { progress, setLevel } = useStore();
  const [result, setResult] = useState<PlacementResult | null>(null);
  if (!result) return <PlacementTest onDone={setResult} onCancel={() => goBack('/perfil')} />;
  return (
    <div className="page pad">
      <PlacementSummary result={result} />
      {progress.level && progress.level !== result.level && <p className="muted small">Ahora tenías {levelNames[progress.level]}.</p>}
      <Foot>
        <button
          type="button"
          className="btn btn-ink btn-block"
          onClick={() => {
            setLevel(result.level, result);
            goBack('/');
          }}
        >
          Guardar mi nivel
        </button>
        <button type="button" className="btn btn-secondary btn-block" onClick={() => goBack('/')}>
          No cambiarlo
        </button>
      </Foot>
    </div>
  );
}
