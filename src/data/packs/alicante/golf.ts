import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const golf: Lesson[] = [
  {
    id: 'alicante-golf-1',
    title: 'Golf en la Costa Blanca',
    goal: 'Campos junto a la ciudad, resorts del sur y normas del green',
    kind: 'learn',
    phrases: [
      ph('alicante-golf-1-1', 'Alicante Golf was designed by Seve Ballesteros.', 'Alicante Golf lo diseñó Seve Ballesteros.', 'designed by'),
      ph('alicante-golf-1-2', 'The course is close to San Juan beach, just outside the city.', 'El campo está cerca de la playa de San Juan, a las afueras de la ciudad.', 'just outside',
        '«Just outside the city» es «a las afueras». «In the outskirts» también vale, pero es más formal.'),
      ph('alicante-golf-1-3', 'Many golf resorts are in the south of the province, near Orihuela Costa.', 'Muchos resorts de golf están en el sur de la provincia, cerca de Orihuela Costa.', 'golf resorts'),
      ph('alicante-golf-1-4', 'Most courses are less than an hour from Alicante airport.', 'La mayoría de los campos están a menos de una hora del aeropuerto de Alicante.', 'Most courses'),
      ph('alicante-golf-1-5', 'Please repair your pitch marks on the greens.', 'Por favor, arreglen los piques de bola en los greens.', 'pitch marks',
        'El «pitch mark» es la marca que deja la bola al caer en el green. Arreglarlo es parte de la etiqueta.'),
      ph('alicante-golf-1-6', 'Buggies must stay on the paths around the greens.', 'Los buggies tienen que ir por los caminos alrededor de los greens.', 'stay on the paths'),
    ],
    respond: [
      {
        context: 'Un golfista pregunta si puede jugar sin reserva.',
        npc: 'Can we just turn up and play, or do we need to book?',
        npcEs: '¿Podemos presentarnos y jugar, o hay que reservar?',
        answer: "In winter it's best to book a tee time a few days in advance.",
        wrong: ['In winter it is better to reserve an hour of exit some days before.', 'You must to book before, in winter there is many people.'],
        why: '«Tee time» es la hora de salida. «Book in advance» es reservar con antelación.',
      },
      {
        context: 'Un jugador pregunta por el tiempo en febrero.',
        npc: "What's the weather usually like here in February?",
        npcEs: '¿Qué tiempo suele hacer aquí en febrero?',
        answer: "It's usually sunny and mild, but it can get windy in the afternoon.",
        wrong: ['Normally it makes sun and good temperature, but it makes wind.', 'Is sunny and soft, but sometimes it does wind.'],
        why: 'El tiempo no se «hace»: «it\'s sunny», «it gets windy». «Mild» es templado; «soft» no sirve para el clima.',
      },
    ],
  },
  {
    id: 'alicante-golf-rp',
    title: 'Un grupo sueco en el club',
    goal: 'Atender a un grupo que llega a jugar varios días',
    kind: 'roleplay',
    roleplay: {
      scene: 'Recepción de un club de golf cerca de Orihuela Costa, en enero. Llega Lars con tres amigos para una semana de golf.',
      partner: { name: 'Lars', from: 'Gotemburgo, Suecia', avatar: '👨🏼‍🦳', voice: 'm', accent: 'sv' },
      turns: [
        { npc: 'Hello. We are four, and we want to play five days this week.', es: 'Hola. Somos cuatro y queremos jugar cinco días esta semana.' },
        {
          me: {
            answer: 'Welcome. We have a five-round package that would save you quite a lot.',
            wrong: ['Welcome. We have a pack of five rounds that is more economic.', 'Welcome. With five days you have a discount, sure.'],
            hint: 'Ofrece el bono de cinco vueltas.',
          },
        },
        { npc: 'Good. What time is the first tee time in the morning?', es: 'Bien. ¿A qué hora es la primera salida por la mañana?' },
        {
          me: {
            answer: 'The first one is at half past eight, but it can be quite chilly then.',
            wrong: ['The first is at eight and half, but it does cold.', 'At eight thirty, but is very fresh.'],
            hint: 'Di la hora y avisa del fresco.',
          },
        },
        { npc: 'We are Swedish, we like the cold! Do we need buggies?', es: '¡Somos suecos, nos gusta el frío! ¿Necesitamos buggies?' },
        {
          me: {
            answer: "You can walk, but the course is quite hilly. Most players take a buggy.",
            wrong: ['You can walk, but there are many hills. The majority takes a buggy.', 'It is not obligatory, but the course has a lot of ups and downs.'],
            hint: 'Di que se puede andar pero recomienda el buggy.',
          },
        },
        { npc: 'OK, two buggies then. Is the restaurant open after the round?', es: 'Vale, entonces dos buggies. ¿El restaurante abre después de la vuelta?' },
        {
          me: {
            answer: 'Yes, the terrace is open all day, and lunch is served from one o\'clock.',
            wrong: ['Yes, the terrace is open all the day, and the lunch from one.', 'Yes, they serve meals since one o\'clock.'],
            hint: 'Di que la terraza abre todo el día y desde cuándo hay comida.',
          },
        },
        { npc: 'Perfect. Thank you, see you tomorrow morning!', es: '¡Perfecto! Gracias, ¡hasta mañana por la mañana!' },
        {
          me: {
            answer: 'See you tomorrow. Have a great week on the course!',
            wrong: ['Until tomorrow. Good week in the course!', 'See you. Enjoy the golf week, bye!'],
            hint: 'Despídete y deséales una buena semana.',
          },
        },
      ],
    },
  },
];
