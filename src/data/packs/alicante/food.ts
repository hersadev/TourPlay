import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const food: Lesson[] = [
  {
    id: 'alicante-food-1',
    title: 'Arroces y turrón',
    goal: 'Explicar los arroces de la zona, el turrón y los salazones',
    kind: 'learn',
    phrases: [
      ph('alicante-food-1-1', 'Arroz a banda is rice cooked in fish stock and served with alioli.', 'El arroz a banda es un arroz cocinado en caldo de pescado y servido con alioli.', 'fish stock',
        '«Stock» es el caldo con el que se cocina; «broth» es un caldo para tomar.'),
      ph('alicante-food-1-2', 'In Elche, they make arroz con costra, a rice dish baked with an egg crust.', 'En Elche hacen arroz con costra, un arroz al horno con una costra de huevo.', 'egg crust'),
      ph('alicante-food-1-3', 'Rice dishes are usually for a minimum of two people.', 'Los arroces suelen ser para un mínimo de dos personas.', 'minimum of two'),
      ph('alicante-food-1-4', 'Alicante turrón is hard, with whole almonds, and Jijona turrón is soft.', 'El turrón de Alicante es duro, con almendras enteras, y el de Jijona es blando.', 'whole almonds'),
      ph('alicante-food-1-5', 'Red prawns from Dénia are expensive, but they are a real delicacy.', 'La gamba roja de Dénia es cara, pero es una auténtica exquisitez.', 'delicacy',
        '«Delicacy» es un manjar. «Delicatessen» es la tienda.'),
      ph('alicante-food-1-6', 'Mojama is salt-cured tuna, a speciality of Santa Pola.', 'La mojama es atún en salazón, una especialidad de Santa Pola.', 'salt-cured',
        'En británico, «speciality»; en americano, «specialty».', ['Mojama is salt-cured tuna, a specialty of Santa Pola.']),
    ],
    respond: [
      {
        context: 'Un cliente que come solo quiere probar un arroz.',
        npc: "I'm on my own. Can I order a paella just for me?",
        npcEs: 'Estoy solo. ¿Puedo pedir una paella solo para mí?',
        answer: "I'm afraid rice dishes are for two or more, but I can recommend a fish of the day instead.",
        wrong: ['Sorry, the rices are minimum for two persons. I recommend the fish of the day.', 'No, it is impossible, the paella is for two. Take the fish.'],
        why: 'Ofrece siempre una alternativa. Y «rice» no tiene plural: se dice «rice dishes».',
      },
      {
        context: 'Una clienta pregunta qué es el socarrat.',
        npc: 'The waiter said the best part is the "socarrat". What is it?',
        npcEs: 'El camarero ha dicho que lo mejor es el socarrat. ¿Qué es?',
        answer: "It's the crispy layer of rice at the bottom of the pan. Locals love it.",
        wrong: ["It's the burned rice of the bottom. It is the best.", 'It is the rice that sticks in the paella, very crunchy.'],
        why: '«Burned» suena a error de cocina. «Crispy layer» describe lo mismo de forma apetecible.',
      },
    ],
  },
  {
    id: 'alicante-food-rp',
    title: 'Un arroz frente al mar',
    goal: 'Atender a una pareja británica en un restaurante de arroces',
    kind: 'roleplay',
    roleplay: {
      scene: 'Terraza de un restaurante en la playa de San Juan, a las dos y media. Se sientan Owen y su pareja.',
      partner: { name: 'Owen', from: 'Cardiff, Gales', avatar: '🧔🏻‍♂️', voice: 'm' },
      turns: [
        { npc: "Hiya. We'd love to try a proper local rice. What do you suggest?", es: 'Hola. Nos encantaría probar un buen arroz de aquí. ¿Qué nos sugiere?' },
        {
          me: {
            answer: "The arroz a banda is our speciality. It's made with fish stock and comes with alioli.",
            wrong: ['The arroz a banda is the specialty of the house, made with fish soup and alioli.', 'Take the arroz a banda, it is very rich with alioli.'],
            hint: 'Recomienda el arroz a banda y explícalo.',
          },
        },
        { npc: 'Sounds good. How long does it take?', es: 'Suena bien. ¿Cuánto tarda?' },
        {
          me: {
            answer: "It's cooked to order, so it takes about twenty-five minutes. Would you like a starter while you wait?",
            wrong: ['It is made in the moment, twenty-five minutes. Do you want an entrance meanwhile?', 'Twenty-five minutes because we do it now. You want something before?'],
            hint: 'Di cuánto tarda y ofrece un entrante.',
          },
        },
        { npc: "Yes, please. Something light. What's mojama?", es: 'Sí, por favor. Algo ligero. ¿Qué es la mojama?' },
        {
          me: {
            answer: "It's salt-cured tuna, sliced very thin. We serve it with almonds and olive oil.",
            wrong: ['It is tuna with salt, cut very fine, with almonds and oil.', "It's like a ham of tuna, very typical."],
            hint: 'Explica qué es la mojama y cómo se sirve.',
          },
        },
        { npc: "We'll have that. And a bottle of local white, please.", es: 'Tomaremos eso. Y una botella de blanco de la zona, por favor.' },
        {
          me: {
            answer: 'Certainly. I\'d recommend a dry Moscatel from the Marina Alta. It goes very well with fish.',
            wrong: ['Of course. I recommend you a Moscatel dry of the Marina Alta, it combines with fish.', 'Sure, a Moscatel. It is sweet but this one is dry.'],
            hint: 'Recomienda un vino blanco de la zona.',
          },
        },
        { npc: 'Perfect. And for dessert later?', es: '¡Perfecto! ¿Y de postre, luego?' },
        {
          me: {
            answer: "Our turrón ice cream is very popular. I'll bring you the menu after the rice.",
            wrong: ['The ice cream of turrón is very popular. After the rice I bring you the card.', 'Turrón ice cream, everybody asks it. I bring the menu later.'],
            hint: 'Recomienda un postre y di que traerás la carta luego.',
          },
        },
      ],
    },
  },
];
