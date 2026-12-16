import type { HardWord } from '../types';

/**
 * Palabras del turismo que un hispanohablante suele pronunciar mal: letras mudas, acentos en
 * otra sílaba o grafías engañosas. «say» va escrito a la española, con la sílaba fuerte en
 * mayúsculas; es una aproximación, la referencia es el audio.
 */
export const hardWords: HardWord[] = [
  { en: 'quay', es: 'muelle', say: 'ki', tip: 'Se escribe «quay» pero suena exactamente como «key». La trampa favorita en los puertos.', heardAs: ['key'] },
  { en: 'archaeology', es: 'arqueología', say: 'ar-ki-O-lo-yi', tip: 'La «ch» suena «k» y la fuerza va en la «O». «Archaeological»: ar-kia-LO-yi-cal.', heardAs: ['archeology'] },
  { en: 'cathedral', es: 'catedral', say: 'ca-ZII-dral', tip: 'Fuerza en la segunda sílaba, con la «th» como la «z» española: no «CA-te-dral».' },
  { en: 'museum', es: 'museo', say: 'miu-ZII-am', tip: 'La fuerza va en «ZII», nunca al principio. «Museums»: miu-ZII-ams.' },
  { en: 'Wednesday', es: 'miércoles', say: 'UENS-dei', tip: 'La primera «d» y la segunda «e» son mudas: dos sílabas, no tres.' },
  { en: 'receipt', es: 'recibo, tique', say: 'ri-SIIT', tip: 'La «p» es muda. Es lo que se da al cobrar.' },
  { en: 'suite', es: 'suite (de hotel)', say: 'SUIIT', tip: 'Suena como «sweet» (dulce), no como «suit» (traje).', heardAs: ['sweet'] },
  { en: 'island', es: 'isla', say: 'AI-land', tip: 'La «s» es muda. Lo mismo en «isle»: «ail».' },
  { en: 'aisle', es: 'pasillo (de avión, de iglesia)', say: 'ail', tip: 'Suena como «I\'ll»: la «s» es muda. «Aisle seat» es el asiento de pasillo.', heardAs: ["i'll", 'isle'] },
  { en: 'vineyard', es: 'viñedo', say: 'VIN-iard', tip: 'No es «vain-yard»: la primera sílaba es «vin», como en «vinegar», y la «e» es muda.' },
  { en: 'choir', es: 'coro', say: 'KUAI-a', tip: 'El coro de una catedral. Empieza como «quiet»: nada de «ch».', heardAs: ['quire'] },
  { en: 'façade', es: 'fachada', say: 'fa-SAAD', tip: 'La «ç» suena «s» y la fuerza va al final.', heardAs: ['facade'] },
  { en: 'medieval', es: 'medieval', say: 'me-di-II-val', tip: 'La fuerza en «II»: me-di-II-val. Se parece al español, pero el acento cambia.', heardAs: ['mediaeval'] },
  { en: 'Renaissance', es: 'Renacimiento', say: 'ri-NEI-sans', tip: 'En británico, fuerza en la segunda sílaba. En americano suele ir al principio: «RE-na-sans».' },
  { en: 'Baroque', es: 'barroco', say: 'ba-ROK', tip: 'Dos sílabas y la fuerza al final.' },
  { en: 'Mediterranean', es: 'Mediterráneo', say: 'me-di-te-REI-nian', tip: 'La fuerza en «REI». Es larga: dila despacio la primera vez.' },
  { en: 'itinerary', es: 'itinerario', say: 'ai-TI-ne-ra-ri', tip: 'Empieza por «ai», no por «i». En británico, la penúltima «a» casi desaparece.' },
  { en: 'castle', es: 'castillo', say: 'CAA-sel', tip: 'La «t» es muda, como en «listen» o «fasten».' },
  { en: 'sword', es: 'espada', say: 'sord', tip: 'La «w» es muda. Útil en armerías, desfiles y museos.' },
  { en: 'almond', es: 'almendra', say: 'AA-mand', tip: 'En británico la «l» es muda.' },
  { en: 'salmon', es: 'salmón', say: 'SA-man', tip: 'La «l» es muda. Nada de «sal-MON».' },
  { en: 'buffet', es: 'bufé', say: 'BU-fei', tip: 'La «t» es muda: termina en «ei».' },
  { en: 'cuisine', es: 'cocina (gastronomía)', say: 'kui-SIIN', tip: 'Fuerza al final. Es la cocina como gastronomía; la habitación es «kitchen».' },
  { en: 'comfortable', es: 'cómodo', say: 'CAMF-ta-bel', tip: 'Tres sílabas, no cuatro: la «or» casi desaparece.' },
  { en: 'vegetable', es: 'verdura', say: 'VECH-ta-bel', tip: 'Tres sílabas: «VECH-ta-bel». La segunda «e» no suena.', heardAs: ['vegetables'] },
  { en: 'route', es: 'ruta', say: 'rut', tip: 'En británico rima con «boot». En americano, a veces con «out».', heardAs: ['root'] },
  { en: 'thirteen', es: 'trece', say: 'zer-TIIN', tip: 'Fuerza al final en los -teen (thir-TEEN) y al principio en los -ty (THIR-ty). Si un cliente duda, di las cifras: «one, three».' },
  { en: 'hotel', es: 'hotel', say: 'jou-TEL', tip: 'La «h» se aspira, como una «j» suave, y la fuerza va al final.' },
];
