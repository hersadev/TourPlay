import { useMemo } from 'react';
import { findLesson, nextInUnit, unitLessons } from '../data';
import { isUnlocked } from '../engine/progress';
import { buildLesson } from '../engine/session';
import { hasEnglishVoice } from '../services/speech';
import { goBack, navigate, Redirect } from '../state/router';
import { useStore } from '../state/store';
import { Session } from './Session';

export function LessonRoute({ id }: { id: string }) {
  const { progress } = useStore();
  // Ejercicios de escuchar solo con voz inglesa y el audio puesto (si falta al dibujarlos, se leen).
  const voice = hasEnglishVoice() && progress.settings.sound;
  const found = findLesson(id);
  // La sesión se arma una vez al entrar: si cambiara a mitad (al llegar las voces), se perdería.
  const exercises = useMemo(() => (found ? buildLesson(found.lesson, found.unit, { speech: voice }) : []), [id]);
  if (!found) return <Redirect to="/" />;
  const { unit, lesson } = found;
  if (!isUnlocked(progress, unit, lesson)) return <Redirect to={`/destino/${unit.id}`} />;

  const after = nextInUnit(id, progress.packs);
  // El sello se gana con la última lección del sector que quede por hacer.
  const sealsUnit = unitLessons(unit, progress.packs).every((l) => l.id === id || progress.lessons[l.id]);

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
        after
          ? { label: `Siguiente: ${after.title}`, go: () => navigate(`/leccion/${after.id}`, { replace: true }) }
          : undefined
      }
    />
  );
}
