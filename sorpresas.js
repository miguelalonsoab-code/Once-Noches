/* ═══════════════════════════════════════════════════════════════════
   SORPRESAS.JS · Qué pasa dentro de cada ventana

   SORPRESAS[dia](caja, datos, api)
     caja   el <div> donde se dibuja
     datos  lo escrito en config.js para ese día
     api    ayudas que presta app.js (guardar cupón, sonido, confeti…)
   ═══════════════════════════════════════════════════════════════════ */

/* ── Ayudas ──────────────────────────────────────────────────────── */
const SIN_MOVIMIENTO = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Crea un elemento. El texto entra como texto, nunca como HTML. */
function crear(etiqueta, atributos, ...hijos) {
  const e = document.createElement(etiqueta);
  for (const [k, v] of Object.entries(atributos || {})) {
    if (k === "html") e.innerHTML = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  e.append(...hijos);
  return e;
}
const boleto = (c, etiqueta = "div") => crear(etiqueta, { class: "cupon" }, crear("b", {}, c.nombre), c.detalle);
const mensaje = (texto) => crear("p", { class: "mensaje aparece", role: "status" }, texto);

function carta(parrafos) {
  return crear("div", { class: "carta aparece" },
    ...parrafos.map((t) => crear("p", {}, t)), crear("p", { class: "firma" }, CONFIG.el));
}

function polaroid(src, pie, etiqueta = "div") {
  const img = crear("img", { src, alt: pie });
  img.addEventListener("error", () => img.replaceWith(crear("div", { style: "padding:22% 30%;color:#ee9fb0", html: icono("camara") })));
  return crear(etiqueta, { class: "polaroid" }, crear("span", { class: "marco-foto", style: "display:block" }, img), crear("span", { class: "pie-foto" }, pie));
}

/* Lienzo nítido en pantallas retina */
function prepararLienzo(canvas) {
  const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = r.width * dpr; canvas.height = r.height * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return { ctx, w: r.width, h: r.height };
}

/* Papel picado con corazones: una sola ráfaga y se borra solo */
function confeti() {
  if (SIN_MOVIMIENTO) return;
  const c = crear("canvas", { class: "confeti" });
  document.getElementById("dialogo").append(c);
  const { ctx, w, h } = prepararLienzo(c);
  const colores = ["#c2203f", "#ee9fb0", "#ffd98a", "#14605a"];
  const p = Array.from({ length: 90 }, (_, n) => ({
    x: w / 2, y: h * 0.45, vx: (Math.random() - 0.5) * 15, vy: -Math.random() * 15 - 3,
    g: Math.random() * 6, t: 5 + Math.random() * 7, c: colores[n % 4], corazon: n % 3 === 0
  }));
  const inicio = performance.now();
  (function cuadro(ahora) {
    ctx.clearRect(0, 0, w, h);
    for (const q of p) {
      q.vy += 0.32; q.vx *= 0.985; q.x += q.vx; q.y += q.vy; q.g += 0.12;
      ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.g); ctx.fillStyle = q.c;
      if (q.corazon) {
        ctx.scale(q.t / 10, q.t / 10);
        ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-16, -2, -8, -14, 0, -5); ctx.bezierCurveTo(8, -14, 16, -2, 0, 10); ctx.fill();
      } else ctx.fillRect(-q.t / 2, -q.t / 4, q.t, q.t / 2);
      ctx.restore();
    }
    if (ahora - inicio < 3500 && c.isConnected) requestAnimationFrame(cuadro); else c.remove();
  })(inicio);
}

const SORPRESAS = {};

