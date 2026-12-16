/**
 * Para las pruebas: prepara el dispositivo (progreso guardado, voces) y hace una sesión entera
 * tocando la pantalla como lo haría alguien. Las respuestas salen de los datos de la lección.
 */
import { test as base, expect, type Page } from '@playwright/test';
import { findLesson, glossary, loadPacks, packList } from '../src/data';
import { words } from '../src/engine/answer';
import { emptyProgress } from '../src/engine/progress';
import type { Lesson, Progress } from '../src/types';

const STORAGE_KEY = 'tourplay:v1';

// Los paquetes de destino, para poder resolver también sus lecciones.
await loadPacks(packList.map((p) => p.id));

/** Como `test`, pero falla si la página tiene errores, aunque la pantalla parezca bien. */
export const test = base.extend<{ pageErrors: string[] }>({
  pageErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text());
      });
      await use(errors);
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

/** Progreso de alguien que ya pasó la bienvenida, con estas lecciones hechas. */
export async function onboarded(page: Page, done: string[] = [], settings: Partial<Progress['settings']> = {}, packs: string[] = ['murcia']) {
  const base = emptyProgress();
  const p: Progress = {
    ...base,
    onboarded: true,
    packs,
    level: 'b1',
    lessons: Object.fromEntries(done.map((id) => [id, { best: 100, perfect: true, at: '2026-12-01' }])),
    // Los turnos del juego de rol se tocan: el reconocimiento de voz no se prueba aquí.
    settings: { ...base.settings, speakTurns: false, ...settings },
  };
  await page.addInitScript(
    ([key, value]) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, value);
    },
    [STORAGE_KEY, JSON.stringify(p)],
  );
}

/**
 * La síntesis de voz del dispositivo, con estas voces (por defecto, solo una española: un
 * dispositivo con síntesis pero sin voz inglesa). Hablar no suena: termina enseguida.
 */
export async function voices(page: Page, list: { name: string; lang: string }[] = [{ name: 'Mónica', lang: 'es-ES' }]) {
  await page.addInitScript((vs) => {
    const all = vs.map((v) => ({ ...v, voiceURI: v.name, localService: true, default: false }));
    const synth = {
      getVoices: () => all,
      speak: (u: SpeechSynthesisUtterance) => setTimeout(() => u.onend?.(new Event('end') as SpeechSynthesisEvent), 0),
      cancel: () => {},
      pause: () => {},
      resume: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      speaking: false,
      pending: false,
      paused: false,
    };
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  }, list);
}

export interface Plan {
  /** Fallar a propósito el turno n.º (desde 0) del alumno en un juego de rol, la primera vez. */
  failTurn?: number;
  /** Fallar todos los turnos del alumno en un juego de rol, también sus repeticiones. */
  failAllTurns?: boolean;
  /** En las parejas, cuántas veces unir mal el primer término con la traducción del segundo. */
  matchMistakes?: number;
}

/** Lo que fue saliendo en la sesión: el tipo de cada paso y si era una repetición. */
export interface Step {
  kind: string;
  retry: boolean;
  /** El texto del ejercicio que ayuda a reconocerlo (la pista del turno, las parejas…). */
  detail?: string;
  ok?: boolean;
}

const exact = (text: string) => new RegExp(`^\\s*${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`);

/** Hace la sesión que hay en pantalla hasta el final, siguiendo el plan. */
export async function playSession(page: Page, lessonId: string, plan: Plan = {}): Promise<Step[]> {
  const found = findLesson(lessonId);
  if (!found) throw new Error(`No existe la lección ${lessonId}`);
  const { lesson, unit } = found;
  const steps: Step[] = [];
  let turn = 0;
  let matchDone = false;
  for (let guard = 0; guard < 200; guard++) {
    // Terminada, o sin vidas.
    if (await page.locator('.complete').isVisible()) return steps;
    const main = page.locator('.session-main');
    await expect(main).toBeVisible();
    const retry = await page.locator('.retry-tag').isVisible();
    const step = await answer(page, lesson, unit.sector, retry, {
      failTurn: plan.failAllTurns || (plan.failTurn === turn && !retry),
      matchMistakes: matchDone ? 0 : (plan.matchMistakes ?? 0),
    });
    if (step.kind === 'turn-me' && !retry) turn++;
    if (step.kind === 'match') matchDone = true;
    steps.push(step);
    const feedback = page.locator('.feedback');
    // Lo que puntúa enseña la corrección; las presentaciones y lo que dice el cliente pasan sin más.
    if (step.kind !== 'intro' && step.kind !== 'turn-npc') {
      await expect(feedback).toBeVisible();
      step.ok = (await feedback.getAttribute('class'))!.includes(' ok');
      await feedback.getByRole('button', { name: 'Continuar' }).click();
    }
    await expect(feedback).toBeHidden();
  }
  throw new Error('La sesión no termina');
}

