import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const transport: Lesson[] = [
  {
    id: 'murcia-transport-1',
    title: 'Moverse por la Región',
    goal: 'El AVE, el tranvía, los cercanías y el tren de vía estrecha al Mar Menor',
    kind: 'learn',
    phrases: [
      ph('murcia-transport-1-1', 'There is a direct high-speed train between Murcia and Madrid.', 'Hay un tren de alta velocidad directo entre Murcia y Madrid.', 'high-speed train',
        'Muchos británicos lo llaman sin más «the AVE».'),
      ph('murcia-transport-1-2', 'The tram goes from the city centre to the university campus.', 'El tranvía va del centro de la ciudad al campus universitario.', 'tram',
        '«Tram» en británico; «streetcar» o «trolley» en americano.'),
      ph('murcia-transport-1-3', 'Local trains run between Murcia and Lorca.', 'Hay trenes de cercanías entre Murcia y Lorca.', 'Local trains',
        '«Local train» o «commuter train»: cercanías. «To run» es circular, hablando de trenes y autobuses.'),
      ph('murcia-transport-1-4', 'From Cartagena, a narrow-gauge line runs to Los Nietos, on the Mar Menor.', 'Desde Cartagena, una línea de vía estrecha llega hasta Los Nietos, en el Mar Menor.', 'narrow-gauge',
        '«Narrow gauge» es vía estrecha; con guion cuando va delante del nombre.'),
      ph('murcia-transport-1-5', 'Cartagena is about fifty kilometres from Murcia by motorway.', 'Cartagena está a unos cincuenta kilómetros de Murcia por autovía.', 'by motorway',
        'En el Reino Unido no se distingue autopista de autovía: las dos son «motorway».'),
    ],
    respond: [
      {
        context: 'Un turista alojado en Murcia pregunta cómo volver a Madrid.',
        npc: 'What\'s the quickest way to get back to Madrid?',
        npcEs: '¿Cuál es la forma más rápida de volver a Madrid?',
        answer: 'The high-speed train. There are direct trains from Murcia del Carmen station.',
        wrong: ['The train of high speed, from the station of Carmen.', 'With the AVE, it is more fast than the car.'],
        why: 'Se dice «high-speed train», con el adjetivo compuesto delante. El comparativo de «fast» es «faster», nunca «more fast».',
      },
      {
        context: 'Una pareja alojada en Cartagena quiere ir al Mar Menor sin coche.',
        npc: 'Can we get to the Mar Menor without a car?',
        npcEs: '¿Podemos ir al Mar Menor sin coche?',
        answer: 'Yes, there\'s a little narrow-gauge train from Cartagena to Los Nietos.',
        wrong: ['Yes, there is a little train of narrow road to Los Nietos.', 'Yes, you can go with a small train, the via is narrow.'],
        why: 'Vía estrecha es «narrow gauge»: «road» es una carretera y «via» no se usa así en inglés.',
      },
    ],
  },
  {
    id: 'murcia-transport-rp',
    title: 'Un coche en Corvera',
    goal: 'Entregar un coche de alquiler en el aeropuerto',
    kind: 'roleplay',
    roleplay: {
      scene: 'Mostrador de alquiler de coches del Aeropuerto Internacional de la Región de Murcia, en Corvera. Llega Priya, que va a pasar una semana en Cartagena.',
      partner: { name: 'Priya', from: 'Leicester, Inglaterra', avatar: '👩🏽', voice: 'f' },
      turns: [
        { npc: 'Hi, I\'ve got a car booked under the name Shah.', es: 'Hola, tengo un coche reservado a nombre de Shah.' },
        {
          me: {
            answer: 'Welcome! Could I see your driving licence and a credit card, please?',
            wrong: ['Welcome. Give me the licence of driving and the card.', 'Hello. Your carnet and the credit card?'],
            hint: 'Dale la bienvenida y pide el permiso de conducir y una tarjeta.',
          },
        },
        { npc: 'Here you are. Is insurance included?', es: 'Aquí tiene. ¿Va incluido el seguro?' },
        {
          me: {
            answer: 'Basic insurance is included, with an excess of six hundred euros.',
            wrong: ['Yes, with a franchise of six hundred euros.', 'Is included the basic insurance, with six hundred of excess.'],
            hint: 'Explica que el seguro básico va incluido y cuánto es la franquicia.',
          },
        },
        { npc: 'OK. And what about fuel?', es: 'Vale. ¿Y el combustible?' },
        {
          me: {
            answer: 'It\'s full to full, so please return it with a full tank.',
            wrong: ['Is full to full, bring it with the deposit full.', 'You must to return it full of gasoil.'],
            hint: 'Explica la política de combustible lleno-lleno.',
          },
        },
        { npc: 'How do I get to Cartagena from here?', es: '¿Cómo llego a Cartagena desde aquí?' },
        {
          me: {
            answer: 'It\'s about half an hour by motorway. Just follow the signs for Cartagena.',
            wrong: ['Is half an hour more or less by the highway, follow the indications.', 'You take the motorway and in half hour you are.'],
            hint: 'Di cuánto se tarda por autovía y que siga las señales.',
          },
        },
        { npc: 'Brilliant. And where do I return the car?', es: 'Genial. ¿Y dónde devuelvo el coche?' },
        {
          me: {
            answer: 'In the car park opposite the terminal. Just leave the keys at this desk.',
            wrong: ['In the parking in front of the terminal, the keys you leave here.', 'In the parking. Give the keys in this counter.'],
            hint: 'Indica dónde se devuelve y qué hacer con las llaves.',
          },
        },
      ],
    },
  },
];
