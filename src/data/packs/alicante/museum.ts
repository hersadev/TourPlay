import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const museum: Lesson[] = [
  {
    id: 'alicante-museum-1',
    title: 'Museos de Alicante',
    goal: 'El MARQ, el MACA y el museo de las Hogueras',
    kind: 'learn',
    phrases: [
      ph('alicante-museum-1-1', 'The MARQ was named European Museum of the Year in 2004.', 'El MARQ fue elegido Museo Europeo del Año en 2004.', 'European Museum of the Year',
        '«Was named» es «fue nombrado, fue elegido» para un premio o un cargo.'),
      ph('alicante-museum-1-2', 'The Archaeological Museum covers the history of the province from prehistory to the present.', 'El Museo Arqueológico recorre la historia de la provincia desde la prehistoria hasta hoy.', 'prehistory'),
      ph('alicante-museum-1-3', 'The MACA is the contemporary art museum, opposite the Basilica of Santa María.', 'El MACA es el museo de arte contemporáneo, enfrente de la basílica de Santa María.', 'contemporary art'),
      ph('alicante-museum-1-4', 'Entry to the MACA is free.', 'La entrada al MACA es gratuita.', 'free',
        'Para un museo, «free» es gratis. «Free entry» o «admission is free» se ven en los carteles.'),
      ph('alicante-museum-1-5', 'The Bonfire Museum shows the figures that were saved from the flames.', 'El Museo de las Hogueras enseña las figuras que se salvaron de las llamas.', 'saved from the flames',
        'Cada año se salva del fuego un «ninot» por votación popular: el «ninot indultat».'),
      ph('alicante-museum-1-6', 'Audio guides are available in English, French and German.', 'Hay audioguías en inglés, francés y alemán.', 'Audio guides'),
    ],
    respond: [
      {
        context: 'Una familia con niños pregunta qué museo les gustará más.',
        npc: "We've got two kids, eight and eleven. Which museum would they enjoy?",
        npcEs: 'Tenemos dos niños, de ocho y once años. ¿Qué museo les gustaría?',
        answer: 'The MARQ is great for children. There are lots of interactive displays.',
        wrong: ['The MARQ is ideal for the children, it has many interactive things.', 'For kids the MARQ, it is very didactic.'],
        why: '«Displays» son los montajes de una exposición. «Didactic» en inglés suena a sermón: mejor «hands-on» o «interactive».',
      },
      {
        context: 'Un visitante pregunta si puede hacer fotos dentro.',
        npc: 'Am I allowed to take photos inside?',
        npcEs: '¿Se pueden hacer fotos dentro?',
        answer: 'Yes, you can, but please don\'t use the flash.',
        wrong: ['Yes, but it is prohibited the flash.', 'Yes, you can make photos without flash.'],
        why: 'Las fotos se «take», no se «make». Y una petición amable («please don\'t…») funciona mejor que «it is prohibited».',
      },
    ],
  },
  {
    id: 'alicante-museum-rp',
    title: 'Taquilla del MARQ',
    goal: 'Vender entradas a una familia alemana y orientarla',
    kind: 'roleplay',
    roleplay: {
      scene: 'Taquilla del Museo Arqueológico de Alicante, un sábado lluvioso. Llega Jonas con su mujer y dos niños.',
      partner: { name: 'Jonas', from: 'Hamburgo, Alemania', avatar: '👨🏼', voice: 'm', accent: 'de' },
      turns: [
        { npc: 'Good morning. Two adults and two children, please. How much is it?', es: 'Buenos días. Dos adultos y dos niños, por favor. ¿Cuánto es?' },
        {
          me: {
            answer: "There's a family ticket that works out cheaper. Shall I give you that?",
            wrong: ['There is a ticket of family that is more cheap. Do I give you?', 'For families there is a price more economic. You want?'],
            hint: 'Ofrece la entrada familiar, que sale más barata.',
          },
        },
        { npc: 'Yes, please. Is there something special for the children?', es: 'Sí, por favor. ¿Hay algo especial para los niños?' },
        {
          me: {
            answer: 'Yes, here is an activity booklet. They can collect stamps in each room.',
            wrong: ['Yes, here is a book of activities. They can recollect stamps in each room.', 'Yes, take this, it is for the kids, for to play.'],
            hint: 'Dales el cuadernillo de actividades.',
          },
        },
        { npc: 'Very nice. Where can we leave our wet umbrellas?', es: 'Muy bien. ¿Dónde podemos dejar los paraguas mojados?' },
        {
          me: {
            answer: "There's an umbrella stand by the door, and lockers for coats on your right.",
            wrong: ['There is a place for umbrellas in the door, and lockers at the right.', 'Leave the umbrellas there. The coats in the wardrobes.'],
            hint: 'Di dónde dejar paraguas y abrigos.',
          },
        },
        { npc: 'Thank you. How long does the visit take?', es: 'Gracias. ¿Cuánto dura la visita?' },
        {
          me: {
            answer: 'About two hours, but you can stop at the café halfway through.',
            wrong: ['More or less two hours, but there is a coffee in the middle.', 'Two hours, but you can do a pause in the cafeteria.'],
            hint: 'Di cuánto dura y menciona la cafetería.',
          },
        },
        { npc: 'Wonderful. Thank you for your help.', es: 'Estupendo. Gracias por su ayuda.' },
        {
          me: {
            answer: 'Not at all. Enjoy the museum, and the first room is just to your left.',
            wrong: ['Of nothing. Enjoy, the first room is at your left.', 'No problem. The visit starts there.'],
            hint: 'Despídete e indica por dónde empezar.',
          },
        },
      ],
    },
  },
];
