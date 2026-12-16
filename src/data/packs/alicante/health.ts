import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const health: Lesson[] = [
  {
    id: 'alicante-health-1',
    title: 'Sol, medusas y urgencias',
    goal: 'El hospital, picaduras de medusa, calor y farmacias de guardia',
    kind: 'learn',
    phrases: [
      ph('alicante-health-1-1', 'The main hospital in Alicante is the Doctor Balmis General Hospital.', 'El hospital principal de Alicante es el Hospital General Doctor Balmis.', 'main hospital'),
      ph('alicante-health-1-2', 'If a jellyfish stings you, rinse the area with sea water, not fresh water.', 'Si te pica una medusa, lava la zona con agua de mar, no con agua dulce.', 'jellyfish',
        '«Sting» es picar (medusa, abeja); un mosquito «bites». «Fresh water» es agua dulce.'),
      ph('alicante-health-1-3', 'Lifeguards are on duty on the main beaches in summer.', 'En verano hay socorristas de servicio en las playas principales.', 'on duty'),
      ph('alicante-health-1-4', 'Drink plenty of water and stay out of the sun between twelve and five.', 'Bebe mucha agua y evita el sol entre las doce y las cinco.', 'plenty of water'),
      ph('alicante-health-1-5', 'The nearest on-call pharmacy is listed on every pharmacy door.', 'La farmacia de guardia más cercana aparece en la puerta de todas las farmacias.', 'on-call pharmacy',
        'La farmacia de guardia es «on-call» o «late-night pharmacy». En el Reino Unido, «chemist».'),
      ph('alicante-health-1-6', 'Please bring your health insurance card or your travel insurance details.', 'Por favor, traiga su tarjeta sanitaria o los datos de su seguro de viaje.', 'travel insurance',
        'Los europeos traen la tarjeta sanitaria europea; los británicos, ahora, la GHIC.'),
    ],
    respond: [
      {
        context: 'Una turista con quemaduras de sol pregunta qué hacer.',
        npc: 'My shoulders are bright red and really sore. What should I do?',
        npcEs: 'Tengo los hombros muy rojos y me duelen mucho. ¿Qué hago?',
        answer: 'Stay out of the sun today and ask at a pharmacy for an after-sun cream.',
        wrong: ['Do not take the sun today and ask in a pharmacy a cream for after sun.', 'You have burns. Go to the hospital.'],
        why: '«Take the sun» es un calco: «stay out of the sun» o «avoid the sun». Y no alarmes sin motivo.',
      },
      {
        context: 'Un cliente pregunta dónde comprar un medicamento un domingo.',
        npc: "It's Sunday. Is any pharmacy open?",
        npcEs: 'Es domingo. ¿Hay alguna farmacia abierta?',
        answer: "Yes, there's always an on-call pharmacy. The nearest one today is two streets away.",
        wrong: ['Yes, there is always a pharmacy of guard. The near one is at two streets.', 'Yes, look on the door of any pharmacy, there is a list.'],
        why: '«Pharmacy of guard» no existe. «Two streets away» es «a dos calles».',
      },
    ],
  },
  {
    id: 'alicante-health-rp',
    title: 'Una medusa en el Postiguet',
    goal: 'Atender a un turista con una picadura en el puesto de socorro',
    kind: 'roleplay',
    roleplay: {
      scene: 'Puesto de la Cruz Roja en la playa del Postiguet, en agosto. Llega Erik con su hijo de seis años, que llora.',
      partner: { name: 'Erik', from: 'Malmö, Suecia', avatar: '👨🏼', voice: 'm', accent: 'sv' },
      turns: [
        { npc: 'Help, please. My son was stung by something in the water!', es: '¡Ayuda, por favor! ¡A mi hijo le ha picado algo en el agua!' },
        {
          me: {
            answer: "Let's have a look. It looks like a jellyfish sting. Don't worry, we can treat it here.",
            wrong: ['Let me see. Is a sting of jellyfish. No worry, we can cure it here.', 'It is a medusa. Calm, it is normal.'],
            hint: 'Míralo, di qué es y tranquilízalo.',
          },
        },
        { npc: 'Should I wash it with fresh water from the shower?', es: '¿Lo lavo con agua dulce de la ducha?' },
        {
          me: {
            answer: "No, please don't. Fresh water makes it worse. We'll rinse it with sea water.",
            wrong: ['No, not with sweet water, it is worse. We clean it with water of the sea.', 'No, the shower is bad. Sea water.'],
            hint: 'Explica que el agua dulce lo empeora.',
          },
        },
        { npc: "OK. Does he need to see a doctor?", es: 'Vale. ¿Necesita ver a un médico?' },
        {
          me: {
            answer: "Usually not. If he has trouble breathing or the pain gets worse, go to A&E straight away.",
            wrong: ['Normally no. If he has difficulty to breath or more pain, go to the emergencies.', 'No, but if he is worse go to the hospital.'],
            hint: 'Di cuándo sí habría que ir a urgencias.',
          },
        },
        { npc: "Thank you. Are there many jellyfish today?", es: 'Gracias. ¿Hay muchas medusas hoy?' },
        {
          me: {
            answer: "There are a few, so the lifeguards have put up a warning flag. It's better to stay in shallow water.",
            wrong: ['There are some, for that the lifeguards put a flag of warning. Better to stay where it is not deep.', 'Yes, there are, look at the flag.'],
            hint: 'Explica que hay bandera de aviso y aconseja quedarse en la orilla.',
          },
        },
        { npc: "Thank you so much. He's already feeling better.", es: 'Muchísimas gracias. Ya se encuentra mejor.' },
        {
          me: {
            answer: "I'm glad. Here's a cold pack for him. Come back if it starts to hurt again.",
            wrong: ['I am happy. Here is something cold. Come back if it hurts him again.', 'Good. Bye, little boy!'],
            hint: 'Dale una bolsa de frío y ofrécele volver.',
          },
        },
      ],
    },
  },
];
