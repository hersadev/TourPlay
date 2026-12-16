# TourPlay

Inglés profesional para trabajar en turismo, en español y para nivel **B1–B2**. Frases técnicas
de cada sector, situaciones con clientes en las que se elige la respuesta profesional (y se
explica por qué las demás no valen), juegos de rol, un glosario técnico y curiosidades del destino
contadas como lo haría un guía. Se instala como app desde el navegador y funciona sin conexión.

El contenido tiene dos capas:

- **Inglés del sector (núcleo).** Catorce sectores y tres habilidades transversales con frases
  que valen en cualquier destino: *«The cathedral is a five-minute walk from here»*, *«Have you
  booked a tee time?»*, *«All aboard time is half past five»*. No nombran ningún lugar concreto.
- **Paquetes de destino.** Cada destino añade a cada sector (no a las habilidades) sus lecciones locales, un juego de rol
  con un turista y sus curiosidades. Se elige en la bienvenida (y se cambia o se combina desde el
  Perfil, por ejemplo para un guía que trabaja en dos provincias). Cada paquete se descarga
  aparte, solo si se ha elegido.

La ruta es un pasaporte: dentro de cada sector se hace primero el núcleo y después las lecciones
locales; al terminarlo todo se gana su sello.

| Sector | Núcleo | Región de Murcia (primer paquete) |
|---|---|---|
| 🗺️ Oficina de turismo | Mostrador, indicaciones, recomendaciones | Murcia a pie · un día en Murcia |
| 🏛️ Patrimonio y visitas guiadas | Fechas, idioma del guía, edificios y estilos | Cartagena, de Qart Hadasht a la base naval · Teatro Romano |
| 🚢 Cruceros y puerto | *All aboard*, excursiones en tierra, pasajeros perdidos | Escala en Cartagena · seis horas en tierra |
| 🖼️ Museos | Taquilla, presentar una colección, familias y accesibilidad | Museos de Murcia y Cartagena · taquilla del ARQUA |
| ⛳ Golf | *Tee times*, *green fees*, etiqueta, temporada | Golf en la Región · reserva en el resort |
| 🏖️ Sol, playa y naturaleza | Playas y calas, banderas y socorristas, parques y buceo | Mar Menor y costa · recepción en La Manga |
| 🍷 Gastronomía y restauración | Tomar nota, explicar un plato, vinos y productos | Platos murcianos, vinos con DO · una mesa en Murcia |
| 🛎️ Recepción de hotel | Check-in, quejas, traslados, fianzas | Alojarse en la Región · llegada tarde |
| 🎉 Fiestas y tradiciones | Peregrinaciones, desfiles, Semana Santa, fórmulas de guía | Caravaca, Lorca, Cieza, Bando de la Huerta · guía en el Bando |
| 🥾 Senderismo y turismo activo | Rutas, kayak y bici, seguridad en la naturaleza | Sierra Espuña, Almadenes, la Vía Verde · una ruta por Espuña |
| 🍇 Enoturismo y turismo rural | Visita a una bodega, casas rurales, productos de la tierra | DO Jumilla, Yecla y Bullas, Valle de Ricote · visita a una bodega |
| 🚆 Transporte | Aeropuerto, coches de alquiler y taxis, trenes y autobuses | AVE, tranvía, tren a Los Nietos · un coche en Corvera |
| ⛑️ Emergencias y salud | Farmacia, médico y urgencias, robos y documentos | Calor, hospitales y farmacias · una cartera robada |
| 🎤 Congresos y eventos (MICE) | Acreditación, salas y técnica, catering e incentivos | Víctor Villegas y El Batel · visita de inspección |

Y tres habilidades para cualquier sector, solo con núcleo:

| Habilidad | Qué se practica |
|---|---|
| ☎️ Teléfono y reservas | Atender y pasar llamadas, deletrear con el alfabeto internacional (*B for Bravo*), fechas y precios, confirmar y cancelar |
| ✉️ Escrito profesional | Correos a clientes, responder reseñas buenas y malas, carteles y descripciones para webs |
| 🤝 Quejas difíciles y ventas | Calmar a un cliente enfadado, compensar, ofrecer extras sin presionar y *small talk* |

