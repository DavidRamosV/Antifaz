/* ==========================================================================
   Antifaz · Lógica principal
   --------------------------------------------------------------------------
   - Todo vive en memoria: no se usa localStorage, cookies ni nada parecido.
     Al recargar, el juego empieza de cero (y se pide confirmación antes).
   - Sin dependencias ni build: se sirve tal cual en GitHub Pages.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Configuración
     ------------------------------------------------------------------------ */
  /* Temporada navideña: nieve, luces, gorros en los dinosaurios, cascabeles y
     la categoría "Navidad". Cambiar a false para quitarla toda de una vez. */
  const NAVIDAD = true;
  const CATS = (window.CATEGORIES || []).filter((c) => !c.season || (c.season === 'navidad' && NAVIDAD));
  const NAME_MAX = 16;
  const MAX_PLAYERS = 20;
  const MIN_IMPOSTOR = 3;
  const MIN_GUESS = 2;
  const IMP_TIME = { min: 30, max: 600, step: 30 };
  const GUESS_TIME = { min: 30, max: 300, step: 15 };
  /* En "Adivina mi personaje" se muestran primero las categorías de personajes. */
  const GUESS_PRIORITY = ['navidad', 'famosos-mx', 'tele', 'ficcion', 'famosos', 'heroes', 'historia', 'grupos',
    'peliculas', 'comida', 'mexico', 'mundo', 'fiestas', 'marcas', 'animales', 'profesiones'];

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const plural = (n, one, many) => (n === 1 ? one : many);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function randInt(n) {
    if (window.crypto && crypto.getRandomValues) {
      const a = new Uint32Array(1);
      crypto.getRandomValues(a);
      return a[0] % n;
    }
    return Math.floor(Math.random() * n);
  }
  const pick = (arr) => arr[randInt(arr.length)];
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function fmt(sec) {
    const s = Math.max(0, Math.ceil(sec));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function vibrate(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* sin vibración */ }
  }
  function bump(el) {
    if (!el) return;
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  }
  function shake(el) {
    if (!el) return;
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
  }

  /** Ajusta el tamaño de letra para que el texto quepa sin cortar palabras. */
  function fitText(el, opts) {
    if (!el || !el.isConnected) return;
    const o = opts || {};
    const maxH = typeof o.maxH === 'function' ? o.maxH() : (o.maxH || Infinity);
    const fits = () => el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= maxH + 1;
    let lo = o.min || 14;
    let hi = Math.max(lo, Math.floor(Math.min(o.max || 200, maxH)));
    el.style.fontSize = hi + 'px';
    if (fits()) return;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      el.style.fontSize = mid + 'px';
      if (fits()) lo = mid; else hi = mid;
    }
    el.style.fontSize = lo + 'px';
  }
  /** fitText ahora y otra vez cuando terminen de cargar las tipografías. */
  function autoFit(el, opts) {
    fitText(el, opts);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitText(el, opts));
  }

  /* ------------------------------------------------------------------------
     Iconos e ilustraciones (todo SVG propio)
     ------------------------------------------------------------------------ */
  const svg = (body) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

  const ICON = {
    back: svg('<path d="M15 5l-7 7 7 7"/>'),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    menu: svg('<path d="M4 7h16M4 12h16M4 17h11"/>'),
    soundOn: svg('<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4z"/><path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'),
    soundOff: svg('<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>'),
    pause: svg('<path d="M9 5.5v13M15 5.5v13" stroke-width="3"/>'),
    play: svg('<path d="M8 5.5l11 6.5-11 6.5z" fill="currentColor"/>'),
    refresh: svg('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4.5V10h-5.5"/>'),
    help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.7.3-1 .8-1 1.6v.4"/><circle cx="12" cy="17" r=".5" fill="currentColor"/>'),
    users: svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>'),
    expand: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    down: svg('<path d="M6 9.5l6 6 6-6"/>'),
    install: svg('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M12 7v7.5M8.8 11.5l3.2 3.2 3.2-3.2M10.5 18.5h3"/>'),
    clock: svg('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>'),
    skip: svg('<path d="M4 7h3c5 0 5 10 10 10h3M17 14l3 3-3 3M4 17h3c1.5 0 2.5-.8 3.3-2M13.7 9c.8-1.2 1.8-2 3.3-2h3M17 4l3 3-3 3"/>'),
    swap: svg('<path d="M7 7.5h12l-3.5-3.5M17 16.5H5l3.5 3.5"/>'),
    eye: svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    chat: svg('<path d="M4 5.5h16v10.5H10l-5 4v-4H4z"/><path d="M8.5 10.5h7"/>'),
    bolt: svg('<path d="M13 2.5L4.5 13.5H11l-1 8 8.5-11H12z" fill="currentColor" stroke="none"/>'),
    mask: '',
  };

  const MASK_PATH = 'M32 9c-3 0-6-3-12-5C12 2 4 4 4 11c0 11 6 21 16 21 6 0 9-6 12-6s6 6 12 6c10 0 16-10 16-21 0-7-8-9-16-7-6 2-9 5-12 5zM12 16.5a7 5 0 1 0 14 0a7 5 0 1 0-14 0zM38 16.5a7 5 0 1 0 14 0a7 5 0 1 0-14 0z';
  const mask = (cls) =>
    `<svg class="${cls || ''}" viewBox="0 0 64 40" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${MASK_PATH}"/></svg>`;
  ICON.mask = mask('ico-mask');

  const FACE_EYES = (cx, cy) =>
    `<circle cx="${cx - 6}" cy="${cy - 3}" r="2.8" fill="#1a1030"/><circle cx="${cx + 6}" cy="${cy - 3}" r="2.8" fill="#1a1030"/>` +
    `<path d="M${cx - 7} ${cy + 6}q7 6 14 0" stroke="#1a1030" stroke-width="3" fill="none" stroke-linecap="round"/>`;

  const ART = {
    impostor:
      '<svg viewBox="0 0 160 100" aria-hidden="true">' +
      `<g class="art-bob" style="--d:0s"><circle cx="30" cy="62" r="20" fill="#8b6cff"/>${FACE_EYES(30, 62)}</g>` +
      `<g class="art-bob" style="--d:.5s"><circle cx="130" cy="62" r="20" fill="#35e0b0"/>${FACE_EYES(130, 62)}</g>` +
      '<g class="art-sus"><circle cx="80" cy="54" r="26" fill="#ffc53d"/>' +
      `<path transform="translate(60 38) scale(.625)" fill="#ff3b5c" fill-rule="evenodd" d="${MASK_PATH}"/>` +
      '<path d="M71 68q9 4 18-3" stroke="#1a1030" stroke-width="3" fill="none" stroke-linecap="round"/></g>' +
      '<text class="art-q" x="80" y="20" text-anchor="middle" font-family="Unbounded, sans-serif" font-weight="900" font-size="20" fill="#fff">?</text>' +
      '</svg>',
    guess:
      '<svg viewBox="0 0 160 100" aria-hidden="true">' +
      '<g class="art-bubble" style="--d:0s"><rect x="8" y="24" width="36" height="22" rx="11" fill="#ff5c8a"/>' +
      '<text x="26" y="39.5" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="800" font-size="12" fill="#fff">No</text></g>' +
      '<g class="art-bubble" style="--d:.7s"><rect x="116" y="16" width="36" height="22" rx="11" fill="#8b6cff"/>' +
      '<text x="134" y="31.5" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="800" font-size="12" fill="#fff">Sí</text></g>' +
      '<circle cx="80" cy="70" r="28" fill="#ffc53d"/>' +
      '<circle cx="71" cy="77" r="3" fill="#1a1030"/><circle cx="89" cy="77" r="3" fill="#1a1030"/>' +
      '<path d="M72 86q8 5 16 0" stroke="#1a1030" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<g class="art-phone"><rect x="62" y="6" width="36" height="56" rx="7" fill="#1a1030" stroke="#fff" stroke-width="3"/>' +
      '<rect x="67" y="12" width="26" height="44" rx="3" fill="#35e0b0"/>' +
      '<text x="80" y="42" text-anchor="middle" font-family="Unbounded, sans-serif" font-weight="900" font-size="22" fill="#1a1030">?</text></g>' +
      '</svg>',
    clock:
      '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="50" cy="55" r="30"/><path d="M50 39v16l11 8"/><path d="M19 25l13-11M81 25L68 14"/><path d="M30 85l-6 8M70 85l6 8"/></g></svg>',
    star:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
  };

  /* ------------------------------------------------------------------------
     Estado (sólo en memoria)
     ------------------------------------------------------------------------ */
  const state = {
    players: [],
    nextId: 1,
    usedWords: new Set(),
    impostor: {
      cats: new Set(),
      count: 1,
      time: 120,
      showCat: true,
      round: null,
      rounds: 0,
      score: { group: 0, impostor: 0 },
    },
    guess: {
      cats: new Set(),
      time: 90,
      turn: 0,
      current: null,
      stats: {},
    },
  };

  const catById = (id) => CATS.find((c) => c.id === id);
  const playerById = (id) => state.players.find((p) => p.id === id);
  const maxImpostors = (n) => Math.max(1, Math.floor((n - 1) / 2));

  /* ------------------------------------------------------------------------
     Dinosaurio de cada jugador
     Rubi y Diamond siempre son el de cuello largo (rosa y azul). Los demás
     reciben uno al azar, sin repetir especie hasta agotarlas y sin repetir
     nunca la misma combinación de especie y color.
     ------------------------------------------------------------------------ */
  const RESERVED_DINOS = { rubi: 'rosa', ruby: 'rosa', diamond: 'azul' };

  function nameWords(name) {
    return String(name).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  }

  function leastUsed(ids, used) {
    const count = {};
    used.forEach((u) => { count[u] = (count[u] || 0) + 1; });
    const min = Math.min(...ids.map((id) => count[id] || 0));
    return pick(ids.filter((id) => (count[id] || 0) === min));
  }

  function assignDino(name) {
    const others = state.players.map((p) => p.dino);
    const acc = leastUsed(Dinos.accIds, others.map((d) => d.acc));
    const special = nameWords(name).find((w) => RESERVED_DINOS[w]);
    if (special) return { species: 'cuello', color: RESERVED_DINOS[special], acc };

    const reserved = new Set(Object.values(RESERVED_DINOS).map((c) => 'cuello|' + c));
    const used = new Set(others.map((d) => d.species + '|' + d.color));
    const bySpecies = {};
    const byColor = {};
    others.forEach((d) => {
      bySpecies[d.species] = (bySpecies[d.species] || 0) + 1;
      byColor[d.color] = (byColor[d.color] || 0) + 1;
    });
    let best = [];
    let bestScore = Infinity;
    Dinos.speciesIds.forEach((species) => Dinos.colorIds.forEach((color) => {
      const key = species + '|' + color;
      if (reserved.has(key) || used.has(key)) return;
      const score = (bySpecies[species] || 0) * 100 + (byColor[color] || 0);
      if (score < bestScore) { bestScore = score; best = []; }
      if (score === bestScore) best.push({ species, color });
    }));
    const d = best.length ? pick(best) : { species: pick(Dinos.speciesIds), color: pick(Dinos.colorIds) };
    return { species: d.species, color: d.color, acc };
  }

  const dinoArt = (p, opts) => (p && p.dino ? Dinos.render(p.dino, Object.assign({ xmas: NAVIDAD }, opts)) : '');

  /** Saca una palabra al azar sin repetir en la sesión (hasta agotar la lista). */
  function drawWord(catIds, avoid) {
    const pool = [];
    catIds.forEach((id) => {
      const c = catById(id);
      if (c) c.words.forEach((w) => pool.push({ word: w, cat: c }));
    });
    if (!pool.length) return null;
    const key = (p) => p.cat.id + '|' + p.word;
    let fresh = pool.filter((p) => !state.usedWords.has(key(p)) && p.word !== avoid);
    if (!fresh.length) {
      pool.forEach((p) => state.usedWords.delete(key(p)));
      fresh = pool.filter((p) => p.word !== avoid);
      if (!fresh.length) fresh = pool;
    }
    const chosen = pick(fresh);
    state.usedWords.add(key(chosen));
    return chosen;
  }

  /* ------------------------------------------------------------------------
     Protección contra recargas accidentales
     ------------------------------------------------------------------------ */
  const Guard = {
    on: false,
    handler(e) {
      e.preventDefault();
      e.returnValue = '';
      return '';
    },
    sync() {
      const want = state.players.length > 0;
      if (want && !this.on) {
        window.addEventListener('beforeunload', this.handler);
        this.on = true;
      } else if (!want && this.on) {
        this.release();
      }
    },
    release() {
      window.removeEventListener('beforeunload', this.handler);
      this.on = false;
    },
  };

  /* Captura el botón/gesto "atrás" del navegador para que no saque del juego. */
  const BackTrap = {
    armed: false,
    leaving: false,
    arm() {
      if (this.armed) return;
      this.armed = true;
      history.pushState({ antifaz: true }, '');
    },
  };

  window.addEventListener('popstate', () => {
    if (BackTrap.leaving || !BackTrap.armed) return;
    history.pushState({ antifaz: true }, '');
    handleBack();
  });

  async function askRestart() {
    if (Modal.isOpen()) return;
    const ok = await confirmDialog({
      icon: 'refresh',
      title: '¿Reiniciar el juego?',
      text: 'Si recargas la página se borrarán los jugadores, los marcadores y la ronda en curso. Antifaz no guarda nada.',
      ok: 'Sí, reiniciar',
      danger: true,
    });
    if (ok) {
      Guard.release();
      location.reload();
    }
  }

  async function askExit() {
    if (!state.players.length) return;
    const ok = await confirmDialog({
      icon: 'close',
      title: '¿Salir de Antifaz?',
      text: 'Se perderán los jugadores y la partida. Nada se guarda.',
      ok: 'Salir',
      danger: true,
    });
    if (!ok) return;
    Guard.release();
    BackTrap.leaving = true;
    history.go(-2);
    // Si no hay página anterior a la que volver, seguimos aquí: re-armamos todo.
    setTimeout(() => {
      BackTrap.leaving = false;
      Guard.sync();
      toast('Cierra la pestaña para salir');
    }, 700);
  }

  /* ------------------------------------------------------------------------
     Pantalla siempre encendida durante el juego
     ------------------------------------------------------------------------ */
  const Wake = {
    sentinel: null,
    want: false,
    async request() {
      if (!('wakeLock' in navigator) || this.sentinel || document.visibilityState !== 'visible') return;
      try {
        this.sentinel = await navigator.wakeLock.request('screen');
        this.sentinel.addEventListener('release', () => { this.sentinel = null; });
      } catch (e) { /* no disponible */ }
    },
    on() {
      this.want = true;
      this.request();
    },
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && Wake.want) Wake.request();
  });

  /* ------------------------------------------------------------------------
     Modales, hojas, avisos y efectos
     ------------------------------------------------------------------------ */
  const overlays = () => $('#overlays');

  const Modal = {
    stack: [],
    open({ html, className, dismissible = true, onClose }) {
      const wrap = document.createElement('div');
      wrap.className = 'modal ' + (className || '');
      wrap.innerHTML = `<div class="modal-backdrop" data-close></div><div class="modal-card" role="dialog" aria-modal="true">${html}</div>`;
      overlays().appendChild(wrap);
      const entry = { wrap, onClose, dismissible, closed: false };
      this.stack.push(entry);
      requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('is-open')));
      if (dismissible) wrap.querySelector('[data-close]').addEventListener('click', () => this.close(entry));
      return entry;
    },
    close(entry, result) {
      const e = entry || this.stack[this.stack.length - 1];
      if (!e || e.closed) return;
      e.closed = true;
      this.stack = this.stack.filter((x) => x !== e);
      e.wrap.classList.remove('is-open');
      e.wrap.classList.add('is-closing');
      setTimeout(() => e.wrap.remove(), 320);
      if (e.onClose) e.onClose(result);
    },
    closeTop() {
      const top = this.stack[this.stack.length - 1];
      if (top && top.dismissible) this.close(top);
    },
    isOpen() { return this.stack.length > 0; },
  };

  function confirmDialog({ title, text, ok = 'Aceptar', cancel = 'Cancelar', danger = false, icon = '' }) {
    return new Promise((resolve) => {
      const entry = Modal.open({
        className: 'modal--confirm',
        onClose: (r) => resolve(!!r),
        html:
          (icon ? `<div class="modal-icon ${danger ? 'is-danger' : ''}">${ICON[icon]}</div>` : '') +
          `<h2 class="modal-title">${title}</h2><p class="modal-text">${text}</p>` +
          `<div class="modal-actions"><button class="btn btn-ghost" data-r="0">${cancel}</button>` +
          `<button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-r="1">${ok}</button></div>`,
      });
      $$('[data-r]', entry.wrap).forEach((b) =>
        b.addEventListener('click', () => {
          Sound.tap();
          Modal.close(entry, b.dataset.r === '1');
        }));
      // En acciones destructivas el foco va a "Cancelar": un Enter accidental no borra nada.
      setTimeout(() => { const b = $(danger ? '[data-r="0"]' : '[data-r="1"]', entry.wrap); if (b) b.focus({ preventScroll: true }); }, 60);
    });
  }

  let toastTimer = 0;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 2300);
  }

  /** Pantalla completa animada (¡tiempo!, ¡adivinado!, suspenso...). */
  const Flash = { active: 0 };
  function flash({ className, html, duration = 2400, tapToClose = true, minShow = 900 }) {
    return new Promise((resolve) => {
      Flash.active++;
      const el = document.createElement('div');
      el.className = 'flash ' + className;
      el.setAttribute('role', 'alert');
      el.innerHTML = html;
      overlays().appendChild(el);
      const title = $('.flash-title', el);
      if (title) fitText(title, { max: 76, min: 26 });
      const t0 = performance.now();
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        Flash.active--;
        el.classList.add('is-out');
        setTimeout(() => el.remove(), 380);
        resolve();
      };
      if (tapToClose) el.addEventListener('click', () => { if (performance.now() - t0 > minShow) finish(); });
      setTimeout(finish, duration);
    });
  }

  const TIMEUP_HTML =
    '<div class="flash-burst"><i></i><i></i><i></i></div>' +
    `<div class="flash-icon flash-clock">${ART.clock}</div>` +
    '<h1 class="flash-title">¡Se acabó<br>el tiempo!</h1>' +
    '<p class="flash-sub">Toca para continuar</p>';

  function timeUpFX() {
    Sound.timeUp();
    vibrate([400, 120, 400, 120, 700]);
    shake($('#app'));
  }

  function confetti(count) {
    if (reduceMotion.matches) return;
    const layer = document.createElement('div');
    layer.className = 'confetti';
    const colors = NAVIDAD
      ? ['#ff3b5c', '#22b35a', '#ffd84d', '#ffffff', '#e8343f', '#7ee08a', '#ffffff']
      : ['#ffc53d', '#ff5c8a', '#35e0b0', '#8b6cff', '#4cc9ff', '#ffffff', '#ff8a3d'];
    const n = count || 110;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      const w = 6 + Math.random() * 8;
      p.style.width = w + 'px';
      p.style.height = w * (0.4 + Math.random() * 0.9) + 'px';
      p.style.background = colors[i % colors.length];
      if (Math.random() < 0.3) p.style.borderRadius = '50%';
      layer.appendChild(p);
      const angle = (Math.random() * 140 + 20) * (Math.PI / 180);
      const power = 35 + Math.random() * 45;
      const dx = Math.cos(angle) * power * (Math.random() < 0.5 ? -1 : 1);
      const up = -Math.sin(angle) * power;
      const rot = (Math.random() - 0.5) * 1440;
      p.animate([
        { transform: 'translate3d(0,0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate3d(${dx}vw, ${up}vh, 0) rotate(${rot / 2}deg)`, opacity: 1, offset: 0.35 },
        { transform: `translate3d(${dx * 1.25}vw, 70vh, 0) rotate(${rot}deg)`, opacity: 0.9 },
      ], {
        duration: 2200 + Math.random() * 1400,
        delay: Math.random() * 180,
        easing: 'cubic-bezier(.2,.7,.4,1)',
        fill: 'both',
      });
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 4200);
  }

  /* ------------------------------------------------------------------------
     Cronómetro preciso (basado en reloj, no se desfasa)
     ------------------------------------------------------------------------ */
  class Countdown {
    constructor(seconds, hooks) {
      this.total = seconds;
      this.remaining = seconds;
      this.hooks = hooks || {};
      this.running = false;
      this.done = false;
      this.endAt = 0;
      this.raf = 0;
      this.iv = 0;
      this.lastSec = Math.ceil(seconds);
      this.step = this.step.bind(this);
      this.frame = this.frame.bind(this);
    }
    start() {
      if (this.running || this.done) return;
      this.running = true;
      this.endAt = performance.now() + this.remaining * 1000;
      this.iv = setInterval(this.step, 200); // sigue contando aunque no haya animación
      this.raf = requestAnimationFrame(this.frame);
      this.render();
    }
    frame() {
      if (!this.running) return;
      this.step();
      if (this.running) this.raf = requestAnimationFrame(this.frame);
    }
    render() {
      if (this.hooks.render) this.hooks.render(this.remaining, this.total);
    }
    step() {
      if (!this.running) return;
      this.remaining = Math.max(0, (this.endAt - performance.now()) / 1000);
      this.render();
      const sec = Math.ceil(this.remaining);
      if (sec !== this.lastSec) {
        this.lastSec = sec;
        if (this.hooks.second) this.hooks.second(sec);
      }
      if (this.remaining <= 0) this.finish();
    }
    pause() {
      if (!this.running) return;
      this.step();
      this.running = false;
      cancelAnimationFrame(this.raf);
      clearInterval(this.iv);
    }
    add(sec) {
      this.remaining += sec;
      this.total = Math.max(this.total, this.remaining);
      if (this.running) this.endAt += sec * 1000;
      this.lastSec = Math.ceil(this.remaining);
      this.render();
    }
    finish() {
      if (this.done) return;
      this.destroy();
      if (this.hooks.end) this.hooks.end();
    }
    destroy() {
      this.running = false;
      this.done = true;
      cancelAnimationFrame(this.raf);
      clearInterval(this.iv);
    }
  }

  /* ------------------------------------------------------------------------
     Navegación entre pantallas
     ------------------------------------------------------------------------ */
  const SCREENS = {};
  let current = null;

  function go(name, params, dir) {
    const def = SCREENS[name];
    const prev = current;
    if (prev && prev.cleanup) {
      try { prev.cleanup(); } catch (e) { console.error(e); }
    }
    const el = document.createElement('section');
    el.className = 'screen screen-' + name;
    el.innerHTML = def.render(params || {});
    $('#view').appendChild(el);

    const anim = reduceMotion.matches ? 'fade' : (dir || 'fwd');
    el.classList.add('in-' + anim);
    el.addEventListener('animationend', function done(e) {
      if (e.target !== el) return;
      el.classList.remove('in-' + anim);
      el.removeEventListener('animationend', done);
    });
    if (prev) {
      prev.el.classList.add('out-' + anim);
      prev.el.setAttribute('aria-hidden', 'true');
      prev.el.inert = true;
      setTimeout(() => prev.el.remove(), 420);
      if (dir !== 'fade' && dir !== 'flip') Sound.swish();
    }

    current = { name, def, el, params: params || {}, cleanup: null, onBack: null };
    document.body.dataset.screen = name;
    document.body.dataset.chrome = def.chrome || 'full';
    updateTopbar();
    if (def.mount) def.mount(el, current.params, current);
    const h = $('h1', el);
    if (h) {
      h.setAttribute('tabindex', '-1');
      h.focus({ preventScroll: true });
    }
  }

  /** Delegación de clics: data-action="nombre" → handlers[nombre](elemento, evento) */
  function actions(el, handlers) {
    el.addEventListener('click', (e) => {
      const t = e.target.closest('[data-action]');
      if (!t || !el.contains(t) || t.disabled) return;
      const fn = handlers[t.dataset.action];
      if (fn) fn(t, e);
    });
  }

  function handleBack() {
    if (Modal.isOpen()) { Modal.closeTop(); return; }
    if (Flash.active || !current) return;
    if (current.onBack) { current.onBack(); return; }
    const def = current.def;
    if (def.inRound) { abandonRound(def.inRound); return; }
    if (def.back) { Sound.tap(); go(def.back, {}, 'back'); return; }
    askExit();
  }

  async function abandonRound(to) {
    const ok = await confirmDialog({
      icon: 'close',
      title: '¿Abandonar la ronda?',
      text: 'Se perderá la ronda actual y habrá que empezar otra.',
      ok: 'Abandonar',
      danger: true,
    });
    if (ok) {
      state.impostor.round = null;
      go(to, {}, 'back');
    }
  }

  /* ------------------------------------------------------------------------
     Barra superior y menú
     ------------------------------------------------------------------------ */
  function buildTopbar() {
    $('#topbar').innerHTML =
      `<button class="icon-btn" id="tb-back" aria-label="Atrás">${ICON.back}</button>` +
      `<div class="brand"><span class="brand-ico">${mask('brand-mask')}${NAVIDAD ? Dinos.santaHat('brand-hat') : ''}</span><span>Antifaz</span></div>` +
      '<div class="tb-actions">' +
      `<button class="icon-btn" id="tb-sound" aria-label="Silenciar sonidos">${ICON.soundOn}</button>` +
      `<button class="icon-btn" id="tb-menu" aria-label="Menú">${ICON.menu}</button>` +
      '</div>';
    $('#tb-back').addEventListener('click', handleBack);
    $('#tb-sound').addEventListener('click', () => {
      Sound.setMuted(!Sound.isMuted());
      const m = Sound.isMuted();
      $('#tb-sound').innerHTML = m ? ICON.soundOff : ICON.soundOn;
      $('#tb-sound').setAttribute('aria-label', m ? 'Activar sonidos' : 'Silenciar sonidos');
      $('#tb-sound').classList.toggle('is-off', m);
      if (!m) Sound.toggleOn();
      toast(m ? 'Sonido desactivado' : 'Sonido activado');
    });
    $('#tb-menu').addEventListener('click', () => { Sound.tap(); openMenu(); });
  }

  function updateTopbar() {
    const def = current.def;
    const btn = $('#tb-back');
    const hasBack = !!(def.back || def.inRound);
    btn.classList.toggle('is-hidden', !hasBack);
    btn.innerHTML = def.inRound ? ICON.close : ICON.back;
    btn.setAttribute('aria-label', def.inRound ? 'Abandonar ronda' : 'Atrás');
  }

  function openMenu() {
    const fsOk = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
    const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    const entry = Modal.open({
      className: 'modal--sheet',
      html:
        '<div class="sheet-handle"></div>' +
        `<button class="sheet-item" data-m="help">${ICON.help}<span>¿Cómo se juega?</span></button>` +
        (state.players.length ? `<button class="sheet-item" data-m="players">${ICON.users}<span>Editar jugadores</span></button>` : '') +
        (Install.installed() ? '' : `<button class="sheet-item" data-m="install">${ICON.install}<span>Instalar como app</span></button>`) +
        (fsOk ? `<button class="sheet-item" data-m="fs">${ICON.expand}<span>${isFs ? 'Salir de pantalla completa' : 'Pantalla completa'}</span></button>` : '') +
        `<button class="sheet-item danger" data-m="restart">${ICON.refresh}<span>Reiniciar todo</span></button>` +
        '<p class="sheet-note">Antifaz no guarda nada: si recargas o cierras la página, todo vuelve a empezar.</p>' +
        `<p class="sheet-credits">Antifaz · Creado por <b>David Ramos</b>${NAVIDAD ? ' · ¡Felices fiestas!' : ''}</p>`,
    });
    entry.wrap.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-m]');
      if (!b) return;
      Sound.tap();
      Modal.close(entry);
      const m = b.dataset.m;
      if (m === 'help') openHelp();
      else if (m === 'install') Install.run();
      else if (m === 'fs') toggleFullscreen();
      else if (m === 'restart') askRestart();
      else if (m === 'players') {
        if (current.def.inRound) {
          const ok = await confirmDialog({
            icon: 'users', title: '¿Editar jugadores?', text: 'Se cancelará la ronda en curso.', ok: 'Editar', danger: true,
          });
          if (!ok) return;
          state.impostor.round = null;
        }
        go('players', {}, 'back');
      }
    });
  }

  function toggleFullscreen() {
    const d = document;
    const root = d.documentElement;
    try {
      if (!(d.fullscreenElement || d.webkitFullscreenElement)) {
        const fn = root.requestFullscreen || root.webkitRequestFullscreen;
        const r = fn && fn.call(root);
        if (r && r.catch) r.catch(() => toast('Tu navegador no permitió la pantalla completa'));
      } else {
        const fn = d.exitFullscreen || d.webkitExitFullscreen;
        if (fn) fn.call(d);
      }
    } catch (e) { toast('Pantalla completa no disponible'); }
  }

  function openHelp() {
    const entry = Modal.open({
      className: 'modal--help',
      html:
        '<h2 class="modal-title">¿Cómo se juega?</h2>' +
        `<section class="help-sec help-imp"><h3>${ICON.mask} El Impostor</h3><ol>` +
        '<li>Elijan categoría, cuántos impostores habrá y cuánto dura la ronda.</li>' +
        '<li>Pásense el celular: cada quien <b>desliza la tarjeta hacia arriba</b> para ver la palabra secreta… o descubrir que es el impostor.</li>' +
        '<li>Por turnos, cada jugador dice <b>una palabra</b> relacionada. Ni muy obvia (el impostor la adivinaría) ni muy rara (parecerás sospechoso).</li>' +
        '<li>Cuando acabe el tiempo, voten quién creen que es el impostor y revélenlo.</li>' +
        '</ol><p class="help-note">Gana el grupo si atrapa a todos los impostores. Si no, ganan ellos.</p></section>' +
        `<section class="help-sec help-guess"><h3>${ICON.help} Adivina mi personaje</h3><ol>` +
        '<li>Elijan las categorías y el tiempo de cada turno.</li>' +
        '<li>El jugador en turno se pone el celular en la frente, con la pantalla hacia los demás, y presiona <b>VER</b>.</li>' +
        '<li>Hace preguntas de <b>sí o no</b> (“¿Soy una persona real?”, “¿Salgo en películas?”) hasta descubrir quién es.</li>' +
        '<li>Si lo adivina, los demás tocan <b>¡Adivinó!</b>. Si nadie conoce al personaje, toquen <b>Otro</b>.</li>' +
        '</ol></section>' +
        '<button class="btn btn-primary btn-block" data-close-help>¡Entendido!</button>',
    });
    $('[data-close-help]', entry.wrap).addEventListener('click', () => { Sound.tap(); Modal.close(entry); });
  }

  /* ------------------------------------------------------------------------
     Instalar como app (PWA)
     ------------------------------------------------------------------------ */
  const Install = {
    deferred: null,
    installed() {
      return window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        navigator.standalone === true;
    },
    isIOS() {
      return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    },
    // El botón visible sólo aparece cuando el navegador ofrece instalar o en iPhone/iPad.
    canOffer() { return !this.installed() && (!!this.deferred || this.isIOS()); },
    sync() {
      const b = $('#pl-install');
      if (b) b.hidden = !this.canOffer();
    },
    listen() {
      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        this.deferred = e;
        this.sync();
      });
      window.addEventListener('appinstalled', () => {
        this.deferred = null;
        this.sync();
        Sound.success();
        toast('¡Listo! Antifaz ya está en tu pantalla de inicio');
      });
    },
    async run() {
      if (this.deferred) {
        const e = this.deferred;
        this.deferred = null;
        try {
          await e.prompt();
          await e.userChoice;
        } catch (err) { this.help(); }
        this.sync();
        return;
      }
      this.help();
    },
    help() {
      const ios = this.isIOS();
      const entry = Modal.open({
        className: 'modal--help',
        html:
          `<h2 class="modal-title">Instalar Antifaz</h2>` +
          '<p class="modal-text">Queda como una app más en tu celular: se abre sin el navegador y funciona aunque no haya internet.</p>' +
          '<ol class="install-steps">' +
          (ios
            ? '<li>Abre esta página en <b>Safari</b>.</li>' +
              '<li>Toca el botón <b>Compartir</b> (el cuadrito con la flecha hacia arriba).</li>' +
              '<li>Elige <b>Agregar a inicio</b> y luego <b>Agregar</b>.</li>'
            : '<li>Abre el menú del navegador (los <b>tres puntos</b> ⋮).</li>' +
              '<li>Toca <b>Instalar app</b> o <b>Agregar a pantalla principal</b>.</li>' +
              '<li>Confirma y busca el ícono de Antifaz en tu pantalla de inicio.</li>') +
          '</ol>' +
          '<button class="btn btn-primary btn-block" data-close-install>Entendido</button>',
      });
      $('[data-close-install]', entry.wrap).addEventListener('click', () => { Sound.tap(); Modal.close(entry); });
    },
  };

  /* ------------------------------------------------------------------------
     Teclado en pantalla: mantener visible lo que se escribe
     ------------------------------------------------------------------------ */
  // Centra `target` en el área realmente visible de su pantalla: debajo de la barra
  // superior, encima del pie fijo y encima del teclado (visualViewport).
  function keepInView(target, smooth = true) {
    const scroller = target.closest('.screen');
    if (!scroller) return;
    const vv = window.visualViewport;
    const vTop = vv ? vv.offsetTop : 0;
    const vBottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
    const box = scroller.getBoundingClientRect();
    const footer = $('.screen-footer', scroller);
    const top = Math.max(vTop, box.top);
    const bottom = Math.min(vBottom, footer ? footer.getBoundingClientRect().top : box.bottom);
    if (bottom - top < 40) return;
    const r = target.getBoundingClientRect();
    const delta = (r.top + r.height / 2) - (top + (bottom - top) / 2);
    if (Math.abs(delta) < 6) return;
    scroller.scrollBy({ top: delta, behavior: smooth && !reduceMotion.matches ? 'smooth' : 'auto' });
  }

  // Mientras `input` tenga el foco, vuelve a centrar `target` cada vez que el teclado
  // aparece o cambia de tamaño. Devuelve la función que quita los listeners.
  function followKeyboard(input, target) {
    const vv = window.visualViewport;
    let timer = 0;
    let blurTimer = 0;
    const later = (ms) => {
      clearTimeout(timer);
      timer = setTimeout(() => { if (document.activeElement === input) keepInView(target); }, ms);
    };
    const onFocus = () => {
      clearTimeout(blurTimer);
      document.body.classList.add('is-typing');
      later(320);
    };
    // Se espera un momento antes de mostrar los créditos otra vez: si el foco se fue
    // por tocar "Continuar", el botón no debe moverse a mitad del toque.
    const onBlur = () => {
      clearTimeout(timer);
      clearTimeout(blurTimer);
      blurTimer = setTimeout(() => {
        if (document.activeElement !== input) document.body.classList.remove('is-typing');
      }, 400);
    };
    const onResize = () => later(90);
    input.addEventListener('focus', onFocus);
    input.addEventListener('blur', onBlur);
    if (vv) vv.addEventListener('resize', onResize);
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(timer);
      clearTimeout(blurTimer);
      document.body.classList.remove('is-typing');
      input.removeEventListener('focus', onFocus);
      input.removeEventListener('blur', onBlur);
      if (vv) vv.removeEventListener('resize', onResize);
      window.removeEventListener('resize', onResize);
    };
  }

  // Indicador flotante "hay más abajo": aparece mientras `target` no se ve y,
  // al tocarlo, desplaza la pantalla hasta él. Devuelve la función de limpieza.
  function moreBelow(el, target, label) {
    const footer = $('.screen-footer', el);
    if (!footer || !target || !('IntersectionObserver' in window)) return () => {};
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'more-below';
    pill.innerHTML = `<span>${esc(label)}</span>${ICON.down}`;
    footer.prepend(pill);
    let seen = false;
    const io = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      if (visible) seen = true;
      pill.classList.toggle('is-shown', !visible && !seen);
      pill.classList.toggle('is-mini', !visible && seen);
    }, { root: el, rootMargin: `0px 0px -${footer.offsetHeight + 10}px 0px`, threshold: 0.35 });
    io.observe(target);
    pill.addEventListener('click', () => {
      Sound.tap();
      target.scrollIntoView({ block: 'center', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      target.classList.remove('is-pointed');
      void target.offsetWidth;
      target.classList.add('is-pointed');
    });
    return () => io.disconnect();
  }

  /* ------------------------------------------------------------------------
     Piezas de interfaz reutilizables
     ------------------------------------------------------------------------ */
  function catGrid(selected, order) {
    const list = order ? sortCats(order) : CATS;
    return '<div class="cat-grid">' + list.map((c) => {
      const on = selected.has(c.id);
      return `<button class="cat${on ? ' is-on' : ''}" data-action="cat" data-id="${c.id}" aria-pressed="${on}">` +
        `<span class="cat-ico">${c.icon}</span><span class="cat-name">${esc(c.name)}</span>` +
        `<span class="cat-check">${ICON.check}</span></button>`;
    }).join('') + '</div>';
  }

  function sortCats(priority) {
    const rank = (c) => { const i = priority.indexOf(c.id); return i === -1 ? 999 : i; };
    return CATS.slice().sort((a, b) => rank(a) - rank(b));
  }

  function catHandlers(el, set, refresh) {
    return {
      cat: (t) => {
        const id = t.dataset.id;
        if (set.has(id)) { set.delete(id); Sound.toggleOff(); } else { set.add(id); Sound.toggleOn(); }
        const on = set.has(id);
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-pressed', String(on));
        refresh();
      },
      all: () => {
        const all = set.size === CATS.length;
        set.clear();
        if (!all) CATS.forEach((c) => set.add(c.id));
        $$('.cat', el).forEach((b) => {
          b.classList.toggle('is-on', !all);
          b.setAttribute('aria-pressed', String(!all));
        });
        all ? Sound.toggleOff() : Sound.toggleOn();
        refresh();
      },
    };
  }

  function stepper(key, label, sub, value) {
    return '<div class="setting">' +
      `<div class="setting-text"><h3>${label}</h3><p id="${key}-sub">${sub}</p></div>` +
      '<div class="stepper">' +
      `<button class="step-btn" data-action="${key}-dec" aria-label="Menos">−</button>` +
      `<output class="step-val" id="${key}-val">${value}</output>` +
      `<button class="step-btn" data-action="${key}-inc" aria-label="Más">+</button>` +
      '</div></div>';
  }

  // Los avatares chicos muestran el retrato; el grande, el dinosaurio completo.
  const avatar = (p, cls) =>
    `<span class="avatar ${cls || ''}" style="--c:${p.color}" title="${esc(p.name)}">` +
    `${dinoArt(p, { portrait: cls !== 'avatar-lg' })}</span>`;

  /* ------------------------------------------------------------------------
     PANTALLA: Jugadores
     ------------------------------------------------------------------------ */
  SCREENS.players = {
    render() {
      return '<div class="screen-body">' +
        '<header class="hero">' +
        `<div class="hero-logo">${mask('hero-mask')}${NAVIDAD ? Dinos.santaHat('xmas-hat') : ''}</div>` +
        '<h1 class="logo-word">Antifaz</h1>' +
        '<p class="hero-tag">Juegos de fiesta en un solo celular</p>' +
        (NAVIDAD ? `<p class="xmas-badge">${SNOWFLAKE}<span>Edición navideña</span>${SNOWFLAKE}</p>` : '') +
        `<button class="install-btn" type="button" data-action="install" id="pl-install" hidden>${ICON.install}<span>Instalar como app</span></button>` +
        '</header>' +
        '<section class="panel">' +
        '<h2 class="panel-title">¿Quiénes juegan?</h2>' +
        '<p class="panel-sub">Escríbanlos en el orden en que están sentados.</p>' +
        '<form class="add-player" id="pl-form" autocomplete="off" novalidate>' +
        `<input class="input" id="pl-input" type="text" maxlength="${NAME_MAX}" placeholder="Nombre del jugador" aria-label="Nombre del jugador" enterkeyhint="done" autocapitalize="words" autocomplete="off" spellcheck="false">` +
        `<button class="btn-add" type="submit" aria-label="Agregar jugador">${ICON.plus}</button>` +
        '</form>' +
        '<ul class="player-list" id="pl-list" aria-live="polite"></ul>' +
        '<p class="hint-line" id="pl-hint"></p>' +
        '</section>' +
        '</div>' +
        '<footer class="screen-footer">' +
        '<button class="btn btn-primary btn-block" data-action="continue" id="pl-continue">Continuar</button>' +
        `<p class="credits">${mask('credits-mask')}<span>Creado por <b>David Ramos</b></span></p>` +
        '</footer>';
    },
    mount(el, params, ctx) {
      const form = $('#pl-form', el);
      const input = $('#pl-input', el);
      const list = $('#pl-list', el);
      const hint = $('#pl-hint', el);
      const btn = $('#pl-continue', el);

      function renderList(newId) {
        const n = state.players.length;
        list.innerHTML = n
          ? state.players.map((p) =>
            `<li class="player-chip${p.id === newId ? ' is-new' : ''}" style="--c:${p.color}">` +
            avatar(p) +
            `<span class="player-name">${esc(p.name)}</span>` +
            `<button class="chip-x" type="button" data-action="remove" data-id="${p.id}" aria-label="Quitar a ${esc(p.name)}">${ICON.close}</button>` +
            '</li>').join('')
          : '<li class="player-empty">Aún no hay jugadores · mínimo 2</li>';
        btn.disabled = n < MIN_GUESS;
        btn.innerHTML = n < MIN_GUESS
          ? `Faltan ${MIN_GUESS - n} ${plural(MIN_GUESS - n, 'jugador', 'jugadores')}`
          : `Continuar con ${n} jugadores ${ICON.arrow}`;
        hint.textContent = !n ? ''
          : n < MIN_IMPOSTOR ? `Con ${MIN_IMPOSTOR} o más se desbloquea El Impostor.`
            : n >= MAX_PLAYERS ? `Llegaron al máximo de ${MAX_PLAYERS} jugadores.`
              : '¡Listos! Pueden agregar a más si quieren.';
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = input.value.trim().replace(/\s+/g, ' ').slice(0, NAME_MAX);
        if (!name) {
          shake(input); Sound.error();
          input.focus();
          return;
        }
        if (state.players.some((p) => p.name.toLocaleLowerCase('es') === name.toLocaleLowerCase('es'))) {
          shake(input); Sound.error();
          toast('Ya hay alguien con ese nombre');
          return;
        }
        if (state.players.length >= MAX_PLAYERS) {
          shake(input); Sound.error();
          toast(`Máximo ${MAX_PLAYERS} jugadores`);
          return;
        }
        const dino = assignDino(name);
        const p = { id: state.nextId++, name, dino, color: Dinos.hex(dino.color) };
        state.players.push(p);
        input.value = '';
        if (NAVIDAD) Sound.jingle(); else Sound.add();
        vibrate(10);
        renderList(p.id);
        Guard.sync();
        input.focus();
        keepInView(form);
      });

      // Con el teclado abierto, el campo se queda centrado en la parte visible.
      const stopFollow = followKeyboard(input, form);
      ctx.cleanup = stopFollow;

      Install.sync();

      actions(el, {
        install: () => { Sound.tap(); Install.run(); },
        remove: (t) => {
          const id = Number(t.dataset.id);
          const li = t.closest('.player-chip');
          li.classList.add('is-removing');
          Sound.remove();
          setTimeout(() => {
            state.players = state.players.filter((p) => p.id !== id);
            delete state.guess.stats[id];
            renderList();
            Guard.sync();
          }, 200);
        },
        continue: () => {
          if (state.players.length < MIN_GUESS) return;
          Sound.tap();
          Wake.on();
          go('modes');
        },
      });

      renderList();
    },
  };

  /* ------------------------------------------------------------------------
     PANTALLA: Elegir juego
     ------------------------------------------------------------------------ */
  SCREENS.modes = {
    back: 'players',
    render() {
      const n = state.players.length;
      const impLocked = n < MIN_IMPOSTOR;
      return '<div class="screen-body">' +
        '<div class="screen-head">' +
        `<p class="kicker">${n} jugadores</p>` +
        '<h1 class="title">Elige un juego</h1>' +
        '</div>' +
        '<div class="avatar-stack">' +
        state.players.slice(0, 10).map((p) => avatar(p)).join('') +
        (n > 10 ? `<span class="avatar avatar-more">+${n - 10}</span>` : '') +
        `<button class="link" data-action="edit">${ICON.users} Editar</button>` +
        '</div>' +
        `<button class="mode-card mode-impostor" data-action="impostor"${impLocked ? ' aria-disabled="true"' : ''}>` +
        `<div class="mode-art">${ART.impostor}</div>` +
        '<div class="mode-info">' +
        `<span class="mode-tag">Deducción · ${MIN_IMPOSTOR}+ jugadores</span>` +
        '<h2 class="mode-name">El Impostor</h2>' +
        '<p class="mode-desc">Todos reciben la misma palabra secreta… menos el impostor. Den pistas sin delatarse y descubran quién está fingiendo.</p>' +
        (impLocked ? `<p class="mode-lock">Necesitan al menos ${MIN_IMPOSTOR} jugadores</p>` : '') +
        '</div>' +
        `<span class="mode-go">${ICON.arrow}</span>` +
        '</button>' +
        '<button class="mode-card mode-guess" data-action="guess">' +
        `<div class="mode-art">${ART.guess}</div>` +
        '<div class="mode-info">' +
        `<span class="mode-tag">Preguntas · ${MIN_GUESS}+ jugadores</span>` +
        '<h2 class="mode-name">Adivina mi personaje</h2>' +
        '<p class="mode-desc">Ponte el celular en la frente y haz preguntas de sí o no para descubrir quién, qué o dónde eres.</p>' +
        '</div>' +
        `<span class="mode-go">${ICON.arrow}</span>` +
        '</button>' +
        `<button class="link link-center" data-action="help">${ICON.help} ¿Cómo se juega?</button>` +
        '</div>';
    },
    mount(el) {
      actions(el, {
        edit: () => { Sound.tap(); go('players', {}, 'back'); },
        help: () => { Sound.tap(); openHelp(); },
        impostor: (t) => {
          if (state.players.length < MIN_IMPOSTOR) {
            Sound.error(); shake(t);
            toast(`El Impostor necesita al menos ${MIN_IMPOSTOR} jugadores`);
            return;
          }
          Sound.tap();
          go('impostorSetup');
        },
        guess: () => { Sound.tap(); go('guessSetup'); },
      });
    },
  };

  /* ------------------------------------------------------------------------
     EL IMPOSTOR · Ajustes
     ------------------------------------------------------------------------ */
  SCREENS.impostorSetup = {
    back: 'modes',
    render() {
      const S = state.impostor;
      const n = state.players.length;
      S.count = clamp(S.count, 1, maxImpostors(n));
      return '<div class="screen-body">' +
        '<div class="screen-head">' +
        '<p class="kicker">El Impostor</p>' +
        '<h1 class="title">Prepara la ronda</h1>' +
        '</div>' +
        (S.rounds ? scoreBoard() : '') +
        '<section class="panel">' +
        '<div class="panel-row"><h2 class="panel-title">Categorías</h2><button class="link" data-action="all">Todas</button></div>' +
        '<p class="panel-sub">Elige una o mezcla varias.</p>' +
        catGrid(S.cats) +
        '</section>' +
        '<section class="panel" id="imp-settings">' +
        stepper('imp', 'Impostores', `Hasta ${maxImpostors(n)} con ${n} jugadores`, S.count) +
        stepper('time', 'Tiempo de la ronda', 'Para decir palabras relacionadas', fmt(S.time)) +
        '<label class="setting setting-toggle">' +
        '<div class="setting-text"><h3>Pista para el impostor</h3><p>Al impostor se le muestra la categoría de la palabra secreta</p></div>' +
        `<input type="checkbox" class="switch" id="showcat"${S.showCat ? ' checked' : ''}>` +
        '</label>' +
        '</section>' +
        '</div>' +
        '<footer class="screen-footer">' +
        '<button class="btn btn-primary btn-block" data-action="start" id="imp-start">Repartir roles</button>' +
        '</footer>';
    },
    mount(el, params, ctx) {
      const S = state.impostor;
      const n = state.players.length;
      const max = maxImpostors(n);
      const startBtn = $('#imp-start', el);
      ctx.cleanup = moreBelow(el, $('#imp-settings', el), 'Tiempo, impostores y pistas');

      function refresh() {
        const ok = S.cats.size > 0;
        startBtn.disabled = !ok;
        startBtn.innerHTML = ok ? `Repartir roles ${ICON.arrow}` : 'Elige al menos una categoría';
        $('[data-action="all"]', el).textContent = S.cats.size === CATS.length ? 'Ninguna' : 'Todas';
        $('#imp-val', el).textContent = S.count;
        $('[data-action="imp-dec"]', el).disabled = S.count <= 1;
        $('[data-action="imp-inc"]', el).disabled = S.count >= max;
        $('#time-val', el).textContent = fmt(S.time);
        $('[data-action="time-dec"]', el).disabled = S.time <= IMP_TIME.min;
        $('[data-action="time-inc"]', el).disabled = S.time >= IMP_TIME.max;
      }
      const change = (fn, id) => () => { fn(); Sound.tap(); bump($(id, el)); refresh(); };

      actions(el, Object.assign(catHandlers(el, S.cats, refresh), {
        'imp-dec': change(() => { S.count = clamp(S.count - 1, 1, max); }, '#imp-val'),
        'imp-inc': change(() => { S.count = clamp(S.count + 1, 1, max); }, '#imp-val'),
        'time-dec': change(() => { S.time = clamp(S.time - IMP_TIME.step, IMP_TIME.min, IMP_TIME.max); }, '#time-val'),
        'time-inc': change(() => { S.time = clamp(S.time + IMP_TIME.step, IMP_TIME.min, IMP_TIME.max); }, '#time-val'),
        start: () => {
          if (!S.cats.size) return;
          Sound.start();
          newImpostorRound();
          go('reveal');
        },
      }));
      $('#showcat', el).addEventListener('change', (e) => {
        S.showCat = e.target.checked;
        S.showCat ? Sound.toggleOn() : Sound.toggleOff();
      });
      refresh();
    },
  };

  function scoreBoard() {
    const sc = state.impostor.score;
    return '<div class="score-board">' +
      `<div class="score"><b>${sc.group}</b><span>Grupo</span></div>` +
      '<div class="score-vs">vs</div>' +
      `<div class="score is-imp"><b>${sc.impostor}</b><span>Impostores</span></div>` +
      '</div>';
  }

  function newImpostorRound() {
    const S = state.impostor;
    const players = state.players;
    const count = clamp(S.count, 1, maxImpostors(players.length));
    const drawn = drawWord(Array.from(S.cats));
    const impostorIds = new Set(shuffle(players.map((p) => p.id)).slice(0, count));
    // Quien empieza es al azar, pero se "re-sortea" una vez si cae en un impostor:
    // así es menos probable que el impostor abra la ronda sin pistas,
    // sin que empezar sea prueba de inocencia.
    let starter = pick(players);
    if (impostorIds.has(starter.id)) starter = pick(players);
    S.round = {
      word: drawn.word,
      cat: drawn.cat,
      impostorIds,
      count,
      order: players.map((p) => p.id),
      index: 0,
      starterId: starter.id,
      accused: [],
      multiCat: S.cats.size > 1,
      showCat: S.showCat,
      outcome: null,
    };
  }

  /* ------------------------------------------------------------------------
     EL IMPOSTOR · Ver rol (deslizar hacia arriba)
     ------------------------------------------------------------------------ */
  SCREENS.reveal = {
    inRound: 'impostorSetup',
    render() {
      const R = state.impostor.round;
      const p = playerById(R.order[R.index]);
      const isImp = R.impostorIds.has(p.id);
      const nextP = R.index < R.order.length - 1 ? playerById(R.order[R.index + 1]) : null;
      const dots = R.order.map((id, i) =>
        `<i class="${i < R.index ? 'done' : i === R.index ? 'now' : ''}"></i>`).join('');
      const catChip = `<span class="secret-cat">${R.cat.icon} ${esc(R.cat.name)}</span>`;

      const secret = isImp
        ? '<div class="secret secret-impostor"><div class="secret-inner">' +
          `<div class="secret-mask">${mask()}</div>` +
          '<p class="secret-kicker">Tu rol</p>' +
          '<strong class="secret-role">¡Eres el impostor!</strong>' +
          (R.showCat ? `<p class="secret-hint">Pista: ${catChip}</p>` : '<p class="secret-hint secret-nohint">Sin pistas esta ronda</p>') +
          '<p class="secret-tip">' +
          (R.count > 1 ? `Hay ${R.count} impostores y no sabes quiénes son los demás. ` : 'Nadie más lo sabe. ') +
          'Escucha y finge que conoces la palabra.</p>' +
          '</div></div>'
        : '<div class="secret secret-word"><div class="secret-inner">' +
          '<p class="secret-kicker">La palabra secreta es</p>' +
          `<strong class="secret-wordtext" id="rv-word">${esc(R.word)}</strong>` +
          catChip +
          '<p class="secret-tip">Da pistas sin decirla. ¡Ojo con el impostor!</p>' +
          '</div></div>';

      return '<div class="screen-body reveal-body">' +
        '<div class="reveal-head">' +
        `<div class="progress-dots" aria-label="Jugador ${R.index + 1} de ${R.order.length}">${dots}</div>` +
        '<p class="kicker">Pásale el celular a</p>' +
        `<h1 class="reveal-name" style="--c:${p.color}">${esc(p.name)}</h1>` +
        '</div>' +
        '<div class="reveal-stage" id="rv-stage">' +
        secret +
        `<div class="cover is-idle" id="rv-cover" tabindex="0" role="button" aria-label="Desliza hacia arriba para ver tu rol" style="--c:${p.color}">` +
        '<div class="cover-pattern"></div>' +
        '<div class="cover-content">' +
        `<span class="cover-avatar">${dinoArt(p)}</span>` +
        `<span class="cover-title">Sólo para ${esc(p.name)}</span>` +
        '</div>' +
        '<div class="cover-hint"><span class="chevrons"><i></i><i></i><i></i></span>Desliza hacia arriba</div>' +
        '<span class="cover-grip"></span>' +
        '</div>' +
        '</div>' +
        '<div class="reveal-foot">' +
        '<p class="reveal-help" id="rv-help">Mantén la tarjeta arriba para leer. Suelta para ocultarla.</p>' +
        '<button class="btn btn-primary btn-block is-waiting" data-action="next" id="rv-next" aria-hidden="true" tabindex="-1">' +
        (nextP ? `Listo · pásalo a ${esc(nextP.name)} ${ICON.arrow}` : `Listo · ¡a jugar! ${ICON.arrow}`) +
        '</button>' +
        '</div>' +
        '</div>';
    },
    mount(el) {
      const R = state.impostor.round;
      const stage = $('#rv-stage', el);
      const cover = $('#rv-cover', el);
      const next = $('#rv-next', el);
      const help = $('#rv-help', el);
      const word = $('#rv-word', el);
      if (word) autoFit(word, { max: 52, min: 18, maxH: () => stage.clientHeight * 0.34 });

      setupCover(stage, cover, () => {
        if (!next.classList.contains('is-waiting')) return;
        next.classList.remove('is-waiting');
        next.removeAttribute('aria-hidden');
        next.removeAttribute('tabindex');
        help.textContent = '¿Ya lo viste? Asegúrate de que la tarjeta esté abajo.';
      });

      actions(el, {
        next: (t) => {
          if (t.classList.contains('is-waiting')) return;
          Sound.tap();
          R.index++;
          if (R.index < R.order.length) go('reveal');
          else go('ready', {}, 'fade');
        },
      });
    },
  };

  /**
   * Tarjeta que se desliza hacia arriba con el dedo (o el mouse) y regresa
   * sola al soltarla. `onSeen` se llama la primera vez que se suelta después
   * de haber visto el contenido.
   */
  function setupCover(stage, cover, onSeen) {
    const THRESHOLD = 0.42;
    let active = null;
    let startY = 0;
    let dy = 0;
    let maxLift = 1;
    let peeked = false;
    let kbHeld = false;

    const apply = (y) => {
      cover.style.transform = `translate3d(0, ${y}px, 0)`;
      stage.style.setProperty('--lift', clamp(-y / maxLift, 0, 1).toFixed(3));
    };
    const measure = () => { maxLift = Math.max(1, stage.clientHeight * 0.9); };
    const peek = () => {
      if (peeked) return;
      peeked = true;
      stage.classList.add('is-peeking');
      Sound.reveal(); // mismo sonido para todos los roles
      vibrate(12);
    };
    const drop = () => {
      cover.classList.remove('is-dragging');
      stage.classList.remove('is-dragging', 'is-peeking');
      apply(0);
      if (peeked) {
        Sound.coverDown();
        peeked = false;
        onSeen();
      }
    };

    cover.addEventListener('pointerdown', (e) => {
      if (active !== null) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      active = e.pointerId;
      startY = e.clientY;
      dy = 0;
      measure();
      cover.classList.remove('is-idle');
      cover.classList.add('is-dragging');
      stage.classList.add('is-dragging');
      try { cover.setPointerCapture(e.pointerId); } catch (err) { /* ignorar */ }
    });
    cover.addEventListener('pointermove', (e) => {
      if (e.pointerId !== active) return;
      dy = e.clientY - startY;
      let y;
      if (dy < 0) {
        const up = -dy;
        y = -(up <= maxLift ? up : maxLift + (up - maxLift) * 0.2);
      } else {
        y = Math.min(22, dy * 0.2);
      }
      apply(y);
      if (-y >= maxLift * THRESHOLD) peek();
    });
    const end = (e) => {
      if (e.pointerId !== active) return;
      active = null;
      if (Math.abs(dy) < 6 && !peeked) nudge();
      drop();
    };
    cover.addEventListener('pointerup', end);
    cover.addEventListener('pointercancel', end);
    cover.addEventListener('lostpointercapture', end);

    // Teclado (útil en computadora): mantener ↑ / espacio para ver.
    cover.addEventListener('keydown', (e) => {
      if (!['ArrowUp', ' ', 'Enter'].includes(e.key)) return;
      e.preventDefault();
      if (e.repeat || kbHeld) return;
      kbHeld = true;
      measure();
      cover.classList.remove('is-idle');
      apply(-maxLift);
      peek();
    });
    cover.addEventListener('keyup', (e) => {
      if (!kbHeld || !['ArrowUp', ' ', 'Enter'].includes(e.key)) return;
      kbHeld = false;
      drop();
    });
    cover.addEventListener('blur', () => { if (kbHeld) { kbHeld = false; drop(); } });

    function nudge() {
      if (reduceMotion.matches || !cover.animate) return;
      cover.animate(
        [{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(0,-46px,0)' }, { transform: 'translate3d(0,0,0)' }],
        { duration: 560, easing: 'cubic-bezier(.3,1.5,.5,1)' });
    }
  }

  /* ------------------------------------------------------------------------
     EL IMPOSTOR · Todos listos (sorteo de quién empieza)
     ------------------------------------------------------------------------ */
  SCREENS.ready = {
    inRound: 'impostorSetup',
    render() {
      const R = state.impostor.round;
      const S = state.impostor;
      return '<div class="screen-body center-body">' +
        `<div class="ready-badge">${ICON.chat}</div>` +
        '<h1 class="title">¡Todos tienen su rol!</h1>' +
        '<p class="lead">Por turnos, cada quien dice <b>una palabra</b> relacionada con la palabra secreta. El impostor tiene que disimular.</p>' +
        '<div class="starter">' +
        '<span class="kicker">Empieza</span>' +
        '<span class="starter-dino" id="starter-dino"></span>' +
        '<span class="starter-name" id="starter">&nbsp;</span>' +
        '<span class="starter-sub">y luego sigan en círculo</span>' +
        '</div>' +
        '<div class="chips-row">' +
        `<span class="info-chip">${ICON.clock}${fmt(S.time)}</span>` +
        `<span class="info-chip">${ICON.mask}${R.count} ${plural(R.count, 'impostor', 'impostores')}</span>` +
        `<span class="info-chip">${!R.showCat ? 'Sin pistas' : R.multiCat ? 'Categorías mezcladas' : `${R.cat.icon} ${esc(R.cat.name)}`}</span>` +
        '</div>' +
        '</div>' +
        '<footer class="screen-footer">' +
        `<button class="btn btn-primary btn-block" data-action="go" id="ready-go" disabled>${ICON.play} Iniciar cronómetro</button>` +
        '</footer>';
    },
    mount(el, params, ctx) {
      const R = state.impostor.round;
      const nameEl = $('#starter', el);
      const btn = $('#ready-go', el);
      const starter = playerById(R.starterId);
      const players = shuffle(state.players);
      let step = 0;
      const steps = reduceMotion.matches ? 0 : 16;
      let timer = 0;
      let cancelled = false;

      const dinoEl = $('#starter-dino', el);
      const show = (p) => {
        nameEl.textContent = p.name;
        nameEl.style.setProperty('--c', p.color);
        dinoEl.innerHTML = dinoArt(p);
        dinoEl.style.setProperty('--c', p.color);
      };
      const run = () => {
        if (cancelled) return;
        if (step < steps) {
          let p = players[step % players.length];
          if (step === steps - 1 && p.id === starter.id && players.length > 1) p = players[(step + 1) % players.length];
          show(p);
          Sound.roll();
          step++;
          timer = setTimeout(run, 55 + Math.pow(step / steps, 2.3) * 280);
        } else {
          show(starter);
          nameEl.classList.add('landed');
          dinoEl.classList.add('landed');
          Sound.land();
          vibrate(25);
          btn.disabled = false;
        }
      };
      timer = setTimeout(run, 350);

      actions(el, {
        go: () => {
          Sound.start();
          go('discuss', {}, 'fade');
        },
      });
      ctx.cleanup = () => { cancelled = true; clearTimeout(timer); };
    },
  };

  /* ------------------------------------------------------------------------
     EL IMPOSTOR · Cronómetro de la ronda
     ------------------------------------------------------------------------ */
  const RING_R = 104;
  const RING_C = 2 * Math.PI * RING_R;

  SCREENS.discuss = {
    inRound: 'impostorSetup',
    render() {
      const R = state.impostor.round;
      const st = playerById(R.starterId);
      return '<div class="screen-body center-body">' +
        '<p class="kicker">Ronda de pistas</p>' +
        '<div class="timer" id="timer">' +
        '<svg class="timer-ring" viewBox="0 0 240 240" aria-hidden="true">' +
        `<circle class="ring-track" cx="120" cy="120" r="${RING_R}"/>` +
        `<circle class="ring-bar" id="ring" cx="120" cy="120" r="${RING_R}" stroke-dasharray="${RING_C.toFixed(2)}" stroke-dashoffset="0"/>` +
        '</svg>' +
        '<div class="timer-center">' +
        `<span class="timer-time" id="t-time" role="timer">${fmt(state.impostor.time)}</span>` +
        '<span class="timer-label" id="t-label">restante</span>' +
        '</div>' +
        '</div>' +
        `<p class="lead">Empieza <b style="color:${st.color}">${esc(st.name)}</b>. Una palabra por persona, en orden.</p>` +
        '</div>' +
        '<footer class="screen-footer timer-controls">' +
        '<button class="btn btn-ghost" data-action="add">+30 s</button>' +
        `<button class="btn btn-round" data-action="pause" id="t-pause" aria-label="Pausar">${ICON.pause}</button>` +
        '<button class="btn btn-ghost" data-action="vote">Votar ya</button>' +
        '</footer>';
    },
    mount(el, params, ctx) {
      const timerEl = $('#timer', el);
      const ring = $('#ring', el);
      const timeEl = $('#t-time', el);
      const label = $('#t-label', el);
      const pauseBtn = $('#t-pause', el);
      let lastText = '';

      const T = new Countdown(state.impostor.time, {
        render: (rem, total) => {
          ring.style.strokeDashoffset = (RING_C * (1 - rem / total)).toFixed(2);
          const txt = fmt(rem);
          if (txt !== lastText) { timeEl.textContent = txt; lastText = txt; }
          timerEl.classList.toggle('is-warn', rem <= 30 && rem > 10);
          timerEl.classList.toggle('is-danger', rem <= 10);
        },
        second: (s) => {
          if (s === 60 && T.total > 75) { Sound.notice(); toast('Queda 1 minuto'); }
          else if (s <= 10 && s > 0) (s <= 5 ? Sound.tickUrgent() : Sound.tick());
        },
        end: async () => {
          timeUpFX();
          await flash({ className: 'flash-timeup', html: TIMEUP_HTML, duration: 2600 });
          if (current && current.el === el) go('vote', {}, 'fade');
        },
      });
      T.start();

      const setPaused = (paused) => {
        timerEl.classList.toggle('is-paused', paused);
        label.textContent = paused ? 'en pausa' : 'restante';
        pauseBtn.innerHTML = paused ? ICON.play : ICON.pause;
        pauseBtn.setAttribute('aria-label', paused ? 'Continuar' : 'Pausar');
      };

      async function confirmThen(opts, onOk) {
        const wasRunning = T.running;
        T.pause();
        const ok = await confirmDialog(opts);
        if (ok) onOk();
        else if (wasRunning && !T.done) T.start();
      }

      actions(el, {
        add: () => { if (T.done) return; T.add(30); Sound.tap(); bump(timeEl); },
        pause: () => {
          if (T.done) return;
          Sound.tap();
          if (T.running) T.pause(); else T.start();
          setPaused(!T.running);
        },
        vote: () => confirmThen({
          icon: 'eye', title: '¿Pasar a votar?', text: 'Se detendrá el cronómetro.', ok: 'Votar',
        }, () => { T.destroy(); go('vote', {}, 'fade'); }),
      });

      ctx.onBack = () => confirmThen({
        icon: 'close', title: '¿Abandonar la ronda?', text: 'Se perderá la ronda actual.', ok: 'Abandonar', danger: true,
      }, () => { T.destroy(); state.impostor.round = null; go('impostorSetup', {}, 'back'); });
      ctx.cleanup = () => T.destroy();
    },
  };

  /* ------------------------------------------------------------------------
     EL IMPOSTOR · Votación
     ------------------------------------------------------------------------ */
  SCREENS.vote = {
    inRound: 'impostorSetup',
    render() {
      const R = state.impostor.round;
      return '<div class="screen-body">' +
        '<div class="screen-head center">' +
        '<p class="kicker">Hora de votar</p>' +
        `<h1 class="title">${R.count > 1 ? '¿Quiénes son los impostores?' : '¿Quién es el impostor?'}</h1>` +
        `<p class="lead">Discutan y toquen a ${R.count > 1 ? `sus ${R.count} sospechosos` : 'su sospechoso'}. Después, revelen la verdad.</p>` +
        '</div>' +
        '<div class="vote-grid">' +
        state.players.map((p) =>
          `<button class="vote-card" data-action="accuse" data-id="${p.id}" aria-pressed="false" style="--c:${p.color}">` +
          avatar(p, 'avatar-lg') +
          `<span class="vote-name">${esc(p.name)}</span>` +
          '<span class="vote-stamp">Sospechoso</span>' +
          '</button>').join('') +
        '</div>' +
        '</div>' +
        '<footer class="screen-footer">' +
        `<button class="btn btn-danger btn-block" data-action="reveal">${ICON.eye} Revelar ${R.count > 1 ? 'impostores' : 'impostor'}</button>` +
        '</footer>';
    },
    mount(el) {
      const R = state.impostor.round;
      R.accused = [];
      let busy = false;

      const sync = () => {
        $$('.vote-card', el).forEach((b) => {
          b.setAttribute('aria-pressed', String(R.accused.includes(Number(b.dataset.id))));
        });
      };

      actions(el, {
        accuse: (t) => {
          const id = Number(t.dataset.id);
          const i = R.accused.indexOf(id);
          if (i >= 0) {
            R.accused.splice(i, 1);
            Sound.toggleOff();
          } else {
            R.accused.push(id);
            if (R.accused.length > R.count) R.accused.shift();
            Sound.toggleOn();
            vibrate(10);
          }
          sync();
        },
        reveal: async () => {
          if (busy) return;
          busy = true;
          scoreRound();
          Sound.drumroll(1.9);
          await flash({
            className: 'flash-suspense',
            tapToClose: false,
            duration: 2150,
            html: '<div class="spot"></div>' +
              `<p class="flash-kicker">${R.count > 1 ? 'Los impostores son' : 'El impostor es'}…</p>` +
              `<div class="suspense-mask">${mask()}</div>`,
          });
          if (current && current.el === el) go('result', {}, 'fade');
        },
      });
    },
  };

  function scoreRound() {
    const S = state.impostor;
    const R = S.round;
    if (R.outcome) return;
    const caught = R.accused.filter((id) => R.impostorIds.has(id)).length;
    if (!R.accused.length) R.outcome = 'none';
    else if (caught === R.impostorIds.size) R.outcome = 'group';
    else R.outcome = 'impostor';
    if (R.outcome === 'group') S.score.group++;
    if (R.outcome === 'impostor') S.score.impostor++;
    S.rounds++;
  }

  /* ------------------------------------------------------------------------
     EL IMPOSTOR · Resultado
     ------------------------------------------------------------------------ */
  SCREENS.result = {
    back: 'impostorSetup',
    render() {
      const R = state.impostor.round;
      const many = R.count > 1;
      const imps = R.order.map(playerById).filter((p) => p && R.impostorIds.has(p.id));
      const innocents = R.accused.map(playerById).filter((p) => p && !R.impostorIds.has(p.id));
      const copy = {
        group: { kicker: '¡Bien jugado, grupo!', title: many ? '¡Atraparon a los impostores!' : '¡Atraparon al impostor!' },
        impostor: { kicker: '¡Los engañaron!', title: many ? '¡Ganan los impostores!' : '¡El impostor se salió con la suya!' },
        none: { kicker: 'Sin acusaciones', title: many ? 'Los impostores eran…' : 'El impostor era…' },
      }[R.outcome];

      return '<div class="screen-body">' +
        `<div class="result-hero result-${R.outcome}">` +
        `<p class="kicker">${copy.kicker}</p>` +
        `<h1 class="title result-title">${copy.title}</h1>` +
        '</div>' +
        '<div class="imp-list">' +
        imps.map((p, i) => {
          const caught = R.accused.includes(p.id);
          return `<div class="imp-card" style="--c:${p.color};--i:${i}">` +
            `<div class="imp-dino">${dinoArt(p, { mask: true })}</div>` +
            `<strong class="imp-name">${esc(p.name)}</strong>` +
            (R.outcome === 'none' ? '<span class="imp-tag">Impostor</span>'
              : `<span class="imp-tag ${caught ? 'caught' : 'escaped'}">${caught ? 'Atrapado' : 'Escapó'}</span>`) +
            '</div>';
        }).join('') +
        '</div>' +
        '<div class="word-card">' +
        '<p class="kicker">La palabra secreta era</p>' +
        `<strong class="word-big" id="res-word">${esc(R.word)}</strong>` +
        `<span class="secret-cat">${R.cat.icon} ${esc(R.cat.name)}</span>` +
        '</div>' +
        (innocents.length
          ? `<p class="lead small center">Acusaron a ${innocents.map((p) => `<b>${esc(p.name)}</b>`).join(' y ')}, que ${plural(innocents.length, 'era inocente', 'eran inocentes')}.</p>`
          : '') +
        scoreBoard() +
        '</div>' +
        '<footer class="screen-footer stack">' +
        `<button class="btn btn-primary btn-block" data-action="again">${ICON.refresh} Otra ronda</button>` +
        '<div class="btn-row">' +
        '<button class="btn btn-ghost" data-action="setup">Ajustes</button>' +
        '<button class="btn btn-ghost" data-action="modes">Cambiar juego</button>' +
        '</div>' +
        '</footer>';
    },
    mount(el) {
      const R = state.impostor.round;
      autoFit($('#res-word', el), { max: 44, min: 18, maxH: 120 });
      if (R.outcome === 'group') {
        setTimeout(() => { Sound.groupWins(); confetti(); vibrate([50, 40, 120]); }, 250);
      } else if (R.outcome === 'impostor') {
        setTimeout(() => { Sound.impostorWins(); vibrate([120, 80, 300]); }, 250);
      } else {
        setTimeout(() => Sound.land(), 250);
      }
      actions(el, {
        again: () => {
          if (state.players.length < MIN_IMPOSTOR || !state.impostor.cats.size) { go('impostorSetup', {}, 'back'); return; }
          Sound.start();
          newImpostorRound();
          go('reveal');
        },
        setup: () => { Sound.tap(); go('impostorSetup', {}, 'back'); },
        modes: () => { Sound.tap(); go('modes', {}, 'back'); },
      });
    },
  };

  /* ------------------------------------------------------------------------
     ADIVINA MI PERSONAJE · Ajustes
     ------------------------------------------------------------------------ */
  function guessPlayer() {
    const n = state.players.length;
    state.guess.turn = ((state.guess.turn % n) + n) % n;
    return state.players[state.guess.turn];
  }

  function guessBoard() {
    const st = state.guess.stats;
    const rows = state.players.filter((p) => st[p.id]).map((p) => Object.assign({ p }, st[p.id]));
    if (!rows.length) return '';
    rows.sort((a, b) => b.guessed - a.guessed || (a.best == null ? 1e9 : a.best) - (b.best == null ? 1e9 : b.best) || a.turns - b.turns);
    return '<section class="panel board-panel"><h2 class="panel-title">Marcador</h2><ol class="board">' +
      rows.map((r, i) =>
        `<li style="--c:${r.p.color}">` +
        `<span class="board-pos">${i + 1}</span>` +
        avatar(r.p, 'avatar-sm') +
        `<span class="board-name">${esc(r.p.name)}</span>` +
        (r.best != null ? `<span class="board-best" title="Mejor tiempo">${ICON.bolt}${fmt(r.best)}</span>` : '') +
        `<span class="board-score">${r.guessed}<small>/${r.turns}</small></span>` +
        '</li>').join('') +
      '</ol></section>';
  }

  SCREENS.guessSetup = {
    back: 'modes',
    render() {
      const G = state.guess;
      const p = guessPlayer();
      return '<div class="screen-body">' +
        '<div class="screen-head">' +
        '<p class="kicker">Adivina mi personaje</p>' +
        '<h1 class="title">Prepara el juego</h1>' +
        '</div>' +
        '<section class="panel">' +
        '<div class="panel-row"><h2 class="panel-title">Categorías</h2><button class="link" data-action="all">Todas</button></div>' +
        '<p class="panel-sub">Personajes, lugares, grupos, eventos… mezclen las que quieran.</p>' +
        catGrid(G.cats, GUESS_PRIORITY) +
        '</section>' +
        '<section class="panel" id="g-settings">' +
        stepper('gtime', 'Tiempo por turno', 'Para adivinar con preguntas de sí o no', fmt(G.time)) +
        '<div class="setting">' +
        '<div class="setting-text"><h3>Siguiente turno</h3><p>Toca para cambiar de jugador</p></div>' +
        `<button class="next-player" data-action="cycle" id="g-next" style="--c:${p.color}">` +
        avatar(p, 'avatar-sm') + `<span>${esc(p.name)}</span>${ICON.swap}</button>` +
        '</div>' +
        '</section>' +
        guessBoard() +
        '</div>' +
        '<footer class="screen-footer">' +
        '<button class="btn btn-primary btn-block" data-action="start" id="g-start"></button>' +
        '</footer>';
    },
    mount(el, params, ctx) {
      const G = state.guess;
      const startBtn = $('#g-start', el);
      ctx.cleanup = moreBelow(el, $('#g-settings', el), 'Tiempo y turno');

      function refresh() {
        const p = guessPlayer();
        const ok = G.cats.size > 0;
        startBtn.disabled = !ok;
        startBtn.innerHTML = ok ? `Empezar turno de ${esc(p.name)} ${ICON.arrow}` : 'Elige al menos una categoría';
        $('[data-action="all"]', el).textContent = G.cats.size === CATS.length ? 'Ninguna' : 'Todas';
        $('#gtime-val', el).textContent = fmt(G.time);
        $('[data-action="gtime-dec"]', el).disabled = G.time <= GUESS_TIME.min;
        $('[data-action="gtime-inc"]', el).disabled = G.time >= GUESS_TIME.max;
      }
      const change = (delta) => () => {
        G.time = clamp(G.time + delta, GUESS_TIME.min, GUESS_TIME.max);
        Sound.tap();
        bump($('#gtime-val', el));
        refresh();
      };

      actions(el, Object.assign(catHandlers(el, G.cats, refresh), {
        'gtime-dec': change(-GUESS_TIME.step),
        'gtime-inc': change(GUESS_TIME.step),
        cycle: (t) => {
          G.turn++;
          const p = guessPlayer();
          t.style.setProperty('--c', p.color);
          t.innerHTML = avatar(p, 'avatar-sm') + `<span>${esc(p.name)}</span>${ICON.swap}`;
          bump(t);
          Sound.tap();
          refresh();
        },
        start: () => {
          if (!G.cats.size) return;
          Sound.tap();
          go('guessTurn');
        },
      }));
      refresh();
    },
  };

  /* ------------------------------------------------------------------------
     ADIVINA MI PERSONAJE · Turno (celular en la frente + VER)
     ------------------------------------------------------------------------ */
  SCREENS.guessTurn = {
    back: 'guessSetup',
    render() {
      const p = guessPlayer();
      return '<div class="screen-body turn-body">' +
        '<div class="turn-head">' +
        `<div class="turn-dino" style="--c:${p.color}">${dinoArt(p)}</div>` +
        '<p class="kicker">Turno de</p>' +
        `<h1 class="turn-name" style="--c:${p.color}">${esc(p.name)}</h1>` +
        '</div>' +
        `<div class="turn-art">${ART.guess}</div>` +
        '<ol class="turn-steps">' +
        '<li><span><b>Ponte el celular en la frente</b>, con la pantalla hacia los demás.</span></li>' +
        '<li><span>Presiona el botón gigante de <b>VER</b>.</span></li>' +
        `<li><span>Haz preguntas de <b>sí o no</b>. Tienes ${fmt(state.guess.time)}.</span></li>` +
        '</ol>' +
        '<button class="btn-ver" data-action="ver" aria-label="Ver personaje">' +
        '<span class="ver-ring"></span><span class="ver-ring r2"></span>' +
        `<span class="ver-label">${ICON.eye}VER</span>` +
        '</button>' +
        '</div>';
    },
    mount(el) {
      let used = false;
      actions(el, {
        ver: () => {
          if (used) return;
          const G = state.guess;
          const drawn = drawWord(Array.from(G.cats));
          if (!drawn) { go('guessSetup', {}, 'back'); return; }
          used = true;
          G.current = {
            playerId: guessPlayer().id,
            word: drawn.word,
            cat: drawn.cat,
            skips: 0,
            guessed: false,
            elapsed: 0,
          };
          Sound.flip();
          vibrate(70); // el jugador no ve la pantalla: la vibración le avisa que ya empezó
          go('guessPlay', {}, 'flip');
        },
      });
    },
  };

  /* ------------------------------------------------------------------------
     ADIVINA MI PERSONAJE · En juego
     ------------------------------------------------------------------------ */
  SCREENS.guessPlay = {
    chrome: 'none',
    render() {
      const G = state.guess;
      const cur = G.current;
      const p = playerById(cur.playerId);
      return '<div class="gp" id="gp">' +
        '<div class="gp-top">' +
        '<div class="gp-meta">' +
        `<span class="gp-player" style="--c:${p.color}">${avatar(p, 'avatar-sm')}${esc(p.name)}</span>` +
        `<span class="gp-timer" id="gp-time" role="timer">${fmt(G.time)}</span>` +
        `<button class="gp-close" data-action="exit" aria-label="Terminar turno">${ICON.close}</button>` +
        '</div>' +
        '<div class="gp-bar"><span id="gp-bar"></span></div>' +
        '</div>' +
        '<div class="gp-card" id="gp-card">' +
        `<span class="gp-cat" id="gp-cat">${cur.cat.icon} ${esc(cur.cat.name)}</span>` +
        `<div class="gp-word-box" id="gp-box"><strong class="gp-word" id="gp-word">${esc(cur.word)}</strong></div>` +
        '</div>' +
        '<div class="gp-actions">' +
        `<button class="btn gp-skip" data-action="skip">${ICON.skip} Otro</button>` +
        `<button class="btn gp-ok" data-action="got">${ICON.check} ¡Adivinó!</button>` +
        '</div>' +
        '</div>';
    },
    mount(el, params, ctx) {
      const G = state.guess;
      const cur = G.current;
      const root = $('#gp', el);
      const card = $('#gp-card', el);
      const box = $('#gp-box', el);
      const word = $('#gp-word', el);
      const bar = $('#gp-bar', el);
      const timeEl = $('#gp-time', el);
      let ended = false;
      let swapping = false;
      let lastText = '';

      const fit = () => fitText(word, { max: 220, min: 20, maxH: () => box.clientHeight });
      requestAnimationFrame(fit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
      window.addEventListener('resize', fit);

      const T = new Countdown(G.time, {
        render: (rem, total) => {
          bar.style.transform = `scaleX(${(rem / total).toFixed(4)})`;
          const txt = fmt(rem);
          if (txt !== lastText) { timeEl.textContent = txt; lastText = txt; }
          root.classList.toggle('is-warn', rem <= 20 && rem > 10);
          root.classList.toggle('is-danger', rem <= 10);
        },
        second: (s) => {
          if (s <= 10 && s > 0) {
            if (s <= 5) { Sound.tickUrgent(); vibrate(40); } else Sound.tick();
          }
        },
        end: () => finish(false),
      });
      T.start();

      async function finish(guessed) {
        if (ended) return;
        ended = true;
        cur.elapsed = clamp(G.time - T.remaining, 0, G.time);
        T.destroy();
        cur.guessed = guessed;
        recordGuess(cur);
        if (guessed) {
          Sound.success();
          vibrate([60, 40, 60, 40, 200]);
          confetti();
          await flash({
            className: 'flash-success',
            duration: 2100,
            html: '<div class="flash-burst"><i></i><i></i><i></i></div>' +
              `<div class="flash-icon flash-star">${ART.star}</div>` +
              '<h1 class="flash-title">¡Adivinado!</h1>' +
              `<p class="flash-sub">en ${fmt(cur.elapsed)}</p>`,
          });
        } else {
          timeUpFX();
          await flash({ className: 'flash-timeup', html: TIMEUP_HTML, duration: 2600 });
        }
        if (current && current.el === el) go('guessEnd', {}, 'fade');
      }

      actions(el, {
        got: () => finish(true),
        exit: () => handleBack(),
        skip: () => {
          if (ended || swapping) return;
          const next = drawWord(Array.from(G.cats), cur.word);
          if (!next) return;
          swapping = true;
          cur.skips++;
          Sound.skip();
          vibrate([30, 50, 30]);
          card.classList.remove('is-swapped');
          card.classList.add('is-swapping');
          setTimeout(() => {
            cur.word = next.word;
            cur.cat = next.cat;
            word.textContent = next.word;
            $('#gp-cat', el).textContent = `${next.cat.icon} ${next.cat.name}`;
            card.classList.remove('is-swapping');
            void card.offsetWidth;
            card.classList.add('is-swapped');
            fit();
            swapping = false;
          }, 200);
        },
      });

      ctx.onBack = async () => {
        if (ended) return;
        const wasRunning = T.running;
        T.pause();
        const ok = await confirmDialog({
          icon: 'close', title: '¿Terminar este turno?', text: 'No contará en el marcador.', ok: 'Terminar', danger: true,
        });
        if (ended) return;
        if (ok) { ended = true; T.destroy(); go('guessSetup', {}, 'back'); }
        else if (wasRunning) T.start();
      };
      ctx.cleanup = () => {
        T.destroy();
        window.removeEventListener('resize', fit);
      };
    },
  };

  function recordGuess(cur) {
    const G = state.guess;
    const st = G.stats[cur.playerId] || (G.stats[cur.playerId] = { turns: 0, guessed: 0, best: null });
    st.turns++;
    if (cur.guessed) {
      st.guessed++;
      st.best = st.best == null ? cur.elapsed : Math.min(st.best, cur.elapsed);
    }
    const idx = state.players.findIndex((p) => p.id === cur.playerId);
    G.turn = idx + 1;
  }

  /* ------------------------------------------------------------------------
     ADIVINA MI PERSONAJE · Fin del turno
     ------------------------------------------------------------------------ */
  SCREENS.guessEnd = {
    back: 'guessSetup',
    render() {
      const cur = state.guess.current;
      const p = playerById(cur.playerId) || { name: '¿?', color: '#fff' };
      const next = guessPlayer();
      const win = cur.guessed;
      return '<div class="screen-body">' +
        `<div class="ge ${win ? 'ge-win' : 'ge-lose'}">` +
        `<div class="ge-badge">${win ? ART.star : ART.clock}</div>` +
        `<p class="kicker">${win ? '¡Lo adivinaste!' : 'Se acabó el tiempo'}</p>` +
        `<p class="ge-lead">${p.dino ? avatar(p, 'avatar-sm') : ''}<b style="color:${p.color}">${esc(p.name)}</b>, eras…</p>` +
        `<strong class="ge-word" id="ge-word">${esc(cur.word)}</strong>` +
        `<span class="secret-cat">${cur.cat.icon} ${esc(cur.cat.name)}</span>` +
        `<p class="ge-detail">${win ? `Lo lograste en <b>${fmt(cur.elapsed)}</b>` : 'Esta vez no fue'}` +
        (cur.skips ? ` · ${cur.skips} ${plural(cur.skips, 'cambio', 'cambios')}` : '') + '</p>' +
        '</div>' +
        guessBoard() +
        '</div>' +
        '<footer class="screen-footer stack">' +
        `<button class="btn btn-primary btn-block" data-action="next">Siguiente: ${esc(next.name)} ${ICON.arrow}</button>` +
        '<div class="btn-row">' +
        '<button class="btn btn-ghost" data-action="setup">Ajustes</button>' +
        '<button class="btn btn-ghost" data-action="modes">Cambiar juego</button>' +
        '</div>' +
        '</footer>';
    },
    mount(el) {
      autoFit($('#ge-word', el), { max: 56, min: 18, maxH: 150 });
      actions(el, {
        next: () => { Sound.tap(); go('guessTurn'); },
        setup: () => { Sound.tap(); go('guessSetup', {}, 'back'); },
        modes: () => { Sound.tap(); go('modes', {}, 'back'); },
      });
    },
  };

  /* ------------------------------------------------------------------------
     Decoración navideña: nieve que cae y una guirnalda de luces arriba
     ------------------------------------------------------------------------ */
  const SNOWFLAKE = '<svg class="flake" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-10V10M-8.7-5L8.7 5M-8.7 5L8.7-5M0-10l-3-3M0-10l3-3M0 10l-3 3M0 10l3 3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';

  function decorate() {
    document.body.classList.add('xmas');
    const r = (a, b) => a + Math.random() * (b - a);

    const snow = document.createElement('div');
    snow.className = 'snow';
    snow.setAttribute('aria-hidden', 'true');
    let flakes = '';
    for (let i = 0; i < 34; i++) {
      const big = i % 8 === 0;
      flakes += `<i class="${big ? 'big' : ''}" style="left:${r(0, 100).toFixed(1)}%;` +
        `--s:${(big ? r(10, 14) : r(2.5, 5.5)).toFixed(1)}px;--o:${(big ? r(0.25, 0.45) : r(0.3, 0.8)).toFixed(2)};` +
        `--dx:${r(-40, 40).toFixed(0)}px;animation-duration:${r(9, 19).toFixed(1)}s;` +
        `animation-delay:-${r(0, 19).toFixed(1)}s">${big ? SNOWFLAKE : ''}</i>`;
    }
    snow.innerHTML = flakes;
    document.body.insertBefore(snow, $('#app'));

    // Guirnalda: un cable que cuelga entre puntos y un foco en cada curva.
    const SEG = 46;
    const width = Math.max(screen.width || 0, screen.height || 0, window.innerWidth, 800) + SEG;
    const n = Math.ceil(width / SEG);
    const bulbs = ['#ff4d5e', '#3ddc84', '#ffd34d', '#5cc8ff'];
    let wire = 'M0 3';
    let lights = '';
    for (let i = 0; i < n; i++) {
      const x = i * SEG;
      wire += `Q${x + SEG / 2} 15 ${x + SEG} 3`;
      const cx = x + SEG / 2;
      const c = bulbs[i % bulbs.length];
      const tilt = i % 2 ? 12 : -12;
      lights += `<g class="bulb" style="--c:${c};animation-delay:${((i % 4) * 0.42).toFixed(2)}s" transform="rotate(${tilt} ${cx} 9)">` +
        `<circle class="glow" cx="${cx}" cy="17" r="9" fill="${c}"/>` +
        `<rect x="${cx - 2.6}" y="8" width="5.2" height="4.5" rx="1.2" fill="#2f4a3a"/>` +
        `<ellipse class="glass" cx="${cx}" cy="17.5" rx="4.2" ry="6" fill="${c}"/>` +
        `<ellipse cx="${cx - 1.4}" cy="15.5" rx="1.2" ry="2" fill="#fff" opacity=".6"/></g>`;
    }
    const garland = document.createElement('div');
    garland.className = 'xmas-lights';
    garland.setAttribute('aria-hidden', 'true');
    garland.innerHTML = `<svg width="${n * SEG}" height="28" viewBox="0 0 ${n * SEG} 28">` +
      `<path d="${wire}" fill="none" stroke="#1d3b2c" stroke-width="2"/>${lights}</svg>`;
    document.body.insertBefore(garland, $('#app'));
  }

  /* ------------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------------ */
  function onGesture() {
    Sound.unlock();
    BackTrap.arm();
  }

  function init() {
    buildTopbar();

    // El audio y la captura del botón "atrás" requieren un gesto del usuario.
    ['pointerup', 'touchend', 'keydown'].forEach((ev) =>
      document.addEventListener(ev, onGesture, { passive: true, capture: true }));

    document.addEventListener('keydown', (e) => {
      const k = (e.key || '').toLowerCase();
      const isReload = e.key === 'F5' || ((e.ctrlKey || e.metaKey) && k === 'r');
      if (isReload && Guard.on) {
        e.preventDefault();
        askRestart();
        return;
      }
      if (e.key === 'Escape' && Modal.isOpen()) Modal.closeTop();
    });

    // Evita el menú contextual (mantener presionado) durante el juego.
    document.addEventListener('contextmenu', (e) => {
      if (e.target.closest('.reveal-stage, .gp, .btn-ver')) e.preventDefault();
    });

    if (NAVIDAD) decorate();
    Install.listen();
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Service worker:', e));
      });
    }

    go('players', {}, 'fade');
  }

  init();
})();
