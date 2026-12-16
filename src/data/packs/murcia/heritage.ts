import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const heritage: Lesson[] = [
  {
    id: 'murcia-heritage-1',
    title: 'Cartagena, de Qart Hadasht a la base naval',
    goal: 'Fundación, Teatro Romano, Moneo y el submarino Peral',
    kind: 'learn',
    phrases: [
      ph('murcia-heritage-1-1', 'Cartagena was founded by the Carthaginians around 227 BC.', 'Cartagena fue fundada por los cartagineses hacia el 227 a. C.', 'founded',
        '«BC» (before Christ) es «a. C.» y va detrás del año; «AD» es «d. C.» y suele ir delante: «AD 825». El año se lee «two twenty-seven BC».'),
      ph('murcia-heritage-1-2', 'The Romans renamed the city Carthago Nova.', 'Los romanos rebautizaron la ciudad como Carthago Nova.', 'renamed',
        'El prefijo «re-» indica que algo se vuelve a hacer: rename, rebuild, rediscover.'),
      ph('murcia-heritage-1-3', 'The Roman Theatre was rediscovered in 1988, hidden beneath the old town.', 'El Teatro Romano se redescubrió en 1988, oculto bajo el casco antiguo.', 'rediscovered',
        '«Beneath» es una forma algo más formal de «under», muy propia de guías y folletos. Los años se leen de dos en dos: «nineteen eighty-eight».'),
      ph('murcia-heritage-1-4', 'The museum was designed by the architect Rafael Moneo.', 'El museo lo diseñó el arquitecto Rafael Moneo.', 'designed',
        'En inglés la pasiva con «by» es muy común al hablar de obras: «designed by», «painted by», «built by».'),
      ph('murcia-heritage-1-5', 'The Peral submarine was launched in 1888.', 'El submarino Peral se botó en 1888.', 'launched',
        '«To launch» un barco es botarlo. El año se lee «eighteen eighty-eight».'),
      ph('murcia-heritage-1-6', 'It was one of the first electric submarines in the world.', 'Fue uno de los primeros submarinos eléctricos del mundo.', 'electric',
        'Con superlativos se dice «in the world», nunca «of the world».'),
    ],
    respond: [
      {
        context: 'Un visitante del Museo Naval pregunta por el submarino.',
        npc: 'Was this really the first submarine ever built?',
        npcEs: '¿De verdad fue el primer submarino que se construyó?',
        answer: 'Not the very first, but it was one of the first electric submarines in the world.',
        wrong: [
          'Yes, it was the first submarine of the world.',
          'Not exactly, but it was one of the first submarine electric.',
        ],
        why: 'Un buen guía no exagera los datos. «In the world», no «of the world»; y tras «one of the» el nombre va en plural con el adjetivo delante: «one of the first electric submarines».',
      },
      {
        context: 'Un turista pregunta qué es lo que está viendo en la Muralla Púnica.',
        npc: 'What exactly are we looking at here?',
        npcEs: '¿Qué es exactamente lo que estamos viendo aquí?',
        answer: 'These are the remains of the Punic wall, which dates back to the third century BC.',
        wrong: [
          'This is the rest of the Punic wall, of the century three before Christ.',
          'Here is the wall Punic, it is very antique.',
        ],
        why: '«Rest» es «el resto» (lo que sobra), no «restos arqueológicos»: eso es «remains». El adjetivo va delante («the Punic wall») y «antique» se usa para muebles y objetos de anticuario, no para monumentos: «ancient».',
      },
    ],
  },
  {
    id: 'murcia-heritage-rp',
    title: 'Visita al Teatro Romano',
    goal: 'Guiar a una familia por el teatro y contestar sus preguntas',
    kind: 'roleplay',
    roleplay: {
      scene: 'Entrada del Museo del Teatro Romano de Cartagena. Liam viaja con su mujer y dos hijos desde Cork.',
      partner: {
        name: 'Liam',
        from: 'Cork, Irlanda',
        avatar: '👨🏻‍🦰',
        voice: 'm',
        accent: 'ie',
      },
      turns: [
        {
          npc: 'Hi, we booked the eleven o\'clock guided tour. Is this the right place?',
          es: 'Hola, reservamos la visita guiada de las once. ¿Es aquí?',
        },
        {
          me: {
            answer: 'Yes, it is. Welcome! I\'m your guide. We\'ll start in five minutes.',
            wrong: ['Yes. I am the guide. We start in five minutes, wait.', 'Yes, here is. Welcome!'],
            hint: 'Confirma que es ahí, preséntate y di cuándo empezáis.',
          },
        },
        {
          npc: 'Great. How long does the tour take?',
          es: 'Genial. ¿Cuánto dura la visita?',
        },
        {
          me: {
            answer: 'About an hour and a half, including the museum and the theatre itself.',
            wrong: ['It takes one hour and half more or less.', 'Approximately one hour and a middle.'],
            hint: 'Di que dura una hora y media.',
          },
        },
        {
          npc: 'And is it suitable for the kids? They\'re six and nine.',
          es: '¿Y es adecuada para los niños? Tienen seis y nueve años.',
        },
        {
          me: {
            answer: 'Absolutely. They love the underground passage, but please mind the steps.',
            wrong: ['Yes. They have six and nine years, no problem.', 'Of course, but attention with the stairs.'],
            hint: 'Di que sí, menciona el pasadizo y avisa de los escalones.',
          },
        },
        {
          npc: 'So when was the theatre actually found?',
          es: '¿Y cuándo se encontró el teatro, en realidad?',
        },
        {
          me: {
            answer: 'It was rediscovered in 1988, hidden beneath the old town.',
            wrong: ['It was discovered actually in 1988.', 'They found it in 1988, it was below of the houses.'],
            hint: 'Explica cuándo y dónde se redescubrió.',
          },
        },
        {
          npc: 'Amazing. Can we take photos inside?',
          es: '¡Increíble! ¿Podemos hacer fotos dentro?',
        },
        {
          me: {
            answer: 'Yes, you can take photos, but no flash in the museum, please.',
            wrong: ['Yes, you can make photos but not with flash.', 'Yes, but don\'t do flash.'],
            hint: 'Di que sí, pero sin flash dentro del museo.',
          },
        },
      ],
    },
  },
];
