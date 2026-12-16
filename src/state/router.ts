import { useEffect, useState } from 'react';

/**
 * Rutas con hash (#/leccion/u1-l1): funcionan en cualquier hosting estático y con el botón atrás.
 *
 * Historial: la pantalla principal está siempre en el fondo (profundidad 0) y el resto
 * encima, así que en el móvil el botón atrás lleva de vuelta a la principal y solo
 * cierra la app desde ella. Cada entrada guarda su profundidad en `history.state.d`.
 */
const read = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
const isHome = (hash: string) => hash.replace(/^#\/?/, '').replace(/\/$/, '') === '';
const toHash = (path: string) => '#' + (path.startsWith('/') ? path : '/' + path);

const depth = (): number => {
  const d = (window.history.state as { d?: unknown } | null)?.d;
  return typeof d === 'number' ? d : 0;
};

/** Al abrir la app fuera de la principal (enlace o recarga), se pone la principal debajo. */
function ensureHomeBelow() {
  if (typeof (window.history.state as { d?: unknown } | null)?.d === 'number') return; // ya preparado (recarga)
  const hash = window.location.hash;
  if (isHome(hash)) {
    window.history.replaceState({ d: 0 }, '', hash || '#/');
    return;
  }
  window.history.replaceState({ d: 0 }, '', '#/');
  window.history.pushState({ d: 1 }, '', hash);
}
ensureHomeBelow();

/** pushState/replaceState no avisan: se lanza el mismo evento que el botón atrás. */
const notify = () => window.dispatchEvent(new HashChangeEvent('hashchange'));

/**
 * Vuelta atrás en curso: history.go es asíncrono, y si una redirección se lanza dos veces
 * (StrictMode repite los efectos) no hay que retroceder dos veces y salir de la app.
 */
let traversing = false;
window.addEventListener('popstate', () => (traversing = false));
function go(delta: number) {
  if (traversing) return;
  traversing = true;
  window.history.go(delta);
}

export function useRoute(): string[] {
  const [parts, setParts] = useState(read);
  useEffect(() => {
    const on = () => {
      setParts(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return parts;
}

/**
 * Va a una ruta. Ir a la principal vuelve al fondo del historial (no se apila encima);
 * `replace` cambia la pantalla actual sin añadir una entrada.
 */
export function navigate(path: string, opts: { replace?: boolean } = {}) {
  const hash = toHash(path);
  const d = depth();
  if (traversing) return;
  if (isHome(hash) && d > 0) return go(-d);
  if (opts.replace || isHome(hash)) window.history.replaceState({ d }, '', hash);
  else window.history.pushState({ d: d + 1 }, '', hash);
  notify();
}

/**
 * Pestañas de la barra inferior: desde la principal se apilan encima; entre pestañas se
 * sustituyen, para que atrás lleve siempre a la principal.
 */
export function navigateTab(path: string) {
  const hash = toHash(path);
  if (isHome(window.location.hash) && !isHome(hash)) return navigate(path);
  navigate(path, { replace: true });
}

/** Vuelve a la pantalla anterior; si no la hay, a la ruta indicada. */
export function goBack(fallback = '/') {
  if (depth() > 0) go(-1);
  else navigate(fallback, { replace: true });
}

/**
 * Redirige al montarse, desde un efecto: navegar mientras React dibuja la pantalla
 * cambia el estado de otros componentes a mitad del dibujado.
 */
export function Redirect({ to }: { to: string }) {
  useEffect(() => navigate(to, { replace: true }), [to]);
  return null;
}
