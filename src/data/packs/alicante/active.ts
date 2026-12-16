import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const active: Lesson[] = [
  {
    id: 'alicante-active-1',
    title: 'Montaña junto al mar',
    goal: 'El Peñón de Ifach, las Fonts de l\'Algar y la Cova Tallada',
    kind: 'learn',
    phrases: [
      ph('alicante-active-1-1', 'The path up the Peñón de Ifach goes through a tunnel in the rock.', 'El sendero que sube al Peñón de Ifach pasa por un túnel en la roca.', 'tunnel'),
      ph('alicante-active-1-2', 'Access to the Peñón is limited, so book your visit in advance.', 'El acceso al Peñón está limitado, así que reserva la visita con antelación.', 'in advance'),
      ph('alicante-active-1-3', "The Fonts de l'Algar are waterfalls with natural pools where you can swim.", "Las Fonts de l'Algar son cascadas con pozas naturales donde se puede nadar.", 'natural pools',
        '«Pool» sola suena a piscina; para una poza de río, «natural pool» o «rock pool».'),
      ph('alicante-active-1-4', 'Wear proper boots: the last part of the path is rocky and slippery.', 'Lleva buenas botas: el último tramo del sendero es rocoso y resbaladizo.', 'slippery'),
      ph('alicante-active-1-5', 'You can kayak to the Cova Tallada, a sea cave between Dénia and Jávea.', 'Puedes ir en kayak a la Cova Tallada, una cueva marina entre Dénia y Jávea.', 'sea cave'),
      ph('alicante-active-1-6', 'In summer, start early to avoid the midday heat.', 'En verano, sal temprano para evitar el calor del mediodía.', 'midday heat'),
    ],
    respond: [
      {
        context: 'Un senderista pregunta si puede subir al Peñón con zapatillas de deporte.',
        npc: 'Can I climb the Peñón in trainers?',
        npcEs: '¿Puedo subir al Peñón con zapatillas?',
        answer: 'You can get to the tunnel, but after that you really need proper boots.',
        wrong: ['You can arrive to the tunnel, but after you need good boots.', 'Until the tunnel yes, after it is very dangerous with sport shoes.'],
        why: '«Get to» es llegar a un sitio; «arrive» va con «at» o «in», nunca con «to».',
      },
      {
        context: 'Una pareja quiere hacer kayak sin experiencia.',
        npc: "We've never been kayaking. Is the Cova Tallada trip OK for beginners?",
        npcEs: 'Nunca hemos hecho kayak. ¿La excursión a la Cova Tallada vale para principiantes?',
        answer: 'Yes, it\'s a guided trip and the instructor explains everything before you set off.',
        wrong: ['Yes, it is guided and the monitor explains all before you go out.', 'Yes, no problem, it is very easy for begginers.'],
        why: '«Monitor» en inglés es una pantalla: el que enseña es «instructor» o «guide». «Set off» es ponerse en marcha.',
      },
    ],
  },
  {
    id: 'alicante-active-rp',
    title: 'Subir al Peñón',
    goal: 'Informar a unos senderistas neerlandeses antes de la subida',
    kind: 'roleplay',
    roleplay: {
      scene: 'Centro de visitantes del Parque Natural del Peñón de Ifach, en Calpe, a las nueve de la mañana. Llegan Femke y su pareja con mochilas.',
      partner: { name: 'Femke', from: 'Utrecht, Países Bajos', avatar: '👩🏼', voice: 'f', accent: 'nl' },
      turns: [
        { npc: 'Good morning. We want to go to the top. Is it open today?', es: 'Buenos días. Queremos subir a la cima. ¿Está abierto hoy?' },
        {
          me: {
            answer: 'Yes, it is. Do you have a booking? Access is limited to a certain number of people.',
            wrong: ['Yes. Do you have a reservation? The access is limited to some number of persons.', 'Yes, but only with booking, there is a limit.'],
            hint: 'Confirma y pregunta si tienen reserva.',
          },
        },
        { npc: 'Yes, here is the confirmation on my phone. How long does it take?', es: 'Sí, aquí está la confirmación en el móvil. ¿Cuánto se tarda?' },
        {
          me: {
            answer: 'Allow about two and a half hours there and back, with stops for the views.',
            wrong: ['Count two hours and half going and returning, with stops.', 'More or less two hours and half, to go and to come back.'],
            hint: 'Di cuánto se tarda ida y vuelta.',
          },
        },
        { npc: "OK. Is it difficult? We walk a lot at home, but it's flat there!", es: 'Vale. ¿Es difícil? En casa andamos mucho, ¡pero allí todo es llano!' },
        {
          me: {
            answer: "The first part is easy. After the tunnel it's steep and rocky, and there are ropes to hold on to.",
            wrong: ['The first part is easy. After the tunnel is very inclined and there are ropes for to hold.', 'It is easy until the tunnel, after it is difficult with ropes.'],
            hint: 'Explica cómo cambia el sendero.',
          },
        },
        { npc: 'Good to know. Can we buy water at the top?', es: 'Bueno saberlo. ¿Se puede comprar agua arriba?' },
        {
          me: {
            answer: "No, there's nothing up there. Make sure you take at least a litre each.",
            wrong: ['No, there is nothing. Be sure to take one litre for each one minimum.', "No, up there you won't find nothing."],
            hint: 'Di que no hay y cuánta agua llevar.',
          },
        },
        { npc: 'Thank you. And the seagulls, are they dangerous?', es: 'Gracias. ¿Y las gaviotas, son peligrosas?' },
        {
          me: {
            answer: 'They can get aggressive in spring when they have chicks, so keep to the path and enjoy the climb!',
            wrong: ['They can be aggressive in spring because of the babies. Go by the path and good climb!', 'In spring they attack sometimes. Do not go out of the path.'],
            hint: 'Avisa de las gaviotas en primavera y despídete.',
          },
        },
      ],
    },
  },
];
