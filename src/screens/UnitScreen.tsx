import { Stamp, TopBar, unitStyle } from '../components/ui';
import { glossary, packLessons, unitById } from '../data';
import { isReviewed } from '../data/review';
import { isDone, isUnlocked, unitComplete } from '../engine/progress';
import { goBack, navigate, Redirect } from '../state/router';
import { useStore } from '../state/store';
import type { Lesson, Progress, Unit } from '../types';

export function UnitScreen({ id }: { id: string }) {
  const { progress } = useStore();
  const unit = unitById(id);
  if (!unit) return <Redirect to="/" />;
  const terms = glossary.find((g) => g.sector === unit.sector)?.terms.length ?? 0;
  const sealed = unitComplete(progress, unit);
  const local = packLessons(unit, progress.packs);

  return (
    <div className="page" style={unitStyle(unit.color)}>
      <TopBar
        left={
          <button type="button" className="icon-btn" onClick={() => goBack('/')} aria-label="Volver">
            ‹
          </button>
        }
        title={unit.title}
      />
      <section className="unit-hero">
        <Stamp label={unit.title} icon={unit.icon} color={unit.color} done={sealed} size={110} />
        <div>
          <h1>{unit.title}</h1>
          <p className="muted">{unit.intro}</p>
        </div>
      </section>

      <h2 className="station-group">
        <span aria-hidden="true">🌍</span> {unit.level ? `Itinerario ${unit.level.toUpperCase()}` : unit.skill ? 'Para cualquier sector' : 'Inglés del sector'}{' '}
        <span className="muted small">· vale en cualquier destino</span>
      </h2>
      <Stations unit={unit} lessons={unit.lessons} progress={progress} />

      {local.map(({ pack, lessons }) => (
        <section key={pack.id}>
          <h2 className="station-group">
            <span aria-hidden="true">{pack.icon}</span> {pack.name} <span className="muted small">· lecciones locales</span>
          </h2>
          <Stations unit={unit} lessons={lessons} progress={progress} />
        </section>
      ))}

      <button type="button" className="due-card" onClick={() => navigate(`/glosario/${unit.sector}`)}>
        <span aria-hidden="true">📖</span>
        <span className="grow">
          <strong>{unit.skill ? 'Glosario' : 'Glosario del sector'}</strong>
          <span className="muted small"> · {terms} términos</span>
        </span>
        <span aria-hidden="true">›</span>
      </button>
    </div>
  );
}

function Stations({ unit, lessons, progress }: { unit: Unit; lessons: Lesson[]; progress: Progress }) {
  return (
    <ol className="stations">
      {lessons.map((l, i) => {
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
              {isReviewed(l.id) && <span className="muted small">✓ Revisada por un nativo</span>}
              {res && <span className="station-score">{res.perfect ? '🏅 Sin fallos' : `Mejor nota: ${res.best}%`}</span>}
              {!open && l.pack && i === 0 && <span className="muted small">Se abre al terminar el inglés del sector</span>}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
