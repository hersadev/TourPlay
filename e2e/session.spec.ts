import { expect } from '@playwright/test';
import { onboarded, playSession, test, voices } from './driver';

test('bienvenida: se elige destino y nivel y se llega a la ruta', async ({ page }) => {
  await voices(page);
  await page.goto('./');
  await expect(page.getByRole('heading', { name: 'TourPlay' })).toBeVisible();
  const murcia = page.getByRole('button', { name: /Región de Murcia/ });
  if ((await murcia.getAttribute('aria-pressed')) !== 'true') await murcia.click();
  await page.getByRole('button', { name: /Me defiendo con los clientes/ }).click();
  await page.getByRole('button', { name: 'Empezar' }).click();
  await expect(page.locator('.tabbar')).toBeVisible();
  await expect(page.getByText('Cargando tu destino…')).toBeHidden();
});

test('una lección entera, sin fallos y sin escuchar si no hay voz inglesa', async ({ page }) => {
  await voices(page); // síntesis de voz con solo una voz española
  await onboarded(page);
  await page.goto('./#/leccion/info-1');
  const steps = await playSession(page, 'info-1');
  expect(steps.map((s) => s.kind)).not.toContain('listen');
  expect(steps.filter((s) => s.ok === false)).toEqual([]);
  expect(steps.some((s) => s.retry)).toBe(false);
  await expect(page.locator('.complete h1')).toHaveText('Sin fallos');
  await expect(page.locator('.complete-stats')).toContainText('100%');
});

test('parejas: un fallo se perdona', async ({ page }) => {
  await voices(page);
  await onboarded(page);
  await page.goto('./#/leccion/info-1');
  const steps = await playSession(page, 'info-1', { matchMistakes: 1 });
  const match = steps.filter((s) => s.kind === 'match');
  expect(match).toHaveLength(1);
  expect(match[0].ok).toBe(true);
  await expect(page.locator('.complete h1')).toHaveText('Sin fallos');
});

test('parejas: con dos fallos se repiten al final solo las que se cruzaron', async ({ page }) => {
  await voices(page);
  await onboarded(page);
  await page.goto('./#/leccion/info-1');
  const steps = await playSession(page, 'info-1', { matchMistakes: 2 });
  const match = steps.filter((s) => s.kind === 'match');
  expect(match.map((s) => [s.retry, s.ok])).toEqual([
    [false, false],
    [true, true],
  ]);
  expect(steps[steps.length - 1].kind).toBe('match');
  // Se cruzaron el primer término y el dueño de la traducción equivocada: vuelven esos dos.
  expect(match[1].detail!.split(' | ')).toHaveLength(2);
  for (const t of match[1].detail!.split(' | ')) expect(match[0].detail).toContain(t);
});

test('juego de rol: un turno fallado se repite enseguida, sin romper la conversación', async ({ page }) => {
  await voices(page);
  await onboarded(page, ['world-3']);
  await page.goto('./#/leccion/world-rp-us');
  const steps = await playSession(page, 'world-rp-us', { failTurn: 1 });
  const chat = steps.filter((s) => s.kind === 'turn-me' || s.kind === 'turn-npc');
  const failed = chat.findIndex((s) => s.ok === false);
  expect(failed).toBeGreaterThan(0);
  // Justo después, el mismo turno otra vez; y luego sigue el cliente.
  expect(chat[failed + 1]).toMatchObject({ kind: 'turn-me', retry: true, detail: chat[failed].detail, ok: true });
  expect(chat[failed + 2].kind).toBe('turn-npc');
  // Nada del chat queda para el final: termina ordenando el diálogo.
  expect(steps[steps.length - 1].kind).toBe('order');
  expect(steps.filter((s) => s.retry)).toHaveLength(1);
});

test('el turno repetido no enseña antes la respuesta en el hilo', async ({ page }) => {
  await voices(page);
  await onboarded(page, ['world-3']);
  await page.goto('./#/leccion/world-rp-us');
  await page.getByRole('button', { name: 'Continuar' }).click(); // lo que dice el cliente
  await page.getByRole('radio', { name: 'Yes, wait.' }).click();
  await page.getByRole('button', { name: 'Responder' }).click();
  await page.locator('.feedback').getByRole('button', { name: 'Continuar' }).click();
  await expect(page.locator('.retry-tag')).toBeVisible();
  await expect(page.locator('.bubble.me')).toHaveCount(0);
  await expect(page.locator('.bubble.npc')).toHaveCount(1);
});

test('vidas: al quinto fallo la sesión vuelve a empezar desde el principio', async ({ page }) => {
  await voices(page);
  await onboarded(page, ['world-3']);
  await page.goto('./#/leccion/world-rp-us');
  await expect(page.locator('.lives')).toHaveText('♥ 5');
  const steps = await playSession(page, 'world-rp-us', { failAllTurns: true });
  expect(steps.filter((s) => s.ok === false)).toHaveLength(5);
  await expect(page.locator('.out-of-lives h1')).toHaveText('Sin vidas');
  // No se guarda nada del intento.
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('tourplay:v1')!));
  expect(saved.lessons['world-rp-us']).toBeUndefined();
  await page.getByRole('button', { name: 'Empezar de nuevo' }).click();
  await expect(page.locator('.lives')).toHaveText('♥ 5');
  await expect(page.locator('.retry-tag')).toBeHidden();
  await expect(page.locator('.bubble.npc')).toHaveCount(1);
  const again = await playSession(page, 'world-rp-us');
  expect(again.filter((s) => s.ok === false)).toEqual([]);
  await expect(page.locator('.complete h1')).toHaveText('Sin fallos');
});
