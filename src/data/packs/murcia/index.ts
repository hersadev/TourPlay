import type { Pack } from '../../../types';
import { murciaMeta } from '../meta';
import { beach } from './beach';
import { cruise } from './cruise';
import { curiosities } from './curiosities';
import { fiesta } from './fiesta';
import { food } from './food';
import { golf } from './golf';
import { heritage } from './heritage';
import { hotel } from './hotel';
import { info } from './info';
import { museum } from './museum';

/** Paquete Región de Murcia: el primero, y el modelo para los demás destinos. */
const pack: Pack = {
  ...murciaMeta,
  lessons: { info, heritage, cruise, museum, golf, beach, food, hotel, fiesta },
  curiosities,
  placeNames: [
    'Murcia', 'Cartagena', 'Mar Menor', 'La Manga', 'Lo Pagán', 'San Pedro', 'Calblanque', 'Cabo de Palos',
    'Hormigas', 'Bolnuevo', 'Mazarrón', 'Caravaca', 'Lorca', 'Cieza', 'Jumilla', 'Yecla', 'Bullas', 'Calasparra',
    'Corvera', 'Torre-Pacheco', 'Alicante', 'Salzillo', 'ARQUA', 'Moneo', 'Peral', 'Real Casino', 'Gran Vía',
    'Trapería', 'Plaza de las Flores', 'Belluga', 'Romea', 'Puente de los Peligros', 'Segura', 'Muralla del Mar',
    'Alfonso XII', 'Concepción', 'Qart Hadasht', 'Carthago Nova', 'Zarangollo', 'zarangollo', 'marinera',
    'paparajote', 'asiático', 'Bando', 'Sardine', 'Carthaginians', 'Punic',
  ],
};

export default pack;
