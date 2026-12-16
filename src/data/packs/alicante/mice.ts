import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const mice: Lesson[] = [
  {
    id: 'alicante-mice-1',
    title: 'Congresos en Alicante',
    goal: 'La EUIPO, el ADDA, la feria IFA y la logística de un evento',
    kind: 'learn',
    phrases: [
      ph('alicante-mice-1-1', 'The EU Intellectual Property Office has its headquarters in Alicante.', 'La Oficina de Propiedad Intelectual de la UE tiene su sede en Alicante.', 'headquarters',
        '«Headquarters» es sede central y va siempre con «s», aunque sea una.'),
      ph('alicante-mice-1-2', 'The ADDA auditorium hosts concerts and conferences.', 'El auditorio ADDA acoge conciertos y congresos.', 'hosts',
        '«Host» es acoger un evento. «Conference» es el congreso; «congress» se usa menos y suena oficial.'),
      ph('alicante-mice-1-3', 'The trade fair centre, IFA, is very close to the airport.', 'El recinto ferial, IFA, está muy cerca del aeropuerto.', 'trade fair centre'),
      ph('alicante-mice-1-4', 'Many delegates fly in on the morning of the event.', 'Muchos asistentes llegan en avión la mañana del evento.', 'delegates',
        '«Delegates» son los asistentes a un congreso, no solo los delegados de algo.'),
      ph('alicante-mice-1-5', 'We can organise a welcome dinner with views of the castle.', 'Podemos organizar una cena de bienvenida con vistas al castillo.', 'welcome dinner',
        'En británico, «organise»; en americano, «organize».', ['We can organize a welcome dinner with views of the castle.']),
      ph('alicante-mice-1-6', 'The transfer from the airport to the hotels takes about twenty minutes.', 'El traslado del aeropuerto a los hoteles tarda unos veinte minutos.', 'transfer'),
    ],
    respond: [
      {
        context: 'Una organizadora pregunta si el aeropuerto tiene buenas conexiones.',
        npc: 'Our delegates come from all over Europe. Is the airport well connected?',
        npcEs: 'Nuestros asistentes vienen de toda Europa. ¿El aeropuerto tiene buenas conexiones?',
        answer: 'Yes, there are direct flights to most European capitals, especially from spring to autumn.',
        wrong: ['Yes, there are direct flights with the majority of European capitals, specially in spring and autumn.', 'Yes, it is very well connected with all.'],
        why: '«Direct flights to», no «with». «Especially», no «specially», para «sobre todo».',
      },
      {
        context: 'Un cliente pregunta si hay espacio para una cena de 300 personas.',
        npc: 'We need a gala dinner for three hundred. Is that possible?',
        npcEs: 'Necesitamos una cena de gala para trescientas personas. ¿Es posible?',
        answer: "Yes, several venues can seat that many. I'll send you a shortlist with prices.",
        wrong: ['Yes, there are many places with capacity for that. I send you a list with prices.', 'Yes, no problem, three hundred is not many.'],
        why: '«Venue» es el espacio del evento. «Seat that many» es «dar cabida sentada a tantos». «Shortlist» es una lista de candidatos ya filtrada.',
      },
    ],
  },
  {
    id: 'alicante-mice-rp',
    title: 'Visita de inspección',
    goal: 'Enseñar la ciudad a una organizadora de congresos neerlandesa',
    kind: 'roleplay',
    roleplay: {
      scene: 'Una agencia de eventos de Alicante. Llega Anouk, que organiza un congreso médico de 400 personas para el próximo octubre.',
      partner: { name: 'Anouk', from: 'Róterdam, Países Bajos', avatar: '👩🏼‍💼', voice: 'f', accent: 'nl' },
      turns: [
        { npc: "Good morning. I have two days to decide if Alicante is right for our congress.", es: 'Buenos días. Tengo dos días para decidir si Alicante encaja para nuestro congreso.' },
        {
          me: {
            answer: "Welcome. We've prepared a programme: venues this morning, hotels this afternoon and a test dinner tonight.",
            wrong: ['Welcome. We prepared a program: the places this morning, the hotels in the afternoon and a dinner of test.', 'Welcome. Today we see all, it is organised.'],
            hint: 'Presenta el programa de la visita.',
          },
        },
        { npc: "Good. How far are the hotels from the main venue?", es: 'Bien. ¿A qué distancia están los hoteles de la sede principal?' },
        {
          me: {
            answer: 'Most of them are within walking distance, and the furthest one is ten minutes by shuttle.',
            wrong: ['The majority are at walking distance, and the more far is ten minutes with shuttle.', 'They are near, all of them, more or less.'],
            hint: 'Di que casi todos están a un paseo.',
          },
        },
        { npc: "We need one big room for four hundred, and six smaller rooms for workshops.", es: 'Necesitamos una sala grande para cuatrocientas personas y seis salas pequeñas para talleres.' },
        {
          me: {
            answer: "That works well here. The main hall seats four hundred and fifty, and the breakout rooms are on the same floor.",
            wrong: ['That functions well. The main hall has four hundred fifty seats and the small rooms are in the same floor.', 'Yes, we have the rooms, no problem.'],
            hint: 'Confirma las salas y que están en la misma planta.',
          },
        },
        { npc: "And the weather in October? Our delegates will want to be outside.", es: '¿Y el tiempo en octubre? Los asistentes querrán estar fuera.' },
        {
          me: {
            answer: "October is usually warm and sunny, so we could hold the coffee breaks on the terrace.",
            wrong: ['October is normally hot and with sun, so we can do the coffee breaks in the terrace.', 'In October it is like summer, they can go to the beach.'],
            hint: 'Describe octubre y propón algo al aire libre.',
          },
        },
        { npc: "Very convincing. What do you need from me to send a proposal?", es: 'Muy convincente. ¿Qué necesita de mí para enviar una propuesta?' },
        {
          me: {
            answer: "Just the final dates and your budget per delegate. You'll have the proposal by Friday.",
            wrong: ['Only the final dates and the budget for each delegate. You have the proposal on Friday.', 'The dates and the money. I send it soon.'],
            hint: 'Pide fechas y presupuesto y di cuándo enviarás la propuesta.',
          },
        },
      ],
    },
  },
];
