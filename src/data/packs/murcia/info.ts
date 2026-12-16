import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const info: Lesson[] = [
  {
    id: 'murcia-info-1',
    title: 'Murcia a pie',
    goal: 'El centro de Murcia: Gran Vía, el Real Casino, Salzillo y las Flores',
    kind: 'learn',
    phrases: [
      ph('murcia-info-1-1', 'Go straight on along Gran Vía until you reach the river.', 'Siga recto por la Gran Vía hasta llegar al río.', 'straight on',
        '«Go straight on» es británico; en EE. UU. dicen «go straight ahead». Las dos se entienden.', ['Go straight ahead along Gran Vía until you reach the river.']),
      ph('murcia-info-1-2', 'Cross the Puente de los Peligros and the market is on your right.', 'Cruce el Puente de los Peligros y el mercado queda a su derecha.', 'Cross',
        'Con nombres propios de lugares no se traduce nada: se dice el nombre en español, despacio y claro.'),
      ph('murcia-info-1-3', 'The Real Casino is well worth a visit.', 'Merece mucho la pena visitar el Real Casino.', 'worth',
        '«Worth» significa «que merece la pena». «Well worth» lo refuerza. Detrás va un nombre o un verbo con -ing: «well worth visiting».', ['The Real Casino is well worth visiting.']),
      ph('murcia-info-1-4', 'The Salzillo Museum houses a famous nativity scene.', 'El Museo Salzillo alberga un famoso belén.', 'nativity scene',
        'Belén se dice «nativity scene» (o «crib» en el Reino Unido). «Bethlehem» es la ciudad.'),
      ph('murcia-info-1-5', 'For tapas, try the area around Plaza de las Flores.', 'Para tapear, pruebe la zona de la plaza de las Flores.', 'tapas',
        '«Tapas» ya es palabra inglesa. «To go for tapas» es «ir de tapas».'),
      ph('murcia-info-1-6', 'The cathedral is in Plaza del Cardenal Belluga, opposite the town hall.', 'La catedral está en la plaza del Cardenal Belluga, frente al ayuntamiento.', 'town hall',
        'El ayuntamiento es «town hall» (o «city hall» en EE. UU.). Es un buen punto de referencia para dar direcciones.'),
    ],
    respond: [
      {
        context: 'Un matrimonio jubilado tiene una mañana libre y le gusta el arte.',
        npc: 'We\'ve only got the morning. What would you suggest?',
        npcEs: 'Solo tenemos la mañana. ¿Qué nos sugiere?',
        answer: 'I\'d suggest the cathedral and then the Salzillo Museum. They\'re both in the centre.',
        wrong: ['I suggest you to see the cathedral.', 'You must to see the cathedral and the museum.'],
        why: '«Suggest» y «must» no llevan «to» detrás: «I\'d suggest the cathedral», «you must see». Y en un mostrador, mejor «I\'d suggest» que «you must».',
      },
      {
        context: 'Un joven pregunta si merece la pena entrar al Real Casino.',
        npc: 'Is the Real Casino worth seeing? Is it actually a casino?',
        npcEs: '¿Merece la pena ver el Real Casino? ¿Es un casino de verdad?',
        answer: 'It\'s not for gambling. It\'s a historic social club, and the interior is stunning.',
        wrong: [
          'No, it isn\'t a casino. It\'s a social club, it\'s very sympathetic.',
          'Yes, it\'s worth to see. It\'s a club.',
        ],
        why: '«Sympathetic» es «comprensivo», no «simpático» ni «bonito». Y se dice «worth seeing», nunca «worth to see».',
      },
    ],
  },
  {
    id: 'murcia-info-rp',
    title: 'Un día en Murcia',
    goal: 'Atender de principio a fin a unos visitantes que tienen un día',
    kind: 'roleplay',
    roleplay: {
      scene: 'Oficina de turismo de Murcia. Entran Helen y su marido, de Mánchester, con un plano en la mano.',
      partner: {
        name: 'Helen',
        from: 'Manchester, Reino Unido',
        avatar: '👩🏼',
        voice: 'f',
      },
      turns: [
        {
          npc: 'Hello! We\'ve just arrived and we\'ve got one day in Murcia.',
          es: '¡Hola! Acabamos de llegar y tenemos un día en Murcia.',
        },
        {
          me: {
            answer: 'Welcome! Would you prefer culture, food, or a bit of both?',
            wrong: ['Welcome! What do you want to see?', 'Welcome! Tell me what you need.'],
            hint: 'Da la bienvenida y pregunta por sus gustos con cortesía.',
          },
        },
        {
          npc: 'A bit of both, really. We love old buildings and good food.',
          es: 'Un poco de todo, la verdad. Nos encantan los edificios antiguos y la buena comida.',
        },
        {
          me: {
            answer: 'Then I\'d start with the cathedral. It\'s a five-minute walk from here.',
            wrong: [
              'Then you must to see the cathedral. It\'s five minutes walking.',
              'Then go to the cathedral. It\'s near of here.',
            ],
            hint: 'Recomienda la catedral y di a qué distancia está.',
          },
        },
        {
          npc: 'Lovely. And is there anything else nearby?',
          es: 'Estupendo. ¿Y hay algo más cerca?',
        },
        {
          me: {
            answer: 'The Real Casino is just round the corner, and it\'s well worth a visit.',
            wrong: [
              'The Real Casino is very near, it\'s very worth.',
              'There is the Real Casino, but actually is a club.',
            ],
            hint: 'Recomienda el Real Casino, que está al lado.',
          },
        },
        {
          npc: 'Perfect. Where should we go for lunch?',
          es: 'Perfecto. ¿Dónde vamos a comer?',
        },
        {
          me: {
            answer: 'For tapas, try the area around Plaza de las Flores. Here is a map.',
            wrong: ['For eat, go to Plaza de las Flores.', 'You can eat tapas in everywhere.'],
            hint: 'Recomienda la zona de tapas y dales un plano.',
          },
        },
        {
          npc: 'Brilliant, thank you so much. You\'ve been really helpful.',
          es: 'Genial, muchísimas gracias. Nos ha ayudado mucho.',
        },
        {
          me: {
            answer: 'You\'re welcome. Enjoy your day in Murcia!',
            wrong: ['Of nothing. Have a good day.', 'Nothing, nothing. Bye.'],
            hint: 'Despídete con amabilidad.',
          },
        },
      ],
    },
  },
];