El núcleo tiene 51 lecciones, 306 frases y 102 situaciones; el paquete de Murcia, 31 lecciones
(17 de frases y 14 juegos de rol), 93 frases, 35 situaciones y 20 curiosidades. El glosario tiene
253 términos, falsos amigos incluidos.

```bash
npm install
npm run dev      # http://localhost:5176 (también desde el móvil en la misma red)
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` (incluye el service worker) |
| `npm run preview` | Sirve el build para probarlo |
| `npm run typecheck` | Comprueba los tipos |
| `npm run verify` | **Valida el contenido y simula sesiones y un recorrido completo** |
| `npm run icons` | Regenera los iconos PNG |

## Cómo funciona

- **Lección de frases:** cada frase se presenta con audio, su término técnico resaltado y una
  nota de uso (registro, británico frente a americano, falsos amigos). Después se reconoce, se
  construye con fichas, se completa, se escribe el término o se identifica de oído. Entre medias,
  situaciones de cliente y un ejercicio de parejas con el glosario del sector.
- **Juego de rol:** una conversación completa en forma de chat con un turista.
- **Repaso:** repetición espaciada (1, 3, 7, 14 y 30 días); lo fallado vuelve el mismo día.
  También hay práctica libre y un *simulacro de mostrador* con situaciones de lecciones hechas.
- **Cuéntalo:** curiosidades de los destinos elegidos escritas como un guía, con audio, traducción,
  vocabulario y una pregunta de comprensión.
- La voz es la del propio dispositivo (Web Speech API), en inglés británico si lo hay.
- El progreso se guarda en `localStorage` (clave `tourplay:v1`, formato v2) y se puede exportar e
  importar desde el Perfil. Un progreso guardado con la versión 1 se migra al abrirlo: las frases
  y los juegos de rol que pasaron al paquete de Murcia conservan su repaso
  (`src/engine/migrate.ts`).

## Estructura

```
src/
  data/units/          núcleo: un fichero por sector (frases y situaciones sin lugares concretos)
  data/packs/meta.ts   lista de paquetes y cómo cargar cada uno (import dinámico)
  data/packs/<id>/     un paquete: lecciones locales por sector, curiosidades y nombres propios
  data/index.ts        registro de contenido: núcleo + paquetes cargados
  data/glossary.ts
  engine/              sesiones, corrección, repaso espaciado, progreso y migración
  screens/             pantallas (ruta, sector, sesión, repaso, glosario, curiosidades, perfil)
  components/          ejercicios y piezas de interfaz
scripts/verify.ts      comprobaciones de contenido y simulación
```

### Añadir un destino

1. Crear `src/data/packs/<id>/` con un fichero por sector (`export const golf: Lesson[]`, …),
   `curiosities.ts` e `index.ts`, que exporta por defecto el `Pack` con su lista `placeNames`.
2. Darlo de alta en `src/data/packs/meta.ts` (ficha y cargador).
3. `npm run verify`.

Los ids van con el del paquete delante (`<id>-golf-1`, `<id>-golf-1-3`, `<id>-golf-rp`), y cada
sector acaba en un juego de rol. El build lo saca en su propio fichero y no lo mete en la
precache del service worker: se descarga al elegirlo y desde entonces queda en caché.

`npm run verify` comprueba, entre otras cosas, que el término técnico de cada frase aparece en
ella, que ninguna opción incorrecta coincide con la buena, que todas las sesiones generadas se
pueden resolver, que **ninguna frase del núcleo nombra un lugar** de la lista `placeNames` de
algún paquete, que **cada paquete cubre todos los sectores** (y ninguna habilidad transversal) y que la migración de v1 lleva cada
frase y lección a una que existe.

## Despliegue

`.github/workflows/deploy.yml` comprueba tipos, verifica el contenido, compila y publica en
GitHub Pages en cada push a `main` (en el repositorio, *Settings → Pages → Source: GitHub
Actions*).
