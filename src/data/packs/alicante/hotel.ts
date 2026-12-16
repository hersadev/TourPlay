import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const hotel: Lesson[] = [
  {
    id: 'alicante-hotel-1',
    title: 'Alojarse en la Costa Blanca',
    goal: 'Benidorm todo el año, estancias largas y suplementos',
    kind: 'learn',
    phrases: [
      ph('alicante-hotel-1-1', 'Benidorm is busy all year round, not only in summer.', 'Benidorm tiene gente todo el año, no solo en verano.', 'all year round'),
      ph('alicante-hotel-1-2', 'In winter, many of our guests are retired people on long stays.', 'En invierno, muchos de nuestros clientes son jubilados de estancia larga.', 'long stays'),
      ph('alicante-hotel-1-3', 'The Gran Hotel Bali is one of the tallest hotels in Europe.', 'El Gran Hotel Bali es uno de los hoteles más altos de Europa.', 'tallest'),
      ph('alicante-hotel-1-4', 'Check-in is from three, but you can leave your luggage with us.', 'La entrada es a partir de las tres, pero puede dejarnos el equipaje.', 'leave your luggage',
        '«Luggage» es incontable: «your luggage», nunca «luggages». En americano también «baggage».'),
      ph('alicante-hotel-1-5', 'Sea-view rooms have a supplement of twenty euros a night.', 'Las habitaciones con vistas al mar tienen un suplemento de veinte euros por noche.', 'supplement'),
      ph('alicante-hotel-1-6', 'The outdoor pool is heated from November to March.', 'La piscina exterior está climatizada de noviembre a marzo.', 'heated'),
    ],
    respond: [
      {
        context: 'Una clienta jubilada pregunta por un descuento de larga estancia.',
        npc: "We're thinking of staying six weeks this winter. Do you do a discount?",
        npcEs: 'Estamos pensando en quedarnos seis semanas este invierno. ¿Hacen descuento?',
        answer: 'Yes, we have special rates for stays of a month or longer. I can send you the details.',
        wrong: ['Yes, we have special prices for stays of one month or more long.', 'Yes, we do a discount for long staying. I send you.'],
        why: '«Rates» son las tarifas de un hotel. «Stays of a month or longer» es la forma natural.',
      },
      {
        context: 'Un cliente llega a las once de la mañana y la habitación no está lista.',
        npc: "We've just landed. Is our room ready?",
        npcEs: 'Acabamos de aterrizar. ¿Está lista nuestra habitación?',
        answer: "I'm sorry, it isn't ready yet. Check-in is from three, but you're welcome to use the pool and the bar.",
        wrong: ['Sorry, it is not prepared. The entrance is at three, but you can use the pool meanwhile.', 'No, until three o\'clock it is impossible.'],
        why: 'Discúlpate y ofrece algo mientras esperan. «Check-in» es la entrada al hotel; «entrance» es la puerta.',
      },
    ],
  },
  {
    id: 'alicante-hotel-rp',
    title: 'Un invierno en Benidorm',
    goal: 'Atender a un cliente habitual de larga estancia',
    kind: 'roleplay',
    roleplay: {
      scene: 'Recepción de un hotel de Benidorm, en noviembre. Llega Derek, que pasa cada invierno ocho semanas aquí.',
      partner: { name: 'Derek', from: 'Newcastle, Inglaterra', avatar: '👴🏻', voice: 'm' },
      turns: [
        { npc: "Hello again, pet! Same room as last year, if possible?", es: '¡Hola otra vez, guapa! ¿La misma habitación que el año pasado, si puede ser?' },
        {
          me: {
            answer: "Welcome back! Yes, we've kept room 714 for you, with the sea view.",
            wrong: ['Welcome again! Yes, we reserved you the 714, with sea views.', 'Hello! Yes, it is the same room, the 714.'],
            hint: 'Dale la bienvenida de vuelta y confirma la habitación.',
          },
        },
        { npc: "Lovely. Is the pool still heated? My doctor says swimming is good for my hip.", es: '¡Estupendo! ¿La piscina sigue climatizada? Mi médico dice que nadar me va bien para la cadera.' },
        {
          me: {
            answer: "Yes, it's heated all winter, and there's an aqua fitness class every morning at ten.",
            wrong: ['Yes, it is climatized all the winter, and there is aquagym every morning at ten.', 'Yes, it is hot, and there is gym in the water at ten.'],
            hint: 'Confirma la piscina y menciona la clase.',
          },
        },
        { npc: "Champion. Oh, and I'll need a fridge in the room for my medication.", es: '¡Perfecto! Ah, y necesitaré una nevera en la habitación para mis medicinas.' },
        {
          me: {
            answer: "Of course. I'll have a minibar emptied for you so there's plenty of space.",
            wrong: ['Of course. I will empty you the minibar for having space.', 'No problem, you can put the medicines in the minibar.'],
            hint: 'Ofrece vaciarle el minibar.',
          },
        },
        { npc: "You're a star. Are the Tuesday quiz nights still on?", es: 'Eres un sol. ¿Sigue habiendo concurso los martes por la noche?' },
        {
          me: {
            answer: "They are. They start at nine in the bar, and the prize is a bottle of cava.",
            wrong: ['Yes, still. They begin at nine in the bar and the prize is a cava bottle.', 'Yes, at nine, there is a prize.'],
            hint: 'Confirma y da los detalles.',
          },
        },
        { npc: "Smashing. Right, I'll go and unpack.", es: '¡Estupendo! Bueno, voy a deshacer la maleta.' },
        {
          me: {
            answer: "Here's your key card. Someone will bring your cases up in a few minutes.",
            wrong: ['Here is your card. Somebody will rise your suitcases in some minutes.', 'Take the card. The luggages will go up later.'],
            hint: 'Dale la tarjeta y di que le suben las maletas.',
          },
        },
      ],
    },
  },
];
