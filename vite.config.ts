import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

/**
 * Identificador de este build. Lo llevan la página y el service worker: así la app sabe si el
 * service worker nuevo que espera trae otra versión o solo se había quedado atrás.
 */
const BUILD = Date.now().toString(36);

/**
 * Genera `sw.js` al terminar el build con la lista exacta de ficheros
 * a precachear, así la app funciona sin conexión desde la primera visita.
 */
function serviceWorker(): Plugin {
  return {
    name: 'tourplay-sw',
    apply: 'build',
    generateBundle(_options, bundle) {
      // Los paquetes de destino no se precachean: se guardan en caché al descargarse, solo los elegidos.
      const isPack = (f: string) => {
        const c = bundle[f];
        return c.type === 'chunk' && !!c.facadeModuleId && /\/data\/packs\/[^/]+\/index\.ts$/.test(c.facadeModuleId);
      };
      const files = Object.keys(bundle).filter((f) => !f.endsWith('.map') && !isPack(f));
      const statics = [
        './',
        'index.html',
        'manifest.webmanifest',
        'favicon.svg',
        'icons/icon-192.png',
        'icons/icon-512.png',
        'icons/maskable-512.png',
      ];
      const precache = [...new Set([...statics, ...files])];
      const template = readFileSync(new URL('./src/sw-template.js', import.meta.url), 'utf8');
      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: template
          .replace('__VERSION__', BUILD)
          .replace('__PRECACHE__', JSON.stringify(precache)),
      });
    },
  };
}

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

export default defineConfig({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pkg.version), __BUILD__: JSON.stringify(BUILD) },
  plugins: [react(), serviceWorker()],
  server: { port: 5176 },
});
