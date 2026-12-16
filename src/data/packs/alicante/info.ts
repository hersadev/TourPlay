import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const info: Lesson[] = [
  {
    id: 'alicante-info-1',
    title: 'Alicante a pie',
    goal: 'La Explanada, el castillo, el barrio de Santa Cruz y el TRAM',
    kind: 'learn',
    phrases: [
      ph('alicante-info-1-1', "The Explanada is the city's seafront promenade.", 'La Explanada es el paseo marítimo de la ciudad.', 'promenade',
        '«Promenade» es un paseo junto al mar. En el Reino Unido también se dice «the seafront».'),
      ph('alicante-info-1-2', 'You can take the lift up to the castle from Postiguet beach.', 'Puedes subir al castillo en ascensor desde la playa del Postiguet.', 'lift',
        '«Lift» en británico; «elevator» en americano.', ['You can take the elevator up to the castle from Postiguet beach.']),
      ph('alicante-info-1-3', 'The old quarter of Santa Cruz is full of narrow streets and steps.', 'El barrio antiguo de Santa Cruz está lleno de calles estrechas y escaleras.', 'old quarter',
        '«Quarter» es un barrio con carácter propio: «the old quarter», «the Jewish quarter».'),
      ph('alicante-info-1-4', 'The Central Market is a great place to try local produce.', 'El Mercado Central es un sitio estupendo para probar productos de la tierra.', 'local produce',
        '«Produce» (sustantivo, acento en la primera sílaba) son los productos del campo. No es «product».'),
      ph('alicante-info-1-5', 'The main tram stop is at Luceros, five minutes from here.', 'La parada principal del tranvía está en Luceros, a cinco minutos de aquí.', 'tram stop'),
      ph('alicante-info-1-6', 'Most small shops close for a few hours in the afternoon.', 'La mayoría de las tiendas pequeñas cierran unas horas por la tarde.', 'close for a few hours',
        'Muchos turistas no lo esperan. Avisarlo evita una mala tarde.'),
    ],
    respond: [
      {
        context: 'Una turista con problemas de rodilla pregunta cómo subir al castillo.',
        npc: "Is there an easy way to get up to the castle? My knees aren't great.",
        npcEs: '¿Hay una forma fácil de subir al castillo? Mis rodillas no están muy bien.',
        answer: "Yes, there's a lift inside the mountain. The entrance is opposite Postiguet beach.",
        wrong: [
          'Yes, there is an elevator in the interior of the mountain, in front the beach.',
          'Yes, you can ascend with the lift that is in front of the beach.',
        ],
        why: '«Opposite» es «enfrente de» (al otro lado de la calle). «Ascend» suena muy formal: lo natural es «go up».',
      },
      {
        context: 'Una pareja solo tiene una tarde en la ciudad.',
        npc: "We've only got one afternoon. What would you recommend?",
        npcEs: 'Solo tenemos una tarde. ¿Qué nos recomienda?',
        answer: "I'd walk along the Explanada, then go up to the castle for the sunset.",
        wrong: ['I recommend you to walk the Explanada and to go up the castle.', 'You must to walk on the Explanada and after the castle.'],
        why: '«Recommend you to…» es un calco: di «I\'d…» o «I\'d recommend walking…». Y «must» va sin «to».',
      },
    ],
  },
  {
    id: 'alicante-info-rp',
    title: 'Mostrador junto a la Explanada',
    goal: 'Orientar a una visitante que llega por primera vez',
    kind: 'roleplay',
    roleplay: {
      scene: 'La oficina de turismo junto a la Explanada, una mañana de octubre. Entra Camille, que acaba de llegar en el tren.',
      partner: { name: 'Camille', from: 'Lyon, Francia', avatar: '👩🏻', voice: 'f', accent: 'fr' },
      turns: [
        { npc: "Hello! It's my first time in Alicante. Do you have a map of the city?", es: '¡Hola! Es mi primera vez en Alicante. ¿Tiene un plano de la ciudad?' },
        {
          me: {
            answer: "Of course. Here you are. We're here, at the start of the Explanada.",
            wrong: ['Of course. Take. We are here, in the beginning of the Explanada.', 'Yes, here is a plane of the city.'],
            hint: 'Dale el plano y sitúala en él.',
          },
        },
        { npc: 'Thank you. What is the thing I must not miss?', es: 'Gracias. ¿Qué es lo que no me puedo perder?' },
        {
          me: {
            answer: "The castle of Santa Bárbara. The views over the bay are amazing, and it's free.",
            wrong: ['The castle. The views are very impressive and is gratis.', 'You cannot lose the castle, it is free of charge entrance.'],
            hint: 'Recomienda el castillo y sus vistas.',
          },
        },
        { npc: 'Is it far? I have a heavy bag.', es: '¿Está lejos? Llevo una bolsa pesada.' },
        {
          me: {
            answer: "We can keep your bag here until two. The lift to the castle is ten minutes' walk.",
            wrong: ['We can guard your bag here until two.', 'You can leave the bag but we are not responsible of it.'],
            hint: 'Ofrece guardarle la bolsa y di dónde está el ascensor.',
          },
        },
        { npc: "That's very kind. And where can I eat a good rice for lunch?", es: 'Qué amable. ¿Y dónde puedo comer un buen arroz?' },
        {
          me: {
            answer: "Try the restaurants near the Central Market. Order the arroz a banda if you like fish.",
            wrong: ['Go to near the market. The rice is very typical, you must eat it.', 'In the market zone there are many rices. Ask the banda.'],
            hint: 'Recomienda una zona y un plato.',
          },
        },
        { npc: 'Perfect. Thank you for your help!', es: '¡Perfecto! Gracias por su ayuda.' },
        {
          me: {
            answer: "You're welcome. Enjoy your stay, and come back if you need anything.",
            wrong: ['Of nothing. Enjoy and come back when you want.', 'No problem. Good stay!'],
            hint: 'Despídete y ofrécele volver.',
          },
        },
      ],
    },
  },
];
