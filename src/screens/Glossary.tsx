import { useMemo, useState } from 'react';
import { Speak, TopBar } from '../components/ui';
import { glossary } from '../data';
import { navigate } from '../state/router';

const strip = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

export function Glossary({ sector }: { sector?: string }) {
  const [q, setQ] = useState('');
  const active = glossary.find((g) => g.sector === sector)?.sector ?? 'all';
  const groups = useMemo(() => {
    const query = strip(q.trim());
    return glossary
      .filter((g) => active === 'all' || g.sector === active)
      .map((g) => ({
        ...g,
        terms: query ? g.terms.filter((t) => strip(`${t.en} ${t.es} ${t.def}`).includes(query)) : g.terms,
      }))
      .filter((g) => g.terms.length);
  }, [q, active]);
  const total = groups.reduce((n, g) => n + g.terms.length, 0);
  const pickSector = (s: string) => navigate(s === 'all' ? '/glosario' : `/glosario/${s}`, { replace: true });

  return (
    <div className="page">
      <TopBar title="Glosario técnico" />
      <button type="button" className="due-card" onClick={() => navigate('/pronunciacion')}>
        <span aria-hidden="true">🗣️</span>
        <span className="grow">
          <strong>Pronunciación</strong>
          <span className="muted small"> · nombres del destino y palabras traicioneras como «quay»</span>
        </span>
        <span aria-hidden="true">›</span>
      </button>
      <div className="search">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busca en inglés o en español" aria-label="Buscar en el glosario" />
      </div>
      <div className="filter-row" role="tablist">
        <button type="button" role="tab" aria-selected={active === 'all'} className={active === 'all' ? 'filter active' : 'filter'} onClick={() => pickSector('all')}>
          Todo
        </button>
        {glossary.map((g) => (
          <button
            key={g.sector}
            type="button"
            role="tab"
            aria-selected={active === g.sector}
            className={active === g.sector ? 'filter active' : 'filter'}
            onClick={() => pickSector(g.sector)}
          >
            {g.title}
          </button>
        ))}
      </div>
      <p className="muted small pad-x">
        {total} término{total === 1 ? '' : 's'}
      </p>
      {groups.map((g) => (
        <section key={g.sector} className="term-group">
          <h2 className="section-title">{g.title}</h2>
          <ul className="terms">
            {g.terms.map((t) => (
              <li key={t.en} className="term">
                <div className="term-head">
                  <span className="term-en" lang="en">
                    {t.en}
                  </span>
                  <Speak text={t.en.replace(' / ', ', ')} />
                </div>
                <div className="term-es">{t.es}</div>
                <div className="term-def" lang="en">
                  {t.def}
                </div>
                {t.note && <div className="term-note">{t.note}</div>}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!total && <p className="center muted pad">Nada con «{q}». Prueba con otra palabra.</p>}
    </div>
  );
}