/* ── 15 · Apagar la vela → carta ─────────────────────────────────── */
SORPRESAS[15] = (caja, d, api) => {
  const torta = crear("button", { class: "torta", type: "button", "aria-label": "Apagar la vela", html: `
    <svg viewBox="0 0 220 260">
      <g class="llama"><path d="M110 4c16 20 20 30 20 40a20 20 0 0 1-40 0c0-10 6-20 20-40z" fill="#f0843c"/><path d="M110 26c8 10 10 15 10 21a10 10 0 0 1-20 0c0-6 3-11 10-21z" fill="#ffd98a"/></g>
      <path class="humo" d="M110 52q-9-12 0-22t0-22" fill="none" stroke="#b58a9a" stroke-width="4" stroke-linecap="round"/>
      <path d="M110 58v10" stroke="#3f0a2a" stroke-width="3"/>
      <path d="M100 68h20v62h-20V88l-11 6v-14z" fill="#c2203f"/><path d="M100 100l20-12v10l-20 12zM100 122l20-12v10l-14 8h-6z" fill="#fff0ee"/>
      <path d="M36 156c0-34 34-46 74-46s74 12 74 46z" fill="#b5653a"/>
      <path d="M52 140c8-16 26-22 58-22" fill="none" stroke="#d58a56" stroke-width="6" stroke-linecap="round"/>
      <g fill="#14605a"><circle cx="76" cy="136" r="5"/><circle cx="142" cy="128" r="5"/><circle cx="160" cy="146" r="4"/></g>
      <g fill="#c2203f"><circle cx="98" cy="146" r="5"/><circle cx="128" cy="143" r="4"/><circle cx="56" cy="149" r="4"/></g>
      <path d="M32 154h156l-12 92H44z" fill="#ee9fb0"/>
      <path d="M32 154h156l-2 14H34z" fill="#fff"/><path d="M60 168l5 78M92 168l2 78M128 168l-2 78M160 168l-5 78" stroke="#d9738b" stroke-width="3"/>
      <path transform="translate(86 184) scale(2)" d="${ICONOS.corazon.match(/d="([^"]+)"/)[1]}" fill="#c2203f"/>
    </svg>` });
  torta.addEventListener("click", () => {
    if (torta.classList.contains("soplada")) return;
    torta.classList.add("soplada");
    api.sonar("bien");
    setTimeout(() => {
      api.ocultarPista();
      caja.replaceChildren(carta(d.carta));
      api.confeti();
    }, SIN_MOVIMIENTO ? 0 : 1100);
  });
  caja.append(torta);
};

/* ── 16 · Raspar la tarjeta ──────────────────────────────────────── */
SORPRESAS[16] = (caja, d, api) => {
  const tarjeta = crear("div", { class: "raspa" }, boleto(d.cupon));
  caja.append(tarjeta);
  if (api.progreso.cupones[api.dia]) { api.ocultarPista(); return; }

  const lienzo = crear("canvas", { "aria-hidden": "true" });
  const atajo = crear("button", { class: "boton", type: "button", style: "margin-top:26px" }, "Descubrir todo");
  tarjeta.append(lienzo); caja.append(atajo);
  const { ctx, w, h } = prepararLienzo(lienzo);
  ctx.fillStyle = "#14605a"; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#2b8278"; ctx.lineWidth = 3;
  for (let x = -20; x < w + 20; x += 34) for (let y = 0; y < h + 34; y += 34) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 17, y - 17); ctx.lineTo(x + 34, y); ctx.lineTo(x + 17, y + 17); ctx.closePath(); ctx.stroke();
  }
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = 46; ctx.lineCap = ctx.lineJoin = "round";

  let antes = null, listo = false;
  const punto = (e) => { const r = lienzo.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const revelar = () => {
    if (listo) return;
    listo = true;
    lienzo.style.opacity = 0; lienzo.style.pointerEvents = "none";
    api.ocultarPista(); api.guardarCupon(d.cupon); api.sonar("bien"); api.confeti();
    atajo.replaceWith(mensaje("Quedó guardado en tus cupones, debajo de la casa."));
  };
  lienzo.addEventListener("pointerdown", (e) => { antes = punto(e); lienzo.setPointerCapture(e.pointerId); raspar(e); });
  lienzo.addEventListener("pointermove", (e) => antes && raspar(e));
  function raspar(e) {
    const p = punto(e);
    ctx.beginPath(); ctx.moveTo(...antes); ctx.lineTo(p[0] + 0.1, p[1]); ctx.stroke();
    antes = p;
  }
  /* Al soltar, cuenta cuánto queda tapado (mirando 1 de cada 40 píxeles) */
  const soltar = () => {
    if (!antes) return;
    antes = null;
    const px = ctx.getImageData(0, 0, lienzo.width, lienzo.height).data;
    let libres = 0, total = 0;
    for (let i = 3; i < px.length; i += 160) { total++; if (px[i] < 40) libres++; }
    if (libres / total > 0.5) revelar();
  };
  lienzo.addEventListener("pointerup", soltar);
  lienzo.addEventListener("pointercancel", soltar);
  atajo.addEventListener("click", revelar);
};

