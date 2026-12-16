import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const cruise: Lesson[] = [
  {
    id: 'murcia-cruise-1',
    title: 'Escala en Cartagena',
    goal: 'Lo que se ve a pie desde la terminal del muelle Alfonso XII',
    kind: 'learn',
    phrases: [
      ph('murcia-cruise-1-1', 'Welcome to Cartagena! The ship is docked right next to the old town.', '¡Bienvenidos a Cartagena! El barco está atracado justo al lado del casco antiguo.', 'docked',
        '«To be docked» es estar atracado. En Cartagena, a pocos pasos de la calle Mayor.'),
      ph('murcia-cruise-1-2', 'The Roman Theatre is about fifteen minutes away on foot.', 'El Teatro Romano está a unos quince minutos a pie.', 'on foot',
        '«Fifteen minutes away» indica la distancia en tiempo; «on foot», a pie.'),
      ph('murcia-cruise-1-3', 'The Muralla del Mar was built in the eighteenth century to protect the port.', 'La Muralla del Mar se construyó en el siglo XVIII para proteger el puerto.', 'protect'),
      ph('murcia-cruise-1-4', 'The Naval Museum, with the Peral submarine, is very close to the terminal.', 'El Museo Naval, con el submarino Peral, está muy cerca de la terminal.', 'close to',
        '«Close to» (se pronuncia «clouss») es «cerca de». No lleva «of».'),
      ph('murcia-cruise-1-5', 'The tourist boat around the harbour leaves from the waterfront.', 'El barco turístico que recorre el puerto sale del paseo marítimo.', 'harbour',
        '«Harbour» es la dársena o el puerto abrigado; en EE. UU., «harbor». «Waterfront» es la zona junto al agua.'),
      ph('murcia-cruise-1-6', 'A popular shore excursion goes to the Mar Menor and La Manga.', 'Una excursión en tierra muy demandada va al Mar Menor y a La Manga.', 'popular'),
    ],
    respond: [
      {
        context: 'Un pasajero quiere ver Cartagena desde el agua.',
        npc: 'Is there a boat trip around the harbour?',
        npcEs: '¿Hay algún paseo en barco por el puerto?',
        answer: 'Yes, the tourist boat leaves from the waterfront, just a few minutes from here.',
        wrong: ['Yes, there is a touristic boat in the port.', 'Yes, you can take a barco near of here.'],
        why: '«Touristic» casi no se usa: se dice «tourist boat» o «tourist bus». Y «near» no lleva «of».',
      },
      {
        context: 'Una pasajera tiene cuatro horas y quiere lo imprescindible.',
        npc: 'We\'ve only got four hours. What\'s unmissable?',
        npcEs: 'Solo tenemos cuatro horas. ¿Qué no podemos perdernos?',
        answer: 'The Roman Theatre Museum. It\'s fifteen minutes on foot, so you\'ll have plenty of time.',
        wrong: ['The Roman Theatre, is fifteen minutes walking.', 'You can\'t lose the Roman Theatre.'],
        why: '«Perderse algo» es «to miss», no «to lose»: «Don\'t miss…». Y el sujeto no se omite: «it\'s fifteen minutes».',
      },
    ],
  },
  {
    id: 'murcia-cruise-rp',
    title: 'Seis horas en tierra',
    goal: 'Organizar la escala de una pareja de cruceristas',
    kind: 'roleplay',
    roleplay: {
      scene: 'Punto de información de la terminal de cruceros. Margaret y su marido llegan en un barco que salió de Southampton.',
      partner: {
        name: 'Margaret',
        from: 'Southampton, Reino Unido',
        avatar: '👵🏼',
        voice: 'f',
      },
      turns: [
        {
          npc: 'Good morning! It\'s our first time in Cartagena. Where should we start?',
          es: '¡Buenos días! Es nuestra primera vez en Cartagena. ¿Por dónde empezamos?',
        },
        {
          me: {
            answer: 'Welcome! First of all, what time do you need to be back on board?',
            wrong: ['Welcome! Which hour is your ship going?', 'Welcome! When you have to come back?'],
            hint: 'Da la bienvenida y pregunta su hora de vuelta a bordo.',
          },
        },
        {
          npc: 'All aboard is at half past four, I think.',
          es: 'La hora límite es a las cuatro y media, creo.',
        },
        {
          me: {
            answer: 'Perfect, that gives you about five hours. I\'d start with the Roman Theatre.',
            wrong: [
              'Perfect, you have five hours. You must to see the Roman Theatre.',
              'OK, five hours. Go to the theatre roman.',
            ],
            hint: 'Calcula el tiempo que tienen y recomienda el Teatro Romano.',
          },
        },
        {
          npc: 'Is it far? My husband has a bad knee.',
          es: '¿Está lejos? Mi marido tiene mal la rodilla.',
        },
        {
          me: {
            answer: 'It\'s a fifteen-minute walk, mostly flat. There are also taxis just outside.',
            wrong: ['It\'s fifteen minutes walking, it\'s plane.', 'It\'s a fifteen minutes walk, but is flat.'],
            hint: 'Di que son quince minutos, casi en llano, y menciona los taxis.',
          },
        },
        {
          npc: 'Lovely. And is there somewhere nice for a coffee?',
          es: 'Estupendo. ¿Y algún sitio agradable para tomar un café?',
        },
        {
          me: {
            answer: 'Try an asiático in the Calle Mayor. It\'s a local coffee with condensed milk and brandy.',
            wrong: [
              'Take an asiático, it\'s a coffee typical with milk.',
              'You can drink asiático, a coffee very typical of here.',
            ],
            hint: 'Recomienda un asiático y explica qué lleva.',
          },
        },
        {
          npc: 'Oh, sounds dangerous! We\'ll try it. Thank you!',
          es: '¡Uy, suena peligroso! Lo probaremos. ¡Gracias!',
        },
        {
          me: {
            answer: 'Enjoy it! And remember, please be back by half past four.',
            wrong: ['Enjoy! And remember to come before half past four.', 'Good luck! Remember the hour.'],
            hint: 'Despídete y recuérdales la hora de vuelta.',
          },
        },
      ],
    },
  },
];
