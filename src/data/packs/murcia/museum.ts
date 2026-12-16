import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const museum: Lesson[] = [
  {
    id: 'murcia-museum-1',
    title: 'Museos de Murcia y Cartagena',
    goal: 'Salzillo, el ARQUA, el Hidráulico y el Museo de la Ciencia y el Agua',
    kind: 'learn',
    phrases: [
      ph('murcia-museum-1-1', 'ARQUA is dedicated to underwater archaeology.', 'El ARQUA está dedicado a la arqueología subacuática.', 'underwater archaeology',
        '«Archaeology» se escribe con «ae» en el Reino Unido y se pronuncia «ar-kee-OL-o-jee».'),
      ph('murcia-museum-1-2', 'Francisco Salzillo was an eighteenth-century Baroque sculptor.', 'Francisco Salzillo fue un escultor barroco del siglo XVIII.', 'Baroque',
        '«Eighteenth-century» lleva guion cuando va delante del nombre, como adjetivo.'),
      ph('murcia-museum-1-3', 'Salzillo\'s processional figures are carried through the streets on Good Friday morning.', 'Los pasos de Salzillo salen en procesión la mañana de Viernes Santo.', 'Good Friday',
        'Viernes Santo es «Good Friday»; Jueves Santo, «Maundy Thursday»; Domingo de Ramos, «Palm Sunday».'),
      ph('murcia-museum-1-4', 'The Hydraulic Museum is housed in an old mill on the river.', 'El Museo Hidráulico está en un antiguo molino junto al río.', 'housed',
        '«To be housed in» es «estar instalado en» un edificio.'),
      ph('murcia-museum-1-5', 'The Science and Water Museum also has a planetarium.', 'El Museo de la Ciencia y el Agua tiene también un planetario.', 'planetarium'),
      ph('murcia-museum-1-6', 'Entry to the Archaeological Museum of Murcia is free.', 'La entrada al Museo Arqueológico de Murcia es gratuita.', 'Entry',
        '«Entry» o «admission»: la entrada como acceso. La entrada impresa es «ticket».'),
    ],
    respond: [
      {
        context: 'Una pareja entra en la sala del Belén de Salzillo.',
        npc: 'Is all of this the work of one artist?',
        npcEs: '¿Todo esto es obra de un solo artista?',
        answer: 'Most of it, yes. Salzillo and his workshop made it in the eighteenth century.',
        wrong: ['Yes, it was made by Salzillo in the century eighteen.', 'Yes, all is of Salzillo.'],
        why: 'Los siglos se dicen con ordinal delante: «the eighteenth century». «All is of Salzillo» es un calco: «It\'s all by Salzillo».',
      },
      {
        context: 'Un turista pregunta dónde ver los pasos de Salzillo.',
        npc: 'Where can we see Salzillo\'s sculptures?',
        npcEs: '¿Dónde podemos ver las esculturas de Salzillo?',
        answer: 'In the Salzillo Museum, and on Good Friday morning they\'re carried through the streets.',
        wrong: [
          'In the museum of Salzillo, and in the Holy Week they go for the streets.',
          'In the Salzillo Museum. On Holy Friday they make a procession.',
        ],
        why: 'Viernes Santo es «Good Friday», no «Holy Friday». Y «por las calles» es «through the streets».',
      },
    ],
  },
  {
    id: 'murcia-museum-rp',
    title: 'Taquilla del ARQUA',
    goal: 'Atender a una pareja jubilada de principio a fin',
    kind: 'roleplay',
    roleplay: {
      scene: 'Museo Nacional de Arqueología Subacuática (ARQUA), en el puerto de Cartagena. Llega Peter con su mujer, ambos jubilados.',
      partner: {
        name: 'Peter',
        from: 'Bristol, Reino Unido',
        avatar: '👴🏻',
        voice: 'm',
      },
      turns: [
        {
          npc: 'Good afternoon. Two tickets, please. We are both retired.',
          es: 'Buenas tardes. Dos entradas, por favor. Los dos estamos jubilados.',
        },
        {
          me: {
            answer: 'Good afternoon. Entry is free for pensioners. Could I see some ID, please?',
            wrong: ['Good afternoon. For old people it is gratis. Your documents?', 'Hello. Give me your identity.'],
            hint: 'Saluda, di que los jubilados entran gratis y pide un documento.',
          },
        },
        {
          npc: 'Of course, here are our passports. Is there an audio guide in English?',
          es: 'Claro, aquí tiene los pasaportes. ¿Hay audioguía en inglés?',
        },
        {
          me: {
            answer: 'Yes, audio guides are available in English. They are included in the price.',
            wrong: ['Yes, there are audioguides in English, inclusive.', 'Yes, we have. Is free.'],
            hint: 'Di que sí hay y que van incluidas.',
          },
        },
        {
          npc: 'Wonderful. What shouldn\'t we miss?',
          es: 'Estupendo. ¿Qué no deberíamos perdernos?',
        },
        {
          me: {
            answer: 'Don\'t miss the Phoenician section. Some of the finds are over two thousand five hundred years old.',
            wrong: [
              'You can\'t lose the Phoenician part, the finds have two thousand five hundred years.',
              'Don\'t lose the section Phoenician.',
            ],
            hint: 'Recomienda la sala fenicia y di la antigüedad de las piezas.',
          },
        },
        {
          npc: 'And can I take my rucksack in?',
          es: '¿Y puedo entrar con la mochila?',
        },
        {
          me: {
            answer: 'I\'m afraid large bags must be left in the lockers, just on your left.',
            wrong: ['No, you have to leave it in the consign.', 'No, the bags are forbidden.'],
            hint: 'Dile con cortesía que deje la mochila en las taquillas.',
          },
        },
        {
          npc: 'No problem. What time do you close?',
          es: 'Sin problema. ¿A qué hora cierran?',
        },
        {
          me: {
            answer: 'We close at three today, but last admission is at a quarter past two.',
            wrong: [
              'We close at three, but the last entrance is two and quarter.',
              'At three. The last enter is at two fifteen.',
            ],
            hint: 'Di la hora de cierre y la de última entrada.',
          },
        },
      ],
    },
  },
];
