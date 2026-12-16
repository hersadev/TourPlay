import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const hotel: Lesson[] = [
  {
    id: 'murcia-hotel-1',
    title: 'Alojarse en la Región',
    goal: 'Aeropuertos, distancias, excursiones de un día y calor',
    kind: 'learn',
    phrases: [
      ph('murcia-hotel-1-1', 'Your flight leaves from Región de Murcia International Airport, in Corvera.', 'Su vuelo sale del Aeropuerto Internacional de la Región de Murcia, en Corvera.', 'International Airport',
        'Los británicos lo conocen a veces como «Murcia airport» o por su código, RMU.'),
      ph('murcia-hotel-1-2', 'The drive from the airport to La Manga takes about forty-five minutes.', 'El trayecto en coche del aeropuerto a La Manga dura unos cuarenta y cinco minutos.', 'drive',
        '«The drive» es el trayecto en coche; «the flight», en avión; «the journey», un viaje en general.'),
      ph('murcia-hotel-1-3', 'Alicante airport is another option, but it\'s further away.', 'El aeropuerto de Alicante es otra opción, pero está más lejos.', 'further away',
        '«Further» o «farther»: más lejos. «Further» es lo más habitual en el Reino Unido.'),
      ph('murcia-hotel-1-4', 'Many guests use the hotel as a base to visit Cartagena and the Mar Menor.', 'Muchos huéspedes usan el hotel como base para visitar Cartagena y el Mar Menor.', 'as a base'),
      ph('murcia-hotel-1-5', 'In summer, temperatures can reach forty degrees, so the air conditioning is essential.', 'En verano se pueden alcanzar los cuarenta grados, así que el aire acondicionado es imprescindible.', 'essential',
        '«Essential» es imprescindible. Los grados son «degrees»: «forty degrees».'),
    ],
    respond: [
      {
        context: 'Un huésped pregunta a qué aeropuerto le conviene volar la próxima vez.',
        npc: 'Is it better to fly into Murcia or Alicante?',
        npcEs: '¿Es mejor volar a Murcia o a Alicante?',
        answer: 'Murcia airport, at Corvera, is closer, but Alicante usually has more flights.',
        wrong: [
          'Murcia is more near, but Alicante has more flies.',
          'Corvera is closer, but in Alicante there is more fly.',
        ],
        why: '«Flies» son moscas: los vuelos son «flights». El comparativo de «near» es «nearer» o «closer», no «more near».',
      },
      {
        context: 'Una huésped de un hotel de Murcia quiere visitar Cartagena en el día.',
        npc: 'Could we do a day trip to Cartagena from here?',
        npcEs: '¿Podríamos hacer una excursión de un día a Cartagena desde aquí?',
        answer: 'Definitely. It\'s about forty minutes by car, and there are trains and buses too.',
        wrong: ['Of course, it is at forty minutes in car.', 'Yes, you can make an excursion of one day.'],
        why: '«Hacer una excursión de un día» es «to do a day trip». «A cuarenta minutos en coche» es «forty minutes by car», sin «at».',
      },
    ],
  },
  {
    id: 'murcia-hotel-rp',
    title: 'Llegada tarde',
    goal: 'Resolver la llegada de un huésped cansado y con un problema',
    kind: 'roleplay',
    roleplay: {
      scene: 'Recepción de un hotel en el centro de Murcia, a las once y media de la noche. Llega Declan tras un vuelo con retraso.',
      partner: {
        name: 'Declan',
        from: 'Dublín, Irlanda',
        avatar: '👨🏼',
        voice: 'm',
        accent: 'ie',
      },
      turns: [
        {
          npc: 'Hi, sorry it\'s so late. My flight was delayed. I\'ve got a reservation.',
          es: 'Hola, perdone que sea tan tarde. Mi vuelo se retrasó. Tengo una reserva.',
        },
        {
          me: {
            answer: 'Don\'t worry at all. Welcome! Could I see your passport, please?',
            wrong: ['No problem. Give me your passport.', 'Is not a problem. The passport?'],
            hint: 'Tranquilízale, dale la bienvenida y pide el pasaporte.',
          },
        },
        {
          npc: 'Here you go. Is the restaurant still open? I\'m starving.',
          es: 'Aquí tiene. ¿Sigue abierto el restaurante? Me muero de hambre.',
        },
        {
          me: {
            answer: 'I\'m afraid the restaurant is closed, but room service is available until midnight.',
            wrong: [
              'No, the restaurant is closed. Sorry.',
              'The restaurant closed, but you can ask food in the room.',
            ],
            hint: 'Da la mala noticia con cortesía y ofrece el servicio de habitaciones.',
          },
        },
        {
          npc: 'Great, that\'ll do. What time is breakfast?',
          es: 'Genial, me vale. ¿A qué hora es el desayuno?',
        },
        {
          me: {
            answer: 'Breakfast is served from seven until half past ten, on the ground floor.',
            wrong: [
              'The breakfast is from seven to ten and half.',
              'Breakfast serves from seven in the floor zero.',
            ],
            hint: 'Di el horario del desayuno y dónde se sirve.',
          },
        },
        {
          npc: 'And I need to be at the airport on Sunday at ten in the morning.',
          es: 'Y tengo que estar en el aeropuerto el domingo a las diez de la mañana.',
        },
        {
          me: {
            answer: 'We can book you an airport transfer. It takes about thirty minutes.',
            wrong: [
              'We can reserve you a transfer, it lasts thirty minutes more or less.',
              'You can take a transfer, is thirty minutes.',
            ],
            hint: 'Ofrece reservarle un traslado y di cuánto dura.',
          },
        },
        {
          npc: 'Perfect. Let\'s do that.',
          es: 'Perfecto. Hagámoslo.',
        },
        {
          me: {
            answer: 'Done. Here\'s your key card. Is there anything else I can help you with?',
            wrong: ['Done. Take the card. Something more?', 'OK. Here is the key. You need more things?'],
            hint: 'Entrégale la tarjeta y pregunta si necesita algo más.',
          },
        },
      ],
    },
  },
];
