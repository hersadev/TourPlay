import { useMemo } from 'react';
import { findLesson, nextLesson } from '../data';
import { isUnlocked } from '../engine/progress';
import { buildLesson } from '../engine/session';
import { speechSupported } from '../services/speech';
import { goBack, navigate, Redirect } from '../state/router';
import { useStore } from '../state/store';
import { Session } from './Session';

export function LessonRoute({ id }: { id: string }) {
  const { progress } = useStore();
  const voice = speechSupported();
  const found = findLesson(id);
  // La sesión se arma una vez al entrar: si cambiara a mitad (al llegar las voces), se perdería.
  const exercises = useMemo(() => (found ? buildLesson(found.lesson, found.unit, { speech: voice }) : []), [id]);
  if (!found) return <Redirect to="/" />;
  const { unit, lesson } = found;
  if (!isUnlocked(progress, unit, lesson)) return <Redirect to={`/destino/${unit.id}`} />;

  const after = nextLesson(id);
  const afterUnit = after ? findLesson(after.id)?.unit : undefined;
  const sealsUnit = unit.lessons[unit.lessons.length - 1].id === id;

  return (
    <Session
      key={id}
      title={`${unit.title} · ${lesson.title}`}
      exercises={exercises}
      mode={lesson.kind === 'roleplay' ? 'roleplay' : 'lesson'}
      color={unit.color}
      lessonId={id}
      stamp={sealsUnit ? { label: unit.title, icon: unit.icon } : undefined}
      onExit={() => goBack(`/destino/${unit.id}`)}
      next={
        after && afterUnit?.id === unit.id
          ? { label: `Siguiente: ${after.title}`, go: () => navigate(`/leccion/${after.id}`, { replace: true }) }
          : undefined
      }
    />
  );
}
