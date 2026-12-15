/* ═══════════════════════════════════════════════════════════════════
   APP.JS · El cerebro: qué ventana toca, qué se guarda y qué se abre

   MODO ENSAYO: agrega  #ensayo  al final del enlace y todas las
   ventanas quedan disponibles para que las pruebes. No guarda nada,
   así que no ensucia el progreso real.
   ═══════════════════════════════════════════════════════════════════ */

const $ = (id) => document.getElementById(id);
const DIAS = Object.keys(CONFIG.ventanas).map(Number);
const ENSAYO = location.hash === "#ensayo";
const LIMA = 5 * 3600e3;                       // Perú es UTC−5 todo el año

/* ── 1. Progreso guardado en el celular de ella ─────────────────────
   try/catch: en navegación privada localStorage puede fallar, y el
   calendario tiene que funcionar igual aunque no recuerde nada.       */
const CLAVE = "once-noches-2026";
let progreso = { abiertas: [], cupones: {}, giros: 0, sonido: true };
if (!ENSAYO) {
  try { progreso = Object.assign(progreso, JSON.parse(localStorage.getItem(CLAVE)) || {}); } catch (e) { /* sin memoria */ }
}
function guardar() {
  if (ENSAYO) return;
  try { localStorage.setItem(CLAVE, JSON.stringify(progreso)); } catch (e) { /* sin memoria */ }
}

/* ── 2. Fechas, siempre en hora de Lima ─────────────────────────────
   Date.UTC da el instante exacto en que son las 00:00 en Lima, sin
   importar la zona horaria que tenga configurada el celular.          */
const medianoche = (dia) => Date.UTC(CONFIG.calendario.anio, CONFIG.calendario.mes - 1, dia) + LIMA;
const disponible = (dia) => ENSAYO || Date.now() >= medianoche(dia);
const nombreDia = (dia) => ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"][new Date(medianoche(dia) - LIMA).getUTCDay()];

/* Años, meses, días y horas desde que empezaron */
function tiempoJuntos() {
  const ahora = new Date(Date.now() - LIMA), i = CONFIG.inicio;
  let a = ahora.getUTCFullYear() - i.anio, m = ahora.getUTCMonth() + 1 - i.mes, d = ahora.getUTCDate() - i.dia;
  if (d < 0) { m--; d += new Date(Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth(), 0)).getUTCDate(); }
  if (m < 0) { a--; m += 12; }
  return [[a, "año", "años"], [m, "mes", "meses"], [d, "día", "días"], [ahora.getUTCHours(), "hora", "horas"]];
}

/* ── 3. Pintar la casa según el progreso ─────────────────────────── */
function pintar() {
  for (const dia of DIAS) {
    const v = $("v" + dia), abierta = progreso.abiertas.includes(dia), lista = !abierta && disponible(dia);
    v.classList.toggle("abierta", abierta);
    v.classList.toggle("lista", lista);
    v.setAttribute("aria-label", `Ventana ${dia}, ` + (abierta ? "abierta" : lista ? "lista para abrir" : `se enciende el ${nombreDia(dia)} ${dia}`));
  }
  const focos = document.querySelectorAll(".foco"), encendidos = progreso.abiertas.length * 2;
  focos.forEach((f, n) => f.classList.toggle("on", n < encendidos));

  const cupones = Object.values(progreso.cupones);
  $("cupones").hidden = !cupones.length;
  $("lista-cupones").replaceChildren(...cupones.map((c) => boleto(c, "li")));
  $("sonido").textContent = progreso.sonido ? "Apagar sonido" : "Activar sonido";
}

/* Texto bajo el título. Se llama cada segundo, pero solo toca el
   documento cuando la frase cambia (y los lectores de pantalla no
   leen la cuenta regresiva segundo a segundo).                        */
