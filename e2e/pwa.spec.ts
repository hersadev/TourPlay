import { expect } from '@playwright/test';
import { onboarded, playSession, test, voices } from './driver';

const IPHONE_SAFARI = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
const IPHONE_INSTAGRAM = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22F76 Instagram 380.0.0.0';

/** Lo que la app pide al navegador, apuntado en window.__calls. */
type Calls = { persist: number; wake: number; released: number; share: ShareData[] };
const calls = (page: import('@playwright/test').Page) => page.evaluate(() => (window as unknown as { __calls: Calls }).__calls);

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const c: Calls = { persist: 0, wake: 0, released: 0, share: [] };
    (window as unknown as { __calls: Calls }).__calls = c;
    Object.defineProperty(navigator, 'storage', {
      configurable: true,
      value: { persisted: async () => false, persist: async () => (c.persist++, true), estimate: async () => ({}) },
    });
    Object.defineProperty(navigator, 'wakeLock', {
      configurable: true,
      value: {
        request: async () => {
          c.wake++;
          const l = { released: false, release: async () => ((l.released = true), c.released++), addEventListener() {} };
          return l;
        },
      },
    });
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: () => true });
    Object.defineProperty(navigator, 'share', { configurable: true, value: async (d: ShareData) => void c.share.push({ ...d, files: d.files?.map((f) => ({ name: f.name, type: f.type, size: f.size }) as unknown as File) }) });
  });
});

test.describe('en un iPhone con Safari', () => {
  test.use({ userAgent: IPHONE_SAFARI });

  test('explica cómo instalarla, y la tarjeta se puede cerrar', async ({ page }) => {
    await voices(page);
    await onboarded(page, ['info-1']);
    await page.addInitScript(() => {
      const p = JSON.parse(localStorage.getItem('tourplay:v1')!);
      if (!p.days.length) localStorage.setItem('tourplay:v1', JSON.stringify({ ...p, days: ['2026-12-01'] }));
    });
    await page.goto('./');
    const card = page.locator('.ios-card');
    await expect(card).toContainText('Instala TourPlay para no perder tu progreso');
    await expect(card).toContainText('Añadir a pantalla de inicio');
    await card.getByRole('button', { name: 'Cerrar' }).click();
    await expect(card).toHaveCount(0);
    await page.reload();
    await expect(page.locator('.tabbar')).toBeVisible();
    await expect(card).toHaveCount(0);
    // En el Perfil sigue estando, siempre.
    await page.getByRole('button', { name: /Perfil/ }).click();
    await expect(page.getByText('Instalar como app en el iPhone')).toBeVisible();
    await expect(page.getByText('Safari puede borrarlo si pasas una semana sin abrirla')).toBeVisible();
  });

  test('sin progreso todavía, el inicio no la enseña', async ({ page }) => {
    await voices(page);
    await onboarded(page);
    await page.goto('./');
    await expect(page.locator('.tabbar')).toBeVisible();
    await expect(page.locator('.ios-card')).toHaveCount(0);
  });
});

test.describe('en el navegador de Instagram', () => {
  test.use({ userAgent: IPHONE_INSTAGRAM });

  test('pide abrirla en Safari', async ({ page }) => {
    await voices(page);
    await onboarded(page);
    await page.goto('./#/perfil');
    await expect(page.getByText('Ábrela en Safari')).toBeVisible();
  });
});

test('en Android no sale la guía de iPhone', async ({ page }) => {
  await voices(page);
  await onboarded(page);
  await page.goto('./#/perfil');
  await expect(page.locator('.setting-row').first()).toBeVisible();
  await expect(page.getByText('Instalar como app en el iPhone')).toHaveCount(0);
});

test('la pantalla sigue encendida durante la lección y se suelta al acabar; se pide proteger lo guardado', async ({ page }) => {
  await voices(page);
  await onboarded(page);
  await page.goto('./#/leccion/info-1');
  await expect(page.locator('.session-main')).toBeVisible();
  await expect.poll(async () => (await calls(page)).wake).toBe(1);
  await playSession(page, 'info-1');
  await expect.poll(async () => (await calls(page)).released).toBe(1);
  expect((await calls(page)).persist).toBeGreaterThan(0);
});

test('al sellar un sector se comparte el sello con su imagen', async ({ page }) => {
  await voices(page);
  await onboarded(page, ['world-1', 'world-2', 'world-3', 'world-rp-us', 'world-rp-de', 'world-rp-nl']);
  await page.goto('./#/leccion/world-rp-sv');
  await playSession(page, 'world-rp-sv');
  await expect(page.locator('.complete-stamp svg')).toBeVisible();
  await page.getByRole('button', { name: 'Compartir el sello' }).click();
  await expect.poll(async () => (await calls(page)).share.length).toBe(1);
  const [sent] = (await calls(page)).share;
  expect(sent.text).toContain('He sellado «');
  expect(sent.files).toHaveLength(1);
  const file = sent.files![0] as unknown as { name: string; type: string; size: number };
  expect(file).toMatchObject({ name: 'tourplay-sello.png', type: 'image/png' });
  expect(file.size).toBeGreaterThan(10_000);
});

test('una lección sin sello no ofrece compartir', async ({ page }) => {
  await voices(page);
  await onboarded(page);
  await page.goto('./#/leccion/info-1');
  await playSession(page, 'info-1');
  await expect(page.getByRole('button', { name: 'Compartir el sello' })).toHaveCount(0);
});
