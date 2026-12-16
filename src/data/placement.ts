import type { PlacementQuestion } from '../types';

/**
 * Prueba de nivel: cuatro preguntas por nivel, de A2 a C1, con situaciones de turismo. Sale el
 * itinerario A2, el curso (B1–B2) o el itinerario C1; ver engine/placement.ts.
 */
export const placement: PlacementQuestion[] = [
  { level: 'a2', q: 'Hello! ___ I help you?', answer: 'Can', wrong: ['Do', 'Am'] },
  { level: 'a2', q: "The museum ___ at ten o'clock.", answer: 'opens', wrong: ['open', 'opening'] },
  { level: 'a2', context: 'Indicas el camino.', q: "Go straight on. It's ___ the left.", answer: 'on', wrong: ['in', 'at'] },
  { level: 'a2', q: 'How much ___ the ticket?', answer: 'is', wrong: ['are', 'costs'] },
  { level: 'b1', q: "It's too far to walk, so I'd recommend ___ the tram.", answer: 'taking', wrong: ['to take', 'take'] },
  { level: 'b1', q: 'The guided tour ___ about two hours.', answer: 'lasts', wrong: ['is during', 'takes long'] },
  { level: 'b1', context: 'Un cliente quiere cenar en el hotel.', q: "I'm afraid the restaurant is fully ___ tonight.", answer: 'booked', wrong: ['completed', 'occupied of'] },
  { level: 'b1', q: 'The old town is well worth ___.', answer: 'visiting', wrong: ['to visit', 'visit'] },
  { level: 'b2', q: 'We look forward to ___ you.', answer: 'welcoming', wrong: ['welcome', 'be welcomed'] },
  { level: 'b2', q: 'The castle, ___ was built in the twelfth century, overlooks the town.', answer: 'which', wrong: ['that', 'what'] },
  { level: 'b2', q: 'By the time we reach the top, the sun ___.', answer: 'will have set', wrong: ['will set', 'has set'] },
  { level: 'b2', context: 'Un cliente se queja de que no había sitio.', q: "You ___ have booked in advance: it's always busy in August.", answer: 'should', wrong: ['must', 'would'] },
  { level: 'c1', q: '___ the walls not been rebuilt, the city might well have fallen.', answer: 'Had', wrong: ['If', 'Were'] },
  { level: 'c1', q: 'Historians remain divided ___ who actually commissioned the altarpiece.', answer: 'over', wrong: ['between', 'about of'] },
  { level: 'c1', q: 'Not only ___ the cathedral, but they also climbed the tower.', answer: 'did they visit', wrong: ['they visited', 'visited they'] },
  { level: 'c1', q: "I'm not sure off the top of my ___, but I'll find out for you.", answer: 'head', wrong: ['mind', 'memory'] },
];
