import { useMemo, useState } from 'react';
import { Speak, TopBar, unitStyle } from '../components/ui';
import { Recorder } from '../components/Voice';
import { curiositiesOf, packMeta, sectorColor } from '../data';
import { shuffle } from '../engine/random';
import { curiositiesRead } from '../engine/progress';
import { speak, stop } from '../services/speech';
import { goBack, navigate, Redirect } from '../state/router';
import { CURIOSITY_XP, useStore } from '../state/store';


export function Curiosities() {
  const { progress } = useStore();
  const read = curiositiesRead(progress);
  const curiosities = curiositiesOf(progress.packs);
  const names = progress.packs.map((id) => packMeta(id)?.name).filter(Boolean).join(' y ');
  return (
    <div className="page">
      <TopBar title="Cuéntalo como un guía" />
      <p className="muted pad-x">
        Historias y datos curiosos de {names}, escritos como los contaría un guía. Escúchalos, grábate contándolos y contesta la pregunta: {read}/{curiosities.length} leídas.
      </p>
      <button type="button" className="due-card" onClick={() => navigate('/pronunciacion')}>
        <span aria-hidden="true">🗣️</span>
        <span className="grow">
          <strong>Cómo se dicen los nombres</strong>
          <span className="muted small"> · para que un cliente te entienda</span>
        </span>
        <span aria-hidden="true">›</span>
      </button>
      <div className="curio-list">
        {curiosities.map((c) => (
          <button key={c.id} type="button" className="curio-card" style={unitStyle(sectorColor(c.sector))} onClick={() => navigate(`/curiosidades/${c.id}`)}>
            <span className="curio-place">{c.place}</span>
            <span className="curio-title">{c.title}</span>
            <span className="curio-state">{progress.curiosities[c.id] ? '✓ Leída' : `+${CURIOSITY_XP} XP`}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CuriosityReader({ id }: { id: string }) {
  const { progress, readCuriosity } = useStore();
  const curiosities = curiositiesOf(progress.packs);
  const c = curiosities.find((x) => x.id === id);
  const [showEs, setShowEs] = useState(false);
  const [tries, setTries] = useState<string[]>([]);
  const [gained, setGained] = useState(0);
  const options = useMemo(() => (c ? shuffle([c.question.answer, ...c.question.wrong]) : []), [c]);
  if (!c) return <Redirect to="/curiosidades" />;
  const answered = tries.includes(c.question.answer);
  const index = curiosities.indexOf(c);
  const next = curiosities[index + 1];

  return (
    <div className="page reader" style={unitStyle(sectorColor(c.sector))}>
      <TopBar
        left={
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              stop();
              goBack('/curiosidades');
            }}
            aria-label="Volver"
          >
            ‹
          </button>
        }
        title={c.place}
      />
      <article className="reader-body">
        <h1>{c.title}</h1>
        <div className="reader-audio">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => void speak(c.en)}>
            ▶ Escuchar
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => void speak(c.en, { slow: true })}>
            🐢 Despacio
          </button>
        </div>
        <p className="reader-en" lang="en">
          {c.en}
        </p>
        <button type="button" className="link" onClick={() => setShowEs((s) => !s)}>
          {showEs ? 'Ocultar traducción' : 'Ver traducción'}
        </button>
        {showEs && <p className="reader-es">{c.es}</p>}

        <h2 className="section-title">Vocabulario</h2>
        <ul className="words">
          {c.words.map((w) => (
            <li key={w.en}>
              <span lang="en">
                <strong>{w.en}</strong>
              </span>
              <Speak text={w.en.replace(/\(.*?\)/g, '')} />
              <span className="muted"> {w.es}</span>
            </li>
          ))}
        </ul>

        <h2 className="section-title">Cuéntalo tú</h2>
        <Recorder text={c.en} />

        <h2 className="section-title">¿Lo has entendido?</h2>
        <p className="prompt-en" lang="en">
          {c.question.q}
        </p>
        <div className="options">
          {options.map((o) => {
            const state = o === c.question.answer && answered ? 'right' : tries.includes(o) ? 'wrong' : answered ? 'dim' : '';
            return (
              <button
                key={o}
                type="button"
                className={`option ${state}`}
                disabled={answered || tries.includes(o)}
                lang="en"
                onClick={() => {
                  setTries([...tries, o]);
                  if (o === c.question.answer) setGained(readCuriosity(c.id, tries.length === 0));
                }}
              >
                {o}
              </button>
            );
          })}
        </div>
        {tries.length > 0 && !answered && <p className="muted small">No es esa. Vuelve a leer el texto y prueba otra vez.</p>}
        {answered && (
          <p className="feedback-inline">
            ✓ ¡Bien! {gained ? `+${gained} XP` : tries.length > 1 ? 'La próxima, a la primera.' : 'Ya la tenías leída.'}
          </p>
        )}

        <details className="sources">
          <summary>Fuentes de los datos</summary>
          <ul>
            {c.facts.map((f) => (
              <li key={f.claim}>
                {f.claim}{' '}
                {f.source ? (
                  <a href={f.source.url} target="_blank" rel="noreferrer">
                    {f.source.title}
                  </a>
                ) : (
                  <span className="muted">(pendiente de fuente: compruébalo antes de contarlo como dato exacto)</span>
                )}
              </li>
            ))}
          </ul>
        </details>
      </article>
      {next && (
        <div className="pad-x">
          <button type="button" className="btn btn-secondary btn-block" onClick={() => navigate(`/curiosidades/${next.id}`, { replace: true })}>
            Siguiente: {next.title}
          </button>
        </div>
      )}
    </div>
  );
}
