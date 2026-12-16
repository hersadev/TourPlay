import type { Unit } from '../../types';
import { ph } from '../helpers';

/**
 * Clientes de todo el mundo: estadounidenses y, sobre todo, quienes usan el inglés como idioma
 * común (alemanes, nórdicos, neerlandeses…), que en muchos destinos son la mayoría. Cada juego
 * de rol tiene un cliente con su acento.
 */
export const world: Unit = {
  id: 'world',
  sector: 'world',
  title: 'Clientes de todo el mundo',
  icon: '🌍',
  color: '#3f6d4e',
  skill: true,
  intro: 'Estadounidenses y clientes que no son nativos: el inglés como idioma común. Adaptar tu inglés, entender el suyo y no tomarte a mal lo que no es mala educación.',
  lessons: [
    {
      id: 'world-1',
      title: 'Clientes estadounidenses',
      goal: 'Las palabras que cambian al otro lado del Atlántico',
      kind: 'learn',
      phrases: [
        ph('world-1-1', 'The restrooms are at the end of the corridor.', 'Los aseos están al final del pasillo.', 'restrooms',
          'Un estadounidense pregunta por «the restroom» o «the bathroom»; un británico, por «the toilets» o «the loo». A un americano, «toilet» le suena demasiado crudo.'),
        ph('world-1-2', 'Here the ground floor is floor zero, so your room is one level up.', 'Aquí la planta baja es la cero, así que su habitación está un piso más arriba.', 'ground floor',
          'Para un americano, «first floor» es la planta baja, y nuestra primera planta es su «second floor». Aclararlo con «one level up» evita que suba de más.'),
        ph('world-1-3', 'Here is your check. You can pay at the table.', 'Aquí tiene la cuenta. Puede pagar en la mesa.', 'check',
          'La cuenta: «the bill» en el Reino Unido, «the check» en EE. UU. No tiene nada que ver con los cheques.'),
        ph('world-1-4', 'Tipping is optional here. Most people just round up the bill.', 'Aquí la propina es opcional. La mayoría simplemente redondea.', 'round up',
          'En EE. UU. se deja un 15–20 % porque forma parte del sueldo del camarero. Explicárselo con naturalidad es un buen servicio.'),
        ph('world-1-5', 'The elevator is just behind you, on the left.', 'El ascensor está justo detrás de usted, a la izquierda.', 'elevator',
          '«Lift» en británico, «elevator» en americano. Usa la palabra del cliente: entiende las dos, pero se siente atendido.'),
        ph('world-1-6', 'It is about ten kilometres, which is around six miles.', 'Son unos diez kilómetros, más o menos seis millas.', 'miles',
          'Británicos y estadounidenses cuentan las distancias en millas (una milla, 1,6 km). Con la temperatura, a un americano dile también los grados Fahrenheit: 30 °C son unos 86 °F.'),
      ],
      respond: [
        {
          context: 'Una familia estadounidense ha terminado de comer.',
          npc: 'Could we get the check, please?',
          npcEs: '¿Nos trae la cuenta, por favor?',
          answer: "Of course, I'll bring it right over.",
          wrong: ["Sorry, we don't accept checks here.", 'The check? Everything was checked in the kitchen.'],
          why: '«The check» es la cuenta en inglés americano: ni un cheque ni una comprobación. Basta con traerla.',
        },
        {
          context: 'Una turista de Texas pregunta en la recepción del hotel.',
          npc: "Excuse me, where's the restroom?",
          npcEs: 'Perdone, ¿dónde están los aseos?',
          answer: 'The restrooms are just down the hall, on the right.',
          wrong: ['The rest room? We have a lounge on the top floor.', 'You can rest in your room, madam.'],
          why: '«Restroom» no es una sala de descanso: son los aseos. Un malentendido así, con prisa, no tiene gracia.',
        },
      ],
    },
    {
      id: 'world-2',
      title: 'Inglés para todos',
      goal: 'Hablar claro con quien usa el inglés como segunda lengua',
      kind: 'learn',
      phrases: [
        ph('world-2-1', 'Shall I write it down for you?', '¿Se lo escribo?', 'write it down',
          'Con clientes que no son nativos, escribir horas, precios y nombres evita malentendidos. Es la mejor ayuda para un alemán o un japonés que habla inglés.'),
        ph('world-2-2', 'Let me show you on the map.', 'Déjeme que se lo enseñe en el plano.', 'show',
          'Señalar en un plano vale más que tres frases de indicaciones, sobre todo si el inglés no es la lengua de ninguno de los dos.'),
        ph('world-2-3', 'In other words, there is no bus on Sundays.', 'Es decir, los domingos no hay autobús.', 'In other words',
          'Si ves cara de duda, repite la idea con palabras más sencillas. «There is no bus» se entiende mejor que «the bus doesn\'t run».'),
        ph('world-2-4', "Take your time, there's no rush.", 'Tómese su tiempo, no hay prisa.', 'no rush',
          'A quien habla en un idioma que no es el suyo le cuesta más. Dale tiempo y no le termines las frases.'),
        ph('world-2-5', 'The tour lasts two hours, from ten to twelve.', 'La visita dura dos horas, de diez a doce.', 'lasts',
          'Con no nativos, da las cifras de dos maneras («two hours, from ten to twelve») y evita expresiones como «a couple of hours» o «half ten».'),
        ph('world-2-6', 'Does that make sense?', '¿Se entiende?', 'make sense',
          'Para comprobar que te han entendido. Mejor que «Do you understand?», que puede sonar a examen.'),
      ],
      respond: [
        {
          context: 'Un cliente japonés no ha entendido tus indicaciones y se queda callado.',
          npc: 'Sorry... again, please?',
          npcEs: 'Perdone… ¿otra vez, por favor?',
          answer: 'Of course. Let me show you on the map: we are here, and the museum is here.',
          wrong: ["As I said, it's just a stone's throw away, you can't miss it.", 'IT. IS. VERY. NEAR. HERE.'],
          why: 'Las frases hechas («a stone\'s throw») confunden a quien no es nativo, y hablar más alto no ayuda. Lo que funciona: frases cortas y un plano.',
        },
        {
          context: 'Una clienta neerlandesa, muy directa, en la recepción.',
          npc: 'The room is too small. I want another one.',
          npcEs: 'La habitación es demasiado pequeña. Quiero otra.',
          answer: "I'm sorry to hear that. Let me see what I can offer you.",
          wrong: ["There's no need to be rude, madam.", "Well, that's the room you booked."],
          why: 'En los Países Bajos se habla así de claro y no es mala educación. No te lo tomes como algo personal: responde con cortesía y busca una solución.',
        },
      ],
    },
    {
      id: 'world-3',
      title: 'Malentendidos típicos',
      goal: 'Entender los falsos amigos de otros idiomas sin corregir al cliente',
      kind: 'learn',
      phrases: [
        ph('world-3-1', "Of course, I'll get you a coffee.", 'Claro, ahora le traigo un café.', 'get',
          'Un alemán puede pedir «Can I become a coffee?», porque «bekommen» significa «recibir». No hay que corregirlo: ha pedido un café y se le entiende.'),
        ph('world-3-2', "Possibly, but I can't promise anything.", 'Es posible, pero no le puedo prometer nada.', 'promise',
          '«Eventually» significa «al final», no «eventualmente». Un alemán («eventuell») o un italiano también caen en esa trampa: si dicen «eventually», suelen querer decir «quizá».'),
        ph('world-3-3', "So you'd like a room for two nights, is that right?", 'Entonces quiere una habitación para dos noches, ¿es así?', 'is that right',
          'Repetir lo que ha pedido el cliente evita malentendidos. Un alemán puede decir «I will a room» («ich will» es «quiero»): confirma con calma.'),
        ph('world-3-4', "There's a pharmacy, or chemist's, just round the corner.", 'Hay una farmacia justo a la vuelta de la esquina.', "chemist's",
          'Los británicos dicen «chemist\'s»; los americanos y casi todos los europeos, «pharmacy». Si dices las dos, te entiende todo el mundo.'),
        ph('world-3-5', 'Dinner starts at half past eight, that is, eight thirty.', 'La cena empieza a las ocho y media, es decir, a las 8:30.', 'half past eight',
          'Un alemán o un neerlandés dicen «halb neun» o «half negen» para las ocho y media (literalmente, «media nueve»), y en inglés pueden liarse con «half eight». Di la hora también en cifras.'),
        ph('world-3-6', "Sorry, I didn't catch your name. Could you spell it for me?", 'Perdone, no he entendido su nombre. ¿Me lo deletrea?', 'spell',
          'Los nombres extranjeros cuestan a todo el mundo. Pedir que lo deletreen es profesional, no una falta de respeto.'),
      ],
      respond: [
        {
          context: 'Un cliente alemán, en la barra de la cafetería del hotel.',
          npc: 'Can I become a coffee, please?',
          npcEs: '¿Me pone un café, por favor?',
          answer: 'Of course. Would you like it black or with milk?',
          wrong: ["You can't become a coffee, sir! You mean 'get'.", "Sorry, I don't understand what you want."],
          why: 'Ha usado «become» por el alemán «bekommen» («recibir»), pero se entiende perfectamente. Corregir a un cliente queda mal: atiéndelo.',
        },
        {
          context: 'Una clienta sueca pregunta si podrá cambiar de habitación.',
          npc: 'Will it be possible to change rooms tomorrow?',
          npcEs: '¿Será posible cambiar de habitación mañana?',
          answer: "Possibly. I can't promise anything, but I'll check first thing in the morning.",
          wrong: ['Eventually, yes.', 'Yes, eventually it is possible.'],
          why: '«Eventually» significa «al final, con el tiempo», no «quizá». Si no estás seguro, «possibly» o «maybe».',
        },
      ],
    },
    {
      id: 'world-rp-us',
      title: 'Una familia de Ohio',
      goal: 'Atender en la mesa a unos clientes estadounidenses',
      kind: 'roleplay',
      roleplay: {
        scene: 'Un restaurante del centro. Brandon, su mujer y sus dos hijos acaban de sentarse. Es su primer viaje a Europa.',
        partner: { name: 'Brandon', from: 'Columbus, Ohio (EE. UU.)', avatar: '🧔🏼', voice: 'm', accent: 'us' },
        turns: [
          { npc: 'Hi there! Could we get some menus, please? And a high chair for our youngest?', es: '¡Hola! ¿Nos trae las cartas? ¿Y una trona para el pequeño?' },
          {
            me: {
              answer: "Of course. Here are the menus, and I'll bring a high chair right away.",
              wrong: ['Of course, here are the cards.', 'Yes, wait.'],
              hint: 'Dale las cartas y di que traes la trona enseguida.',
            },
          },
          { npc: 'Thanks! Is the tap water OK to drink here?', es: '¡Gracias! ¿Aquí se puede beber el agua del grifo?' },
          {
            me: {
              answer: "Yes, it's perfectly safe, but many people prefer bottled water. Still or sparkling?",
              wrong: ["Yes, the tap water is potable, but it isn't very rich.", 'No problem, the water of the tap is good.'],
              hint: 'Di que es potable y ofrece agua embotellada.',
            },
          },
          { npc: "Still, please. And what's this 'menú del día'? Is it a set menu?", es: 'Sin gas, por favor. ¿Y qué es esto del «menú del día»? ¿Es un menú cerrado?' },
          {
            me: {
              answer: "Yes, it's a set lunch: a starter, a main course and a dessert, with bread and a drink.",
              wrong: ["Yes, it's the menu of the day, with first plate and second plate.", "It's the menu for today only. Tomorrow is closed."],
              hint: 'Explica qué incluye el menú del día.',
            },
          },
          { npc: 'Great, four of those. Oh, and do we tip like back home? Twenty percent?', es: 'Genial, cuatro. Ah, ¿y aquí se deja propina como en casa? ¿Un veinte por ciento?' },
          {
            me: {
              answer: "You don't have to. Tipping is optional here, and most people just round up the bill.",
              wrong: ['Yes, twenty percent is obligatory.', "No, never tip. It's rude here."],
              hint: 'Explica que la propina es opcional.',
            },
          },
          { npc: "Good to know! Thanks, you've been super helpful.", es: '¡Bueno saberlo! Gracias, nos ha ayudado muchísimo.' },
          {
            me: {
              answer: 'My pleasure. Enjoy your meal!',
              wrong: ['Of nothing!', 'No problem. Eat well, bye bye!'],
              hint: 'Despídete deseándoles que aprovechen.',
            },
          },
        ],
      },
    },
    {
      id: 'world-rp-de',
      title: 'Una pareja de Múnich',
      goal: 'Entender un inglés con giros del alemán y no tomarse a mal la franqueza',
      kind: 'roleplay',
      roleplay: {
        scene: 'Recepción de un hotel. Jürgen y su mujer llegan a las tres y el check-in es a las cuatro. Su inglés es bueno, pero muy directo.',
        partner: { name: 'Jürgen', from: 'Múnich (Alemania)', avatar: '👨🏼‍🦳', voice: 'm', accent: 'de' },
        turns: [
          { npc: 'Good afternoon. We have a reservation. The name is Becker. We want the room now.', es: 'Buenas tardes. Tenemos una reserva. Apellido Becker. Queremos la habitación ahora.' },
          {
            me: {
              answer: "Good afternoon, Mr Becker, welcome. Check-in is at four, but let me see if your room is ready.",
              wrong: ["You can't have the room now, it's too early.", 'Calm down, sir. Check-in is at four.'],
              hint: 'Saluda, explica la hora del check-in y ofrece mirar.',
            },
          },
          { npc: 'It is not ready? We are travelling since six o\'clock this morning.', es: '¿No está lista? Llevamos viajando desde las seis de la mañana.' },
          {
            me: {
              answer: 'You must be tired. You can leave your luggage with us and have a drink on the terrace while you wait.',
              wrong: ['You mean you have been travelling. Anyway, you have to wait.', "That's not my problem, sorry."],
              hint: 'Muestra empatía y ofrece dónde esperar.',
            },
          },
          { npc: 'OK. Can I become the Wi-Fi password, please?', es: 'Vale. ¿Me da la contraseña del wifi?' },
          {
            me: {
              answer: "Of course. Here it is. I'll write it down for you.",
              wrong: ["You can't become a password, sir.", "It's on the website. Look there."],
              hint: 'Dale la contraseña por escrito.',
            },
          },
          { npc: 'Thank you. And eventually we would like dinner here tonight.', es: 'Gracias. Y quizá querríamos cenar aquí esta noche.' },
          {
            me: {
              answer: "So you might like dinner here tonight? I can book you a table for half past eight, that's eight thirty.",
              wrong: ['Eventually? So at the end of your stay?', "Dinner is at nine. Don't be late."],
              hint: 'Confirma lo que te pide y propone una hora clara.',
            },
          },
          { npc: 'Yes, half past eight is good. Thank you, you are very kind.', es: 'Sí, las ocho y media está bien. Gracias, es usted muy amable.' },
          {
            me: {
              answer: "You're welcome. I'll call you as soon as your room is ready.",
              wrong: ['Nothing. Bye.', "Yes, I'm very kind."],
              hint: 'Despídete y di que le avisarás.',
            },
          },
        ],
      },
    },
    {
      id: 'world-rp-nl',
      title: 'Bicis para una neerlandesa',
      goal: 'Atender a una clienta que va al grano y quiere detalles',
      kind: 'roleplay',
      roleplay: {
        scene: 'Oficina de turismo. Femke y su novio quieren alquilar bicicletas para ir a la playa. Hablan muy bien inglés y no se andan con rodeos.',
        partner: { name: 'Femke', from: 'Utrecht (Países Bajos)', avatar: '👩🏼', voice: 'f', accent: 'nl' },
        turns: [
          { npc: 'Hi. We want to rent two bikes for tomorrow. Where?', es: 'Hola. Queremos alquilar dos bicis para mañana. ¿Dónde?' },
          {
            me: {
              answer: "Good morning. There's a bike hire shop near the station. Shall I show you on the map?",
              wrong: ['Good morning. Why bikes? It is very hot.', 'You could say please, you know.'],
              hint: 'Di dónde se alquilan y ofrece señalarlo en el plano.',
            },
          },
          { npc: 'Yes. Is there a cycle path to the beach, or only roads?', es: 'Sí. ¿Hay carril bici hasta la playa o solo carreteras?' },
          {
            me: {
              answer: "There's a cycle path most of the way, but the last part is on a quiet road.",
              wrong: ["Yes, there's a bike road all the way. It's very sure.", 'No, only roads. This is not Holland.'],
              hint: 'Explica cómo es el camino.',
            },
          },
          { npc: 'That is not so good. My boyfriend is a bit nervous with cars.', es: 'Eso no está tan bien. Mi novio se pone algo nervioso con los coches.' },
          {
            me: {
              answer: "I understand. In that case, I'd recommend the coastal route. It's longer, but it's all on the cycle path.",
              wrong: ["Don't worry, the drivers here are very educated.", "He'll be fine. Don't be so dramatic."],
              hint: 'Muestra que lo entiendes y propón otra ruta.',
            },
          },
          { npc: 'Perfect, we take that one. Thanks, very clear.', es: 'Perfecto, cogemos esa. Gracias, muy claro.' },
          {
            me: {
              answer: "You're welcome. Have a great ride, and don't forget your sun cream!",
              wrong: ['Of nothing. Good trip.', 'OK. Next, please.'],
              hint: 'Despídete deseándoles un buen paseo.',
            },
          },
        ],
      },
    },
    {
      id: 'world-rp-sv',
      title: 'Un sueco en el barco',
      goal: 'Reservar una excursión con un cliente que habla un inglés casi nativo',
      kind: 'roleplay',
      roleplay: {
        scene: 'Mostrador de excursiones. Lars, de Gotemburgo, quiere reservar la salida en barco del sábado. Habla un inglés excelente y apenas dice «please»: en sueco no se usa tanto.',
        partner: { name: 'Lars', from: 'Gotemburgo (Suecia)', avatar: '👨🏼', voice: 'm', accent: 'sv' },
        turns: [
          { npc: "Hi, I'd like to book the boat trip on Saturday. Two adults.", es: 'Hola, quiero reservar la excursión en barco del sábado. Dos adultos.' },
          {
            me: {
              answer: 'Of course. The boat leaves at ten and comes back at two. Shall I write the times down for you?',
              wrong: ["Of course. The boat leaves at ten and comes back at fourteen o'clock.", "Yes, but you didn't say please."],
              hint: 'Da las horas de salida y de vuelta y ofrece escribirlas.',
            },
          },
          { npc: "No need, I've got it. What should we bring?", es: 'No hace falta, lo tengo. ¿Qué tenemos que llevar?' },
          {
            me: {
              answer: 'Bring a hat, sun cream and some water. It gets very sunny out at sea.',
              wrong: ['You must to bring a hat and cream for the sun.', 'Nothing. Everything is included, even the hats.'],
              hint: 'Recomienda qué llevar.',
            },
          },
          { npc: 'Great. Is it possible to swim from the boat?', es: 'Genial. ¿Se puede nadar desde el barco?' },
          {
            me: {
              answer: "Yes, there's a stop for swimming, weather permitting.",
              wrong: ['Yes, if the time is good.', 'Yes, but only if the sea lets.'],
              hint: 'Di que sí, si el tiempo lo permite.',
            },
          },
          { npc: "Perfect. Two tickets, then. I'll pay by card.", es: 'Perfecto. Dos entradas, entonces. Pago con tarjeta.' },
          {
            me: {
              answer: "Lovely. That's sixty euros in total. You can tap your card here.",
              wrong: ['OK. Give me the card and tell me the secret number.', 'Lovely. Sixty euros. Card in the machine, push the green.'],
              hint: 'Di el total y cómo pagar.',
            },
          },
        ],
      },
    },
  ],
};
