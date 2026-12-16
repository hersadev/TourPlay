/**
 * Pantalla encendida durante una lección: se escucha, se habla y se piensa sin tocar la
 * pantalla, y el móvil no debería apagarse a mitad. El sistema suelta el bloqueo al pasar a
 * segundo plano, así que se vuelve a pedir al volver.
 */
import { useEffect } from 'react';

export function useWakeLock(active: boolean) {
  useEffect(() => {
    const api = typeof navigator !== 'undefined' ? navigator.wakeLock : undefined;
    if (!active || !api) return;
    let lock: WakeLockSentinel | null = null;
    let gone = false;
    const take = async () => {
      if (document.visibilityState !== 'visible' || (lock && !lock.released)) return;
      try {
        const l = await api.request('screen');
        if (gone) void l.release();
        else lock = l;
      } catch {
        /* sin batería, o el navegador no quiere: la lección sigue igual */
      }
    };
    void take();
    document.addEventListener('visibilitychange', take);
    return () => {
      gone = true;
      document.removeEventListener('visibilitychange', take);
      void lock?.release().catch(() => {});
    };
  }, [active]);
}
