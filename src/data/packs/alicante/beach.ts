import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const beach: Lesson[] = [
  {
    id: 'alicante-beach-1',
    title: 'Playas, calas e islas',
    goal: 'San Juan, Benidorm, Tabarca, las calas y las dunas de Guardamar',
    kind: 'learn',
    phrases: [
      ph('alicante-beach-1-1', 'San Juan beach is about seven kilometres long.', 'La playa de San Juan mide unos siete kilómetros.', 'kilometres long',
        'En británico, «kilometres»; en americano, «kilometers».', ['San Juan beach is about seven kilometers long.']),
      ph('alicante-beach-1-2', 'Boats to Tabarca leave from the port of Alicante and from Santa Pola.', 'Los barcos a Tabarca salen del puerto de Alicante y de Santa Pola.', 'Boats'),
      ph('alicante-beach-1-3', 'Tabarca is a marine reserve, so there are strict rules for fishing.', 'Tabarca es una reserva marina, así que hay normas estrictas para pescar.', 'marine reserve'),
      ph('alicante-beach-1-4', 'Benidorm has two main beaches, Levante and Poniente.', 'Benidorm tiene dos playas principales, Levante y Poniente.', 'main beaches'),
      ph('alicante-beach-1-5', 'The coves near Jávea are beautiful, but parking is difficult in summer.', 'Las calas de Jávea son preciosas, pero en verano cuesta aparcar.', 'coves',
        '«Cove» es una cala. «Bay» es una bahía, más grande.'),
      ph('alicante-beach-1-6', 'The pine forest behind the dunes of Guardamar was planted to stop the sand.', 'El pinar detrás de las dunas de Guardamar se plantó para frenar la arena.', 'dunes'),
    ],
    respond: [
      {
        context: 'Una familia pregunta si en Tabarca hay sitio para comer.',
        npc: 'Are there any restaurants on Tabarca, or should we take a picnic?',
        npcEs: '¿Hay restaurantes en Tabarca o llevamos comida?',
        answer: 'There are several restaurants, and the fish stew is very good. In August, book a table.',
        wrong: ['There are some restaurants, the caldero is very rich. In August reserve.', 'Yes, there are restaurants, but you must bring food for if they are full.'],
        why: '«Rich» para la comida significa pesado o con mucha grasa; para decir que está bueno, «very good» o «delicious».',
      },
      {
        context: 'Un turista pregunta si hay socorrista en la playa.',
        npc: 'Is there a lifeguard on this beach?',
        npcEs: '¿Hay socorrista en esta playa?',
        answer: 'Yes, in summer there are lifeguards from eleven to seven.',
        wrong: ['Yes, in summer there is lifeguards since eleven until seven.', 'Yes, there are socorrists from eleven to seven.'],
        why: '«From… to…» para un horario. «Since» es «desde» en el sentido de «desde entonces hasta ahora».',
      },
    ],
  },
  {
    id: 'alicante-beach-rp',
    title: 'Una familia en Benidorm',
    goal: 'Recomendar playa y excursión a una familia británica',
    kind: 'roleplay',
    roleplay: {
      scene: 'Recepción de un hotel de Benidorm, en julio. Baja Gemma con sus dos hijos pequeños, lista para la playa.',
      partner: { name: 'Gemma', from: 'Mánchester, Inglaterra', avatar: '👩🏻', voice: 'f' },
      turns: [
        { npc: "Morning! Which beach is best with little ones?", es: '¡Buenos días! ¿Qué playa es mejor con niños pequeños?' },
        {
          me: {
            answer: 'Levante is just across the road. The water is shallow and calm in the morning.',
            wrong: ['Levante is crossing the street. The water is not profound and calm in the morning.', 'Go to Levante, is very near and the water is quiet.'],
            hint: 'Recomienda Levante y por qué va bien con niños.',
          },
        },
        { npc: 'Lovely. Can we hire sunbeds and an umbrella there?', es: '¡Bien! ¿Allí se pueden alquilar hamacas y sombrilla?' },
        {
          me: {
            answer: "Yes, there are sunbeds to hire along the beach. They're about ten euros each.",
            wrong: ['Yes, you can rent hammocks in the beach for ten euros.', 'Yes, there are beds of sun. Ten euros every one.'],
            hint: 'Di que sí y cuánto cuestan.',
          },
        },
        { npc: "Great. The kids want to see an island. Is there one near here?", es: 'Genial. Los niños quieren ver una isla. ¿Hay alguna cerca?' },
        {
          me: {
            answer: "There's a boat to Benidorm Island from the port. It has a glass bottom, so you can see the fish.",
            wrong: ['There is a boat to the island from the port with the floor of glass to see the fishes.', 'In the port there is a boat. It is transparent, you see fish.'],
            hint: 'Propón el barco a la isla de Benidorm.',
          },
        },
        { npc: "They'll love that! Anything we should be careful about?", es: '¡Les encantará! ¿Algo con lo que debamos tener cuidado?' },
        {
          me: {
            answer: 'The midday sun is very strong. Use plenty of sun cream and keep them in the shade.',
            wrong: ['The sun at midday is very hard. Put them a lot of cream and shadow.', 'Careful with the sun, put solar protection and go to the shadow.'],
            hint: 'Avisa del sol del mediodía.',
          },
        },
        { npc: "Will do. Thanks ever so much!", es: '¡Lo haremos! ¡Muchísimas gracias!' },
        {
          me: {
            answer: "You're welcome. Have a fantastic day at the beach!",
            wrong: ['Of nothing. Good day of beach!', 'Welcome. Enjoy you the beach!'],
            hint: 'Despídete deseándoles un buen día.',
          },
        },
      ],
    },
  },
];
