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

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      /* sin modo offline, la app funciona igual */
    });
  });
}