/* ── 17 · Memoria ────────────────────────────────────────────────── */
SORPRESAS[17] = (caja, d, api) => {
  const figuras = ["paneton", "camara", "estrella", "corazon", "sobre", "taza"];
  const nombres = { paneton: "panetón", camara: "cámara", estrella: "estrella", corazon: "corazón", sobre: "sobre", taza: "taza" };
  const mazo = [...figuras, ...figuras];
  for (let i = mazo.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [mazo[i], mazo[j]] = [mazo[j], mazo[i]]; }

  let primera = null, espera = false, pares = 0;
  const tablero = crear("div", { class: "memoria" }, ...mazo.map((f, n) => {
    const b = crear("button", { class: "ficha", type: "button", "aria-label": `Carta ${n + 1}, tapada`, style: "color:#8a1f3c", html: icono(f) });
    const tapar = () => { b.classList.remove("vista"); b.setAttribute("aria-label", `Carta ${n + 1}, tapada`); };
    b.addEventListener("click", () => {
      if (espera || b.classList.contains("vista")) return;
      b.classList.add("vista"); b.setAttribute("aria-label", `Carta ${n + 1}, ${nombres[f]}`);
      api.sonar("nota");
      if (!primera) { primera = { b, f, tapar }; return; }
      const otra = primera; primera = null;
      if (otra.f === f) {
        otra.b.classList.add("par"); b.classList.add("par");
        if (++pares === figuras.length) {
          api.ocultarPista(); api.sonar("bien"); api.confeti();
          caja.append(mensaje(d.mensaje));
          caja.lastChild.scrollIntoView({ behavior: "smooth", block: "end" });
        }
      } else {
        espera = true;
        setTimeout(() => { otra.tapar(); tapar(); espera = false; }, 850);
      }
    });
    return b;
  }));
  caja.append(tablero);
};

/* ── 18 · Mantener presionado para revelar la foto ───────────────── */
SORPRESAS[18] = (caja, d, api) => {
  const foto = polaroid(d.foto, d.pie, "button");
  foto.type = "button";
  const velo = crear("span", { class: "velo" }), pie = foto.querySelector(".pie-foto");
  foto.querySelector(".marco-foto").append(velo);
  pie.textContent = "Revelando…"; pie.style.visibility = "hidden";
  let avance = 0, presionada = false, antes = 0;
  const cuadro = (t) => {
    if (!presionada || avance >= 1) return;
    avance = Math.min(1, avance + (antes ? t - antes : 0) / 2600); antes = t;
    velo.style.opacity = 1 - avance;
    if (avance < 1) return requestAnimationFrame(cuadro);
    pie.textContent = d.pie;
    api.ocultarPista(); api.sonar("bien");
    caja.append(mensaje(d.mensaje));
  };
  const apretar = (e) => {
    if (e.type === "keydown" && (e.repeat || (e.key !== "Enter" && e.key !== " "))) return;
    presionada = true; antes = 0; pie.style.visibility = ""; requestAnimationFrame(cuadro);
  };
  const soltar = () => { presionada = false; };
  foto.addEventListener("pointerdown", apretar); foto.addEventListener("keydown", apretar);
  ["pointerup", "pointerleave", "pointercancel", "keyup"].forEach((n) => foto.addEventListener(n, soltar));
  foto.addEventListener("contextmenu", (e) => e.preventDefault());
  caja.append(foto);
};

