import { useState, type CSSProperties } from 'react';
import { packList, sectorNames, sectorUnits } from '../data';
import { useStore } from '../state/store';
import type { Sector } from '../types';

/** Bienvenida: para qué sirve la app, en qué sector trabajas y en qué destino. */
export function Onboarding({ editing = false, onDone }: { editing?: boolean; onDone?: () => void }) {
  const { progress, setProfile } = useStore();
  const [picked, setPicked] = useState<Sector[]>(progress.profile);
  const [packs, setPacks] = useState<string[]>(progress.packs.filter((id) => packList.some((p) => p.id === id)));
  const toggle = (s: Sector) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  const togglePack = (id: string) => setPacks((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const finish = () => {
    setProfile(picked, packs);
    onDone?.();
  };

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
              Nivel <strong>B1–B2</strong>. Sin registro: el progreso se guarda en tu dispositivo.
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
      <footer className="ex-foot">
        <button type="button" className="btn btn-ink btn-block" disabled={!packs.length} onClick={finish}>
          {!packs.length ? 'Elige al menos un destino' : editing ? 'Guardar' : 'Empezar'}
        </button>
      </footer>
    </div>
  );
}
