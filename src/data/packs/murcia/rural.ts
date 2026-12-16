import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const rural: Lesson[] = [
  {
    id: 'murcia-rural-1',
    title: 'Vino y campo en la Región',
    goal: 'Las tres DO de vino, la monastrell, el arroz de Calasparra y el Valle de Ricote',
    kind: 'learn',
    phrases: [
      ph('murcia-rural-1-1', 'The Region has three wine designations: Jumilla, Yecla and Bullas.', 'La Región tiene tres denominaciones de origen de vino: Jumilla, Yecla y Bullas.', 'designations',
        '«Designation of origin», o «DO» a secas, en el mundo del vino.'),
      ph('murcia-rural-1-2', 'Most of the red wine here is made from Monastrell.', 'La mayor parte del tinto de aquí se hace con monastrell.', 'made from',
        'En Francia la llaman «Mourvèdre» y en Australia, «Mataro»: a algunos visitantes les sonará así.'),
      ph('murcia-rural-1-3', 'Calasparra rice has its own designation of origin.', 'El arroz de Calasparra tiene su propia denominación de origen.', 'its own',
        '«Its own», sin apóstrofo: «it\'s» es «it is».'),
      ph('murcia-rural-1-4', 'The Ricote Valley is known for its orchards and its Moorish past.', 'El Valle de Ricote es conocido por sus huertas y su pasado morisco.', 'Moorish',
        '«Moorish» es morisco o andalusí cuando se habla de la historia de España.'),
      ph('murcia-rural-1-5', 'Many wineries in Jumilla offer tours and tastings at weekends.', 'Muchas bodegas de Jumilla ofrecen visitas y catas los fines de semana.', 'wineries',
        '«At weekends» en británico; «on weekends» en americano.'),
    ],
    respond: [
      {
        context: 'En una vinoteca de Murcia, un turista pide un tinto típico de la zona.',
        npc: 'I\'d like to try a local red. What do you recommend?',
        npcEs: 'Me gustaría probar un tinto de la zona. ¿Qué me recomienda?',
        answer: 'Try a Monastrell from Jumilla. It\'s the main grape here: dark, fruity and full-bodied.',
        wrong: ['Try a red of Jumilla, it is made with grape monastrell, very strong.', 'I recommend you a Jumilla, is very corpulent.'],
        why: 'El nombre de la uva va delante, sin preposición: «a Monastrell from Jumilla». «Recommend» no lleva persona detrás, y «corpulent» se dice de personas: un vino es «full-bodied».',
      },
      {
        context: 'Una pareja busca un día de campo, sin playa.',
        npc: 'We\'d like a day in the countryside. Any ideas?',
        npcEs: 'Querríamos pasar un día en el campo. ¿Alguna idea?',
        answer: 'The Ricote Valley is lovely: orchards, small villages and lots of Moorish history.',
        wrong: ['You can go to the Ricote Valley, it has many garden and history arab.', 'Go to the field, to the Ricote Valley, is very pretty.'],
        why: 'Ir al campo es «go to the countryside»: «field» es una tierra de cultivo. Y el adjetivo va delante: «Moorish history».',
      },
    ],
  },
  {
    id: 'murcia-rural-rp',
    title: 'Visita a una bodega',
    goal: 'Guiar una visita con cata en una bodega de Jumilla',
    kind: 'roleplay',
    roleplay: {
      scene: 'Una bodega de Jumilla. Gareth y su pareja llegan para la visita de las doce, que termina con una cata.',
      partner: { name: 'Gareth', from: 'Cardiff, Gales', avatar: '🧔🏻', voice: 'm' },
      turns: [
        { npc: 'Hello! We\'re booked on the twelve o\'clock tour.', es: '¡Hola! Tenemos reserva para la visita de las doce.' },
        {
          me: {
            answer: 'Welcome to the winery! The tour takes about an hour and ends with a tasting of three wines.',
            wrong: ['Welcome to the bodega! The visit dures one hour and finish with a cata.', 'Welcome. The tour is of one hour, after you taste three wines.'],
            hint: 'Dales la bienvenida y explica cuánto dura la visita y cómo termina.',
          },
        },
        { npc: 'Lovely. What grape do you mostly use?', es: 'Estupendo. ¿Qué uva usan sobre todo?' },
        {
          me: {
            answer: 'Mostly Monastrell. You might know it as Mourvèdre.',
            wrong: ['Principally Monastrell. Is like the Mourvèdre of France.', 'We use most the Monastrell.'],
            hint: 'Di que usáis sobre todo monastrell y menciona su nombre francés.',
          },
        },
        { npc: 'Oh yes, I\'ve heard of it. Is it hard to grow here?', es: 'Ah, sí, me suena. ¿Es difícil de cultivar aquí?' },
        {
          me: {
            answer: 'Not really. It loves heat and dry soil, which is exactly what we have here.',
            wrong: ['No. It love the heat and the dry soils, like here.', 'Not much, it likes the heat and the floor dry.'],
            hint: 'Explica que la uva se da bien con calor y suelo seco.',
          },
        },
        { npc: 'And how long is this one aged?', es: '¿Y cuánto tiempo se cría este?' },
        {
          me: {
            answer: 'This one is aged for twelve months in oak barrels.',
            wrong: ['This is raised twelve months in barrels of oak.', 'This one has twelve months in oak.'],
            hint: 'Di cuánto tiempo pasa en barrica.',
          },
        },
        { npc: 'Delicious. Can we buy a few bottles?', es: 'Delicioso. ¿Podemos comprar unas botellas?' },
        {
          me: {
            answer: 'Of course. The shop is just through here, and we can pack them for your flight.',
            wrong: ['Sure, the shop is there. We envelop them for the plane.', 'Yes, in the shop. We can do a pack for the flight.'],
            hint: 'Indica la tienda y ofrece embalarlas para el vuelo.',
          },
        },
      ],
    },
  },
];
