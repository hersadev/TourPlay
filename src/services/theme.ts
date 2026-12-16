import type { Theme } from '../types';

const PAPER = { light: '#f5efe3', dark: '#10171c' };

/** Aplica el tema (data-theme en <html>) y el color de la barra del sistema. */
export function applyTheme(theme: Theme) {
  const dark = theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? PAPER.dark : PAPER.light);
}

/** En «Automático», sigue los cambios del sistema mientras la app está abierta. */
export function watchSystemTheme(get: () => Theme): () => void {
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const on = () => get() === 'auto' && applyTheme('auto');
  mq.addEventListener('change', on);
  return () => mq.removeEventListener('change', on);
}
