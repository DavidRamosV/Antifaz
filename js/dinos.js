/* ==========================================================================
   Antifaz · Dinosaurios de los jugadores
   --------------------------------------------------------------------------
   Ilustraciones originales dibujadas en SVG desde código: 7 especies, varios
   colores y accesorios navideños. Cada jugador recibe uno distinto.
   Uso: Dinos.render({ species, color, acc }, { xmas, mask })
   ========================================================================== */
(function () {
  'use strict';

  const INK = '#2a1540';
  const CREAM = '#fff3d9';

  /* Colores disponibles (el del jugador es el de su dinosaurio). */
  const COLORS = {
    rosa: '#ff8ac4',
    azul: '#5cc8ff',
    verde: '#5fd36d',
    morado: '#a98bff',
    naranja: '#ffa24d',
    amarillo: '#ffd84d',
    turquesa: '#36d6c3',
    rojo: '#ff6b6b',
    lima: '#bdf04a',
  };

  /* --------------------------------------------------------------------------
     Especies. Todas miran a la derecha en una caja de 120 × 120.
     body: silueta (se dibuja con contorno). deco: detalles sin contorno.
     Tokens de color: {m} principal, {d} oscuro, {l} claro, {c} crema.
     hat: dónde va el gorro (x, y, giro, escala). nose: punta de la nariz.
     eye: ojo visible (para el antifaz del impostor).
     view / portrait: encuadre [x, y, lado] del cuerpo completo y del retrato
     (calculados para que quepan todos los accesorios).
     -------------------------------------------------------------------------- */
  const SPECIES = {
    cuello: {
      name: 'Cuello largo',
      view: [-7.5, -14.5, 131], portrait: [60.2, -10, 60],
      body:
        '<path d="M36 84C22 84 10 92 4 104C16 104 30 100 42 94Z" fill="{m}"/>' +
        '<rect x="26" y="90" width="14" height="22" rx="6" fill="{m}"/>' +
        '<rect x="62" y="90" width="14" height="22" rx="6" fill="{m}"/>' +
        '<ellipse cx="52" cy="86" rx="30" ry="19" fill="{m}"/>' +
        '<path d="M64 82C66 62 72 46 80 36L97 41C89 52 83 68 83 86Z" fill="{m}"/>' +
        '<ellipse cx="91" cy="30" rx="17" ry="12.5" fill="{m}"/>',
      deco:
        '<ellipse cx="54" cy="95" rx="19" ry="7" fill="{l}"/>' +
        '<circle cx="40" cy="77" r="3.6" fill="{d}"/><circle cx="52" cy="72" r="3" fill="{d}"/>' +
        '<circle cx="63" cy="77" r="2.4" fill="{d}"/><circle cx="82" cy="20" r="2.2" fill="{d}"/>',
      eyeAt: [96, 26], cheek: [101, 34], mouth: 'M96 36q4 3 8 0', nostril: [105, 25],
      hat: [88, 19, -8, 0.72], nose: [107, 29],
    },
    rex: {
      name: 'T-rex',
      view: [-12.4, -18.4, 134.9], portrait: [40.6, -13.9, 67.9],
      body:
        '<path d="M40 86C26 90 14 98 4 110C20 110 34 104 48 96Z" fill="{m}"/>' +
        '<rect x="34" y="92" width="16" height="20" rx="7" fill="{m}"/>' +
        '<rect x="56" y="94" width="15" height="18" rx="7" fill="{m}"/>' +
        '<ellipse cx="54" cy="80" rx="22" ry="25" transform="rotate(-18 54 80)" fill="{m}"/>' +
        '<rect x="52" y="40" width="22" height="28" rx="9" fill="{m}"/>' +
        '<rect x="50" y="16" width="52" height="38" rx="17" fill="{m}"/>' +
        '<path d="M70 70q9 1 11 7q-3 2-6 0q-2-3-6-2Z" fill="{m}"/>',
      deco:
        '<ellipse cx="61" cy="85" rx="10" ry="16" transform="rotate(-18 61 85)" fill="{l}"/>' +
        '<circle cx="42" cy="66" r="3" fill="{d}"/><circle cx="36" cy="76" r="2.4" fill="{d}"/>' +
        '<circle cx="60" cy="23" r="2.6" fill="{d}"/><circle cx="68" cy="20" r="2" fill="{d}"/>' +
        '<path d="M79 48l2 4.5 2.2-4Z M88 47l2 4.2 2-4Z" fill="#fff"/>',
      eyeAt: [82, 30], cheek: [90, 41], mouth: 'M70 45Q84 51 99 43', nostril: [97, 25],
      hat: [72, 18, -6, 0.8], nose: [101, 30],
    },
    tricera: {
      name: 'Triceratops',
      view: [-1.5, -2.6, 122], portrait: [34.5, 6.9, 89.1],
      body:
        '<path d="M26 86C16 88 8 94 3 102C14 102 24 98 32 94Z" fill="{m}"/>' +
        '<rect x="22" y="90" width="14" height="20" rx="6" fill="{m}"/>' +
        '<rect x="54" y="90" width="14" height="20" rx="6" fill="{m}"/>' +
        '<ellipse cx="46" cy="84" rx="28" ry="20" fill="{m}"/>' +
        '<circle cx="77" cy="62" r="24" fill="{d}"/>' +
        '<path d="M84 56C86 44 92 33 101 28C99 39 97 49 93 59Z" fill="{c}"/>' +
        '<path d="M98 62C102 52 108 46 116 43C113 53 109 61 104 67Z" fill="{c}"/>' +
        '<ellipse cx="92" cy="75" rx="19" ry="15" fill="{m}"/>' +
        '<path d="M104 67L110 57L111 69Z" fill="{c}"/>',
      deco:
        '<ellipse cx="46" cy="93" rx="18" ry="6.5" fill="{l}"/>' +
        '<circle cx="58" cy="54" r="2.8" fill="{l}"/><circle cx="62" cy="44" r="2.8" fill="{l}"/>' +
        '<circle cx="71" cy="39" r="2.8" fill="{l}"/><circle cx="56" cy="65" r="2.8" fill="{l}"/>' +
        '<circle cx="34" cy="76" r="3" fill="{d}"/><circle cx="46" cy="70" r="2.4" fill="{d}"/>',
      eyeAt: [94, 72], cheek: [101, 81], mouth: 'M100 84q5 3 10-1', nostril: [108, 72],
      hat: [72, 40, -14, 0.8], nose: [111, 76],
    },
    estego: {
      name: 'Estegosaurio',
      view: [-3.5, 13.5, 127], portrait: [75.6, 54.2, 52.8],
      body:
        '<path d="M24 86C16 84 9 78 4 70C11 72 19 77 27 79Z" fill="{m}"/>' +
        '<path d="M8 73L1 66L13 71Z M14 78L10 70L19 76Z" fill="{c}"/>' +
        '<path d="M25 76L29 58L39 71Z M36 67L42 46L52 64Z M49 63L57 42L65 62Z M63 64L71 47L78 67Z M76 71L84 57L88 76Z" fill="{d}"/>' +
        '<rect x="28" y="92" width="14" height="20" rx="6" fill="{m}"/>' +
        '<rect x="66" y="92" width="14" height="20" rx="6" fill="{m}"/>' +
        '<path d="M18 96C20 74 38 62 58 62C78 62 92 74 96 90C96 98 90 102 80 102H30C22 102 18 100 18 96Z" fill="{m}"/>' +
        '<ellipse cx="102" cy="86" rx="13" ry="10" fill="{m}"/>' +
        '<path d="M86 80L98 78L98 94L88 96Z" fill="{m}"/>',
      deco:
        '<ellipse cx="57" cy="98" rx="24" ry="4.5" fill="{l}"/>' +
        '<circle cx="44" cy="80" r="3.2" fill="{d}"/><circle cx="58" cy="74" r="2.6" fill="{d}"/>' +
        '<circle cx="71" cy="81" r="2.8" fill="{d}"/>',
      eyeAt: [104, 83], cheek: [109, 91], mouth: 'M105 93q3 2 7 0', nostril: [112, 83],
      hat: [100, 77, 4, 0.58], nose: [114, 87],
    },
    ptero: {
      name: 'Pterodáctilo',
      view: [1.5, -6.1, 117], portrait: [30.1, 5.9, 59.1],
      body:
        '<path d="M52 64C40 50 22 44 6 48C14 56 16 66 14 78C24 71 34 73 42 82Z" fill="{m}"/>' +
        '<path d="M68 64C80 50 98 44 114 48C106 56 104 66 106 78C96 71 86 73 78 82Z" fill="{m}"/>' +
        '<ellipse cx="53" cy="95" rx="5" ry="4" fill="{c}"/><ellipse cx="67" cy="95" rx="5" ry="4" fill="{c}"/>' +
        '<ellipse cx="60" cy="75" rx="15" ry="20" fill="{m}"/>' +
        '<path d="M50 38C42 30 32 24 21 22C27 32 37 41 50 47Z" fill="{d}"/>' +
        '<path d="M70 41C80 41 89 44 94 49C86 52 78 52 70 51Z" fill="{l}"/>' +
        '<ellipse cx="60" cy="44" rx="15" ry="13" fill="{m}"/>',
      deco:
        '<ellipse cx="60" cy="79" rx="9" ry="13" fill="{l}"/>' +
        '<path d="M14 58Q30 60 43 75M106 58Q90 60 77 75" stroke="{d}" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
      eyeAt: [64, 41], cheek: [69, 49], mouth: 'M66 51q3 2 6 0', nostril: null,
      hat: [57, 33, -6, 0.68], nose: [93, 49],
    },
    anqui: {
      name: 'Anquilosaurio',
      view: [-3.5, 16.2, 129.6], portrait: [77.4, 57.9, 53.1],
      body:
        '<path d="M26 90C18 92 13 90 10 86L15 82C18 85 21 85 27 84Z" fill="{m}"/>' +
        '<circle cx="9" cy="82" r="8" fill="{d}"/>' +
        '<path d="M14 87L19 79L23 88Z M24 74L27 65L33 74Z M38 66L42 56L48 65Z M55 62L60 52L65 62Z M72 64L78 55L82 66Z M86 72L93 65L94 76Z" fill="{c}"/>' +
        '<rect x="28" y="92" width="14" height="18" rx="6" fill="{m}"/>' +
        '<rect x="72" y="92" width="14" height="18" rx="6" fill="{m}"/>' +
        '<path d="M16 98C16 74 36 63 58 63C82 63 100 75 100 98Z" fill="{m}"/>' +
        '<ellipse cx="104" cy="90" rx="13" ry="10" fill="{m}"/>',
      deco:
        '<path d="M18 98Q58 104 98 98" stroke="{l}" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<circle cx="36" cy="84" r="4" fill="{d}"/><circle cx="50" cy="76" r="4" fill="{d}"/>' +
        '<circle cx="66" cy="75" r="4" fill="{d}"/><circle cx="81" cy="83" r="4" fill="{d}"/>' +
        '<circle cx="58" cy="89" r="3.4" fill="{d}"/><circle cx="43" cy="92" r="3" fill="{d}"/>' +
        '<circle cx="73" cy="92" r="3" fill="{d}"/>',
      eyeAt: [106, 87], cheek: [111, 95], mouth: 'M106 96q3 2 7 0', nostril: [114, 87],
      hat: [102, 81, 6, 0.58], nose: [116, 90],
    },
    para: {
      name: 'Parasaurolofo',
      view: [-0.5, -2.2, 120], portrait: [60.2, 3.7, 60.3],
      body:
        '<path d="M36 90C24 92 12 98 4 108C18 108 30 104 42 98Z" fill="{m}"/>' +
        '<rect x="32" y="92" width="15" height="20" rx="7" fill="{m}"/>' +
        '<rect x="54" y="94" width="14" height="18" rx="7" fill="{m}"/>' +
        '<ellipse cx="50" cy="82" rx="22" ry="22" transform="rotate(-15 50 82)" fill="{m}"/>' +
        '<path d="M56 72C58 58 66 50 76 46L89 53C81 59 75 69 73 81Z" fill="{m}"/>' +
        '<path d="M75 38C65 28 51 21 37 21C34 25 36 31 41 31C55 31 66 37 72 47Z" fill="{d}"/>' +
        '<ellipse cx="85" cy="44" rx="16" ry="12" fill="{m}"/>' +
        '<path d="M95 42C104 42 110 46 110 52C104 56 96 56 92 52Z" fill="{m}"/>' +
        '<path d="M66 74q8 2 9 8q-3 1-5-1q-2-3-5-3Z" fill="{m}"/>',
      deco:
        '<ellipse cx="57" cy="87" rx="10" ry="15" transform="rotate(-15 57 87)" fill="{l}"/>' +
        '<circle cx="40" cy="74" r="3" fill="{d}"/><circle cx="36" cy="86" r="2.4" fill="{d}"/>' +
        '<circle cx="66" cy="60" r="2.2" fill="{d}"/>',
      eyeAt: [87, 40], cheek: [95, 49], mouth: 'M99 52q5 2 10-1', nostril: [106, 46],
      hat: [88, 33, 10, 0.72], nose: [110, 49],
    },
  };

  /* --------------------------------------------------------------------------
     Accesorios navideños (dibujados con la base del gorro en 0,0)
     -------------------------------------------------------------------------- */
  const RED = '#e8343f';
  const GREEN = '#22b35a';
  const ACCESSORIES = {
    santa: {
      name: 'Gorro de Santa',
      shape:
        '<path d="M-17 0C-16-16-8-30 6-33C15-35 22-30 25-21C19-24 13-22 10-16C7-10 9-4 11 0Z" fill="' + RED + '"/>' +
        '<rect x="-20" y="-6" width="34" height="10" rx="5" fill="#fff"/>' +
        '<circle cx="25" cy="-20" r="5.5" fill="#fff"/>',
    },
    duende: {
      name: 'Gorro de duende',
      shape:
        '<path d="M-15 0C-10-12-2-25 12-33C10-22 12-11 15 0Z" fill="' + GREEN + '"/>' +
        '<path d="M-18-7L-12 1L-6-7L0 1L6-7L12 1L18-7V4H-18Z" fill="' + RED + '"/>' +
        '<circle cx="12" cy="-34" r="4.2" fill="#ffd84d"/>',
    },
    gorrito: {
      name: 'Gorrito tejido',
      shape:
        '<path d="M-16 0C-16-23 16-23 16 0Z" fill="' + GREEN + '"/>' +
        '<rect x="-18" y="-7" width="36" height="10" rx="5" fill="#fff"/>' +
        '<circle cx="0" cy="-21" r="6" fill="#fff"/>',
      deco:
        '<path d="M-8-15V-8M0-17V-8M8-15V-8" stroke="#178a44" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M-14-2H14" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>',
    },
    reno: {
      name: 'Cuernos de reno',
      antlers: true,
    },
  };
  const ANTLERS =
    'M-6 0C-8-10-12-18-18-24M-11-13C-16-14-20-12-23-9M-15-20C-15-25-13-29-10-31' +
    'M6 0C8-10 12-18 18-24M11-13C16-14 20-12 23-9M15-20C15-25 13-29 10-31';

  const MASK_PATH = 'M32 9c-3 0-6-3-12-5C12 2 4 4 4 11c0 11 6 21 16 21 6 0 9-6 12-6s6 6 12 6c10 0 16-10 16-21 0-7-8-9-16-7-6 2-9 5-12 5zM12 16.5a7 5 0 1 0 14 0a7 5 0 1 0-14 0zM38 16.5a7 5 0 1 0 14 0a7 5 0 1 0-14 0z';

  /* --------------------------------------------------------------------------
     Utilidades de color
     -------------------------------------------------------------------------- */
  function hexToRgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mix(a, b, t) {
    const x = hexToRgb(a);
    const y = hexToRgb(b);
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
  }

  const paint = (markup, colors) => markup.replace(/\{([mdlc])\}/g, (_, k) => colors[k]);
  // Contorno: la misma silueta en tinta y con trazo grueso, debajo del relleno.
  const outline = (markup, width) =>
    `<g stroke="${INK}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round">` +
    markup.replace(/fill="[^"]*"/g, `fill="${INK}"`).replace(/stroke="(?!none)[^"]*"/g, `stroke="${INK}"`) +
    '</g>';

  function face(sp) {
    const [ex, ey] = sp.eyeAt;
    const [cx, cy] = sp.cheek;
    return `<ellipse cx="${cx}" cy="${cy}" rx="4.6" ry="2.7" fill="#ff4f86" opacity=".45"/>` +
      `<ellipse cx="${ex}" cy="${ey}" rx="4.3" ry="5.2" fill="${INK}"/>` +
      `<circle cx="${ex + 1.5}" cy="${ey - 1.9}" r="1.7" fill="#fff"/>` +
      `<path d="${sp.mouth}" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>` +
      (sp.nostril ? `<circle cx="${sp.nostril[0]}" cy="${sp.nostril[1]}" r="1.3" fill="${INK}"/>` : '');
  }

  function accessory(sp, id) {
    const a = ACCESSORIES[id];
    if (!a) return '';
    const [x, y, rot, s] = sp.hat;
    const t = `translate(${x} ${y}) rotate(${rot}) scale(${s})`;
    if (a.antlers) {
      const [nx, ny] = sp.nose;
      return `<g class="acc" transform="${t}" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
        `<path d="${ANTLERS}" stroke="${INK}" stroke-width="${7.5 / s * 0.8}"/>` +
        `<path d="${ANTLERS}" stroke="#a8693a" stroke-width="${4.2 / s * 0.8}"/></g>` +
        `<circle cx="${nx}" cy="${ny}" r="5" fill="#ff3b3b" stroke="${INK}" stroke-width="2.2"/>` +
        `<circle cx="${nx - 1.4}" cy="${ny - 1.6}" r="1.5" fill="#fff" opacity=".85"/>`;
    }
    return `<g class="acc" transform="${t}">${outline(a.shape, 6 / s)}${a.shape}${a.deco || ''}</g>`;
  }

  function impostorMask(sp) {
    const [ex, ey] = sp.eyeAt;
    const s = 0.5;
    // El grupo exterior es el que se anima con CSS (el interior guarda la posición).
    return `<g class="dino-mask"><g transform="translate(${ex - 45 * s} ${ey - 16.5 * s}) scale(${s})">` +
      `<path d="${MASK_PATH}" fill="#ff3b5c" fill-rule="evenodd" stroke="${INK}" stroke-width="5"/></g></g>`;
  }

  const cache = new Map();

  /** Devuelve el SVG del dinosaurio. opts: { xmas: accesorio navideño, mask: antifaz de impostor } */
  function render(d, opts) {
    const o = opts || {};
    const key = `${d.species}|${d.color}|${d.acc}|${o.xmas ? 1 : 0}|${o.mask ? 1 : 0}|${o.portrait ? 1 : 0}`;
    if (cache.has(key)) return cache.get(key);
    const sp = SPECIES[d.species] || SPECIES.rex;
    const base = COLORS[d.color] || d.color || COLORS.verde;
    const colors = { m: base, d: mix(base, INK, 0.3), l: mix(base, '#ffffff', 0.55), c: CREAM };
    const box = (o.portrait ? sp.portrait : sp.view) || [0, 0, 120];
    const svg = `<svg class="dino" viewBox="${box[0]} ${box[1]} ${box[2]} ${box[2]}" aria-hidden="true" focusable="false"><g class="all">` +
      outline(paint(sp.body, colors), 7) +
      paint(sp.body, colors) +
      paint(sp.deco, colors) +
      face(sp) +
      (o.mask ? impostorMask(sp) : '') +
      (o.xmas ? accessory(sp, d.acc) : '') +
      '</g></svg>';
    cache.set(key, svg);
    return svg;
  }

  /** Gorro de Santa suelto, para decorar el logo. */
  function santaHat(cls) {
    const a = ACCESSORIES.santa;
    return `<svg class="${cls || ''}" viewBox="-24 -40 58 48" aria-hidden="true" focusable="false">` +
      `${outline(a.shape, 5)}${a.shape}</svg>`;
  }

  window.Dinos = {
    santaHat,
    COLORS,
    SPECIES,
    ACCESSORIES,
    speciesIds: Object.keys(SPECIES),
    colorIds: Object.keys(COLORS),
    accIds: Object.keys(ACCESSORIES),
    hex: (id) => COLORS[id] || id,
    render,
  };
})();
