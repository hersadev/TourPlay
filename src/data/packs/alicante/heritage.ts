import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const heritage: Lesson[] = [
  {
    id: 'alicante-heritage-1',
    title: 'Del castillo al Palmeral',
    goal: 'Santa Bárbara, la basílica de Santa María, Elche y su Dama',
    kind: 'learn',
    phrases: [
      ph('alicante-heritage-1-1', 'Santa Bárbara Castle stands on top of Mount Benacantil.', 'El castillo de Santa Bárbara se alza en lo alto del monte Benacantil.', 'stands on top of',
        '«Stand» es estar en pie, pero se usa mucho para edificios: «the castle stands on a hill».'),
      ph('alicante-heritage-1-2', 'From the castle walls, you can see the whole bay.', 'Desde las murallas del castillo se ve toda la bahía.', 'walls',
        'Las murallas de un castillo o de una ciudad son «walls» (o «city walls»).'),
      ph('alicante-heritage-1-3', 'The Basilica of Santa María has a Gothic interior and a Baroque front.', 'La basílica de Santa María tiene un interior gótico y una fachada barroca.', 'Gothic interior',
        'Los estilos van con mayúscula en inglés: Gothic, Baroque, Renaissance.'),
      ph('alicante-heritage-1-4', 'The Palm Grove of Elche is a UNESCO World Heritage Site.', 'El Palmeral de Elche es Patrimonio de la Humanidad de la UNESCO.', 'World Heritage Site',
        '«Palm grove» es un palmeral; «grove», un bosquecillo de árboles plantados.'),
      ph('alicante-heritage-1-5', 'The Lady of Elche was found by chance by a young farm worker.', 'La Dama de Elche la encontró por casualidad un joven jornalero.', 'by chance',
        '«By chance» es por casualidad. «Casualty» es una víctima o, en el Reino Unido, urgencias: falso amigo.'),
      ph('alicante-heritage-1-6', 'The original bust is in Madrid, but there is a replica in Elche.', 'El busto original está en Madrid, pero en Elche hay una réplica.', 'replica'),
    ],
    respond: [
      {
        context: 'Una visitante quiere ver la Dama de Elche en Alicante.',
        npc: 'Is the Lady of Elche in one of the museums here?',
        npcEs: '¿La Dama de Elche está en alguno de los museos de aquí?',
        answer: "I'm afraid the original is in Madrid, but you can see a replica in Elche.",
        wrong: ['No, she is not here. She is in Madrid, sorry for the inconvenients.', 'The original is in Madrid. Here there is only a copy, it is not interesting.'],
        why: '«I\'m afraid…» suaviza la mala noticia. «Inconvenience» no tiene plural así, y nunca le restes valor a lo que sí puede ver.',
      },
      {
        context: 'Un grupo pregunta cuánto tiempo hace falta para el castillo.',
        npc: 'How long do we need for the castle?',
        npcEs: '¿Cuánto tiempo necesitamos para el castillo?',
        answer: 'Allow about an hour and a half to see it properly.',
        wrong: ['You need one hour and half for see it well.', 'It takes about an hour and a half for visit it.'],
        why: '«Allow» es «cuenta con». Se dice «an hour and a half», y detrás va «to see», no «for see».',
      },
    ],
  },
  {
    id: 'alicante-heritage-rp',
    title: 'Guía en Santa Bárbara',
    goal: 'Llevar a un grupo por el castillo y contestar sus preguntas',
    kind: 'roleplay',
    roleplay: {
      scene: 'Patio de armas del castillo de Santa Bárbara. Guías a un grupo pequeño; Siobhán, profesora de historia, pregunta mucho.',
      partner: { name: 'Siobhán', from: 'Cork, Irlanda', avatar: '👩🏻‍🦰', voice: 'f', accent: 'ie' },
      turns: [
        { npc: 'This place is huge! How old is the castle?', es: '¡Esto es enorme! ¿Qué antigüedad tiene el castillo?' },
        {
          me: {
            answer: 'The first fortress was built by the Muslims, but most of what you see is from later centuries.',
            wrong: ['The first fortress was constructed for the Muslims, but the most is more modern.', 'It is very old, more or less of the Arabs.'],
            hint: 'Explica que el origen es musulmán y que casi todo es posterior.',
          },
        },
        { npc: "Interesting. And why is it called Santa Bárbara?", es: 'Interesante. ¿Y por qué se llama Santa Bárbara?' },
        {
          me: {
            answer: "Legend has it that the Christians took it on Saint Barbara's Day, in twelve forty-eight.",
            wrong: ['The legend says that the Christians conquered it the day of Saint Barbara.', 'Because the Christians won it in the Saint Barbara.'],
            hint: 'Cuenta la leyenda del nombre.',
          },
        },
        { npc: "Lovely story. Can we go up to the top part?", es: 'Bonita historia. ¿Podemos subir a la parte de arriba?' },
        {
          me: {
            answer: 'Yes, follow me. Mind the steps, they can be slippery.',
            wrong: ['Yes, follow me. Attention to the stairs, they are slippy.', 'Yes, but be careful with the scales.'],
            hint: 'Llévalos arriba y avisa de los escalones.',
          },
        },
        { npc: "Wow, what a view. Is that an island out there?", es: '¡Qué vista! ¿Eso de ahí es una isla?' },
        {
          me: {
            answer: "Yes, that's Tabarca. There are boats from the port if you'd like to visit it.",
            wrong: ['Yes, is Tabarca. There are boats in the port if you want to know it.', 'Yes, Tabarca. You can go with a boat of the port.'],
            hint: 'Di qué isla es y cómo se va.',
          },
        },
        { npc: "Brilliant. Thanks so much, you've been great.", es: 'Genial. Muchísimas gracias, ha sido estupendo.' },
        {
          me: {
            answer: "Thank you, it's been a pleasure. Enjoy the rest of your visit!",
            wrong: ['Thanks to you. It was a pleasure. Enjoy the rest!', 'No, thank you. Have a nice rest.'],
            hint: 'Despídete del grupo con cortesía.',
          },
        },
      ],
    },
  },
];
