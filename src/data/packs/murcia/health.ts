import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const health: Lesson[] = [
  {
    id: 'murcia-health-1',
    title: 'Calor, hospitales y farmacias',
    goal: 'El calor del verano, los hospitales de referencia y cómo encontrar una farmacia',
    kind: 'learn',
    phrases: [
      ph('murcia-health-1-1', 'Murcia is one of the hottest cities in Spain in summer, so watch out for heatstroke.', 'Murcia es una de las ciudades más calurosas de España en verano, así que cuidado con los golpes de calor.', 'heatstroke',
        '«Heatstroke» es el golpe de calor; «sunstroke», la insolación.'),
      ph('murcia-health-1-2', 'The main hospital in Cartagena is Santa Lucía.', 'El hospital principal de Cartagena es el Santa Lucía.', 'main hospital',
        'Con hospitales, el británico dice «go to hospital», sin artículo; el americano, «go to the hospital».'),
      ph('murcia-health-1-3', 'For the Mar Menor, the nearest hospital is Los Arcos, in San Javier.', 'Para el Mar Menor, el hospital más cercano es Los Arcos, en San Javier.', 'nearest hospital',
        '«The nearest» es el más cercano. Nunca «the more near».'),
      ph('murcia-health-1-4', 'Pharmacies have a green cross outside, and it lights up when they are open.', 'Las farmacias tienen una cruz verde fuera, que se enciende cuando están abiertas.', 'green cross',
        'En el Reino Unido no es tan habitual: conviene explicárselo a un visitante.'),
      ph('murcia-health-1-5', 'Duty pharmacies are listed on the door of every pharmacy.', 'Las farmacias de guardia aparecen en la puerta de todas las farmacias.', 'listed',
        '«To be listed» es aparecer en una lista.'),
    ],
    respond: [
      {
        context: 'Una familia alojada en La Manga pregunta adónde ir si su hijo se pone malo de noche.',
        npc: 'If our son gets ill at night, where\'s the nearest hospital?',
        npcEs: 'Si nuestro hijo se pone malo de noche, ¿cuál es el hospital más cercano?',
        answer: 'The nearest hospital is Los Arcos, in San Javier. In an emergency, call one-one-two.',
        wrong: ['The hospital more near is Los Arcos. In emergency, call to the one-one-two.', 'Go to the urgencies of Los Arcos, is the more close.'],
        why: 'El superlativo es «the nearest», no «the more near». «Call» no lleva «to», y urgencias es «A&E».',
      },
      {
        context: 'Un grupo quiere pasear por Murcia a las tres de la tarde en julio.',
        npc: 'We\'re going to walk around the city this afternoon.',
        npcEs: 'Esta tarde vamos a pasear por la ciudad.',
        answer: 'I\'d go later if I were you. Murcia gets very hot in July, so watch out for heatstroke.',
        wrong: ['Are you crazy? With this heat you will die.', 'Is not recommendable, it makes too much heat.'],
        why: 'Un consejo se da con tacto: «I\'d go later if I were you». «Recommendable» apenas se usa, y el calor no «makes»: «it\'s very hot».',
      },
    ],
  },
  {
    id: 'murcia-health-rp',
    title: 'Una cartera robada',
    goal: 'Ayudar a una huésped a la que le han robado',
    kind: 'roleplay',
    roleplay: {
      scene: 'Recepción de un hotel de Cartagena. Fiona vuelve de pasear: le han robado la cartera en el autobús.',
      partner: { name: 'Fiona', from: 'Glasgow, Escocia', avatar: '👩🏻‍🦰', voice: 'f' },
      turns: [
        { npc: 'I think someone\'s stolen my wallet. It was in my bag on the bus.', es: 'Creo que me han robado la cartera. La llevaba en el bolso en el autobús.' },
        {
          me: {
            answer: 'I\'m so sorry. Please sit down. Was your passport in the wallet?',
            wrong: ['Calm down. The passport was there too?', 'Oh, it happens a lot. You had the passport?'],
            hint: 'Muestra empatía y pregunta si llevaba el pasaporte.',
          },
        },
        { npc: 'No, thank goodness, it\'s in the safe. But my cards were in it.', es: 'No, menos mal, está en la caja fuerte. Pero las tarjetas sí.' },
        {
          me: {
            answer: 'Then call your bank straight away to cancel your cards. You can use our phone.',
            wrong: ['Then call to your bank for annul them.', 'You must anulate the cards. Use our telephone if you want.'],
            hint: 'Dile que anule las tarjetas ya y ofrécele el teléfono.',
          },
        },
        { npc: 'OK, done. Do I need to go to the police?', es: 'Vale, hecho. ¿Tengo que ir a la policía?' },
        {
          me: {
            answer: 'Yes, you need to report the theft. The police station isn\'t far; I\'ll show you on the map.',
            wrong: ['Yes, you must make a denounce. The police is at ten minutes walking.', 'Yes, put a denunciation in the comisary.'],
            hint: 'Explica que debe denunciar el robo e indícale la comisaría.',
          },
        },
        { npc: 'Will they speak English there?', es: '¿Hablarán inglés allí?' },
        {
          me: {
            answer: 'They should have someone, but if you like, I can call ahead and explain.',
            wrong: ['Maybe not. Good luck.', 'I don\'t know, the police here speak only Spanish.'],
            hint: 'Tranquilízala y ofrécete a llamar antes para explicarlo.',
          },
        },
        { npc: 'That would be wonderful. Thank you so much.', es: 'Sería estupendo. Muchísimas gracias.' },
        {
          me: {
            answer: 'You\'re welcome. And keep the copy of the report for your travel insurance.',
            wrong: ['Of nothing. And keep the paper for the insurance.', 'Nothing. Save the denounce for the travel assurance.'],
            hint: 'Responde al agradecimiento y recuérdale que guarde la denuncia para el seguro.',
          },
        },
      ],
    },
  },
];
