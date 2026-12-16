import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const beach: Lesson[] = [
  {
    id: 'murcia-beach-1',
    title: 'Mar Menor y costa de Murcia',
    goal: 'La Manga, Lo Pagán, Calblanque, Cabo de Palos y Bolnuevo',
    kind: 'learn',
    phrases: [
      ph('murcia-beach-1-1', 'The Mar Menor is a saltwater lagoon separated from the Mediterranean by La Manga.', 'El Mar Menor es una laguna salada separada del Mediterráneo por La Manga.', 'lagoon',
        '«Lagoon» es una laguna junto al mar; un «lake» es un lago de agua dulce.'),
      ph('murcia-beach-1-2', 'La Manga is a narrow strip of land about twenty kilometres long.', 'La Manga es una franja estrecha de tierra de unos veinte kilómetros.', 'strip',
        '«Strip» es una franja larga y estrecha. «Kilometres» con la ortografía británica.'),
      ph('murcia-beach-1-3', 'Many people come to Lo Pagán for the mud baths.', 'Mucha gente viene a Lo Pagán por los baños de lodo.', 'mud baths',
        '«Mud» es barro o lodo. Se dice que los lodos son buenos para la piel y las articulaciones: «good for the skin and joints».'),
      ph('murcia-beach-1-4', 'Calblanque is a protected regional park with unspoilt beaches.', 'Calblanque es un parque regional protegido con playas vírgenes.', 'unspoilt',
        '«Unspoilt» (británico) o «unspoiled»: sin urbanizar. «Virgin beach» se entiende, pero suena raro.', ['Calblanque is a protected regional park with unspoiled beaches.']),
      ph('murcia-beach-1-5', 'Cabo de Palos is one of the best diving spots in the Mediterranean.', 'Cabo de Palos es uno de los mejores sitios de buceo del Mediterráneo.', 'diving spots',
        '«Diving» es buceo con botella; «snorkelling», con tubo.'),
      ph('murcia-beach-1-6', 'The Bolnuevo rocks have been shaped by wind and rain.', 'Las gredas de Bolnuevo han sido moldeadas por el viento y la lluvia.', 'shaped',
        'Las formaciones de arenisca de Mazarrón: «sandstone formations». «Shaped by» es «moldeado por».'),
    ],
    respond: [
      {
        context: 'Una familia con niños pequeños duda entre las dos playas de La Manga.',
        npc: 'Which side is better for the kids, the Mediterranean or the Mar Menor?',
        npcEs: '¿Qué lado es mejor para los niños, el Mediterráneo o el Mar Menor?',
        answer: 'The Mar Menor side. The water is shallow and calm, so it\'s safer for young children.',
        wrong: ['The Mar Menor, because the water is less deep and more quiet.', 'Mar Menor. Is more tranquil.'],
        why: '«Quiet» es silencioso: el agua sin olas es «calm». Para «menos profunda», lo natural es «shallow». Y «it\'s», no «is».',
      },
      {
        context: 'Un turista ve a gente cubierta de barro negro en Lo Pagán.',
        npc: 'Why are all those people covered in black mud?',
        npcEs: '¿Por qué toda esa gente está cubierta de barro negro?',
        answer: 'It\'s a local tradition. People say the mud is good for the skin and joints.',
        wrong: [
          'Because the mud is medicinal, it cures everything.',
          'Is a tradition, the mud is very good for the articulations.',
        ],
        why: 'No prometas curas: «people say» es más honesto. «Articulations» no se usa para el cuerpo: «joints».',
      },
      {
        context: 'Una pareja quiere ir a Calblanque en coche un domingo de agosto.',
        npc: 'Can we drive right down to the beach at Calblanque?',
        npcEs: '¿Podemos ir en coche hasta la misma playa de Calblanque?',
        answer: 'In summer, car access is restricted, but there\'s a shuttle bus from the car park.',
        wrong: [
          'In summer the cars are forbidden, take the bus.',
          'No, you have to leave the car in the parking.',
        ],
        why: '«Parking» es el acto de aparcar: el aparcamiento es «car park» (británico) o «parking lot» (americano).',
      },
    ],
  },
  {
    id: 'murcia-beach-rp',
    title: 'Recepción en La Manga',
    goal: 'Recomendar playa y actividades a una huésped',
    kind: 'roleplay',
    roleplay: {
      scene: 'Recepción de un hotel de La Manga. Aoife baja con su hija pequeña y una bolsa de playa.',
      partner: {
        name: 'Aoife',
        from: 'Galway, Irlanda',
        avatar: '👩🏻‍🦱',
        voice: 'f',
        accent: 'ie',
      },
      turns: [
        {
          npc: 'Morning! Which beach would you recommend for a four-year-old?',
          es: '¡Buenos días! ¿Qué playa recomendaría para una niña de cuatro años?',
        },
        {
          me: {
            answer: 'I\'d go to the Mar Menor side. The water is shallow and calm.',
            wrong: ['Go to Mar Menor, is less deep and quiet.', 'I recommend you to go to the Mar Menor.'],
            hint: 'Recomienda el lado del Mar Menor y explica por qué.',
          },
        },
        {
          npc: 'Perfect. Is there a lifeguard?',
          es: 'Perfecto. ¿Hay socorrista?',
        },
        {
          me: {
            answer: 'Yes, there is a lifeguard on duty until seven.',
            wrong: ['Yes, there is a socorrist until seven.', 'Yes, a lifeguard works there to seven.'],
            hint: 'Di que hay socorrista de servicio hasta las siete.',
          },
        },
        {
          npc: 'Great. Can we rent a sunshade there?',
          es: 'Genial. ¿Podemos alquilar una sombrilla allí?',
        },
        {
          me: {
            answer: 'Yes, sunbeds and parasols can be hired by the day.',
            wrong: ['Yes, you can rent hammocks and umbrellas for days.', 'Yes, there are sombrillas for rent.'],
            hint: 'Di que se alquilan hamacas y sombrillas por días.',
          },
        },
        {
          npc: 'And I\'ve heard about some special mud somewhere?',
          es: 'Y he oído algo de un barro especial en algún sitio…',
        },
        {
          me: {
            answer: 'That\'s Lo Pagán, about twenty minutes by car. People say the mud is good for the skin.',
            wrong: [
              'Is Lo Pagán, twenty minutes. The mud cures everything.',
              'It\'s in Lo Pagán, the mud is very medicinal for the skin.',
            ],
            hint: 'Di dónde está y qué se dice de los lodos, sin prometer curas.',
          },
        },
        {
          npc: 'Lovely. Thanks a million!',
          es: '¡Estupendo! ¡Mil gracias!',
        },
        {
          me: {
            answer: 'You\'re welcome! Don\'t forget the sun cream. Enjoy the beach!',
            wrong: ['Of nothing! Put cream for the sun.', 'Nothing! Have a good beach!'],
            hint: 'Despídete y recuérdale la crema solar.',
          },
        },
      ],
    },
  },
];
