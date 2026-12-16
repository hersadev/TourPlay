import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const transport: Lesson[] = [
  {
    id: 'alicante-transport-1',
    title: 'Aeropuerto, TRAM y tren',
    goal: 'Del aeropuerto al centro, el TRAM de la costa y el AVE',
    kind: 'learn',
    phrases: [
      ph('alicante-transport-1-1', 'The airport bus to the city centre takes about half an hour.', 'El autobús del aeropuerto al centro tarda una media hora.', 'airport bus'),
      ph('alicante-transport-1-2', 'The TRAM runs from Alicante to Benidorm along the coast.', 'El TRAM va de Alicante a Benidorm por la costa.', 'along the coast'),
      ph('alicante-transport-1-3', 'To get to Dénia, change at Benidorm for line nine.', 'Para ir a Dénia, haz transbordo en Benidorm a la línea nueve.', 'change at',
        '«Change at…» es hacer transbordo en una estación; «change to…», cambiar a otra línea.'),
      ph('alicante-transport-1-4', 'The high-speed train to Madrid takes a little over two hours.', 'El tren de alta velocidad a Madrid tarda algo más de dos horas.', 'high-speed train'),
      ph('alicante-transport-1-5', 'Murcia is less than an hour away by car.', 'Murcia está a menos de una hora en coche.', 'by car',
        '«By car», «by train», «by bus»: sin artículo. Pero «in my car», «on the bus».'),
      ph('alicante-transport-1-6', 'You can buy a rechargeable travel card at the tram stations.', 'Puedes comprar una tarjeta de transporte recargable en las estaciones del tranvía.', 'travel card'),
    ],
    respond: [
      {
        context: 'Una turista acaba de aterrizar y pregunta cómo ir a Benidorm.',
        npc: "What's the best way to get to Benidorm from here?",
        npcEs: '¿Cuál es la mejor forma de ir a Benidorm desde aquí?',
        answer: "There's a direct bus from the airport. It takes about an hour and leaves from outside arrivals.",
        wrong: ['There is a bus direct from the airport, one hour, in the exit of arrivals.', 'You can take a bus that goes direct, it is outside.'],
        why: 'En inglés el adjetivo va delante: «a direct bus». «Outside arrivals» es «a la salida de llegadas».',
      },
      {
        context: 'Un turista pregunta si el TRAM a Benidorm es rápido.',
        npc: 'Is the tram to Benidorm quick?',
        npcEs: '¿El tranvía a Benidorm es rápido?',
        answer: "It's not the fastest option, but it's cheap and the views of the coast are lovely.",
        wrong: ['It is not the most fast, but it is cheap and the views are precious.', 'Is slow, but cheap and with beautiful sights.'],
        why: '«Precious» es valioso, no precioso: para un paisaje, «lovely» o «beautiful». Y «the fastest», no «the most fast».',
      },
    ],
  },
  {
    id: 'alicante-transport-rp',
    title: 'Información en el aeropuerto',
    goal: 'Ayudar a un viajero que ha perdido su traslado',
    kind: 'roleplay',
    roleplay: {
      scene: 'Mostrador de información del aeropuerto de Alicante-Elche, a la una de la madrugada. Llega Ciarán, que no encuentra a su conductor.',
      partner: { name: 'Ciarán', from: 'Dublín, Irlanda', avatar: '🧑🏻', voice: 'm', accent: 'ie' },
      turns: [
        { npc: "Hi. I booked a transfer to Altea, but there's no driver waiting for me.", es: 'Hola. Reservé un traslado a Altea, pero no hay ningún conductor esperándome.' },
        {
          me: {
            answer: "I'm sorry to hear that. Do you have the company's phone number on your booking?",
            wrong: ['I am sorry. Do you have the telephone of the company in your reservation?', 'What a pity. Call the company.'],
            hint: 'Lamenta lo ocurrido y pregunta por el teléfono de la empresa.',
          },
        },
        { npc: "I've rung them twice, but nobody answers.", es: 'Les he llamado dos veces, pero no contesta nadie.' },
        {
          me: {
            answer: "In that case, the taxi rank is just outside. A taxi to Altea costs around a hundred euros.",
            wrong: ['In this case, the taxi stop is outside. A taxi to Altea costs a hundred euros more or less.', 'Then take a taxi, it is outside, a hundred euros.'],
            hint: 'Propón el taxi y di el precio aproximado.',
          },
        },
        { npc: "A hundred! Is there a bus at this time of night?", es: '¡Cien! ¿Hay autobús a estas horas?' },
        {
          me: {
            answer: "I'm afraid the last bus to Benidorm has gone, and from there you'd still need a taxi.",
            wrong: ['I am afraid the last bus to Benidorm has left already, and after you need a taxi.', 'No, there are no more buses today.'],
            hint: 'Di que ya no hay autobús útil.',
          },
        },
        { npc: "OK, the taxi then. Can I pay by card?", es: 'Vale, entonces el taxi. ¿Puedo pagar con tarjeta?' },
        {
          me: {
            answer: "Yes, most taxis take cards, but check with the driver before you set off.",
            wrong: ['Yes, the majority of taxis accept cards, but ask the driver before to go.', 'Normally yes, ask him.'],
            hint: 'Di que sí y que lo confirme antes.',
          },
        },
        { npc: "Thanks a million. You've saved my night.", es: 'Mil gracias. Me has salvado la noche.' },
        {
          me: {
            answer: "You're welcome. Keep your receipt so you can claim the money back from the transfer company.",
            wrong: ['Of nothing. Keep the ticket to reclaim the money to the company.', 'No problem. Ask for a refund tomorrow.'],
            hint: 'Despídete y aconséjale guardar el recibo.',
          },
        },
      ],
    },
  },
];
