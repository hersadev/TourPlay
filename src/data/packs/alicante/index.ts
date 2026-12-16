import type { Pack } from '../../../types';
import { alicanteMeta } from '../meta';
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

/**
 * Paquete Alicante y la Costa Blanca. Muchos sitios tienen dos nombres oficiales, en castellano y
 * en valenciano (Jávea y Xàbia, Calpe y Calp): los carteles llevan los dos, y conviene saberlos.
 */
const pack: Pack = {
  ...alicanteMeta,
  lessons: { info, heritage, cruise, museum, golf, beach, active, food, rural, hotel, transport, health, fiesta, mice },
  curiosities,
  placeNames: [
    'Alicante', 'Alacant', 'Elche', 'Elx', 'Benidorm', 'Jávea', 'Xàbia', 'Dénia', 'Calpe', 'Calp', 'Altea',
    'Guadalest', 'Jijona', 'Xixona', 'Tabarca', 'Tabarka', 'Benacantil', 'Postiguet', 'Orihuela', 'Ifach', 'Ifac',
    'Santa Pola', 'Guardamar', 'Alcoy', 'Alcoi', 'Explanada', 'Santa Bárbara', 'Luceros', 'Santa Cruz', 'MARQ',
    'MACA', 'ADDA', 'IFA', 'EUIPO', 'Balmis', 'Fondillón', 'Vinalopó', 'Gallinera', 'Marina Alta', 'Cova Tallada',
    "l'Algar", 'La Alcudia', 'Campello', 'Levante', 'Poniente', 'Zaragoza', 'Gran Hotel Bali', 'Seve', 'Ballesteros',
  ],
  names: [
    { name: 'Alicante', heard: 'a-li-CAN-ti', tip: 'Dicen la «e» final como una «i». Si no te entienden, no insistas en tu acento: «Alicante, on the Costa Blanca». En valenciano es «Alacant», y lo verán en los carteles.' },
    { name: 'Elche', heard: 'EL-chi', tip: 'En valenciano es «Elx», que se dice casi igual: «elch». Los carteles llevan los dos nombres; avísales para que no se pierdan.' },
    { name: 'Benidorm', heard: 'BEN-i-dorm', tip: 'Lo conocen todos y cargan la fuerza al principio. Tú dilo como siempre, «be-ni-DORM»: se entiende igual.' },
    { name: 'Jávea', heard: 'ja-VI-a', tip: 'La «j» les cuesta y muchos lo conocen por el nombre valenciano, «Xàbia», que se dice «CHA-bia». Di los dos la primera vez.' },
    { name: 'Dénia', heard: 'DEI-ni-a', tip: 'Es fácil. Marca la primera sílaba, «DÉ-nia», y no hace falta más.' },
    { name: 'Calpe', heard: 'CAL-pei', tip: 'En valenciano, «Calp». Si dudan, «Calpe, the town with the big rock» lo resuelve.' },
    { name: 'Guadalest', heard: 'gua-da-LEST', tip: 'Ponen el acento donde va, al final. La «gua» puede sonarles a «wa»: dilo despacio.' },
    { name: 'Jijona', heard: 'ji-JO-na', tip: 'Dos «j» seguidas son difíciles para ellos. Di también «Xixona» (en valenciano, «chi-CHO-na») y añade «where turrón comes from».' },
    { name: 'Benacantil', heard: 'ben-a-CAN-til', tip: 'Muchos no lo recuerdan: di «Mount Benacantil, the castle hill».' },
    { name: 'Postiguet', heard: 'pos-ti-GUET', tip: 'Es valenciano: la «u» no suena y la «t» final apenas. «pos-ti-GUET», con fuerza al final.' },
    { name: 'Orihuela', heard: 'o-ri-WEI-la', tip: 'La «hue» la dicen «wei». Dilo despacio, «o-ri-HUE-la»; para el golf, «Orihuela Costa».' },
    { name: 'Peñón de Ifach', heard: 'pe-NON de I-fac', tip: 'La «ñ» no existe en inglés. Muchos lo llaman simplemente «the Rock of Calpe» o «Ifach».' },
  ],
};

export default pack;