let fraseActual = "";
function latido() {
  const pendientes = DIAS.filter((d) => disponible(d) && !progreso.abiertas.includes(d));
  const proxima = DIAS.find((d) => !disponible(d));
  let frase, cuenta = "";
  if (pendientes.length === 1) frase = "Hay una ventana esperándote. Tócala.";
  else if (pendientes.length) frase = `Hay ${pendientes.length} ventanas esperándote.`;
  else if (proxima) {
    const s = Math.max(0, Math.ceil((medianoche(proxima) - Date.now()) / 1000));
    frase = proxima === DIAS[0] ? "La primera ventana se enciende en " : "La próxima ventana se enciende en ";
    cuenta = [s / 3600, s / 60 % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
  } else frase = "Toda la casa está encendida.";

  if (frase !== fraseActual) {
    fraseActual = frase;
    $("estado").replaceChildren(frase, crear("span", { class: "cuenta", "aria-hidden": "true" }));
    pintar();                                  // a medianoche la ventana nueva se enciende sola
  }
  $("estado").lastChild.textContent = cuenta;

  $("tiempo").replaceChildren(...tiempoJuntos().map(([n, uno, varios]) =>
    crear("li", {}, crear("b", {}, String(n)), n === 1 ? uno : varios)));
}

/* ── 4. Tocar una ventana ────────────────────────────────────────── */
let relojAviso;
function avisar(texto) {
  $("aviso").textContent = texto;
  $("aviso").classList.add("ver");
  clearTimeout(relojAviso);
  relojAviso = setTimeout(() => $("aviso").classList.remove("ver"), 2800);
}

let alCerrar = [];                             // limpieza que pide cada sorpresa
function tocar(dia) {
  const v = $("v" + dia);
  if (!disponible(dia)) {
    v.classList.remove("no");
    v.getBoundingClientRect();                 // reinicia la animación
    v.classList.add("no");
    avisar(`Esta ventana se enciende el ${nombreDia(dia)} ${dia}.`);
    return;
  }
  const datos = CONFIG.ventanas[dia], dlg = $("dialogo");
  if (!progreso.abiertas.includes(dia)) { progreso.abiertas.push(dia); guardar(); }

  $("dlg-titulo").textContent = datos.titulo;
  $("dlg-pista").textContent = datos.pista;
  $("dlg-pista").hidden = !datos.pista;
  $("sorpresa").replaceChildren();
  $("hojas").innerHTML = '<div class="hoja"></div><div class="hoja"></div>';
  dlg.className = dia === 24 ? "noche" : "";
  dlg.showModal();
  document.documentElement.style.overflow = "hidden";
  document.querySelector(".cuarto").scrollTop = 0;
  $("dlg-titulo").focus();
  sonar("abrir");

  alCerrar = [];
  SORPRESAS[dia]($("sorpresa"), datos, {
    dia, progreso, confeti, sonar,
    ocultarPista: () => { $("dlg-pista").hidden = true; },
    guardarCupon: (c) => { progreso.cupones[dia] = c; guardar(); },
    guardar,
    alCerrar: (f) => alCerrar.push(f)
  });
  pintar();
}

$("dialogo").addEventListener("close", () => {
  alCerrar.forEach((f) => f());
  $("dialogo").querySelectorAll(".fuegos").forEach((c) => c.remove());
  $("sorpresa").replaceChildren();
  document.documentElement.style.overflow = "";
  fraseActual = "";
  latido();
});
$("cerrar").addEventListener("click", () => $("dialogo").close());

/* ── 5. Sonido: unas notas suaves hechas en el momento, sin mp3 ──── */
let audio;
function sonar(cual) {
  if (!progreso.sonido) return;
  const notas = { abrir: [392, 523, 659], bien: [523, 659, 784, 1047], nota: [784] }[cual];
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    notas.forEach((hz, n) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + n * 0.13;
      o.type = "triangle"; o.frequency.value = hz;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      o.connect(g).connect(audio.destination);
      o.start(t); o.stop(t + 1);
    });
  } catch (e) { /* sin audio no pasa nada */ }
}
$("sonido").addEventListener("click", () => {
  progreso.sonido = !progreso.sonido;
  guardar(); pintar(); sonar("nota");
});

/* ── 6. Arranque ─────────────────────────────────────────────────── */
$("casa").innerHTML = dibujarCasa();
for (const dia of DIAS) {
  $("v" + dia).addEventListener("click", () => tocar(dia));
  $("v" + dia).addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocar(dia); }
  });
}
addEventListener("hashchange", () => location.reload());
latido();
setInterval(latido, 1000);
if (ENSAYO) avisar("Modo ensayo: todo abierto y nada se guarda.");
