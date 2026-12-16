import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const cruise: Lesson[] = [
  {
    id: 'alicante-cruise-1',
    title: 'Escala en Alicante',
    goal: 'Del barco al centro, excursiones a Elche y Guadalest',
    kind: 'learn',
    phrases: [
      ph('alicante-cruise-1-1', 'The cruise terminal is a short walk from the city centre.', 'La terminal de cruceros está a un paseo del centro de la ciudad.', 'short walk',
        '«A short walk» suena mejor que dar minutos exactos, que cambian según quién camine.'),
      ph('alicante-cruise-1-2', 'A shuttle bus takes passengers from the ship to the port entrance.', 'Un autobús lanzadera lleva a los pasajeros del barco a la entrada del puerto.', 'shuttle bus'),
      ph('alicante-cruise-1-3', 'A popular shore excursion goes to the palm groves of Elche.', 'Una excursión en tierra muy popular va a los palmerales de Elche.', 'shore excursion',
        '«Shore excursion» es la excursión que se hace en tierra durante la escala.'),
      ph('alicante-cruise-1-4', 'Guadalest is a mountain village with a castle on a rock.', 'Guadalest es un pueblo de montaña con un castillo sobre una roca.', 'mountain village'),
      ph('alicante-cruise-1-5', 'Please be back on board at least half an hour before departure.', 'Por favor, vuelvan a bordo al menos media hora antes de la salida.', 'on board'),
      ph('alicante-cruise-1-6', 'Alicante has often been the start port of The Ocean Race.', 'Alicante ha sido a menudo el puerto de salida de The Ocean Race.', 'start port',
        'The Ocean Race (antes Volvo Ocean Race) es la gran regata de vuelta al mundo.'),
    ],
    respond: [
      {
        context: 'Una pasajera pregunta si se puede ir andando al casco antiguo.',
        npc: 'Can we walk to the old town from the ship?',
        npcEs: '¿Podemos ir andando al casco antiguo desde el barco?',
        answer: "Yes, it's about a fifteen-minute walk along the seafront.",
        wrong: ["Yes, it's fifteen minutes walking for the seafront.", 'Yes, you can go on foot, are fifteen minutes.'],
        why: '«A fifteen-minute walk» lleva guion y «minute» en singular. «Along the seafront» es «por el paseo marítimo».',
      },
      {
        context: 'Un pasajero teme que la excursión vuelva tarde.',
        npc: 'What happens if the excursion is late getting back?',
        npcEs: '¿Qué pasa si la excursión vuelve tarde?',
        answer: "If you're on one of the ship's excursions, the ship will wait for you.",
        wrong: ["Don't worry, the ship always waits everybody.", 'If you are late, it is your problem.'],
        why: 'Es la regla de las navieras: el barco espera a sus propias excursiones, no a quien va por libre. «Wait» lleva «for».',
      },
    ],
  },
  {
    id: 'alicante-cruise-rp',
    title: 'Seis horas en tierra',
    goal: 'Aconsejar a una pareja de cruceristas con poco tiempo',
    kind: 'roleplay',
    roleplay: {
      scene: 'Punto de información a la salida de la terminal de cruceros. Llegan Linda y su marido, de un barco que zarpa a las cinco.',
      partner: { name: 'Linda', from: 'Tampa, Florida (EE. UU.)', avatar: '👩🏼', voice: 'f', accent: 'us' },
      turns: [
        { npc: "Hi! We're on the ship until five. What can we do in six hours?", es: '¡Hola! El barco sale a las cinco. ¿Qué podemos hacer en seis horas?' },
        {
          me: {
            answer: 'You have time for the castle, the old town and a long lunch by the sea.',
            wrong: ['You have time of the castle, the old town and to eat in the sea.', 'In six hours you can make the castle and the old town.'],
            hint: 'Propón un plan que quepa en seis horas.',
          },
        },
        { npc: "Sounds great. My husband has a bad back, though. Is the castle a hard climb?", es: 'Suena genial. Pero mi marido tiene mal la espalda. ¿Es dura la subida al castillo?' },
        {
          me: {
            answer: "Not at all. There's a lift that takes you straight up to the top.",
            wrong: ['Nothing. There is an elevator that goes directly up.', 'No, he can go up with the lift without problem.'],
            hint: 'Tranquilízala: hay ascensor.',
          },
        },
        { npc: 'Perfect. Do they take dollars in the restaurants?', es: 'Perfecto. ¿En los restaurantes aceptan dólares?' },
        {
          me: {
            answer: "I'm afraid not, but you can pay by card almost everywhere.",
            wrong: ['No, they only accept euros, sorry.', "I'm afraid not, but you can pay with card in almost all the places."],
            hint: 'Di que no, y ofrece la alternativa.',
          },
        },
        { npc: 'Good to know. How do we get back to the ship from the castle?', es: 'Bueno saberlo. ¿Cómo volvemos al barco desde el castillo?' },
        {
          me: {
            answer: 'Take the lift down and walk along the seafront. Allow about twenty minutes.',
            wrong: ['Go down with the lift and walk for the seafront, twenty minutes more or less.', 'Down with the lift, and then the promenade, it is near.'],
            hint: 'Explica la vuelta y cuánto tiempo calcular.',
          },
        },
        { npc: "Great. Thank you so much!", es: '¡Genial! ¡Muchas gracias!' },
        {
          me: {
            answer: 'My pleasure. Have a lovely day, and remember, back on board by half past four!',
            wrong: ['Of nothing. Have a nice day and remember the ship!', 'You are welcome. Be in the ship at four thirty, please.'],
            hint: 'Despídete y recuérdale la hora de volver.',
          },
        },
      ],
    },
  },
];
