/**
 * Ortografía británica frente a americana (colour/color, centre/center, travelled/traveled).
 * El curso escribe en británico; las dos formas valen al escribir, y si se elige el británico
 * como referencia se avisa de la forma americana.
 */

/** Raíces en -or que en británico van en -our (color → colour, favorite → favourite). */
const OUR = ['arbor', 'ardor', 'armor', 'behavior', 'candor', 'clamor', 'color', 'demeanor', 'endeavor', 'favor', 'fervor', 'flavor', 'glamor', 'harbor', 'honor', 'humor', 'labor', 'neighbor', 'odor', 'parlor', 'rancor', 'rigor', 'rumor', 'savior', 'savor', 'splendor', 'valor', 'vapor', 'vigor'];
const OUR_ENDINGS = ['', 's', 'ed', 'ing', 'ite', 'ites', 'ful', 'able', 'ably', 'er', 'ers', 'less', 'hood', 'hoods', 'ly', 'al'];

/**
 * Palabras que cambian enteras. Fuera las que también existen en británico con otro sentido:
 * tire (cansar), check (comprobar), meter (contador), program (de ordenador).
 */
const WORDS: Record<string, string> = {
  center: 'centre', centers: 'centres', centered: 'centred', theater: 'theatre', theaters: 'theatres',
  amphitheater: 'amphitheatre', amphitheaters: 'amphitheatres', meager: 'meagre', somber: 'sombre', fiber: 'fibre',
  liter: 'litre', liters: 'litres', kilometer: 'kilometre', kilometers: 'kilometres', meters: 'metres',
  centimeter: 'centimetre', centimeters: 'centimetres', caliber: 'calibre', specter: 'spectre',
  traveled: 'travelled', traveling: 'travelling', traveler: 'traveller', travelers: 'travellers',
  canceled: 'cancelled', canceling: 'cancelling', labeled: 'labelled', labeling: 'labelling', modeled: 'modelled',
  fueled: 'fuelled', jeweler: 'jeweller', jewelry: 'jewellery', marvelous: 'marvellous', totaled: 'totalled',
  enroll: 'enrol', enrollment: 'enrolment', fulfill: 'fulfil', fulfillment: 'fulfilment', skillful: 'skilful', installment: 'instalment',
  gray: 'grey', pajamas: 'pyjamas', catalog: 'catalogue', catalogs: 'catalogues', dialog: 'dialogue',
  analyze: 'analyse', analyzed: 'analysed', paralyzed: 'paralysed', defense: 'defence', offense: 'offence', license: 'licence',
  cozy: 'cosy', mustache: 'moustache', aluminum: 'aluminium', aging: 'ageing', judgment: 'judgement',
  omelet: 'omelette', omelets: 'omelettes', plow: 'plough', skeptical: 'sceptical', mold: 'mould', moldy: 'mouldy',
  maneuver: 'manoeuvre', esophagus: 'oesophagus', pediatric: 'paediatric', pediatrician: 'paediatrician',
  anesthetic: 'anaesthetic', diarrhea: 'diarrhoea', hemorrhage: 'haemorrhage', ameba: 'amoeba', archeology: 'archaeology',
  archeological: 'archaeological', curb: 'kerb',
  organize: 'organise', organized: 'organised', organizing: 'organising', organization: 'organisation', organizer: 'organiser',
  organizers: 'organisers', recognize: 'recognise', recognized: 'recognised', realize: 'realise', realized: 'realised',
  apologize: 'apologise', apologized: 'apologised', apologizing: 'apologising', specialize: 'specialise', specialized: 'specialised',
  specializes: 'specialises', customize: 'customise', customized: 'customised', prioritize: 'prioritise', emphasize: 'emphasise',
  sanitizer: 'sanitiser', sanitized: 'sanitised', minimize: 'minimise', memorize: 'memorise', authorize: 'authorise',
  authorized: 'authorised', authorization: 'authorisation', finalize: 'finalise', personalized: 'personalised', utilize: 'utilise',
};

/** Forma americana → británica. */
export const US_UK: Record<string, string> = { ...WORDS };
for (const root of OUR) for (const end of OUR_ENDINGS) US_UK[root + end] = root.slice(0, -2) + 'our' + end;

/** Forma británica → americana. */
export const UK_US: Record<string, string> = Object.fromEntries(Object.entries(US_UK).map(([us, uk]) => [uk, us]));

/** Un texto ya normalizado (minúsculas, palabras separadas por espacios) con ortografía británica. */
export function toBritish(normalized: string): { text: string; changed: string[] } {
  const changed: string[] = [];
  const text = normalized
    .split(' ')
    .map((w) => {
      const uk = US_UK[w];
      if (!uk) return w;
      changed.push(uk);
      return uk;
    })
    .join(' ');
  return { text, changed };
}