async function answer(page: Page, lesson: Lesson, sector: string, retry: boolean, plan: { failTurn: boolean; matchMistakes: number }): Promise<Step> {
  const main = page.locator('.session-main');
  const phrases = lesson.phrases ?? [];
  const text = async (sel: string) => ((await main.locator(sel).first().textContent()) ?? '').trim();
  const radio = (name: string) => main.getByRole('radio', { name: exact(name) });
  const check = () => page.getByRole('button', { name: 'Comprobar', exact: true }).click();
  const phraseBy = (pick: (p: (typeof phrases)[number]) => boolean) => {
    const p = phrases.find(pick);
    if (!p) throw new Error('Frase no encontrada en la lección');
    return p;
  };

  // Juego de rol.
  if (await main.locator('.chat').isVisible()) {
    const kicker = main.locator('.ex-kicker', { hasText: 'Tu turno' });
    if (!(await kicker.isVisible())) {
      await page.getByRole('button', { name: 'Continuar' }).click();
      return { kind: 'turn-npc', retry };
    }
    const hint = (await kicker.textContent())!.replace(/^Tu turno · /, '');
    const t = lesson.roleplay!.turns.find((x) => 'me' in x && x.me.hint === hint);
    if (!t || !('me' in t)) throw new Error(`Turno no encontrado: ${hint}`);
    await radio(plan.failTurn ? t.me.wrong[0] : t.me.answer).click();
    await page.getByRole('button', { name: 'Responder' }).click();
    return { kind: 'turn-me', retry, detail: hint };
  }

  const kicker = await text('.ex-kicker');
  switch (true) {
    case kicker === 'Frase nueva':
      await page.getByRole('button', { name: 'Continuar' }).click();
      return { kind: 'intro', retry };
    case kicker === '¿Qué significa?': {
      const shown = await text('.prompt-en');
      await radio(phraseBy((p) => shown.startsWith(p.en)).es).click();
      await check();
      return { kind: 'choose-es', retry };
    }
    case kicker === '¿Cómo lo dirías en inglés?': {
      const es = await text('.prompt-es');
      await radio(phraseBy((p) => p.es === es).en).click();
      await check();
      return { kind: 'choose-en', retry };
    }
    case kicker === '¿Qué has oído?':
      return { kind: 'listen', retry };
    case kicker === 'Completa con el término correcto': {
      const es = await text('p.muted.small');
      await radio(phraseBy((p) => p.es === es).key).click();
      await check();
      return { kind: 'gap', retry };
    }
    case kicker === 'Escribe el término que falta': {
      const es = await text('p.muted.small');
      await main.getByLabel('Tu respuesta').fill(phraseBy((p) => p.es === es).key);
      await check();
      return { kind: 'type-gap', retry };
    }
    case kicker === 'Escribe la frase entera en inglés': {
      const es = await text('.prompt-es');
      await main.getByLabel('Tu respuesta').fill(phraseBy((p) => p.es === es).en);
      await check();
      return { kind: 'type-full', retry };
    }
    case kicker === 'Construye la frase en inglés':
    case kicker === 'Dilo de forma profesional': {
      const formal = kicker === 'Dilo de forma profesional';
      // Para pasar a formal se reconoce la frase por su versión informal; para construir, por el español.
      const said = await text(formal ? '.bubble.informal' : '.prompt-es');
      const chosen = phraseBy((q) => (formal ? q.informal === said : q.es === said));
      for (const w of words(chosen.en)) await main.locator('.bank .tile:not(.used)').filter({ hasText: exact(w) }).first().click();
      await check();
      return { kind: formal ? 'formalize' : 'build', retry };
    }
    case kicker === 'Situación': {
      const npc = await text('.bubble.npc span');
      const item = (lesson.respond ?? []).find((r) => r.npc === npc);
      if (!item) throw new Error(`Situación no encontrada: ${npc}`);
      await radio(item.answer).click();
      await check();
      return { kind: 'respond', retry };
    }
    case kicker === 'Une cada término con su traducción': {
      const terms = glossary.find((g) => g.sector === sector)!.terms;
      const left = await main.locator('.pairs-col[lang="en"] .pair').allTextContents();
      const esOf = (en: string) => terms.find((t) => t.en === en)!.es;
      const pair = (en: string, es: string) => main.locator('.pairs-col[lang="en"] .pair', { hasText: exact(en) }).click().then(() => main.locator('.pairs-col:not([lang]) .pair', { hasText: exact(es) }).click());
      for (let k = 0; k < plan.matchMistakes; k++) {
        await pair(left[0], esOf(left[1]));
        await page.waitForTimeout(600); // la sacudida del fallo
      }
      for (const en of left) await pair(en, esOf(en));
      return { kind: 'match', retry, detail: [...left].sort().join(' | ') };
    }
    case kicker === 'Ordena la conversación': {
      const all = lesson.roleplay!.turns.map((t) => ('npc' in t ? t.npc : t.me.answer));
      const bank = main.locator('.order-bank .order-line');
      const shown = await bank.allTextContents();
      const lines = all.filter((l) => shown.some((s) => s.endsWith(l)));
      for (const l of lines) await main.locator('.order-bank .order-line', { hasText: l }).click();
      await check();
      return { kind: 'order', retry };
    }
    default:
      throw new Error(`Ejercicio desconocido: «${kicker}»`);
  }
}
