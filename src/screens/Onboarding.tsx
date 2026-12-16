import { useState, type CSSProperties } from 'react';
import { packList, sectorNames, sectorUnits } from '../data';
import { levelNames, LEVELS } from '../engine/progress';
import { useStore } from '../state/store';
import type { Level, Sector } from '../types';
import { PlacementSummary, PlacementTest, type PlacementResult } from './Placement';

const LEVEL_CARDS: Record<Level, string> = {
  a2: 'Empiezo: me cuesta mantener una conversación.',
  b1: 'Me defiendo con los clientes, pero quiero sonar profesional.',
  c1: 'Soy guía o trabajo a diario en inglés y quiero pulirlo.',
};

/** Bienvenida: para qué sirve la app, en qué destino y sector trabajas, y qué nivel tienes. */
export function Onboarding({ editing = false, onDone }: { editing?: boolean; onDone?: () => void }) {
  const { progress, setProfile } = useStore();
  const [picked, setPicked] = useState<Sector[]>(progress.profile);
  const [packs, setPacks] = useState<string[]>(progress.packs.filter((id) => packList.some((p) => p.id === id)));
  const [level, setLevel] = useState<Level | null>(progress.level);
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState<PlacementResult | null>(null);
  const toggle = (s: Sector) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  const togglePack = (id: string) => setPacks((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const finish = () => {
    if (!level) return;
    setProfile(picked, packs, level, result ?? undefined);
    onDone?.();
  };

  if (testing)
    return (
      <PlacementTest
        onCancel={() => setTesting(false)}
        onDone={(r) => {
          setResult(r);
          setLevel(r.level);
          setTesting(false);
          setTimeout(() => window.scrollTo(0, document.body.scrollHeight), 0);
        }}
      />
    );

  return (
    <div className="onboarding">
      {!editing && (
        <section className="onb-hero">
          <div className="onb-logo" aria-hidden="true">
            🧭
          </div>
          <h1>TourPlay</h1>
          <p className="lead">Inglés profesional para trabajar en turismo.</p>
          <ul className="onb-points">
            <li>
              <strong>Frases técnicas</strong> de 14 sectores, del museo al congreso pasando por el golf, los cruceros o la bodega, que valen en cualquier destino. Y teléfono, escrito y quejas para todos.
            </li>
            <li>
              <strong>Situaciones reales</strong> con turistas: elige la respuesta profesional y aprende por qué las demás no valen.
            </li>
            <li>
              <strong>Tu destino</strong>: lecciones locales, juegos de rol y curiosidades del lugar donde trabajas.
            </li>
            <li>
              Del <strong>A2</strong> al <strong>C1</strong>: una prueba de nivel te dice por dónde empezar. Sin registro: el progreso se guarda en tu dispositivo.
            </li>
          </ul>
        </section>
      )}

      <section className="onb-sectors">
        <h2>{editing ? 'Tus destinos' : '¿Dónde trabajas?'}</h2>
        <p className="muted small">Cada destino añade a cada sector sus lecciones locales y sus curiosidades. Puedes elegir más de uno.</p>
        <div className="pack-list">
          {packList.map((p) => (
            <button
              key={p.id}
              type="button"
              className={packs.includes(p.id) ? 'pack-card on' : 'pack-card'}
              aria-pressed={packs.includes(p.id)}
              onClick={() => togglePack(p.id)}
              style={{ '--unit': p.color } as CSSProperties}
            >
              <span className="pack-icon" aria-hidden="true">
                {p.icon}
              </span>
              <span className="grow">
                <strong>{p.name}</strong>
                <span className="muted small">{p.area}</span>
              </span>
              <span className="pack-check" aria-hidden="true">
                {packs.includes(p.id) ? '✓' : ''}
              </span>
            </button>
          ))}
        </div>
        <p className="muted small">Se irán añadiendo más destinos.</p>
      </section>

      <section className="onb-sectors">
        <h2>{editing ? 'Tus sectores' : '¿En qué sector?'}</h2>
        <p className="muted small">Pondremos tus sectores primero. Puedes elegir varios o ninguno, y cambiarlo cuando quieras.</p>
        <div className="sector-grid">
          {sectorUnits.map((u) => (
            <button
              key={u.sector}
              type="button"
              className={picked.includes(u.sector) ? 'sector on' : 'sector'}
              aria-pressed={picked.includes(u.sector)}
              onClick={() => toggle(u.sector)}
              style={{ '--unit': u.color } as CSSProperties}
            >
              <span aria-hidden="true">{u.icon}</span>
              {sectorNames[u.sector]}
            </button>
          ))}
        </div>
      </section>
      <section className="onb-sectors">
        <h2>{editing ? 'Tu nivel' : '¿Qué nivel de inglés tienes?'}</h2>
        <p className="muted small">Decide por dónde empiezas. Todo el curso queda abierto igualmente.</p>
        {result && <PlacementSummary result={result} />}
        <div className="pack-list">
          {LEVELS.map((l) => (
            <button key={l} type="button" className={level === l ? 'pack-card on' : 'pack-card'} aria-pressed={level === l} onClick={() => setLevel(l)}>
              <span className="level-badge" aria-hidden="true">
                {levelNames[l]}
              </span>
              <span className="grow">
                <strong>{levelNames[l]}</strong>
                <span className="muted small">{LEVEL_CARDS[l]}</span>
              </span>
              <span className="pack-check" aria-hidden="true">
                {level === l ? '✓' : ''}
              </span>
            </button>
          ))}
        </div>
        <button type="button" className="btn btn-secondary btn-block" onClick={() => setTesting(true)}>
          {result ? 'Repetir la prueba' : 'No lo sé: hacer la prueba (3 minutos)'}
        </button>
      </section>
      <footer className="ex-foot">
        <button type="button" className="btn btn-ink btn-block" disabled={!packs.length || !level} onClick={finish}>
          {!packs.length ? 'Elige al menos un destino' : !level ? 'Elige tu nivel o haz la prueba' : editing ? 'Guardar' : 'Empezar'}
        </button>
      </footer>
    </div>
  );
}
