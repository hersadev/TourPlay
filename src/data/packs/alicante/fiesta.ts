import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const fiesta: Lesson[] = [
  {
    id: 'alicante-fiesta-1',
    title: 'Hogueras, Misteri y Moros y Cristianos',
    goal: 'Explicar las fiestas grandes de la provincia y sus normas',
    kind: 'learn',
    phrases: [
      ph('alicante-fiesta-1-1', 'The Bonfires of San Juan are held from the twentieth to the twenty-fourth of June.', 'Las Hogueras de San Juan se celebran del veinte al veinticuatro de junio.', 'are held',
        '«Be held» es celebrarse, para fiestas y eventos. «Celebrate» lo hace la gente: «we celebrate San Juan».'),
      ph('alicante-fiesta-1-2', "Every day at two o'clock, there's a mascletà in Plaza de los Luceros.", 'Todos los días a las dos hay mascletà en la plaza de los Luceros.', "two o'clock",
        'La mascletà es un espectáculo de petardos de día, por el ruido y el ritmo, no por la luz. Avísalo a quien tenga niños pequeños.'),
      ph('alicante-fiesta-1-3', 'At midnight on the twenty-fourth, all the bonfires are burnt.', 'A medianoche del día veinticuatro se queman todas las hogueras.', 'burnt',
        '«Burnt» en británico; «burned» en americano. Las dos valen.', ['At midnight on the twenty-fourth, all the bonfires are burned.']),
      ph('alicante-fiesta-1-4', 'The Mystery Play of Elche is performed every August in the Basilica of Santa María.', 'El Misteri d\'Elx se representa cada agosto en la basílica de Santa María.', 'Mystery Play'),
      ph('alicante-fiesta-1-5', 'The Moors and Christians of Alcoy are held around Saint George\'s Day in April.', 'Los Moros y Cristianos de Alcoy se celebran en torno a San Jorge, en abril.', 'Moors and Christians'),
      ph('alicante-fiesta-1-6', 'Wear old clothes and keep your distance from the firecrackers.', 'Ponte ropa vieja y mantén la distancia con los petardos.', 'firecrackers'),
    ],
    respond: [
      {
        context: 'Una turista pregunta si la mascletà es buena idea con un bebé.',
        npc: 'Can we take our baby to the mascletà?',
        npcEs: '¿Podemos llevar a nuestro bebé a la mascletà?',
        answer: "I wouldn't recommend it. It's extremely loud, so if you go, stay at the back and use ear protection.",
        wrong: ['I do not recommend. It is very strong, if you go stay behind with protection for the ears.', 'Yes, everybody goes with babies, no problem.'],
        why: '«Loud» es fuerte de volumen; «strong» es de fuerza. Y la seguridad del cliente va antes que quedar bien.',
      },
      {
        context: 'Un visitante pregunta si puede entrar a ver el Misteri.',
        npc: 'Do we need tickets for the Mystery Play?',
        npcEs: '¿Hacen falta entradas para el Misteri?',
        answer: 'The main performances are free, but the basilica fills up early, so get there in good time.',
        wrong: ['The principal representations are gratis, but the basilica is full very soon.', 'No, it is free. Go when you want.'],
        why: '«Performance» es una función; «representation» no se usa así. «In good time» es con tiempo de sobra.',
      },
    ],
  },
  {
    id: 'alicante-fiesta-rp',
    title: 'La noche de la Cremà',
    goal: 'Orientar a una visitante el 24 de junio',
    kind: 'roleplay',
    roleplay: {
      scene: 'Oficina de turismo, la tarde del 24 de junio. Entra Élodie, que ha venido a Alicante solo por la noche de la Cremà.',
      partner: { name: 'Élodie', from: 'Burdeos, Francia', avatar: '👩🏽', voice: 'f', accent: 'fr' },
      turns: [
        { npc: 'Hello! Tonight is the big night, yes? What happens exactly?', es: '¡Hola! Esta noche es la gran noche, ¿verdad? ¿Qué pasa exactamente?' },
        {
          me: {
            answer: 'At midnight, a huge firework palm tree is lit from the castle, and then all the bonfires are burnt.',
            wrong: ['At midnight they light a palm of fireworks in the castle, and after they burn all the bonfires.', 'At twelve there are fireworks and fire in all the city.'],
            hint: 'Explica la palmera desde el castillo y la Cremà.',
          },
        },
        { npc: 'Amazing. Where is the best place to watch the palm tree?', es: '¡Increíble! ¿Dónde se ve mejor la palmera?' },
        {
          me: {
            answer: 'Postiguet beach is the classic spot, but it gets very crowded, so arrive by eleven.',
            wrong: ['The Postiguet beach is the typical place, but there is a lot of people, arrive at eleven.', 'In the beach. Go soon.'],
            hint: 'Recomienda el sitio y la hora de llegar.',
          },
        },
        { npc: 'OK. And after that, can I go near the bonfires?', es: 'Vale. Y después, ¿me puedo acercar a las hogueras?' },
        {
          me: {
            answer: 'Yes, but stay behind the barriers. The firefighters spray water on the crowd, so expect to get wet!',
            wrong: ['Yes, but behind the fences. The firemen throw water to the people, you will finish wet!', 'Yes, near, but careful with the firemen.'],
            hint: 'Explica las vallas y la «banyà» de los bomberos.',
          },
        },
        { npc: 'Ha! I will wear old clothes. Is the tram running all night?', es: '¡Ja! Me pondré ropa vieja. ¿El tranvía funciona toda la noche?' },
        {
          me: {
            answer: 'Yes, tonight there are extra trams running late, but expect long queues.',
            wrong: ['Yes, tonight there are more trams until late, but there will be big tails.', 'Yes, all the night, but with many people.'],
            hint: 'Di que hay servicio especial y avisa de las colas.',
          },
        },
        { npc: 'Perfect. Thank you, I am so excited!', es: '¡Perfecto! Gracias, ¡estoy emocionadísima!' },
        {
          me: {
            answer: "You'll love it. Have a wonderful night, and keep an eye on your bag in the crowds.",
            wrong: ['You will love it. Good night and watch your bag in the people.', 'Enjoy! Careful with thieves.'],
            hint: 'Despídete y aconséjale vigilar el bolso.',
          },
        },
      ],
    },
  },
];