/* ── 19 · Unir las estrellas ─────────────────────────────────────── */
SORPRESAS[19] = (caja, d, api) => {
  const P = [[160, 96], [194, 58], [244, 54], [280, 98], [256, 158], [160, 254], [64, 158], [40, 98], [76, 54], [126, 58]];
  const r = azarFijo(19);
  const fondo = Array.from({ length: 60 }, () => `<circle cx="${(r() * 320).toFixed()}" cy="${(r() * 300).toFixed()}" r="${(0.5 + r()).toFixed(1)}" fill="#b56a86"/>`).join("");
  const marco = crear("div", { html: `
    <svg class="cielo" viewBox="0 0 320 300" role="group" aria-label="Diez estrellas para unir en orden">
      ${fondo}<path class="relleno" d="M${P.map((p) => p.join(" ")).join("L")}Z"/>
      <g class="trazos"></g>
      ${P.map(([x, y], n) => `<g class="estrella" role="button" tabindex="0" aria-label="Estrella ${n + 1}"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/><path class="punto" transform="translate(${x - 8} ${y - 8}) scale(.67)" d="${ICONOS.estrella.match(/d="([^"]+)"/)[1]}"/><text x="${x}" y="${y - 13}">${n + 1}</text></g>`).join("")}
      <text class="relleno" x="160" y="152" text-anchor="middle" style="font:600 34px var(--titulo);fill:#fff">${CONFIG.el[0]} y ${CONFIG.ella[0]}</text>
    </svg>` });
  const svg = marco.firstElementChild, est = [...svg.querySelectorAll(".estrella")];
  let sig = 0;
  const linea = (a, b) => {
    const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("class", "trazo");
    l.setAttribute("x1", a[0]); l.setAttribute("y1", a[1]); l.setAttribute("x2", b[0]); l.setAttribute("y2", b[1]);
    svg.querySelector(".trazos").append(l);
  };
  const marcar = () => est.forEach((e, n) => { e.classList.toggle("ya", n < sig); e.classList.toggle("sig", n === sig); });
  est.forEach((e, n) => {
    const tocarla = () => {
      if (n !== sig) return;
      if (n) linea(P[n - 1], P[n]);
      sig++; marcar(); api.sonar("nota");
      if (sig === P.length) {
        linea(P[n], P[0]); svg.classList.add("listo");
        api.ocultarPista(); api.sonar("bien");
        caja.append(mensaje(d.mensaje));
      }
    };
    e.addEventListener("click", tocarla);
    e.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); tocarla(); } });
  });
  marcar();
  caja.append(marco);
};

/* ── 20 · Mazo de razones ────────────────────────────────────────── */
SORPRESAS[20] = (caja, d, api) => {
  let n = 0;
  const b = crear("button", { class: "mazo", type: "button", "aria-live": "polite" });
  const mostrar = () => b.replaceChildren(crear("span", { class: "aparece" }, d.razones[n]), crear("small", {}, `${n + 1} de ${d.razones.length}`));
  b.addEventListener("click", () => {
    n = (n + 1) % d.razones.length; mostrar(); api.sonar("nota");
    if (n === d.razones.length - 1) api.ocultarPista();
  });
  mostrar();
  caja.append(b);
};

/* ── 21 · Ruleta ─────────────────────────────────────────────────── */
SORPRESAS[21] = (caja, d, api) => {
  const N = d.planes.length, paso = 360 / N, MAX = 2;
  const colores = [["#c2203f", "#fff"], ["#f9cdd2", "#3f0a2a"], ["#14605a", "#fff"]];
  const borde = (g) => { const a = (g - 90) * Math.PI / 180; return `${(160 + 156 * Math.cos(a)).toFixed(1)} ${(160 + 156 * Math.sin(a)).toFixed(1)}`; };
  const ruleta = crear("div", { class: "ruleta", html: `
    <svg viewBox="0 0 320 336" aria-hidden="true"><g transform="translate(0 16)">
      <g class="disco" style="transform-box:view-box;transform-origin:160px 160px">
        ${d.planes.map((p, n) => { const [f, t] = colores[n % 3]; return `
          <path d="M160 160L${borde(n * paso)}A156 156 0 0 1 ${borde((n + 1) * paso)}Z" fill="${f}" stroke="#fff0ee" stroke-width="3"/>
          <text transform="rotate(${(n + 0.5) * paso - 90} 160 160) translate(250 164.500)" style="font-size:13.500px" fill="${t}"></text>`; }).join("")}
      </g>
      <circle cx="160" cy="160" r="20" fill="#ffd98a"/><path d="M146-14h28l-14 30z" fill="#3f0a2a"/></g>
    </svg>` });
  ruleta.querySelectorAll("text").forEach((t, n) => { t.textContent = d.planes[n].nombre; });
  const disco = ruleta.querySelector(".disco"), zona = crear("div", { "aria-live": "polite" });
  const boton = crear("button", { class: "boton", type: "button" }, "Girar");
  let giro = 0;

  const resultado = (plan) => {
    const quedan = MAX - api.progreso.giros;
    boton.textContent = "Girar otra vez"; boton.disabled = false; boton.hidden = quedan <= 0;
    zona.replaceChildren(crear("div", { class: "aparece", style: "margin-bottom:20px" }, boleto(plan)),
      crear("p", { style: "margin-bottom:16px" }, quedan > 0 ? "Está en tus cupones. Te queda un giro, pero el nuevo reemplaza a este." : "Está en tus cupones. Es oficial."));
  };
  boton.addEventListener("click", () => {
    const i = Math.floor(Math.random() * N);
    boton.disabled = true; zona.replaceChildren();
    giro += 360 * 6 - (giro % 360) - (i + 0.5) * paso + (Math.random() - 0.5) * paso * 0.6;
    disco.style.transform = `rotate(${giro}deg)`;
    api.progreso.giros++;
    api.guardarCupon(d.planes[i]);             // se guarda antes: cerrar a media vuelta no regala giros
    const t = setTimeout(() => { api.ocultarPista(); resultado(d.planes[i]); api.sonar("bien"); api.confeti(); }, SIN_MOVIMIENTO ? 0 : 4100);
    api.alCerrar(() => clearTimeout(t));
  });
  caja.append(ruleta, zona, boton);
  if (api.progreso.cupones[api.dia]) resultado(api.progreso.cupones[api.dia]);
};

/* ── 22 · Sobres «Ábreme cuando…» ────────────────────────────────── */
SORPRESAS[22] = (caja, d) => {
  caja.append(crear("div", { class: "sobres" }, ...d.sobres.map((s) => {
    const titulo = crear("summary", { html: icono("sobre") });
    titulo.append(crear("span", {}, "…" + s.cuando));
    return crear("details", {}, titulo, crear("p", {}, s.texto));
  })));
};

/* ── 23 · Trivia ─────────────────────────────────────────────────── */
SORPRESAS[23] = (caja, d, api) => {
  const zona = crear("div", { class: "trivia" });
  let n = 0, aciertos = 0;
  caja.append(zona);
  (function preguntar() {
    const q = d.preguntas[n];
    if (!q) {
      api.ocultarPista(); api.guardarCupon(d.cupon); api.sonar("bien"); api.confeti();
      const total = d.preguntas.length;
      caja.replaceChildren(
        crear("p", { class: "mensaje", style: "margin-top:0;margin-bottom:22px" }, aciertos === total ? `Cinco de cinco. Te acuerdas de todo.` : `Acertaste ${aciertos} de ${total}. El premio es tuyo igual.`),
        boleto(d.cupon));
      return;
    }
    const botones = q.opciones.map((t, i) => crear("button", { class: "opcion", type: "button", onclick: () => responder(i) }, t));
    const pie = crear("div", { "aria-live": "polite" });
    zona.replaceChildren(crear("h3", {}, q.texto), ...botones, pie);
    function responder(i) {
      const bien = i === q.correcta;
      if (bien) aciertos++;
      botones.forEach((b) => { b.disabled = true; });
      if (!bien) botones[i].classList.add("mal");
      botones[q.correcta].classList.add("bien");
      api.sonar(bien ? "bien" : "nota");
      const sigue = crear("button", { class: "boton", type: "button", onclick: () => { n++; preguntar(); } }, n + 1 < d.preguntas.length ? "Siguiente" : "Ver el premio");
      pie.append(crear("p", { class: "nota" }, (bien ? "Sí. " : "Casi. ") + q.nota), sigue);
      sigue.focus({ preventScroll: true });
      sigue.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  })();
};

/* ── 24 · Fuegos artificiales ────────────────────────────────────── */
SORPRESAS[24] = (caja, d, api) => {
  const c = crear("canvas", { class: "fuegos", "aria-hidden": "true" });
  document.querySelector("#dialogo .cuarto").before(c);
  const { ctx, w, h } = prepararLienzo(c);
  const colores = ["#ff8fa5", "#ffd98a", "#8fe0cf", "#fff0ee", "#ff5f6d"];
  let chispas = [], cohetes = [], lanzados = 0, vivo = true;

  function lanzar(x, y) {
    cohetes.push({ x, y: h, meta: y, color: colores[lanzados % 5], corazon: lanzados % 3 === 2 });
    if (++lanzados === 7) { api.ocultarPista(); caja.prepend(mensaje(d.mensaje)); }
  }
  function explotar(q) {
    api.sonar("nota");
    const n = 70;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, v = 1.5 + Math.random() * 2.6;
      /* cada tercer cohete dibuja un corazón con su fórmula paramétrica */
      const vx = q.corazon ? 0.22 * 16 * Math.sin(a) ** 3 : Math.cos(a) * v;
      const vy = q.corazon ? -0.22 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) : Math.sin(a) * v;
      chispas.push({ x: q.x, y: q.y, vx, vy, vida: 1, c: q.color });
    }
  }
  (function cuadro() {
    if (!vivo) return;
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1; ctx.fillStyle = "rgba(63,10,42,.2)"; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    cohetes = cohetes.filter((q) => {
      q.y -= Math.max(4, (q.y - q.meta) * 0.07);
      ctx.fillStyle = q.color; ctx.fillRect(q.x - 1.5, q.y, 3, 9);
      if (q.y <= q.meta + 4) { explotar(q); return false; }
      return true;
    });
    chispas = chispas.filter((s) => {
      s.x += s.vx; s.y += s.vy; s.vx *= 0.98; s.vy = s.vy * 0.98 + 0.028; s.vida -= 0.012;
      if (s.vida <= 0) return false;
      ctx.globalAlpha = s.vida; ctx.fillStyle = s.c;
      ctx.beginPath(); ctx.arc(s.x, s.y, 2.1, 0, 7); ctx.fill();
      return true;
    });
    requestAnimationFrame(cuadro);
  })();
  c.addEventListener("pointerdown", (e) => lanzar(e.clientX, Math.min(e.clientY, h * 0.7)));
  caja.append(crear("button", { class: "boton", type: "button", style: "pointer-events:auto;margin-top:20px",
    onclick: () => lanzar(w * (0.2 + Math.random() * 0.6), h * (0.15 + Math.random() * 0.35)) }, "Lanzar uno"));
  const t = setTimeout(() => lanzar(w / 2, h * 0.3), 1300);
  api.alCerrar(() => { vivo = false; clearTimeout(t); });
};

/* ── 25 · El portón ──────────────────────────────────────────────── */
SORPRESAS[25] = (caja, d, api) => {
  const escrito = carta(d.carta);
  escrito.style.marginTop = "30px";
  caja.append(polaroid(d.foto, d.pie), escrito);
  const faltan = Object.keys(CONFIG.ventanas).length - api.progreso.abiertas.length;
  if (faltan > 0) caja.append(mensaje(faltan === 1 ? "Te queda una ventana por abrir." : `Te quedan ${faltan} ventanas por abrir.`));
  const t = setTimeout(() => { api.sonar("bien"); api.confeti(); }, 1300);
  api.alCerrar(() => clearTimeout(t));
};
