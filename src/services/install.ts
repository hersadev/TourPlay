import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferred: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferred = e as BeforeInstallPromptEvent;
  notify();
});
window.addEventListener('appinstalled', () => {
  deferred = null;
  notify();
});

export const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;

/** Devuelve una función para lanzar la instalación, o null si no está disponible. */
export function useInstallPrompt(): (() => Promise<void>) | null {
  const [, force] = useState(0);
  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);
  if (!deferred || isStandalone()) return null;
  return async () => {
    const ev = deferred;
    if (!ev) return;
    await ev.prompt();
    await ev.userChoice;
    deferred = null;
    notify();
  };
}

/** iPhone o iPad (el iPad con iPadOS se presenta como un Mac, pero con pantalla táctil). */
export const isIos = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

/** Navegadores dentro de otras apps (Instagram, Facebook, TikTok…): no dejan instalar la web. */
export const isInAppBrowser = () => /FBAN|FBAV|Instagram|Line\/|Twitter|TikTok|musical_ly|BytedanceWebview|Snapchat/i.test(navigator.userAgent);

/**
 * En iOS no existe `beforeinstallprompt`: la web se instala a mano desde el menú Compartir.
 * Devuelve qué explicar: cómo añadirla a la pantalla de inicio, que se abra en Safari
 * (desde el navegador de otra app no se puede) o nada si no es iOS o ya está instalada.
 */
export function iosInstallHint(): 'share' | 'open-safari' | null {
  if (!isIos() || isStandalone()) return null;
  return isInAppBrowser() ? 'open-safari' : 'share';
}

/**
 * Safari borra lo que guardan las webs que no se abren en 7 días (salvo si están
 * instaladas en la pantalla de inicio): ahí el progreso corre más peligro.
 */
export const storageAtRisk = () => isIos() && !isStandalone();

// ---------- Versión nueva ----------

/** El service worker de una versión nueva, instalado y esperando a que se acepte. */
let waiting: ServiceWorker | null = null;
let reloading = false;

/** La versión que trae un service worker; null si no contesta (uno antiguo, sin el mensaje). */
function versionOf(w: ServiceWorker): Promise<string | null> {
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve(null), 3000);
    channel.port1.onmessage = (e) => {
      clearTimeout(timer);
      resolve(typeof e.data === 'string' ? e.data : null);
    };
    w.postMessage('version', [channel.port2]);
  });
}

/**
 * Un service worker nuevo terminó de instalarse. La primera vez (sin ninguno controlando) no hay
 * nada que anunciar. Si trae este mismo build, la página ya es la nueva (llegó por red) y solo
 * se había quedado atrás el service worker: se activa sin molestar. Si no, se avisa.
 */
async function installed(w: ServiceWorker) {
  if (!navigator.serviceWorker.controller) return;
  if ((await versionOf(w)) === __BUILD__) return w.postMessage('skip-waiting');
  waiting = w;
  notify();
}

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!waiting || reloading) return;
    reloading = true;
    window.location.reload();
  });
  window.addEventListener('load', async () => {
    let reg: ServiceWorkerRegistration | undefined;
    try {
      reg = await navigator.serviceWorker.register('./sw.js');
    } catch {
      /* sin modo offline, la app funciona igual */
    }
    if (!reg) return;
    if (reg.waiting) void installed(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => {
        if (w.state === 'installed') void installed(w);
      });
    });
    // Instalada, la app puede pasar días abierta en segundo plano: al volver a ella se mira si hay otra.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') reg.update().catch(() => {});
    });
  });
}

/** Si hay una versión nueva esperando, la función que la activa y recarga; si no, null. */
export function useUpdate(): (() => void) | null {
  const [, force] = useState(0);
  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);
  const w = waiting;
  if (!w) return null;
  return () => {
    // Si otra pestaña ya la activó, basta con recargar.
    if (w.state === 'activated') window.location.reload();
    else w.postMessage('skip-waiting');
  };
}
