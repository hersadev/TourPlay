import type { Lesson } from '../../../types';
import { ph } from '../../helpers';

export const food: Lesson[] = [
  {
    id: 'murcia-food-1',
    title: 'Platos murcianos',
    goal: 'Zarangollo, marinera, pastel de carne, caldero, paparajotes y asiático',
    kind: 'learn',
    phrases: [
      ph('murcia-food-1-1', 'Zarangollo is scrambled eggs with courgette and onion.', 'El zarangollo son huevos revueltos con calabacín y cebolla.', 'courgette',
        'Británico: «courgette»; americano: «zucchini». Los platos se explican sin traducir su nombre.'),
      ph('murcia-food-1-2', 'A marinera is Russian salad on a breadstick ring, topped with an anchovy.', 'Una marinera es ensaladilla rusa sobre una rosquilla, con una anchoa encima.', 'topped with',
        '«Topped with» es «con… por encima». Muy útil para describir tapas.'),
      ph('murcia-food-1-3', 'Pastel de carne is a savoury meat pie made with puff pastry.', 'El pastel de carne es una empanada salada de carne hecha con hojaldre.', 'puff pastry',
        '«Savoury» es salado (frente a dulce, «sweet»); «salty» es que tiene demasiada sal.'),
      ph('murcia-food-1-4', 'Caldero is a rice dish cooked in fish stock.', 'El caldero es un arroz cocinado en caldo de pescado.', 'fish stock',
        '«Stock» es el caldo para cocinar; «broth», un caldo para tomar.'),
      ph('murcia-food-1-5', 'Paparajotes are lemon leaves coated in batter and fried, but you don\'t eat the leaf!', 'Los paparajotes son hojas de limonero rebozadas y fritas, ¡pero la hoja no se come!', 'batter',
        '«Batter» es la masa de rebozar. Avisar de que la hoja no se come es casi obligatorio.'),
      ph('murcia-food-1-6', 'An asiático is a coffee with condensed milk, brandy and Licor 43.', 'Un asiático es un café con leche condensada, coñac y Licor 43.', 'condensed milk',
        'Típico de Cartagena. Lleva también canela y corteza de limón: «cinnamon and lemon peel».'),
    ],
    respond: [
      {
        context: 'Un cliente señala «zarangollo» en la carta.',
        npc: 'What exactly is zarangollo?',
        npcEs: '¿Qué es exactamente el zarangollo?',
        answer: 'It\'s a local dish of scrambled eggs with courgette and onion. It\'s very light.',
        wrong: [
          'It\'s eggs scrambled with zucchini and onion, it\'s very light.',
          'Is a typical plate with eggs and calabacín.',
        ],
        why: 'El adjetivo va delante: «scrambled eggs». «Plate» es el objeto; el plato de comida es «dish».',
      },
      {
        context: 'Una turista ha mordido la hoja de un paparajote.',
        npc: 'Hmm, this is a bit chewy. Am I eating it wrong?',
        npcEs: 'Mmm, esto está un poco duro. ¿Me lo estoy comiendo mal?',
        answer: 'Oh, you don\'t eat the leaf! Just hold it by the stalk and eat the batter.',
        wrong: ['The leaf is not for eat, only the mass.', 'You can\'t eat the sheet, it\'s decorative.'],
        why: 'La hoja de una planta es «leaf»; «sheet» es una hoja de papel. Y la masa del rebozado es «batter», no «mass».',
      },
    ],
  },
  {
    id: 'murcia-food-2',
    title: 'Vinos y productos de la Región',
    goal: 'Jumilla, Yecla, Bullas, Calasparra, la huerta y el pimentón',
    kind: 'learn',
    phrases: [
      ph('murcia-food-2-1', 'Jumilla is known for its red wines made from Monastrell grapes.', 'Jumilla es famosa por sus tintos de uva monastrell.', 'grapes',
        '«Red wine» es vino tinto: «tinto» no existe en inglés. En el mundo anglosajón, la monastrell se conoce también como «Mourvèdre».'),
      ph('murcia-food-2-2', 'The region has three wine appellations: Jumilla, Yecla and Bullas.', 'La región tiene tres denominaciones de origen de vino: Jumilla, Yecla y Bullas.', 'appellations',
        'Una DO de vino es una «appellation» o «designation of origin» (DO).'),
      ph('murcia-food-2-3', 'Calasparra rice has its own designation of origin.', 'El arroz de Calasparra tiene su propia denominación de origen.', 'designation of origin',
        '«Its» (sin apóstrofo) es el posesivo; «it\'s» es «it is».'),
      ph('murcia-food-2-4', 'Murcia is often called the orchard of Europe.', 'A Murcia se la llama a menudo la huerta de Europa.', 'orchard',
        '«Orchard» es un huerto de frutales; un huerto de verduras es «market garden». Para «la huerta» de Murcia se usa «orchard».'),
      ph('murcia-food-2-5', 'Pimentón de Murcia is a sweet paprika made from dried peppers.', 'El pimentón de Murcia es un pimentón dulce de pimientos secos.', 'paprika',
        'Pimentón es «paprika». «Pepper» es el pimiento y también la pimienta.'),
    ],
    respond: [
      {
        context: 'Una pareja pide consejo para el vino.',
        npc: 'Could you recommend a local red?',
        npcEs: '¿Nos recomienda un tinto de la zona?',
        answer: 'I\'d recommend a Jumilla. It\'s made from Monastrell grapes and goes very well with meat.',
        wrong: [
          'I recommend you a tinto from Jumilla, it combines with meat.',
          'Take a Jumilla, it marries well with the meat.',
        ],
        why: '«Recommend» no lleva «you» detrás («I\'d recommend a Jumilla»). Un vino «goes well with» un plato; «combines» y «marries» suenan a traducción.',
      },
      {
        context: 'Un cliente pregunta por qué los tomates saben tan bien.',
        npc: 'These tomatoes are amazing. Are they local?',
        npcEs: 'Estos tomates están increíbles. ¿Son de aquí?',
        answer: 'Yes, they come from the huerta. Murcia is often called the orchard of Europe.',
        wrong: [
          'Yes, they are from the garden of Murcia, the orchard of Europe.',
          'Yes, they are of here, from the field.',
        ],
        why: '«Of here» no se dice: «from here», «local». Para la huerta murciana, lo más claro es dejar «huerta» y explicarlo.',
      },
    ],
  },
  {
    id: 'murcia-food-rp',
    title: 'Una mesa en Murcia',
    goal: 'Atender a una pareja con una alergia y recomendar platos',
    kind: 'roleplay',
    roleplay: {
      scene: 'Terraza de un restaurante en la plaza de las Flores. Sarah y su pareja han reservado mesa para comer.',
      partner: {
        name: 'Sarah',
        from: 'Leeds, Reino Unido',
        avatar: '👩🏽',
        voice: 'f',
      },
      turns: [
        {
          npc: 'Hi, we\'ve got a table booked for two. The name\'s Collins.',
          es: 'Hola, tenemos una mesa reservada para dos. A nombre de Collins.',
        },
        {
          me: {
            answer: 'Welcome! Yes, here it is. Would you like to sit inside or on the terrace?',
            wrong: ['Welcome! You want inside or outside?', 'Yes, sit where you want.'],
            hint: 'Da la bienvenida, confirma la reserva y ofrece interior o terraza.',
          },
        },
        {
          npc: 'The terrace, please. Before we order, I should say I have a nut allergy.',
          es: 'En la terraza, por favor. Antes de pedir, tengo que decirle que soy alérgica a los frutos secos.',
        },
        {
          me: {
            answer: 'Thank you for telling me. I\'ll let the kitchen know and show you which dishes contain nuts.',
            wrong: ['OK, I say it to the cooker.', 'No problem, our food doesn\'t have nothing of nuts.'],
            hint: 'Agradece el aviso y di que avisarás a cocina.',
          },
        },
        {
          npc: 'Great. We\'d like to try something typical. What do you suggest?',
          es: 'Genial. Nos gustaría probar algo típico. ¿Qué nos sugiere?',
        },
        {
          me: {
            answer: 'I\'d start with a marinera and some zarangollo. They\'re both very Murcian.',
            wrong: [
              'I suggest you to eat marinera and zarangollo.',
              'You must to try the marinera, is very typical.',
            ],
            hint: 'Sugiere una marinera y zarangollo.',
          },
        },
        {
          npc: 'What is a marinera?',
          es: '¿Qué es una marinera?',
        },
        {
          me: {
            answer: 'It\'s Russian salad on a breadstick ring, topped with an anchovy.',
            wrong: [
              'Is a Russian salad over a bread circle with anchovy up.',
              'It\'s salad of Russia with a fish on top.',
            ],
            hint: 'Explica qué lleva una marinera.',
          },
        },
        {
          npc: 'Sounds lovely. And something to drink?',
          es: 'Suena muy bien. ¿Y para beber?',
        },
        {
          me: {
            answer: 'Would you like to try a glass of local wine? We have a very nice Jumilla.',
            wrong: ['You want a cup of wine of here?', 'Do you want to drink a tinto of Jumilla?'],
            hint: 'Ofrece una copa de vino de la zona.',
          },
        },
      ],
    },
  },
];
