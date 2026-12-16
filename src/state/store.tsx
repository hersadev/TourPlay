import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { findPhrase } from '../data';
import { dayKey } from '../engine/dates';
import { emptyProgress, touchDay } from '../engine/progress';
import { schedule } from '../engine/srs';
import { configureSpeech } from '../services/speech';
import { load, requestPersistence, save } from '../services/storage';
import { applyTheme, watchSystemTheme } from '../services/theme';
import type { Level, Progress, Sector, Settings } from '../types';

/** Lo que deja una sesión terminada. */
export interface SessionReport {
  /** Lección terminada (no la hay en un repaso o un simulacro). */
  lessonId?: string;
  xp: number;
  /** Porcentaje de aciertos a la primera. */
  score: number;
  /** Resultado de cada frase practicada: true si no se falló ninguna vez. */
  phrases: Record<string, boolean>;
}

interface Store {
  progress: Progress;
  finishSession(r: SessionReport): void;
  readCuriosity(id: string, firstTry: boolean): number;
  setProfile(profile: Sector[], packs: string[], level: Level, placement?: Progress['placement']): void;
  setLevel(level: Level, placement?: Progress['placement']): void;
  setSettings(s: Partial<Settings>): void;
  replace(p: Progress): void;
  reset(): void;
}

const Ctx = createContext<Store | null>(null);

export const CURIOSITY_XP = 15;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(load);
  const ref = useRef(progress);
  ref.current = progress;

  useEffect(() => save(progress), [progress]);
  useEffect(() => {
    configureSpeech({ enabled: progress.settings.sound, rate: progress.settings.rate, variety: progress.settings.variety });
  }, [progress.settings.sound, progress.settings.rate, progress.settings.variety]);
  useEffect(() => applyTheme(progress.settings.theme), [progress.settings.theme]);
  useEffect(() => watchSystemTheme(() => ref.current.settings.theme), []);

  const finishSession = useCallback((r: SessionReport) => {
    void requestPersistence();
    setProgress((p) => {
      const today = dayKey();
      const srs = { ...p.srs };
      for (const [id, ok] of Object.entries(r.phrases)) {
        if (!findPhrase(id)) continue;
        srs[id] = schedule(srs[id], ok, today);
      }
      const lessons = { ...p.lessons };
      if (r.lessonId) {
        const prev = lessons[r.lessonId];
        lessons[r.lessonId] = {
          best: Math.max(prev?.best ?? 0, r.score),
          perfect: (prev?.perfect ?? false) || r.score === 100,
          at: today,
        };
      }
      return { ...p, xp: p.xp + r.xp, srs, lessons, days: touchDay(p, today) };
    });
  }, []);

  /** Curiosidad entendida: da XP la primera vez, si se acertó la pregunta a la primera. */
  const readCuriosity = useCallback((id: string, firstTry: boolean) => {
    const xp = !ref.current.curiosities[id] && firstTry ? CURIOSITY_XP : 0;
    setProgress((p) => ({ ...p, xp: p.xp + xp, curiosities: { ...p.curiosities, [id]: true }, days: touchDay(p) }));
    return xp;
  }, []);

  const value = useMemo<Store>(
    () => ({
      progress,
      finishSession,
      readCuriosity,
      setProfile: (profile, packs, level, placement) => {
        void requestPersistence();
        setProgress((p) => ({ ...p, profile, packs, level, placement: placement ?? p.placement, onboarded: true }));
      },
      setLevel: (level, placement) => setProgress((p) => ({ ...p, level, placement: placement ?? p.placement })),
      setSettings: (s) => setProgress((p) => ({ ...p, settings: { ...p.settings, ...s } })),
      replace: (next) => setProgress(next),
      reset: () => setProgress({ ...emptyProgress(), packs: ref.current.packs, settings: ref.current.settings }),
    }),
    [progress, finishSession, readCuriosity],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore fuera de StoreProvider');
  return s;
}
