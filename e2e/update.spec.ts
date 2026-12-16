import { expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { onboarded, test, voices } from './driver';

/*
 * El script del service worker no pasa por las rutas de Playwright, así que estas pruebas
 * sirven el build con un servidor propio, en el que se puede «publicar» otro sw.js.
 */
test.use({ serviceWorkers: 'allow' });

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const TYPES: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png' };

let server: Server;
let origin = '';
/** El sw.js publicado ahora; null, el del build. */
let published: string | null = null;

test.beforeAll(async () => {
  server = createServer(async (req, res) => {
    const path = new URL(req.url ?? '/', 'http://x').pathname;
    const file = path === '/' ? 'index.html' : decodeURIComponent(path.slice(1));
    try {
      const body = file === 'sw.js' && published !== null ? published : await readFile(join(DIST, file));
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
      res.end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  origin = `http://127.0.0.1:${typeof address === 'object' && address ? address.port : 0}/`;
});
test.afterAll(() => new Promise<void>((resolve) => server.close(() => resolve())));
test.beforeEach(() => {
  published = null;
});

/** Abre la app y espera a que el service worker la controle (la primera visita). */
async function openControlled(page: Page) {
  await voices(page);
  await onboarded(page);
  await page.goto(origin);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await expect(page.locator('.tabbar')).toBeVisible();
}

/** Publica otro sw.js: el mismo con otra versión, o con la misma y un cambio que no la toca. */
async function deploy(version: string | null) {
  const body = await readFile(join(DIST, 'sw.js'), 'utf8');
  published = version ? body.replace(/const VERSION = '[^']+'/, `const VERSION = '${version}'`) : body + '\n// mismo build\n';
}

const checkForUpdate = (page: Page) => page.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => r?.update()));
const swVersion = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<string>((resolve) => {
        const ch = new MessageChannel();
        ch.port1.onmessage = (e) => resolve(e.data);
        navigator.serviceWorker.controller!.postMessage('version', [ch.port2]);
      }),
  );

test('versión nueva: avisa, y al actualizar recarga con ella', async ({ page }) => {
  await openControlled(page);
  await expect(page.locator('.update-banner')).toHaveCount(0);
  await deploy('nueva');
  await checkForUpdate(page);
  const banner = page.locator('.update-banner');
  await expect(banner).toContainText('Hay una versión nueva');
  await Promise.all([page.waitForEvent('load'), banner.getByRole('button', { name: 'Actualizar' }).click()]);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  expect(await swVersion(page)).toBe('nueva');
  await expect(page.locator('.update-banner')).toHaveCount(0);
});

test('el aviso no sale a mitad de una lección', async ({ page }) => {
  await openControlled(page);
  await page.goto(origin + '#/leccion/info-1');
  await deploy('nueva');
  await checkForUpdate(page);
  await page.waitForFunction(() => navigator.serviceWorker.getRegistration().then((r) => !!r?.waiting));
  await expect(page.locator('.update-banner')).toHaveCount(0);
  await page.getByRole('button', { name: 'Salir' }).click();
  await expect(page.locator('.update-banner')).toBeVisible();
});

test('mismo build: el service worker se pone al día sin avisar ni recargar', async ({ page }) => {
  await openControlled(page);
  const before = await swVersion(page);
  // Una marca en la página: si se recargara, desaparecería.
  await page.evaluate(() => {
    const w = window as unknown as { marca: number; relevo?: boolean };
    w.marca = 1;
    navigator.serviceWorker.addEventListener('controllerchange', () => (w.relevo = true));
  });
  await deploy(null);
  await checkForUpdate(page);
  // El nuevo toma el control solo; la página sigue siendo la misma.
  await page.waitForFunction(() => (window as unknown as { relevo?: boolean }).relevo === true);
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => (window as unknown as { marca?: number }).marca)).toBe(1);
  expect(await swVersion(page)).toBe(before);
  await expect(page.locator('.update-banner')).toHaveCount(0);
});
