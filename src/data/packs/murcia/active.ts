import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const active: Lesson[] = [
  {
    id: 'murcia-active-1',
    title: 'Naturaleza activa en la Región',
    goal: 'Sierra Espuña, el cañón de Almadenes, la Vía Verde y la vela en el Mar Menor',
    kind: 'learn',
    phrases: [
      ph('murcia-active-1-1', 'Sierra Espuña is a regional park with forest trails and great views.', 'Sierra Espuña es un parque regional con senderos entre bosques y unas vistas magníficas.', 'regional park',
        'Un «regional park» lo gestiona la comunidad autónoma; un «national park», el Estado.'),
      ph('murcia-active-1-2', 'You can go rafting through the Almadenes Canyon, on the Segura.', 'Se puede hacer rafting por el cañón de Almadenes, en el Segura.', 'rafting',
        'Con deportes se dice «go rafting», «go hiking», «go kayaking»: nunca «make rafting».'),
      ph('murcia-active-1-3', 'The Vía Verde follows an old railway line all the way to Caravaca.', 'La Vía Verde sigue una antigua línea de tren hasta Caravaca.', 'old railway line',
        'Una «greenway» es una vía verde: una antigua vía de tren convertida en camino.'),
      ph('murcia-active-1-4', 'The Mar Menor is calm and shallow, so it\'s ideal for learning to sail.', 'El Mar Menor es tranquilo y poco profundo, ideal para aprender a navegar.', 'shallow',
        '«Shallow» es poco profundo; lo contrario es «deep».'),
      ph('murcia-active-1-5', 'In summer, it\'s best to walk in the mountains early in the morning.', 'En verano, es mejor caminar por la montaña a primera hora de la mañana.', 'early in the morning',
        '«It\'s best to…» da un consejo general sin sonar a orden.'),
    ],
    respond: [
      {
        context: 'Un grupo de amigos busca una actividad de aventura cerca de Cieza.',
        npc: 'Is there anything adventurous we can do around here?',
        npcEs: '¿Hay algo de aventura que podamos hacer por aquí?',
        answer: 'You can go rafting through the Almadenes Canyon. All the equipment is included, and you don\'t need any previous experience.',
        wrong: ['You can make rafting in the canyon. The equipments are included.', 'There is rafting in Almadenes, you don\'t need experience previous.'],
        why: 'Con deportes se dice «go rafting», nunca «make». «Equipment» es incontable, y el adjetivo va delante: «previous experience».',
      },
      {
        context: 'Una familia con niños pequeños quiere probar la vela en el Mar Menor.',
        npc: 'Is the Mar Menor a good place for the kids to learn sailing?',
        npcEs: '¿Es el Mar Menor un buen sitio para que los niños aprendan vela?',
        answer: 'Yes, it\'s perfect. The water is calm and shallow, and there are lots of sailing schools.',
        wrong: ['Yes, the water is calm and not deep, and there are many schools of sail.', 'Yes, is very tranquil and low, perfect for the kids.'],
        why: 'Poco profundo es «shallow»: «low» se usa para la altura. Y «sailing schools», con el sustantivo delante.',
      },
    ],
  },
  {
    id: 'murcia-active-rp',
    title: 'Una ruta por Sierra Espuña',
    goal: 'Aconsejar a dos senderistas en el centro de visitantes',
    kind: 'roleplay',
    roleplay: {
      scene: 'Centro de visitantes de Sierra Espuña, un sábado de octubre a las nueve. Megan y su hermano quieren hacer una ruta.',
      partner: { name: 'Megan', from: 'Toronto, Canadá', avatar: '👩🏼', voice: 'f', accent: 'ca' },
      turns: [
        { npc: 'Hi! We\'d like to do a walk this morning. Nothing too hard.', es: '¡Hola! Queremos hacer una ruta esta mañana. Nada muy difícil.' },
        {
          me: {
            answer: 'Then I\'d recommend this circular route. It\'s about ten kilometres and suitable for beginners.',
            wrong: ['Then I recommend you this route circular of ten kilometres.', 'Do this, is for principiants, ten kilometres more or less.'],
            hint: 'Recomiéndales una ruta circular apta para principiantes.',
          },
        },
        { npc: 'Sounds good. Is it easy to follow?', es: 'Suena bien. ¿Es fácil de seguir?' },
        {
          me: {
            answer: 'Yes, it\'s well signposted, so you won\'t get lost. There\'s just one steep climb at the start.',
            wrong: ['Yes, is well signalised, you won\'t lose. There\'s a climb very pending.', 'Yes, the signals are good, you don\'t lose yourselves.'],
            hint: 'Explica que está bien señalizada y avisa de la subida.',
          },
        },
        { npc: 'Great. Anything we should bring?', es: 'Genial. ¿Algo que debamos llevar?' },
        {
          me: {
            answer: 'Proper walking boots and at least two litres of water each.',
            wrong: ['Good shoes of mountain and two litres of water for person.', 'Boots and water, much water.'],
            hint: 'Diles qué calzado y cuánta agua llevar.',
          },
        },
        { npc: 'Can we have a picnic at the top?', es: '¿Podemos hacer un pícnic arriba?' },
        {
          me: {
            answer: 'Of course, but please take all your rubbish back with you, and lighting fires isn\'t allowed.',
            wrong: ['Yes, but take the garbages and don\'t make fire.', 'Yes, but you can\'t do fire and you must take the rubbishes.'],
            hint: 'Permite el pícnic y recuerda las normas de la basura y el fuego.',
          },
        },
        { npc: 'Perfect. Thanks for your help!', es: '¡Perfecto! ¡Gracias por la ayuda!' },
        {
          me: {
            answer: 'My pleasure. Enjoy the walk! The views from the top are amazing.',
            wrong: ['Of nothing. Enjoy the walk!', 'Nothing, enjoy you!'],
            hint: 'Responde al agradecimiento y deséales una buena ruta.',
          },
        },
      ],
    },
  },
];
