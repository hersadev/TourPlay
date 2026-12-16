/**
 * Pruebas de la interfaz contra el build de producción (con su service worker).
 * Uso: npm run e2e. En CI se sirve el build que ya hizo el paso anterior.
 */
import { defineConfig, devices } from '@playwright/test';

const PORT = 4176;
const serve = `npx vite preview --port ${PORT} --strictPort`;

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}/`,
    locale: 'es-ES',
    // El service worker solo en las pruebas que lo miran: en las demás, cada carga va a la red.
    serviceWorkers: 'block',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'móvil', use: { ...devices['Pixel 7'] } }],
  webServer: {
    command: process.env.CI ? serve : `npm run build && ${serve}`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
