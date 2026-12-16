import { useMemo } from 'react';
import { TopBar } from '../components/ui';
import { findLesson, findPhrase, units } from '../data';
import { dueIds, isDone, learnedIds, masteredCount } from '../engine/progress';
import { sample } from '../engine/random';
import { buildReview, buildSituations } from '../engine/session';
import { speechSupported } from '../services/speech';
import { goBack, navigate } from '../state/router';
import { useStore } from '../state/store';
import type { Respond } from '../types';
import { Session } from './Session';

const REVIEW_SIZE = 12;
const SITUATIONS_SIZE = 8;

/** Las situaciones de las lecciones ya hechas. */
function doneSituations(isLessonDone: (id: string) => boolean): Respond[] {
  return units.flatMap((u) => u.lessons.filter((l) => isLessonDone(l.id)).flatMap((l) => l.respond ?? []));
}

export function Review() {
  const { progress } = useStore();
  const due = dueIds(progress).length;
  const learned = learnedIds(progress).length;
  const situations = doneSituations((id) => isDone(progress, id)).length;
  const mastered = masteredCount(progress);

  return (
    <div className="page">
      <TopBar title="Repaso" />
      <section className="review-stats">
        <div>
          <strong>{learned}</strong>
          <span>frases aprendidas</span>
        </div>
        <div>
          <strong>{mastered}</strong>
          <span>dominadas</span>
        </div>
        <div>
          <strong>{due}</strong>
          <span>para hoy</span>
        </div>
      </section>

      <button type="button" className="review-card" disabled={!due} onClick={() => navigate('/repaso/frases')}>
        <span className="review-icon" aria-hidden="true">
          🔁
        </span>
        <span className="grow">
          <strong>Repaso de hoy</strong>
          <span className="muted small">
            {due ? `${Math.min(due, REVIEW_SIZE)} frases que toca repasar` : learned ? 'Nada pendiente. ¡Vuelve mañana!' : 'Haz una lección y sus frases aparecerán aquí.'}
          </span>
        </span>
      </button>

      <button type="button" className="review-card" disabled={learned < 4} onClick={() => navigate('/repaso/libre')}>
        <span className="review-icon" aria-hidden="true">
          🎲
        </span>
        <span className="grow">
          <strong>Práctica libre</strong>
          <span className="muted small">{learned >= 4 ? 'Frases al azar de todo lo aprendido' : 'Necesitas al menos una lección hecha'}</span>
        </span>
      </button>

      <button type="button" className="review-card" disabled={situations < 3} onClick={() => navigate('/repaso/situaciones')}>
        <span className="review-icon" aria-hidden="true">
          🛎️
        </span>
        <span className="grow">
          <strong>Simulacro de mostrador</strong>
          <span className="muted small">
            {situations >= 3 ? `${Math.min(situations, SITUATIONS_SIZE)} clientes seguidos: elige la respuesta profesional` : 'Se abre con dos lecciones hechas'}
          </span>
        </span>
      </button>

      <p className="muted small pad-x">
        Las frases vuelven cada vez más espaciadas si las aciertas (1, 3, 7, 14 y 30 días) y regresan enseguida si las fallas.
      </p>
    </div>
  );
}

export function ReviewSession({ kind }: { kind: 'frases' | 'libre' | 'situaciones' }) {
  const { progress } = useStore();
  const voice = speechSupported();
  const exercises = useMemo(() => {
    if (kind === 'situaciones') return buildSituations(sample(doneSituations((id) => isDone(progress, id)), SITUATIONS_SIZE));
    const ids = kind === 'frases' ? dueIds(progress) : learnedIds(progress);
    const picked = sample(ids, REVIEW_SIZE)
      .map((id) => findPhrase(id))
      .filter((x) => !!x)
      .map((x) => ({ phrase: x.phrase, unit: findLesson(x.lesson.id)!.unit }));
    return buildReview(picked, { speech: voice });
  }, [kind]);

  if (!exercises.length) {
    return (
      <div className="page center pad">
        <p>No hay nada que repasar ahora mismo.</p>
        <button type="button" className="btn btn-ink" onClick={() => goBack('/repaso')}>
          Volver
        </button>
      </div>
    );
  }

  const title = kind === 'situaciones' ? 'Simulacro de mostrador' : kind === 'frases' ? 'Repaso de hoy' : 'Práctica libre';
  return (
    <Session
      title={title}
      exercises={exercises}
      mode={kind === 'situaciones' ? 'situations' : 'review'}
      color="#0d5876"
      onExit={() => goBack('/repaso')}
    />
  );
}
