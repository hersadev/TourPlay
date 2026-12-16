import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const golf: Lesson[] = [
  {
    id: 'murcia-golf-1',
    title: 'Golf en la Región',
    goal: 'Resorts, clima de invierno y distancias desde el aeropuerto',
    kind: 'learn',
    phrases: [
      ph('murcia-golf-1-1', 'La Manga Club has three eighteen-hole courses.', 'La Manga Club tiene tres campos de dieciocho hoyos.', 'courses',
        '«Course» es el campo de golf; «field» es un campo de cultivo o de fútbol.'),
      ph('murcia-golf-1-2', 'With over three hundred days of sunshine a year, Murcia is ideal for winter golf.', 'Con más de trescientos días de sol al año, Murcia es ideal para jugar al golf en invierno.', 'winter golf'),
      ph('murcia-golf-1-3', 'Several resorts around the Mar Menor have their own hotel and spa.', 'Varios resorts del Mar Menor tienen su propio hotel y spa.', 'spa'),
      ph('murcia-golf-1-4', 'Many of the courses are less than an hour from Corvera airport.', 'Muchos de los campos están a menos de una hora del aeropuerto de Corvera.', 'less than an hour'),
      ph('murcia-golf-1-5', 'In winter, many golfers come from the UK, Ireland and Scandinavia.', 'En invierno vienen muchos golfistas del Reino Unido, Irlanda y Escandinavia.', 'golfers',
        '«Golfer» es el jugador de golf; «player», cualquier jugador.'),
      ph('murcia-golf-1-6', 'In January, mornings can be chilly, but the afternoons are usually mild.', 'En enero las mañanas pueden ser frescas, pero las tardes suelen ser suaves.', 'chilly',
        '«Chilly» es fresco, algo frío; «mild», templado.'),
    ],
    respond: [
      {
        context: 'Un golfista pregunta qué tiempo hará en enero.',
        npc: 'What\'s the weather like in January? Can we play in shorts?',
        npcEs: '¿Qué tiempo hace en enero? ¿Se puede jugar en pantalón corto?',
        answer: 'Usually it\'s mild and sunny in the afternoon, but mornings can be chilly.',
        wrong: [
          'Yes, it does very good weather in the afternoon.',
          'It makes sun, but in the mornings it makes cold.',
        ],
        why: 'El tiempo no se «hace»: «it\'s sunny», «it\'s cold», «the weather is good».',
      },
      {
        context: 'Una agencia sueca pregunta por la distancia desde el aeropuerto.',
        npc: 'How far are the courses from the airport?',
        npcEs: '¿A qué distancia están los campos del aeropuerto?',
        answer: 'Many of them are less than an hour from Corvera airport by car.',
        wrong: ['Many are at less of one hour of the airport.', 'They are near, one hour more or less in car.'],
        why: '«A menos de una hora de» es «less than an hour from». En coche es «by car», no «in car».',
      },
    ],
  },
  {
    id: 'murcia-golf-rp',
    title: 'Reserva en el resort',
    goal: 'Atender a un jugador en la recepción de un campo',
    kind: 'roleplay',
    roleplay: {
      scene: 'Recepción de la casa club de un resort de golf junto al Mar Menor. Entra Callum, de vacaciones con dos amigos.',
      partner: {
        name: 'Callum',
        from: 'Edimburgo, Escocia',
        avatar: '🧔🏻',
        voice: 'm',
      },
      turns: [
        {
          npc: 'Hiya. We\'d like to play tomorrow morning if possible. Three players.',
          es: 'Hola. Nos gustaría jugar mañana por la mañana si se puede. Tres jugadores.',
        },
        {
          me: {
            answer: 'Certainly. I have a tee time at nine twenty. Would that suit you?',
            wrong: ['OK. There is an hour of exit at nine twenty.', 'Yes. You can play at twenty past nine, OK?'],
            hint: 'Ofrece una hora de salida con cortesía.',
          },
        },
        {
          npc: 'That\'s perfect. How much is the green fee?',
          es: 'Perfecto. ¿Cuánto cuesta el green fee?',
        },
        {
          me: {
            answer: 'It\'s seventy-five euros per player, including a shared buggy.',
            wrong: [
              'Is seventy-five euros for person, with buggy.',
              'It costs seventy-five euros each one, buggy inclusive.',
            ],
            hint: 'Di el precio por jugador y que incluye buggy.',
          },
        },
        {
          npc: 'Great. Do you need to see our handicaps?',
          es: 'Genial. ¿Necesita ver nuestros hándicaps?',
        },
        {
          me: {
            answer: 'Yes, please. Could I see your handicap certificates?',
            wrong: ['Yes, give me the papers of handicap.', 'Yes. Show me your handicap, please.'],
            hint: 'Pide los certificados de hándicap.',
          },
        },
        {
          npc: 'Here you go. Oh, and my mate didn\'t bring his clubs.',
          es: 'Aquí tiene. Ah, y mi colega no ha traído los palos.',
        },
        {
          me: {
            answer: 'No problem. He can hire a set of clubs at the pro shop.',
            wrong: ['No problem. He can rent sticks in the shop.', 'No problem, he can borrow clubs to us.'],
            hint: 'Dile que puede alquilar palos en la tienda.',
          },
        },
        {
          npc: 'Brilliant. Anything else we should know?',
          es: 'Genial. ¿Algo más que debamos saber?',
        },
        {
          me: {
            answer: 'Just the dress code: collared shirts and no denim. Enjoy your round!',
            wrong: [
              'Only that the jeans are prohibited. Good game!',
              'Remember the code of dress. Have a good party!',
            ],
            hint: 'Recuerda el código de vestimenta y despídete.',
          },
        },
      ],
    },
  },
];
