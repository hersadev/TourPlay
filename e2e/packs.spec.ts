import { expect } from '@playwright/test';
import { units } from '../src/data';
import { onboarded, playSession, test, voices } from './driver';

const lastCore = (sector: string) => units.find((u) => u.sector === sector)!.lessons.at(-1)!.id;

test('bienvenida: se elige Alicante y se descarga su paquete', async ({ page }) => {
  await voices(page);
  await page.goto('./');
  const murcia = page.getByRole('button', { name: /Región de Murcia/ });
  const alicante = page.getByRole('button', { name: /Alicante y la Costa Blanca/ });
  if ((await murcia.getAttribute('aria-pressed')) === 'true') await murcia.click();
  await alicante.click();
  await expect(alicante).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: /Me defiendo con los clientes/ }).click();
  await page.getByRole('button', { name: 'Empezar' }).click();
  await expect(page.locator('.hero')).toContainText('Lecciones locales: Alicante y la Costa Blanca');
});

test('una lección de Alicante, entera y sin fallos', async ({ page }) => {
  await voices(page);
  await onboarded(page, [lastCore('golf')], {}, ['alicante']);
  await page.goto('./#/leccion/alicante-golf-1');
  const steps = await playSession(page, 'alicante-golf-1');
  expect(steps.filter((s) => s.ok === false)).toEqual([]);
  await expect(page.locator('.complete h1')).toHaveText('Sin fallos');
});

test('un juego de rol de Alicante, con un turno fallado', async ({ page }) => {
  await voices(page);
  await onboarded(page, [lastCore('fiesta'), 'alicante-fiesta-1'], {}, ['alicante']);
  await page.goto('./#/leccion/alicante-fiesta-rp');
  const steps = await playSession(page, 'alicante-fiesta-rp', { failTurn: 2 });
  const chat = steps.filter((s) => s.kind === 'turn-me');
  expect(chat.filter((s) => s.retry)).toHaveLength(1);
  expect(steps[steps.length - 1].kind).toBe('order');
});

test('con los dos destinos, el sector lleva las lecciones de ambos', async ({ page }) => {
  await voices(page);
  await onboarded(page, [], {}, ['murcia', 'alicante']);
  await page.goto('./#/destino/golf');
  await expect(page.getByText('Golf en la Región')).toBeVisible();
  await expect(page.getByText('Golf en la Costa Blanca')).toBeVisible();
});
