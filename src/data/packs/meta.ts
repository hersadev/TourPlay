/**
 * Los paquetes de destino que existen, con lo justo para elegirlos. Su contenido se descarga
 * aparte (import dinámico): quien trabaja en un destino no se baja los demás.
 *
 * Para añadir un destino: crear src/data/packs/<id>/ como el de Murcia (una lista de lecciones
 * por sector, la última un juego de rol, sus curiosidades y sus nombres propios), y darlo de
 * alta aquí y en LOADERS. `npm run verify` comprueba que cubre todos los sectores.
 */
import type { Pack, PackMeta } from '../../types';

export const murciaMeta: PackMeta = {
  id: 'murcia',
  name: 'Región de Murcia',
  area: 'Murcia, Cartagena, el Mar Menor, Caravaca, Lorca…',
  icon: '🌞',
  color: '#b0472a',
};

export const alicanteMeta: PackMeta = {
  id: 'alicante',
  name: 'Alicante y la Costa Blanca',
  area: 'Alicante, Elche, Benidorm, Calpe, Dénia, Jávea, Tabarca…',
  icon: '🌴',
  color: '#1d6a8f',
};

export const packList: PackMeta[] = [murciaMeta, alicanteMeta];

export const LOADERS: Record<string, () => Promise<{ default: Pack }>> = {
  murcia: () => import('./murcia'),
  alicante: () => import('./alicante'),
};

export const DEFAULT_PACKS = ['murcia'];
export const packMeta = (id: string) => packList.find((p) => p.id === id);
