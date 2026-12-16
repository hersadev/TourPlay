import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const mice: Lesson[] = [
  {
    id: 'murcia-mice-1',
    title: 'Congresos en Murcia y Cartagena',
    goal: 'Las sedes, el clima como argumento y los viajes de incentivo',
    kind: 'learn',
    phrases: [
      ph('murcia-mice-1-1', 'The Víctor Villegas Conference Centre is a short walk from the city centre.', 'El Centro de Congresos Víctor Villegas está a un paseo del centro de la ciudad.', 'Conference Centre',
        'Británico «centre», americano «center». «A short walk from» es «a poca distancia a pie de».'),
      ph('murcia-mice-1-2', 'In Cartagena, El Batel is right on the waterfront, by the port.', 'En Cartagena, El Batel está en primera línea, junto al puerto.', 'waterfront',
        '«Waterfront» es la zona que da al mar o al puerto.'),
      ph('murcia-mice-1-3', 'Delegates can fly into Corvera, about twenty-five minutes from Murcia.', 'Los congresistas pueden volar a Corvera, a unos veinticinco minutos de Murcia.', 'fly into',
        '«To fly into» es llegar en avión a un sitio; «to fly out of», salir de él.'),
      ph('murcia-mice-1-4', 'The weather means you can plan outdoor events most of the year.', 'Con este clima se pueden organizar actos al aire libre casi todo el año.', 'outdoor events',
        '«Outdoor» va delante del nombre; detrás del verbo se dice «outdoors»: «held outdoors».'),
      ph('murcia-mice-1-5', 'For incentive trips, the Region combines golf, sailing and wine.', 'Para los viajes de incentivo, la Región combina golf, vela y vino.', 'combines',
        'Al vender un destino, una lista corta de tres cosas concretas funciona mejor que un adjetivo.'),
    ],
    respond: [
      {
        context: 'Una agencia británica busca sede en Murcia para un congreso médico de ochocientas personas.',
        npc: 'We\'re looking for a venue in Murcia for about eight hundred delegates.',
        npcEs: 'Buscamos una sede en Murcia para unos ochocientos congresistas.',
        answer: 'The Víctor Villegas Conference Centre would be ideal. It\'s a short walk from the city centre.',
        wrong: ['The Víctor Villegas is ideal, it is at a walk of the centre.', 'I recommend you the Congress Palace Víctor Villegas, very near of the centre.'],
        why: '«A short walk from» es la forma natural de decir que algo está cerca a pie. «Recommend» no lleva persona detrás, y «near of» lleva una preposición de más.',
      },
      {
        context: 'Un organizador pregunta si se puede hacer la cena de gala al aire libre en mayo.',
        npc: 'Could we hold the gala dinner outdoors in May?',
        npcEs: '¿Podríamos hacer la cena de gala al aire libre en mayo?',
        answer: 'Definitely. You can plan outdoor events most of the year here, but we\'d keep an indoor option just in case.',
        wrong: ['Of course, here it never rains. No problem.', 'Yes, in May always makes good weather here.'],
        why: 'Nunca prometas el tiempo: ofrece un plan B («an indoor option»). Y el buen tiempo no se «hace»: «the weather is good».',
      },
    ],
  },
  {
    id: 'murcia-mice-rp',
    title: 'Visita de inspección',
    goal: 'Enseñar una sede a una organizadora de congresos',
    kind: 'roleplay',
    roleplay: {
      scene: 'El Batel, en Cartagena. Enseñas el edificio a Siobhan, que organiza un congreso de trescientas personas para una empresa irlandesa.',
      partner: { name: 'Siobhan', from: 'Cork, Irlanda', avatar: '👩🏻', voice: 'f', accent: 'ie' },
      turns: [
        { npc: 'What a building! Is the main auditorium big enough for three hundred?', es: '¡Qué edificio! ¿Es el auditorio principal lo bastante grande para trescientas personas?' },
        {
          me: {
            answer: 'Yes, easily. And there are smaller rooms for the breakout sessions.',
            wrong: ['Yes, sure, it enters more than three hundred.', 'Yes, it has capacity for more persons.'],
            hint: 'Confirma la capacidad y menciona las salas pequeñas.',
          },
        },
        { npc: 'Great. We\'ll need interpreting into Spanish for some sessions.', es: 'Genial. Necesitaremos interpretación al español en algunas sesiones.' },
        {
          me: {
            answer: 'No problem. Simultaneous interpreting can be arranged, with headsets for everyone.',
            wrong: ['No problem, we put translators simultaneous and earphones.', 'Is possible, we have traduction with the headphones.'],
            hint: 'Confirma que se puede organizar la interpretación simultánea con receptores.',
          },
        },
        { npc: 'And for the first evening, something special for the delegates?', es: 'Y para la primera noche, ¿algo especial para los congresistas?' },
        {
          me: {
            answer: 'We could organise a welcome drink on a boat in the harbour, with views of the city.',
            wrong: ['We can do a cocktail in a boat in the port, is very nice.', 'We make a welcome in a ship, with views to the city.'],
            hint: 'Propón un cóctel de bienvenida en barco por el puerto.',
          },
        },
        { npc: 'Lovely idea. How far are the hotels?', es: 'Qué buena idea. ¿A qué distancia están los hoteles?' },
        {
          me: {
            answer: 'Most hotels in the centre are within walking distance, but we can arrange coaches too.',
            wrong: ['The hotels are near, at five minutes walking.', 'Is near, they can go walking or in bus.'],
            hint: 'Explica que los hoteles están cerca a pie y ofrece autocares.',
          },
        },
        { npc: 'Perfect. Could you send me a proposal by Friday?', es: 'Perfecto. ¿Me podría mandar una propuesta antes del viernes?' },
        {
          me: {
            answer: 'Of course. I\'ll email you a full proposal by Friday.',
            wrong: ['Of course, I send you a proposition until Friday.', 'Yes, you will have the offer until Friday.'],
            hint: 'Confirma que enviarás la propuesta antes del viernes.',
          },
        },
      ],
    },
  },
];
