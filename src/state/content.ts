import { useEffect, useState } from 'react';
import { isLoaded, loadPacks } from '../data';

/**
 * Descarga los paquetes de destino elegidos y avisa cuando están listos. Si falla (sin conexión
 * y sin caché), lo reintenta al volver la conexión.
 */
export function usePacks(ids: readonly string[]): 'ready' | 'loading' | 'error' {
  const key = ids.join(',');
  // Se decide en cada render, no con el estado del render anterior: así no hay un instante
  // en que se den por listos unos paquetes recién elegidos que aún no han llegado.
  const [failed, setFailed] = useState('');
  const [, setTick] = useState(0);
  useEffect(() => {
    if (isLoaded(ids)) return;
    let alive = true;
    const run = () => {
      setFailed('');
      loadPacks(ids).then(
        () => alive && setTick((t) => t + 1),
        () => alive && setFailed(key),
      );
    };
    run();
    window.addEventListener('online', run);
    return () => {
      alive = false;
      window.removeEventListener('online', run);
    };
  }, [key]);
  if (isLoaded(ids)) return 'ready';
  return failed === key ? 'error' : 'loading';
}
