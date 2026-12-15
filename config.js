/* ═══════════════════════════════════════════════════════════════════
   CONFIG.JS · LO ÚNICO QUE NECESITAS EDITAR
   Aquí están todos los textos, fechas y fotos del calendario.
   La lógica vive en app.js y el diseño en estilos.css.

   Donde veas  ✏️  hay algo que suena mucho mejor con tus palabras.
   ═══════════════════════════════════════════════════════════════════ */

const CONFIG = {
  ella: "Dagiana",
  el: "Miguel",

  /* Fecha en que empezaron: año, mes (1 a 12, normal) y día. */
  inicio: { anio: 2025, mes: 12, dia: 15 },

  /* Año y mes del calendario. Cada ventana se enciende a las 00:00
     de su día, SIEMPRE con la hora de Lima. */
  calendario: { anio: 2026, mes: 12 },

  ventanas: {

    /* ── 15 · Aniversario: apaga la vela y aparece la carta ───────── */
    15: {
      titulo: "Nuestro primer año",
      pista: "Pide un deseo y toca la vela",
      carta: [                                                     // ✏️
        "Mi vida:",
        "Hoy cumplimos un año. El pasado 15 de diciembre empezamos algo que no venía con manual, y lo hemos ido aprendiendo juntos.",
        "Gracias por este año. Por lo fácil, y sobre todo por quedarte a conversar lo difícil.",
        "Como un solo día me quedaba corto para celebrarlo, te hice once noches. Cada noche, hasta Navidad, se enciende una ventana de esta casa. Todas son tuyas."
      ]
    },

    /* ── 16 · Raspa y gana ────────────────────────────────────────── */
    16: {
      titulo: "Raspa y gana",
      pista: "Pasa el dedo por la tarjeta",
      cupon: {
        nombre: "Noche de película",
        detalle: "Tú eliges la película y la comida. Yo no opino, no reviso la duración y no me duermo."
      }
    },

    /* ── 17 · Memoria ─────────────────────────────────────────────── */
    17: {
      titulo: "Encuentra los pares",
      pista: "Toca dos cartas. Son seis pares",
      mensaje: "Encontraste todos. El par que más me gusta sigue siendo el nuestro."
    },

    /* ── 18 · Foto que se revela ──────────────────────────────────── */
    18: {
      titulo: "Una foto por revelar",
      pista: "Mantén el dedo sobre la foto",
      foto: "fotos/1-inicio.jpg",
      pie: "El día que todo empezó",
      mensaje: "Ninguno de los dos sabía todo lo que venía después de esta foto."   // ✏️
    },

    /* ── 19 · Constelación ────────────────────────────────────────── */
    19: {
      titulo: "Faltaba una constelación",
      pista: "Toca las estrellas en orden, del 1 al 10",
      mensaje: "En marzo te regalé tu nombre escrito en estrellas. Esta la dibujaste tú."
    },

    /* ── 20 · Razones: un mazo que se pasa carta por carta ────────── */
    20: {
      titulo: "Siete razones",
      pista: "Toca la carta para ver la siguiente",
      razones: [                                                   // ✏️
        "Porque estás terminando tu carrera y haciendo prácticas al mismo tiempo, y me da un orgullo enorme verte.",
        "Porque contigo aprendí que quererse también es darse espacio.",
        "Porque prefieres hablar las cosas, aunque cueste.",
        "Porque pruebas todo lo que programo, hasta cuando no funciona en tu iPhone.",
        "Porque tu risa me arregla el día y ni te enteras.",
        "Porque cuando me pasa algo bueno, eres a quien quiero contárselo primero.",
        "Porque, con todo lo que ya sé de ti, te volvería a elegir."
      ]
    },

    /* ── 21 · Ruleta de planes ────────────────────────────────────── */
    21: {
      titulo: "La ruleta decide",
      pista: "Gírala. Lo que salga, lo hacemos",
      planes: [
        { nombre: "Café y postre",     detalle: "En el lugar que tú digas. Invito yo." },
        { nombre: "Paseo al malecón",  detalle: "Sin apuro y con parada para ver el atardecer." },
        { nombre: "Cocinamos juntos",  detalle: "Tú eliges la receta. Yo lavo todo." },
        { nombre: "Noche de juegos",   detalle: "Scout, cartas o lo que quieras. Sin dejarme ganar." },
        { nombre: "Salimos a bailar",  detalle: "Una noche entera. Tú pones la primera canción." },
        { nombre: "Día de escapada",   detalle: "Un lugar cerca de Lima que todavía no conozcamos." }
      ]
    },

    /* ── 22 · Sobres «Ábreme cuando…» ─────────────────────────────── */
    22: {
      titulo: "Ábreme cuando…",
      pista: "No tienes que abrirlos hoy. Van a seguir aquí",
      sobres: [                                                    // ✏️
        { cuando: "estés cansada",   texto: "Ya hiciste bastante por hoy. Lo que falta puede esperar a mañana. Descansa, y si quieres compañía, llámame. Si quieres silencio, también está bien." },
        { cuando: "me extrañes",     texto: "Yo también. Escríbeme «ventana 22» y te llamo apenas pueda." },
        { cuando: "hayamos discutido", texto: "Estamos del mismo lado, aunque ahora no se sienta así. Tómate el tiempo que necesites. Cuando quieras hablar, voy a escuchar primero." }
      ]
    },

    /* ── 23 · Trivia del año ──────────────────────────────────────── */
    23: {
      titulo: "Un año en cinco preguntas",
      pista: "A ver cuánto te acuerdas",
      preguntas: [                                                 // ✏️
        { texto: "¿Qué día empezamos?", opciones: ["14 de diciembre", "15 de diciembre", "25 de diciembre"], correcta: 1,
          nota: "El 15 de diciembre de 2025. Por eso este calendario empieza ahí." },
        { texto: "¿Qué formaban las estrellas del regalo de marzo?", opciones: ["Un corazón", "Mi nombre", "Tu nombre"], correcta: 2,
          nota: "Tu nombre, estrella por estrella." },
        { texto: "¿Cómo se abría la carta del Día de la Novia?", opciones: ["Tocando el sello", "Con una clave", "Agitando el celular"], correcta: 0,
          nota: "Tocando el sello. Y al final había un botón «No» imposible de tocar." },
        { texto: "En el pupiletras de frutas, ¿qué palabra no era una fruta?", opciones: ["Mango", "Dagiana", "Sandía"], correcta: 1,
          nota: "Tú, escondida entre las frutas." },
        { texto: "¿Cuántos días tuvo nuestro primer año?", opciones: ["364", "365", "366"], correcta: 1,
          nota: "365. Los conté." }
      ],
      cupon: { nombre: "Premio de la trivia", detalle: "Un deseo pequeño, a canjear cuando tú digas." }
    },

    /* ── 24 · Nochebuena: fuegos artificiales ─────────────────────── */
    24: {
      titulo: "El cielo de Nochebuena",
      pista: "Toca el cielo para lanzar fuegos artificiales",
      mensaje: "Feliz Nochebuena, mi amor. Esta vez los fuegos los lanzas tú."
    },

    /* ── 25 · El portón: la última carta ──────────────────────────── */
    25: {
      titulo: "Feliz Navidad, mi amor",
      pista: "",
      foto: "fotos/2-risa.jpg",
      pie: "Nosotros",
      carta: [                                                     // ✏️
        "Ya está toda la casa encendida.",
        "La hice ventana por ventana pensando en lo que quiero contigo: un lugar donde siempre haya una luz prendida para los dos.",
        "Gracias por el primer año. Vamos por el segundo.",
        "Te amo. Ayer, hoy y el resto de mi vida."
      ]
    }
  }
};
