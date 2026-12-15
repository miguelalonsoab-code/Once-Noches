/* ═══════════════════════════════════════════════════════════════════
   CASA.JS · El dibujo de la casona (solo dibuja, no decide nada)

   Todo es SVG en código: no hay imágenes que cargar y se ve nítido en
   cualquier pantalla. El lienzo mide 400 × 530; lo que se sale por los
   lados (casas vecinas, estrellas) llena el resto en pantallas anchas.
   ═══════════════════════════════════════════════════════════════════ */

/* Iconos de 24 × 24. Se usan dentro de las ventanas y en el juego de memoria. */
const ICONOS = {
  paneton:  '<path d="M4 11a8 6 0 0 1 16 0z"/><path d="M5 12h14l-1.5 10h-11z"/><path d="M11.2 1h1.6v4h-1.6z"/>',
  boleto:   '<path d="M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4z"/>',
  cartas:   '<rect x="3" y="5" width="10" height="15" rx="1.5" transform="rotate(-10 8 12)"/><rect x="12" y="4" width="10" height="15" rx="1.5" transform="rotate(12 17 12)"/>',
  camara:   '<path fill-rule="evenodd" d="M8 4h8l1.5 3H22v13H2V7h4.500zM12 9a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9z"/><circle cx="12" cy="13.500" r="2.400"/>',
  estrella: '<path d="M12 1l3.200 7.400 8 .7-6.100 5.300 1.900 7.900L12 18l-7 4.300 1.900-7.900L.8 9.100l8-.7z"/>',
  corazon:  '<path d="M12 22C4 16 1 12 1 7.500A5.800 5.800 0 0 1 12 5a5.800 5.800 0 0 1 11 2.500C23 12 20 16 12 22z"/>',
  ruleta:   '<path fill-rule="evenodd" d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm1 2.200a9 9 0 0 1 6.300 3.600L13 11zm-2 0V11L4.700 6.800A9 9 0 0 1 11 3.200zM3.700 8.500L10 12l-6.300 3.500a9 9 0 0 1 0-7zM4.700 17.200L11 13v7.800a9 9 0 0 1-6.300-3.600zM13 20.800V13l6.300 4.200a9 9 0 0 1-6.300 3.600zm7.300-5.300L14 12l6.300-3.500a9 9 0 0 1 0 7z"/>',
  sobre:    '<path d="M1 5h22l-11 8.500z"/><path d="M1 7.500l11 8.500 11-8.500V20H1z"/>',
  pregunta: '<path d="M7 8a5 5 0 1 1 7.500 4.300c-1 .6-1 1.200-1 2.700h-3.200c0-2.600.3-3.900 2.300-5.200A1.900 1.900 0 1 0 10.200 8z"/><circle cx="11.900" cy="19" r="2.100"/>',
  fuego:    '<g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.500 3.500M15.500 15.500L19 19M19 5l-3.500 3.500M8.500 15.500L5 19"/></g>',
  pareja:   '<circle cx="7.500" cy="6" r="3"/><circle cx="16.500" cy="5" r="3"/><path d="M3 24l1.500-12h6l1.500 4 1.500-5h6L21 24z"/>',
  taza:     '<path fill-rule="evenodd" d="M3 9h14v1.500h2a3.500 3.500 0 0 1 0 7h-2.300A6 6 0 0 1 11 22H9a6 6 0 0 1-6-6zm14 3.500v3h2a1.500 1.500 0 0 0 0-3z"/><path d="M7 2q2 2.500 0 5M12 2q2 2.500 0 5" fill="none" stroke="currentColor" stroke-width="1.600"/>'
};
const icono = (nombre) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONOS[nombre]}</svg>`;

/* Qué ventana es cada día: x, y = centro; w, h = medidas; forma del hueco. */
const VENTANAS = {
  24: { x: 200, y: 80,  w: 46, h: 44, forma: "teatina", icono: "fuego" },
  19: { x: 76,  y: 184, w: 50, h: 68, forma: "arco",    icono: "estrella" },
  16: { x: 159, y: 184, w: 50, h: 68, forma: "arco",    icono: "boleto" },
  22: { x: 241, y: 184, w: 50, h: 68, forma: "arco",    icono: "sobre" },
  17: { x: 324, y: 184, w: 50, h: 68, forma: "arco",    icono: "cartas" },
  21: { x: 91,  y: 290, w: 88, h: 46, forma: "balcon",  icono: "ruleta" },
  15: { x: 200, y: 296, w: 58, h: 80, forma: "arco",    icono: "paneton" },
  18: { x: 309, y: 290, w: 88, h: 46, forma: "balcon",  icono: "camara" },
  20: { x: 88,  y: 434, w: 66, h: 72, forma: "reja",    icono: "corazon" },
  25: { x: 200, y: 452, w: 84, h: 136, forma: "porton", icono: "pareja" },
  23: { x: 312, y: 434, w: 66, h: 72, forma: "reja",    icono: "pregunta" }
};

/* Rectángulo con la parte de arriba redondeada */
function arco(x, y, w, h, curva) {
  const i = x - w / 2, d = x + w / 2, a = y - h / 2, b = y + h / 2;
  return `M${i} ${b}V${a + curva}Q${i} ${a} ${x} ${a}Q${d} ${a} ${d} ${a + curva}V${b}Z`;
}

function dibujarVentana(dia, v) {
  const { x, y, w, h, forma } = v;
  const i = x - w / 2, a = y - h / 2, b = y + h / 2;
  let detras = "", delante = "", hueco;

  if (forma === "balcon") {
    /* El balcón de cajón limeño: techito, tres hojas y panel tallado */
    hueco = `M${i} ${a}h${w}v${h}h${-w}z`;
    detras = `
      <path d="M${i - 12} ${a - 8}L${i - 4} ${a - 20}H${i + w + 4}L${i + w + 12} ${a - 8}Z" fill="#0d4641"/>
      <rect x="${i - 8}" y="${a - 8}" width="${w + 16}" height="${h + 50}" fill="#14605a"/>
      <path d="M${i - 12} ${b + 42}H${i + w + 12}L${i + w - 2} ${b + 54}H${i + 2}Z" fill="#0d4641"/>
      ${[0, 1, 2].map((n) => {
        const px = i + 2 + n * 29.5;
        return `<rect x="${px}" y="${b + 9}" width="25" height="25" fill="#0d4641"/><path d="M${px + 12.5} ${b + 12}l9.500 9.500-9.500 9.500-9.500-9.500z" fill="#2b8278"/>`;
      }).join("")}`;
    delante = `<path d="M${i + w / 3} ${a}v${h}M${i + 2 * w / 3} ${a}v${h}" stroke="#14605a" stroke-width="4"/>`;
  } else if (forma === "porton") {
    hueco = arco(x, y, w, h, 50);
    detras = `<path d="${arco(x, y - 5, w + 26, h + 10, 62)}" fill="#ffdcd8"/><path d="M${x - 9} ${a - 14}h18l-3 17h-12z" fill="#fff0ee"/>`;
    delante = `<g class="hojas-porton"><path d="M${x} ${a}V${b}" stroke="#14605a" stroke-width="4"/></g>`;
  } else if (forma === "teatina") {
    /* Teatina: la farola del techo típica de las casas antiguas de Lima */
    hueco = `M${i} ${b}V${a + 8}L${i + 10} ${a}H${i + w - 10}L${i + w} ${a + 8}V${b}Z`;
    detras = `<path d="M${i - 10} ${b + 12}V${a + 4}L${i + 4} ${a - 10}H${i + w - 4}L${i + w + 10} ${a + 4}V${b + 12}Z" fill="#c96a82"/>
      <path d="M${i - 14} ${a + 5}L${i + 2} ${a - 12}H${i + w - 2}L${i + w + 14} ${a + 5}Z" fill="#ffdcd8"/>`;
  } else {
    const curva = forma === "reja" ? 10 : 24;
    hueco = arco(x, y, w, h, curva);
    detras = `<path d="${arco(x, y - 2, w + 14, h + 12, curva + 6)}" fill="#ffdcd8"/>
      <rect x="${i - 12}" y="${b + 2}" width="${w + 24}" height="7" rx="2" fill="#fff0ee"/>`;
    delante = forma === "reja"
      ? `<path d="${[1, 2, 3, 4].map((n) => `M${i + n * w / 5} ${a + 3}V${b}`).join("")}M${i} ${b - 16}h${w}M${i} ${a + 20}h${w}" stroke="#6b1239" stroke-width="2" opacity=".55"/>`
      : `<path d="M${x} ${a}V${b}M${i} ${y - 8}h${w}" stroke="#ffdcd8" stroke-width="3" opacity=".9"/>`;
  }

  const lado = Math.min(w, h) * (forma === "porton" ? 0.84 : 0.66);
  const dy = forma === "porton" ? 22 : forma === "arco" ? 12 : 0;
  const ny = forma === "arco" ? 15 : 0;
  return `
    <g class="ventana" id="v${dia}" role="button" tabindex="0">
      <ellipse class="halo" cx="${x}" cy="${y}" rx="${w * 1.15}" ry="${h * 1.05}" fill="url(#luz)"/>
      ${detras}
      <path class="vidrio" d="${hueco}"/>
      <svg class="dibujo" x="${x - lado / 2}" y="${y + dy - lado / 2}" width="${lado}" height="${lado}" viewBox="0 0 24 24" fill="#8a1f3c" color="#8a1f3c">${ICONOS[v.icono]}</svg>
      ${delante}
      <text class="numero" x="${x}" y="${y + ny + 7}">${dia}</text>
      <path class="marco" d="${hueco}" fill="none"/>
      <rect x="${i - 8}" y="${a - 10}" width="${w + 16}" height="${h + 20}" fill="transparent"/>
    </g>`;
}

/* Azar repetible: las estrellas caen siempre en el mismo lugar */
function azarFijo(semilla) {
  return () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
}

function dibujarCasa() {
  const r = azarFijo(1512);

  const estrellas = Array.from({ length: 170 }, () =>
    `<circle cx="${Math.round(r() * 2400 - 1000)}" cy="${Math.round(r() * 820 - 480)}" r="${(0.6 + r() * 1.1).toFixed(1)}"/>`).join("");

  /* Casas vecinas a los dos lados, en sombra */
  let vecinas = "", x = 372;
  for (let n = 0; n < 9; n++) {
    const w = 90 + r() * 70, h = 170 + r() * 170;
    for (const lado of [x, 400 - x - w]) {
      vecinas += `<path d="M${lado} 520v${-h}h${w}v${h}z" fill="${n % 2 ? "#4c0c2e" : "#450a2a"}"/><path d="M${lado - 4} ${520 - h}h${w + 8}v-8h${-w - 8}z" fill="#380722"/>`;
      for (let f = 0; f < h / 70 - 1; f++) for (let c = 0; c < 2; c++) {
        vecinas += `<rect x="${lado + w * (0.2 + c * 0.38)}" y="${540 - h + f * 66}" width="${w * 0.2}" height="32" fill="${r() > 0.86 ? "#b5603f" : "#350620"}"/>`;
      }
    }
    x += w - 2;
  }

  /* Guirnaldas: dos tiras de 11 focos; se encienden dos por ventana abierta */
  const tira = (y) => {
    let cable = `M34 ${y}`, focos = "";
    for (let n = 0; n < 4; n++) cable += `q41.500 26 83 0`;
    for (let n = 0; n < 11; n++) {
      const px = 49 + n * 30.2, t = ((px - 34) % 83) / 83;
      focos += `<circle class="foco" cx="${px.toFixed(1)}" cy="${(y + 4 + 52 * t * (1 - t)).toFixed(1)}" r="4.200"/>`;
    }
    return `<path d="${cable}" fill="none" stroke="#3f0a2a" stroke-width="1.500"/>${focos}`;
  };

  const balaustres = Array.from({ length: 27 }, (_, n) => `<rect x="${37 + n * 12.3}" y="111" width="5" height="15" rx="2"/>`).join("");

  return `
  <svg viewBox="0 0 400 530" preserveAspectRatio="xMidYMax meet" role="group" aria-label="Casona con once ventanas, una por cada noche del 15 al 25 de diciembre">
    <defs><radialGradient id="luz"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
    <g fill="#ffd9d6" opacity=".8">${estrellas}</g>
    ${vecinas}
    <rect x="-1200" y="516" width="2800" height="60" fill="#2c071d"/>

    <!-- Fachada -->
    <rect x="30" y="130" width="340" height="390" fill="#ee9fb0"/>
    <rect x="30" y="130" width="340" height="12" fill="#c96a82"/>
    <rect x="30" y="376" width="340" height="144" fill="#e2869c"/>
    <rect x="30" y="500" width="340" height="20" fill="#b5526f"/>
    <path d="M30 142h14v234H30zM356 142h14v234h-14z" fill="#f7bcc6"/>
    <g fill="#ffdcd8">${balaustres}</g>
    <rect x="26" y="104" width="348" height="8" fill="#ffdcd8"/>
    <rect x="22" y="125" width="356" height="9" fill="#fff0ee"/>
    <rect x="26" y="372" width="348" height="8" fill="#ffdcd8"/>

    <!-- El gato del techo -->
    <path fill="#2c071d" d="M318 104c-1-14 3-20 8-23l-2-9 6 4h6l6-4-1 10c4 5 5 14 4 22h7c8 0 9-7 5-13l4-2c6 10 2 20-9 20h-34z"/>
    <g fill="#ffd98a"><circle cx="330.500" cy="80.500" r="1.300"/><circle cx="336.500" cy="80.500" r="1.300"/></g>

    ${Object.keys(VENTANAS).map((d) => dibujarVentana(d, VENTANAS[d])).join("")}
    <g id="focos">${tira(137)}${tira(383)}</g>
    <path d="M140 520h120v6H140z" fill="#ffdcd8"/>
  </svg>`;
}
