import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const rural: Lesson[] = [
  {
    id: 'alicante-rural-1',
    title: 'Vinos y pueblos de interior',
    goal: 'Monastrell y Fondillón, Moscatel, cerezos en flor y el turrón de Jijona',
    kind: 'learn',
    phrases: [
      ph('alicante-rural-1-1', 'Monastrell is the main red grape of the Alicante wine region.', 'La monastrell es la principal uva tinta de la denominación de origen Alicante.', 'red grape'),
      ph('alicante-rural-1-2', 'Fondillón is a rare wine that is aged for at least ten years.', 'El fondillón es un vino singular que envejece al menos diez años.', 'aged for at least ten years',
        '«Aged» es envejecido, criado en barrica. «Old wine» sonaría a vino pasado.'),
      ph('alicante-rural-1-3', 'Moscatel grapes from the Marina Alta are used for sweet wine and raisins.', 'La uva moscatel de la Marina Alta se usa para vino dulce y pasas.', 'raisins',
        '«Raisin» es pasa, no uva: falso amigo. Uva es «grape».'),
      ph('alicante-rural-1-4', 'In spring, the cherry trees of the Vall de Gallinera are in blossom.', 'En primavera, los cerezos de la Vall de Gallinera están en flor.', 'in blossom'),
      ph('alicante-rural-1-5', 'Guadalest gets very busy at midday, so it is best to go early.', 'Guadalest se llena a mediodía, así que es mejor ir temprano.', 'gets very busy'),
      ph('alicante-rural-1-6', 'In Jijona you can visit a turrón factory and its museum.', 'En Jijona puedes visitar una fábrica de turrón y su museo.', 'factory'),
    ],
    respond: [
      {
        context: 'Un visitante pregunta si el fondillón es dulce.',
        npc: 'Is Fondillón a dessert wine, like port?',
        npcEs: '¿El fondillón es un vino de postre, como el oporto?',
        answer: "Not exactly. It's naturally rich and smooth, but it isn't fortified like port.",
        wrong: ['No exactly. It is sweet naturally but they do not put alcohol like the port.', 'Yes, it is the same as port but from Alicante.'],
        why: '«Fortified» es encabezado (con alcohol añadido), como el oporto. «Not exactly», no «no exactly».',
      },
      {
        context: 'Una pareja pregunta cuándo ir a ver los cerezos.',
        npc: 'When is the best time to see the cherry blossom?',
        npcEs: '¿Cuándo es mejor ir a ver los cerezos en flor?',
        answer: 'Usually from mid-March to early April, but it depends on the weather.',
        wrong: ['Normally since the middle of March until the beginning of April, depends of the weather.', 'In March or April, it depends.'],
        why: '«From mid-March to early April» es la forma natural de dar un periodo. Y «depends on», no «depends of».',
      },
    ],
  },
  {
    id: 'alicante-rural-rp',
    title: 'Una bodega en el Vinalopó',
    goal: 'Guiar una cata para una pareja canadiense',
    kind: 'roleplay',
    roleplay: {
      scene: 'Sala de catas de una bodega familiar en el valle del Vinalopó. Llegan Marc y su mujer, que hacen una ruta del vino por la Costa Blanca.',
      partner: { name: 'Marc', from: 'Montreal, Canadá', avatar: '👨🏻', voice: 'm', accent: 'ca' },
      turns: [
        { npc: "Hi there. We booked the tasting at eleven. We're a bit early!", es: 'Hola. Reservamos la cata de las once. ¡Llegamos un poco pronto!' },
        {
          me: {
            answer: 'No problem at all. Welcome! While we wait for the group, would you like to see the vineyard?',
            wrong: ['No problem. Welcome! While we wait the group, do you want to see the vineyard?', 'It is not a problem. Meanwhile you can see the vines if you want.'],
            hint: 'Dales la bienvenida y ofréceles ver el viñedo.',
          },
        },
        { npc: "We'd love to. These vines look very old.", es: 'Nos encantaría. Estas cepas parecen muy viejas.' },
        {
          me: {
            answer: "Some are over fifty years old. They're Monastrell, the main grape here.",
            wrong: ['Some have more than fifty years. They are Monastrell, the principal grape.', 'Yes, they are old, of fifty years, Monastrell.'],
            hint: 'Di su edad y la variedad.',
          },
        },
        { npc: "And what's special about Fondillón? Everyone tells us to try it.", es: '¿Y qué tiene de especial el fondillón? Todos nos dicen que lo probemos.' },
        {
          me: {
            answer: "It's made from very ripe grapes and aged in old barrels for at least ten years.",
            wrong: ['It is made with grapes very mature and it is aged in old barrels minimum ten years.', 'It is a very old wine, more than ten years in barrels.'],
            hint: 'Explica cómo se hace el fondillón.',
          },
        },
        { npc: "Wow. Can we take some bottles back to Canada?", es: '¡Vaya! ¿Podemos llevarnos unas botellas a Canadá?' },
        {
          me: {
            answer: "Yes, and we can pack them in protective boxes for your suitcase.",
            wrong: ['Yes, and we can wrap them in special boxes for the luggage.', 'Yes, we put them in boxes for the suitcase, no problem.'],
            hint: 'Di que sí y ofrece embalarlas.',
          },
        },
        { npc: "Fantastic. This has been a highlight of our trip.", es: 'Fantástico. Esto ha sido de lo mejor del viaje.' },
        {
          me: {
            answer: "I'm so glad to hear that. Thank you for coming, and safe travels!",
            wrong: ['I am very happy to hear it. Thanks for come and good travel!', 'Thank you. Good trip!'],
            hint: 'Agradece la visita y despídete.',
          },
        },
      ],
    },
  },
];
