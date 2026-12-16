import { useState } from 'react';
import { sectorNames, units } from '../data';
import { useStore } from '../state/store';
import type { Sector } from '../types';

/** Bienvenida: para qué sirve la app y en qué sector trabajas (o quieres trabajar). */
export function Onboarding({ editing = false, onDone }: { editing?: boolean; onDone?: () => void }) {
  const { progress, setProfile } = useStore();
  const [picked, setPicked] = useState<Sector[]>(progress.profile);
  const toggle = (s: Sector) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  const finish = (list: Sector[]) => {
    setProfile(list);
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
          <p className="lead">Inglés profesional para trabajar en turismo en la Región de Murcia.</p>
          <ul className="onb-points">
            <li>
              <strong>Frases técnicas</strong> de oficina de turismo, museos, golf, cruceros, playa, hostelería y hotel.
            </li>
            <li>
              <strong>Situaciones reales</strong> con turistas británicos e irlandeses: elige la respuesta profesional y aprende por qué las demás no valen.
            </li>
            <li>
              <strong>Ejemplos de aquí</strong>: el Teatro Romano, La Manga, Caravaca, el zarangollo o el asiático.
            </li>
            <li>
              Nivel <strong>B1–B2</strong>. Sin registro: el progreso se guarda en tu dispositivo.
            </li>
          </ul>
        </section>
      )}
      <section className="onb-sectors">
        <h2>{editing ? 'Tus sectores' : '¿En qué trabajas o quieres trabajar?'}</h2>
        <p className="muted small">Pondremos tus destinos primero. Puedes elegir varios o ninguno, y cambiarlo cuando quieras.</p>
        <div className="sector-grid">
          {units.map((u) => (
            <button
              key={u.sector}
              type="button"
              className={picked.includes(u.sector) ? 'sector on' : 'sector'}
              aria-pressed={picked.includes(u.sector)}
              onClick={() => toggle(u.sector)}
              style={{ '--unit': u.color } as React.CSSProperties}
            >
              <span aria-hidden="true">{u.icon}</span>
              {sectorNames[u.sector]}
            </button>
          ))}
        </div>
      </section>
      <footer className="ex-foot">
        <button type="button" className="btn btn-ink btn-block" onClick={() => finish(picked)}>
          {editing ? 'Guardar' : picked.length ? 'Empezar' : 'Empezar con la ruta completa'}
        </button>
      </footer>
    </div>
  );
}
