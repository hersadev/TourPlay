import { Stamp, TopBar, unitStyle } from '../components/ui';
import { glossary, unitById } from '../data';
import { isDone, isUnlocked, unitComplete } from '../engine/progress';
import { goBack, navigate, Redirect } from '../state/router';
import { useStore } from '../state/store';

export function UnitScreen({ id }: { id: string }) {
  const { progress } = useStore();
  const unit = unitById(id);
  if (!unit) return <Redirect to="/" />;
  const terms = glossary.find((g) => g.sector === unit.sector)?.terms.length ?? 0;
  const sealed = unitComplete(progress, unit);

  return (
    <div className="page" style={unitStyle(unit.color)}>
      <TopBar
        left={
          <button type="button" className="icon-btn" onClick={() => goBack('/')} aria-label="Volver">
            ‹
          </button>
        }
        title={unit.place}
      />
      <section className="unit-hero">
        <Stamp label={unit.title} icon={unit.icon} color={unit.color} done={sealed} size={110} />
        <div>
          <h1>{unit.title}</h1>
          <p className="muted">{unit.intro}</p>
        </div>
      </section>

      <ol className="stations">
        {unit.lessons.map((l, i) => {
          const done = isDone(progress, l.id);
          const open = isUnlocked(progress, unit, l);
          const res = progress.lessons[l.id];
          return (
            <li key={l.id} className={`station ${done ? 'done' : ''} ${open ? '' : 'locked'}`}>
              <span className="station-dot" aria-hidden="true">
                {done ? '✓' : open ? i + 1 : '🔒'}
              </span>
              <button type="button" className="station-card" disabled={!open} onClick={() => navigate(`/leccion/${l.id}`)}>
                <span className="station-kind">{l.kind === 'roleplay' ? '🎭 Juego de rol' : `📝 ${l.phrases?.length ?? 0} frases · ${l.respond?.length ?? 0} situaciones`}</span>
                <span className="station-title">{l.title}</span>
                <span className="muted small">{l.goal}</span>
                {res && <span className="station-score">{res.perfect ? '🏅 Sin fallos' : `Mejor nota: ${res.best}%`}</span>}
              </button>
            </li>
          );
        })}
      </ol>

      <button type="button" className="due-card" onClick={() => navigate(`/glosario/${unit.sector}`)}>
        <span aria-hidden="true">📖</span>
        <span className="grow">
          <strong>Glosario del sector</strong>
          <span className="muted small"> · {terms} términos</span>
        </span>
        <span aria-hidden="true">›</span>
      </button>
    </div>
  );
}
