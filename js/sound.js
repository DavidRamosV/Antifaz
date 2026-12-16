/* ==========================================================================
   Antifaz · Sonidos
   --------------------------------------------------------------------------
   Todos los efectos se sintetizan en vivo con Web Audio API: no hay archivos
   de audio que descargar y todo es original.
   ========================================================================== */
(function () {
  'use strict';

  let ctx = null;
  let master = null;
  let noiseBuffer = null;
  let muted = false;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      master = ctx.createGain();
      master.gain.value = 0.7;
      master.connect(comp);
      comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function ready() {
    if (muted) return null;
    return ensure();
  }

  function getNoise(c) {
    if (!noiseBuffer) {
      const len = Math.floor(c.sampleRate * 1.5);
      noiseBuffer = c.createBuffer(1, len, c.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    return noiseBuffer;
  }

  /** Oscilador con envolvente. */
  function tone(o) {
    const c = ready();
    if (!c) return;
    const t0 = c.currentTime + (o.delay || 0);
    const dur = o.dur || 0.15;
    const vol = o.vol == null ? 0.2 : o.vol;
    const attack = o.attack == null ? 0.006 : o.attack;

    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.freq, t0);
    if (o.slideTo) osc.frequency.exponentialRampToValueAtTime(o.slideTo, t0 + (o.slideDur || dur));
    if (o.detune) osc.detune.value = o.detune;

    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + attack);
    if (o.hold) g.gain.setValueAtTime(vol, t0 + attack + o.hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    let out = g;
    if (o.filter) {
      const f = c.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = o.filter;
      g.connect(f);
      out = f;
    }
    osc.connect(g);
    out.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  /** Ruido filtrado (whoosh, platillos, redobles). */
  function noise(o) {
    const c = ready();
    if (!c) return;
    const t0 = c.currentTime + (o.delay || 0);
    const dur = o.dur || 0.2;
    const src = c.createBufferSource();
    src.buffer = getNoise(c);
    src.loop = true;
    const f = c.createBiquadFilter();
    f.type = o.type || 'bandpass';
    f.frequency.setValueAtTime(o.freq || 1000, t0);
    if (o.sweepTo) f.frequency.exponentialRampToValueAtTime(o.sweepTo, t0 + dur);
    f.Q.value = o.q == null ? 1 : o.q;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(o.vol == null ? 0.2 : o.vol, t0 + (o.attack || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(master);
    src.start(t0, Math.random());
    src.stop(t0 + dur + 0.05);
  }

  /** Campana: tono con parciales inarmónicos que se apagan rápido. */
  function bell(freq, delay, vol) {
    tone({ freq, type: 'sine', dur: 0.9, vol, delay, attack: 0.003 });
    tone({ freq: freq * 2.76, type: 'sine', dur: 0.4, vol: vol * 0.35, delay, attack: 0.003 });
    tone({ freq: freq * 5.4, type: 'sine', dur: 0.18, vol: vol * 0.18, delay, attack: 0.002 });
  }

  const Sound = {
    unlock() { ensure(); },
    isMuted() { return muted; },
    setMuted(v) { muted = !!v; },

    tap() { tone({ freq: 680, type: 'triangle', dur: 0.07, vol: 0.12 }); },

    toggleOn() {
      tone({ freq: 620, slideTo: 980, type: 'triangle', dur: 0.1, vol: 0.13 });
    },
    toggleOff() {
      tone({ freq: 700, slideTo: 420, type: 'triangle', dur: 0.1, vol: 0.1 });
    },

    add() {
      tone({ freq: 523, type: 'triangle', dur: 0.12, vol: 0.16 });
      tone({ freq: 784, type: 'triangle', dur: 0.18, vol: 0.16, delay: 0.07 });
    },
    /** Cascabeles navideños (al agregar jugadores en temporada). */
    jingle() {
      [0, 0.075, 0.15].forEach((d, i) => {
        noise({ type: 'highpass', freq: 6500, q: 0.7, dur: 0.08, vol: 0.06, delay: d });
        tone({ freq: 2093 + i * 140, type: 'sine', dur: 0.1, vol: 0.03, delay: d });
        tone({ freq: 3136 + i * 110, type: 'sine', dur: 0.08, vol: 0.02, delay: d + 0.01 });
      });
      bell(1318.5, 0.02, 0.09);
      bell(1975.5, 0.12, 0.06);
    },
    remove() {
      tone({ freq: 520, slideTo: 260, type: 'sine', dur: 0.16, vol: 0.16 });
    },
    error() {
      tone({ freq: 190, type: 'square', dur: 0.1, vol: 0.06, filter: 1200 });
      tone({ freq: 170, type: 'square', dur: 0.14, vol: 0.06, filter: 1200, delay: 0.11 });
    },

    /** Al pasar de pantalla. */
    swish() {
      noise({ freq: 900, sweepTo: 2600, q: 0.8, dur: 0.18, vol: 0.05 });
    },

    /**
     * Al levantar la tarjeta. Es EXACTAMENTE igual para el impostor y para
     * los demás: así nadie puede deducir el rol por el sonido.
     */
    reveal() {
      noise({ freq: 400, sweepTo: 2800, q: 0.9, dur: 0.32, vol: 0.14 });
      tone({ freq: 1318, type: 'sine', dur: 0.5, vol: 0.05, delay: 0.12 });
      tone({ freq: 1760, type: 'sine', dur: 0.55, vol: 0.04, delay: 0.18 });
    },
    coverDown() {
      noise({ freq: 1800, sweepTo: 500, q: 0.8, dur: 0.16, vol: 0.05 });
    },

    start() {
      [392, 523, 659, 784].forEach((f, i) =>
        tone({ freq: f, type: 'triangle', dur: 0.2, vol: 0.15, delay: i * 0.07 }));
      tone({ freq: 1047, type: 'sine', dur: 0.5, vol: 0.1, delay: 0.28 });
    },

    roll() { tone({ freq: 900 + Math.random() * 300, type: 'triangle', dur: 0.04, vol: 0.06 }); },
    land() {
      tone({ freq: 784, type: 'triangle', dur: 0.14, vol: 0.16 });
      tone({ freq: 1175, type: 'triangle', dur: 0.32, vol: 0.14, delay: 0.08 });
    },

    tick() {
      tone({ freq: 1200, type: 'sine', dur: 0.05, vol: 0.09 });
      noise({ freq: 3500, type: 'highpass', dur: 0.03, vol: 0.03 });
    },
    tickUrgent() {
      tone({ freq: 1560, type: 'square', dur: 0.07, vol: 0.07, filter: 3500 });
      tone({ freq: 780, type: 'sine', dur: 0.09, vol: 0.08 });
    },
    notice() {
      tone({ freq: 880, type: 'sine', dur: 0.25, vol: 0.12 });
      tone({ freq: 660, type: 'sine', dur: 0.35, vol: 0.12, delay: 0.16 });
    },

    timeUp() {
      noise({ freq: 1200, type: 'lowpass', dur: 0.5, vol: 0.25 });
      tone({ freq: 140, slideTo: 40, type: 'sine', dur: 0.7, vol: 0.5 });
      for (let i = 0; i < 6; i++) {
        tone({ freq: i % 2 ? 660 : 880, type: 'square', dur: 0.14, vol: 0.09, filter: 2800, delay: 0.05 + i * 0.16 });
      }
    },

    flip() {
      noise({ freq: 600, sweepTo: 3000, q: 1.2, dur: 0.22, vol: 0.12 });
      tone({ freq: 330, slideTo: 990, type: 'triangle', dur: 0.22, vol: 0.12 });
    },
    skip() {
      noise({ freq: 2400, sweepTo: 600, q: 1, dur: 0.2, vol: 0.1 });
      tone({ freq: 500, slideTo: 330, type: 'triangle', dur: 0.18, vol: 0.1 });
    },

    success() {
      [523, 659, 784].forEach((f, i) =>
        tone({ freq: f, type: 'triangle', dur: 0.16, vol: 0.16, delay: i * 0.1 }));
      tone({ freq: 1047, type: 'triangle', dur: 0.7, vol: 0.18, delay: 0.3, hold: 0.25 });
      tone({ freq: 1319, type: 'sine', dur: 0.7, vol: 0.08, delay: 0.3, hold: 0.25 });
      for (let i = 0; i < 8; i++) {
        tone({ freq: 1800 + Math.random() * 1600, type: 'sine', dur: 0.12, vol: 0.035, delay: 0.35 + i * 0.06 });
      }
    },

    /** Redoble de tambor de `seconds` segundos que acelera y termina en platillo. */
    drumroll(seconds) {
      const total = seconds || 1.8;
      let t = 0;
      let gap = 0.085;
      while (t < total) {
        const p = t / total;
        noise({ freq: 1800, type: 'bandpass', q: 0.7, dur: 0.06, vol: 0.05 + p * 0.12, delay: t });
        t += gap;
        gap = Math.max(0.035, gap * 0.965);
      }
      noise({ freq: 5000, type: 'highpass', dur: 1.3, vol: 0.18, delay: total });
      tone({ freq: 110, slideTo: 45, type: 'sine', dur: 0.6, vol: 0.45, delay: total });
    },

    impostorWins() {
      [[392, 370], [370, 349], [349, 294]].forEach(([a, b], i) => {
        tone({ freq: a, slideTo: b, type: 'sawtooth', dur: i === 2 ? 0.9 : 0.36, vol: 0.09, filter: 1100, delay: i * 0.38 });
      });
    },

    groupWins() { Sound.success(); }
  };

  window.Sound = Sound;
})();
