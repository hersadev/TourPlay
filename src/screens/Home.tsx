import { ProgressBar, TopBar, unitStyle } from '../components/ui';
import { packMeta, sectorNames } from '../data';
import { streak } from '../engine/dates';
import { dueIds, nextUp, orderedUnits, rank, unitComplete, unitProgress } from '../engine/progress';
import { navigate } from '../state/router';
import { useStore } from '../state/store';

export function Home() {
  const { progress } = useStore();
  const up = nextUp(progress);
  const due = dueIds(progress).length;
  const days = streak(progress.days);
  const r = rank(progress.xp);
  const list = orderedUnits(progress.profile);

  return (
    <div className="page">
      <TopBar
        title={<span className="brand">TourPlay</span>}
        right={
          <span className="chips">
            <span className="chip" title="Racha de días">
              🔥 {days}
            </span>
            <span className="chip" title="Experiencia">
              ⭐ {progress.xp}
            </span>
          </span>
        }
      />

      <section className="hero">
        <p className="hero-kicker">{r.title}</p>
        <h1>Inglés profesional para turismo</h1>
        <p className="muted">
          Museos, golf, cruceros, playa, restauración, hotel y fiestas: el inglés que usarás con tus clientes. Lecciones locales:{' '}
          {progress.packs.map((id) => packMeta(id)?.name).filter(Boolean).join(' y ')}.
        </p>
      </section>

      {up && (
        <button type="button" className="continue" style={unitStyle(up.unit.color)} onClick={() => navigate(`/leccion/${up.lesson.id}`)}>
          <span className="continue-icon" aria-hidden="true">
            {up.unit.icon}
          </span>
          <span className="grow">
            <span className="continue-kicker">
              {progress.lessons[up.unit.lessons[0].id] ? 'Continúa' : 'Empieza'} · {up.unit.title}
              {up.lesson.pack ? ` · ${packMeta(up.lesson.pack)?.name}` : ''}
            </span>
            <span className="continue-title">{up.lesson.title}</span>
            <span className="continue-goal">{up.lesson.goal}</span>
          </span>
          <span className="continue-go" aria-hidden="true">
            ›
          </span>
        </button>
      )}

      {due > 0 && (
        <button type="button" className="due-card" onClick={() => navigate('/repaso/frases')}>
          <span aria-hidden="true">🔁</span>
          <span className="grow">
            <strong>
              {due} frase{due === 1 ? '' : 's'} para repasar hoy
            </strong>
            <span className="muted small"> · unos {Math.max(1, Math.round(Math.min(due, 12) / 3))} min</span>
          </span>
          <span aria-hidden="true">›</span>
        </button>
      )}

      <h2 className="section-title">Sectores</h2>
      <div className="units">
        {list.map((u) => {
          const { done, total } = unitProgress(progress, u);
          const mine = progress.profile.includes(u.sector);
          return (
            <button key={u.id} type="button" className="unit-card" style={unitStyle(u.color)} onClick={() => navigate(`/destino/${u.id}`)}>
              <span className="unit-band" aria-hidden="true">
                <span className="unit-icon">{u.icon}</span>
              </span>
              <span className="unit-text">
                <span className="unit-place">
                  {sectorNames[u.sector]}
                  {mine && <span className="tag">Tu sector</span>}
                </span>
                <span className="unit-title">{u.title}</span>
                <span className="unit-meta">{unitComplete(progress, u) ? '✓ Sellado' : `${done}/${total} lecciones`}</span>
                <ProgressBar value={done / total} color={u.color} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
