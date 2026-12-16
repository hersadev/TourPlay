import type { Pack } from '../../../types';
import { murciaMeta } from '../meta';
import { active } from './active';
import { beach } from './beach';
import { cruise } from './cruise';
import { curiosities } from './curiosities';
import { fiesta } from './fiesta';
import { food } from './food';
import { golf } from './golf';
import { health } from './health';
import { heritage } from './heritage';
import { hotel } from './hotel';
import { info } from './info';
import { mice } from './mice';
import { museum } from './museum';
import { rural } from './rural';
import { transport } from './transport';

/** Paquete Región de Murcia: el primero, y el modelo para los demás destinos. */
const pack: Pack = {
  ...murciaMeta,
  lessons: { info, heritage, cruise, museum, golf, beach, active, food, rural, hotel, transport, health, fiesta, mice },
  curiosities,
  placeNames: [
    'Los Nietos', 'Murcia del Carmen', 'Santa Lucía', 'Los Arcos', 'San Javier', 'Arrixaca', 'Ricote', 'Espuña',
    'Almadenes', 'Vía Verde', 'Víctor Villegas', 'Batel', 'Codorníu',
    'Murcia', 'Cartagena', 'Mar Menor', 'La Manga', 'Lo Pagán', 'San Pedro', 'Calblanque', 'Cabo de Palos',
    'Hormigas', 'Bolnuevo', 'Mazarrón', 'Caravaca', 'Lorca', 'Cieza', 'Jumilla', 'Yecla', 'Bullas', 'Calasparra',
    'Corvera', 'Torre-Pacheco', 'Archena', 'Alicante', 'Salzillo', 'ARQUA', 'Moneo', 'Peral', 'Real Casino', 'Gran Vía',
    'Trapería', 'Plaza de las Flores', 'Belluga', 'Romea', 'Puente de los Peligros', 'Segura', 'Muralla del Mar',
    'Alfonso XII', 'Concepción', 'Qart Hadasht', 'Carthago Nova', 'Zarangollo', 'zarangollo', 'marinera',
    'paparajote', 'asiático', 'Bando', 'Sardine', 'Carthaginians', 'Punic', 'Águilas',
  ],
  names: [
    { name: 'Murcia', heard: 'MER-si-a', tip: 'Casi todos dicen «MER-si-a», con «s». Si con tu «z» no te entienden, di «the city of Murcia» o «the Region of Murcia».' },
    { name: 'Cartagena', heard: 'car-ta-JEI-na', tip: 'Di la «g» suave, casi como una «h» inglesa, y marca la sílaba fuerte: «car-ta-JE-na». Muchos piensan en Cartagena de Indias: añade «on the coast» si hace falta.' },
    { name: 'Caravaca de la Cruz', heard: 'ca-ra-VA-ca', tip: 'Di primero «Caravaca» solo y despacio, y luego el nombre entero. Que ellos digan la «v» inglesa no es un problema.' },
    { name: 'Lorca', heard: 'LOR-ca', tip: 'Lo dicen casi igual. Si dudan, ayuda decir «Lorca, in the south of the Region».' },
    { name: 'Jumilla', heard: 'yu-MI-la', tip: 'La «j» y la «ll» españolas no existen en inglés. Dilo despacio y, si hace falta, deletréalo: J-U-M-I-L-L-A. Muchos lo conocen por el vino.' },
    { name: 'Mar Menor', heard: 'mar me-NOR', tip: 'Tradúcelo una vez, «the Mar Menor, the "Little Sea"», y lo recordarán.' },
    { name: 'La Manga', heard: 'la MAN-ga', tip: 'Lo dicen bien, pero para muchos británicos es el resort de golf (La Manga Club). Aclara si hablas de la franja de costa: «La Manga, the strip».' },
    { name: 'Calblanque', heard: 'cal-BLAN-ki', tip: 'La «que» final la dicen «ki». Sepáralo despacio: «Cal-BLAN-que».' },
    { name: 'Cieza', heard: 'si-EI-sa', tip: 'Dicen «s» en vez de «z». No hace falta exagerar tu «z»: con «si-E-sa» te entienden mejor.' },
    { name: 'Yecla', heard: 'YE-cla', tip: 'Fácil para ellos. La «y» suena como en «yes».' },
    { name: 'Salzillo', heard: 'sal-ZI-lo', tip: 'Leen la «ll» como «l». Si no te entienden, «the Salzillo Museum» y, si hace falta, deletréalo.' },
    { name: 'Mazarrón', heard: 'ma-za-RON', tip: 'La «rr» fuerte no la tienen, y no pasa nada. Lo importante es la fuerza al final: «ma-za-RRÓN».' },
    { name: 'Águilas', heard: 'A-gui-las', tip: 'Lo dicen bastante bien. Si quieres que lo recuerden: «it means "eagles"».' },
    { name: 'Lo Pagán', heard: 'lo pa-GAN', tip: 'Di el nombre entero: «Pagán» solo no lo reconocen. Muchos lo buscan como «the mud baths».' },
    { name: 'Sierra Espuña', heard: 'es-PU-na', tip: 'La «ñ» no existe en inglés y dicen «es-PU-na». Dilo despacio, «es-PU-ña», o di «the Sierra Espuña nature park».' },
  ],
};

export default pack;
