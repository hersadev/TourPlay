# TourPlay

Inglés profesional para trabajar en turismo en la Región de Murcia, en español y para nivel
**B1–B2**. Frases técnicas de cada sector, situaciones con clientes en las que se elige la
respuesta profesional (y se explica por qué las demás no valen), juegos de rol, un glosario
técnico y curiosidades de la zona contadas como lo haría un guía. Se instala como app desde el
navegador y funciona sin conexión.

La ruta es un pasaporte: cada **destino** es un sector con ejemplos reales de la Región y, al
terminarlo, se gana su sello.

| Destino | Lugar | Qué se practica |
|---|---|---|
| 🗺️ Oficina de turismo | Murcia | Atender en el mostrador, indicar el camino, recomendar |
| 🏛️ 3.000 años de historia | Cartagena | Teatro Romano, Muralla Púnica, el Peral, lenguaje del guía |
| 🚢 Cruceros | Puerto de Cartagena | *All aboard*, excursiones en tierra, pasajeros perdidos |
| 🖼️ Museos | Murcia y Cartagena | Taquilla, Salzillo, ARQUA, accesibilidad |
| ⛳ Golf | Mar Menor y Campo de Murcia | *Tee times*, *green fees*, etiqueta, temporada |
| 🏖️ Sol, playa y naturaleza | Mar Menor y costa | La Manga, Lo Pagán, Calblanque, buceo en Cabo de Palos |
| 🍷 Gastronomía y restauración | Toda la Región | Alergias, zarangollo, marinera, asiático, vinos con DO |
| 🛎️ Recepción de hotel | Toda la Región | Check-in, quejas, traslados desde Corvera, fianzas |
| 🎉 Interior, fiestas y curiosidades | Interior y capital | Caravaca, Caballos del Vino, Lorca, Cieza, Bando de la Huerta |

Cada destino tiene tres lecciones de frases y situaciones y un juego de rol final con un turista
(británico, irlandés, escocés o canadiense). En total: 36 lecciones, 162 frases, 54 situaciones,
151 términos de glosario (falsos amigos incluidos) y 18 curiosidades.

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
- **Cuéntalo:** curiosidades de la Región escritas como un guía, con audio, traducción,
  vocabulario y una pregunta de comprensión.
- La voz es la del propio dispositivo (Web Speech API), en inglés británico si lo hay.
- El progreso se guarda en `localStorage` (`tourplay:v1`) y se puede exportar e importar desde
  el Perfil.

## Estructura

```
src/
  data/units/     un fichero por destino: frases, situaciones y juego de rol
  data/glossary.ts, data/curiosities.ts
  engine/         sesiones, corrección de respuestas, repaso espaciado, progreso
  screens/        pantallas (ruta, destino, sesión, repaso, glosario, curiosidades, perfil)
  components/     ejercicios y piezas de interfaz
scripts/verify.ts comprobaciones de contenido y simulación
```

Para añadir contenido basta con editar `src/data/`. `npm run verify` comprueba, entre otras
cosas, que el término técnico de cada frase aparece en ella, que ninguna opción incorrecta
coincide con la buena y que todas las sesiones generadas se pueden resolver.

## Despliegue

`.github/workflows/deploy.yml` comprueba tipos, verifica el contenido, compila y publica en
GitHub Pages en cada push a `main` (en el repositorio, *Settings → Pages → Source: GitHub
Actions*).
