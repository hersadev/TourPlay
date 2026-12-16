import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const fiesta: Lesson[] = [
  {
    id: 'murcia-fiesta-1',
    title: 'Caravaca, Lorca y Cieza',
    goal: 'Año Jubilar, Caballos del Vino, bordados de Lorca y la floración',
    kind: 'learn',
    phrases: [
      ph('murcia-fiesta-1-1', 'Caravaca de la Cruz is one of the few holy cities with a perpetual Jubilee Year.', 'Caravaca de la Cruz es una de las pocas ciudades santas con Año Jubilar perpetuo.', 'perpetual',
        '«Holy city» es ciudad santa. Las otras con jubileo perpetuo son Jerusalén, Roma, Santiago de Compostela y Santo Toribio de Liébana.'),
      ph('murcia-fiesta-1-2', 'The Jubilee Year is celebrated every seven years.', 'El Año Jubilar se celebra cada siete años.', 'every seven years',
        '«Every» va con el número y el nombre en plural: «every seven years», «every two weeks».'),
      ph('murcia-fiesta-1-3', 'The Wine Horses festival is listed by UNESCO as Intangible Cultural Heritage.', 'Los Caballos del Vino están declarados por la UNESCO Patrimonio Cultural Inmaterial.', 'Intangible Cultural Heritage',
        '«Intangible» es inmaterial. «Listed» es inscrito o catalogado: «a listed building» es un edificio protegido.'),
      ph('murcia-fiesta-1-4', 'Lorca\'s Holy Week is famous for its embroidered silk costumes.', 'La Semana Santa de Lorca es famosa por sus trajes bordados en seda.', 'embroidered',
        '«Embroidery» es el bordado; «embroidered», bordado. Ojo: no tiene nada que ver con «embarrassed» (avergonzado).'),
      ph('murcia-fiesta-1-5', 'The Fortress of the Sun overlooks the whole town.', 'La Fortaleza del Sol domina toda la ciudad.', 'overlooks',
        '«To overlook» es «tener vistas a» o «dominar» un lugar. También significa «pasar por alto».'),
      ph('murcia-fiesta-1-6', 'In early spring, the peach orchards of Cieza turn pink.', 'A principios de primavera, los huertos de melocotoneros de Cieza se vuelven rosas.', 'peach orchards',
        'Es la floración de Cieza: «the blossom». «Peach blossom» es la flor del melocotonero.'),
    ],
    respond: [
      {
        context: 'Un peregrino inglés llega a la oficina de turismo de Caravaca.',
        npc: 'Is it true that Caravaca is a holy city, like Rome?',
        npcEs: '¿Es verdad que Caravaca es una ciudad santa, como Roma?',
        answer: 'Yes, it\'s one of the few holy cities with a perpetual Jubilee Year, which is celebrated every seven years.',
        wrong: [
          'Yes, it is a saint city, the jubilee is each seven years.',
          'Yes, it has a jubilee perpetual every seven year.',
        ],
        why: '«Saint» es para personas: la ciudad es «holy». El adjetivo va delante («perpetual Jubilee») y «every seven years» lleva el nombre en plural.',
      },
      {
        context: 'Una fotógrafa pregunta cuándo ir a Cieza.',
        npc: 'I\'ve seen photos of pink fields near here. When\'s the best time to go?',
        npcEs: 'He visto fotos de campos rosas por aquí cerca. ¿Cuándo es mejor ir?',
        answer: 'That\'s the blossom in Cieza. It usually happens between late February and mid-March.',
        wrong: [
          'That is the flowering of Cieza, in February-March more or less.',
          'It\'s the floración, in the end of February.',
        ],
        why: '«Blossom» es la palabra para la flor de los frutales. «Late February» es «a finales de febrero».',
      },
    ],
  },
  {
    id: 'murcia-fiesta-2',
    title: 'Fiestas de Murcia y Cartagena',
    goal: 'Bando de la Huerta, Entierro de la Sardina, Carthagineses y Romanos',
    kind: 'learn',
    phrases: [
      ph('murcia-fiesta-2-1', 'The Spring Festival in Murcia starts the week after Easter.', 'Las Fiestas de Primavera de Murcia empiezan la semana después de Pascua.', 'the week after',
        '«Easter» es la Pascua de Resurrección; «Holy Week», la Semana Santa.'),
      ph('murcia-fiesta-2-2', 'On Bando de la Huerta day, people wear traditional farming costumes.', 'El día del Bando de la Huerta, la gente se pone el traje tradicional huertano.', 'traditional',
        '«Costume» es un traje típico o un disfraz; «suit», un traje de chaqueta.'),
      ph('murcia-fiesta-2-3', 'The Burial of the Sardine ends the festival with a huge parade of floats.', 'El Entierro de la Sardina cierra las fiestas con un gran desfile de carrozas.', 'floats',
        '«Float» es una carroza. «Parade» es un desfile.'),
      ph('murcia-fiesta-2-4', 'In September, Cartagena relives the Punic Wars at the Carthaginians and Romans festival.', 'En septiembre, Cartagena revive las guerras púnicas en las fiestas de Carthagineses y Romanos.', 'relives',
        '«To relive» es revivir algo del pasado.'),
      ph('murcia-fiesta-2-5', 'Cartagena\'s Holy Week processions are famous for their order and discipline.', 'Las procesiones de Semana Santa de Cartagena son famosas por su orden y su disciplina.', 'processions',
        '«Procession» es la procesión; «brotherhood» o «confraternity», la cofradía.'),
      ph('murcia-fiesta-2-6', 'Did you know that Murcia was founded in 825?', '¿Sabían que Murcia se fundó en el año 825?', 'Did you know',
        'La fórmula más clásica para empezar una curiosidad. El año se lee «eight twenty-five».'),
    ],
    respond: [
      {
        context: 'Una turista ve a todo el mundo vestido de huertano un martes de abril.',
        npc: 'Why is everyone dressed like that today?',
        npcEs: '¿Por qué va todo el mundo vestido así hoy?',
        answer: 'It\'s Bando de la Huerta day. People wear traditional farming costumes to celebrate the huerta.',
        wrong: [
          'It\'s a disguise of farmer for the party.',
          'Is the Bando de la Huerta, people dress of farmer.',
        ],
        why: '«Disguise» es un disfraz para no ser reconocido. «Party» es una fiesta privada: las fiestas populares son «festival» o «fiesta».',
      },
      {
        context: 'Un agente de viajes quiere organizar un viaje a Cartagena en septiembre.',
        npc: 'What\'s on in Cartagena in September?',
        npcEs: '¿Qué hay en Cartagena en septiembre?',
        answer: 'The Carthaginians and Romans festival. The city relives the Punic Wars for ten days, so book early.',
        wrong: [
          'There\'s a party of Carthaginians and Romans, the city is full.',
          'They celebrate the Carthaginians and Romans, the hotels are complete.',
        ],
        why: '«Complete» no significa «sin plazas»: es «fully booked». «Party» es una fiesta privada.',
      },
    ],
  },
  {
    id: 'murcia-fiesta-3',
    title: 'Curiosidades de la Región',
    goal: 'La torre de la catedral, la Cruz de Caravaca y los Hombres Buenos',
    kind: 'learn',
    phrases: [
      ph('murcia-fiesta-3-1', 'The cathedral bell tower is the second tallest in Spain.', 'La torre de la catedral es la segunda más alta de España.', 'bell tower',
        '«Bell tower» es campanario. «The second tallest» es el superlativo con ordinal delante.'),
      ph('murcia-fiesta-3-2', 'Legend has it that the Holy Cross appeared in Caravaca in 1231.', 'Cuenta la leyenda que la Santa Cruz apareció en Caravaca en 1231.', 'Legend has it',
        '«Legend has it that…» presenta algo como leyenda, no como hecho histórico. Muy útil para no comprometerse.'),
      ph('murcia-fiesta-3-3', 'As far as we know, the theatre was built in the time of Emperor Augustus.', 'Por lo que sabemos, el teatro se construyó en tiempos del emperador Augusto.', 'As far as we know',
        'Un buen guía distingue lo que se sabe de lo que se supone.'),
      ph('murcia-fiesta-3-4', 'Interestingly, the Council of Good Men still settles irrigation disputes.', 'Curiosamente, el Consejo de Hombres Buenos sigue resolviendo conflictos de riego.', 'irrigation',
        '«Interestingly» abre una curiosidad. «Irrigation» es el riego; «to settle a dispute», resolver un conflicto.'),
    ],
    respond: [
      {
        context: 'Estás delante de la catedral de Murcia con un grupo.',
        npc: 'Wow, that tower is huge! How tall is it?',
        npcEs: '¡Vaya, qué torre tan enorme! ¿Cuánto mide?',
        answer: 'It\'s over ninety metres tall. In fact, it\'s the second tallest bell tower in Spain.',
        wrong: [
          'It measures ninety metres, it is the second more tall of Spain.',
          'It has ninety metres of height, the second of Spain.',
        ],
        why: 'La altura se dice con «tall» o «high»: «It\'s ninety metres tall». El superlativo es «the second tallest» y se dice «in Spain».',
      },
      {
        context: 'Un visitante escéptico pregunta por la aparición de la Cruz de Caravaca.',
        npc: 'So did the cross really appear out of nowhere?',
        npcEs: '¿Así que la cruz apareció de la nada, de verdad?',
        answer: 'Legend has it that it did, in 1231. Historians, of course, have other theories.',
        wrong: ['Yes, it appeared really in 1231, it is history.', 'It is true, it appeared from nothing.'],
        why: 'Un guía profesional separa leyenda e historia. «Legend has it that…» cuenta la tradición sin presentarla como un hecho.',
      },
    ],
  },
  {
    id: 'murcia-fiesta-rp',
    title: 'Guía en el Bando',
    goal: 'Explicar las Fiestas de Primavera a un grupo',
    kind: 'roleplay',
    roleplay: {
      scene: 'Martes después de Semana Santa, en el centro de Murcia. Guías a un grupo de estudiantes; Josh, de Toronto, no para de preguntar.',
      partner: {
        name: 'Josh',
        from: 'Toronto, Canadá',
        avatar: '🧑🏻',
        voice: 'm',
        accent: 'ca',
      },
      turns: [
        {
          npc: 'This is crazy! There are people everywhere. What\'s going on?',
          es: '¡Esto es una locura! Hay gente por todas partes. ¿Qué pasa?',
        },
        {
          me: {
            answer: 'It\'s Bando de la Huerta day, part of the Spring Festival. It starts the week after Easter.',
            wrong: ['It\'s the party of the Bando, after the Holy Week.', 'Is a festival, the Bando de la Huerta.'],
            hint: 'Explica qué día es y cuándo se celebra.',
          },
        },
        {
          npc: 'Why is everyone wearing those clothes?',
          es: '¿Por qué va todo el mundo con esa ropa?',
        },
        {
          me: {
            answer: 'People wear traditional farming costumes to celebrate the huerta, the farmland around the city.',
            wrong: ['They wear disguises of farmers.', 'Is the typical dress of the farmers of the orchard.'],
            hint: 'Explica los trajes huertanos.',
          },
        },
        {
          npc: 'Cool. Is there anything else happening this week?',
          es: 'Qué chulo. ¿Pasa algo más esta semana?',
        },
        {
          me: {
            answer: 'On Saturday, the Burial of the Sardine ends the festival with a huge parade of floats.',
            wrong: [
              'The Saturday is the Burial of the Sardine with cars.',
              'On Saturday they bury a sardine, with many carriages.',
            ],
            hint: 'Habla del Entierro de la Sardina y sus carrozas.',
          },
        },
        {
          npc: 'Wait, they bury a sardine? Seriously?',
          es: 'Espera, ¿entierran una sardina? ¿En serio?',
        },
        {
          me: {
            answer: 'Believe it or not, they actually burn a giant one at the end of the night!',
            wrong: ['Yes, is serious. At final they burn it.', 'It is true, they make burn a big sardine.'],
            hint: 'Cuenta la curiosidad con una fórmula de guía.',
          },
        },
      ],
    },
  },
];
