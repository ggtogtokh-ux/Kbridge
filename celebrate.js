// Ялагч тодрох үеийн салют, конфетти, шампанск, дуу. results.html, vote.html ашиглана
(() => {
  const GOLD = ['#FFE7AE', '#F3C46B', '#FFF6DC'], BURST = ['#F3C46B', '#FF4B4F', '#7DB2FF', '#FFF1C9', '#FF9AC4', '#7FE0B0'];
  const CONFETTI = ['#F3C46B', '#E5141B', '#FFFFFF', '#FFE7AE', '#FF7A7E'];
  const rnd = (a, b) => a + Math.random() * (b - a), any = (l) => l[Math.floor(Math.random() * l.length)];

  // Дууг файлгүйгээр үүсгэнэ. Хөтөч хуудас дээр нэг удаа дарсны дараа л дуу гаргадаг
  const sound = (() => {
    let ac, out, noise, muted = false;
    const on = () => ac && ac.state === 'running' && !muted;
    function unlock() {
      if (!ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ac = new AC(); out = ac.createDynamicsCompressor(); out.connect(ac.destination);
        noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
        const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ac.state === 'suspended') ac.resume();
    }
    function hiss(at, len, vol, freq, type = 'lowpass', attack = .004) {
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = noise; s.loop = true; f.type = type; f.frequency.value = freq;
      g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(vol, at + attack); g.gain.exponentialRampToValueAtTime(.0001, at + len);
      s.connect(f).connect(g).connect(out); s.start(at, Math.random()); s.stop(at + len + .05);
    }
    function tone(at, len, vol, from, to = from, type = 'sine') {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(from, at); o.frequency.exponentialRampToValueAtTime(to, at + len);
      g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(vol, at + .012); g.gain.exponentialRampToValueAtTime(.0001, at + len);
      o.connect(g).connect(out); o.start(at); o.stop(at + len + .05);
    }
    return {
      unlock,
      toggle() { muted = !muted; return muted; },
      boom() { if (!on()) return; const t = ac.currentTime; tone(t, .5, .35, 120, 38); hiss(t, .7, .22, 900); hiss(t + .25, .7, .05, 5000, 'highpass', .2); },
      pop() { if (!on()) return; const t = ac.currentTime; tone(t, .12, .8, 520, 120); hiss(t, .06, .6, 3000); hiss(t + .05, 3.2, .1, 4500, 'highpass', .1); },
      roll(sec) { if (!on()) return; const t = ac.currentTime; for (let x = 0; x < sec; x += .055) hiss(t + x, .07, .08 + .22 * (x / sec), 1400); },
      fanfare() {
        if (!on()) return; const t = ac.currentTime;
        [[0, 392], [.16, 523.25], [.32, 659.25], [.48, 784]].forEach(([d, f]) => tone(t + d, .28, .16, f, f, 'sawtooth'));
        [523.25, 659.25, 784, 1046.5].forEach((f) => tone(t + .66, 1.8, .11, f, f, 'sawtooth'));
      },
    };
  })();

  function Celebrate(canvas) {
    const g = canvas.getContext('2d');
    let W = 0, H = 0, u = 1, raf = 0, last = 0, on = false, small = false, wait = 0, conf = 0;
    let sparks = [], rockets = [], paper = [], foam = [], bottles = [];

    function size() {
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.width = Math.round(canvas.clientWidth * d); H = canvas.height = Math.round(canvas.clientHeight * d);
      small = W < H; u = small ? W / 60 : H / 100;
    }
    function burst(x, y) {
      const color = any(BURST), n = small ? 44 : 84, power = rnd(26, 40) * u;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rnd(-.05, .05), v = power * (i % 3 ? rnd(.82, 1) : rnd(.3, .6));
        sparks.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: rnd(1.1, 1.9), color: i % 3 ? color : any(GOLD) });
      }
      sound.boom();
    }
    function rocket() {
      const side = Math.random() < .5 ? rnd(.06, .27) : rnd(.73, .94);
      rockets.push({ x: W * (small ? rnd(.12, .88) : side), y: H, to: H * rnd(.1, .4), v: H * rnd(.75, 1) });
    }
    // Шил: доод төв (x, y), хазайлт a. Амсар нь дэлгэцийн голын зүг харна
    const LEN = 46;
    const mouth = (b) => ({ x: b.x + Math.sin(b.a) * LEN * u, y: b.y - Math.cos(b.a) * LEN * u });
    function pop() {
      bottles = [{ x: W * .115, y: H * 1.02, a: .1, t: 0 }, { x: W * .885, y: H * 1.02, a: -.1, t: 0 }];
      bottles.forEach((b) => {
        const m = mouth(b), v = 105 * u;
        b.cork = { x: m.x, y: m.y, vx: Math.sin(b.a) * v, vy: -Math.cos(b.a) * v, r: 0 };
      });
      sound.pop();
    }
    function bottle(b) {
      const shake = b.t < 4 ? Math.sin(b.t * 46) * .006 : 0;
      g.save(); g.translate(b.x, b.y); g.rotate(b.a + shake); g.scale(u, u);
      const glass = g.createLinearGradient(-6.5, 0, 6.5, 0);
      glass.addColorStop(0, '#0B2A17'); glass.addColorStop(.28, '#3F8A55'); glass.addColorStop(.42, '#1C5230'); glass.addColorStop(1, '#071A0E');
      g.fillStyle = glass; g.beginPath();
      g.moveTo(-6.5, 0); g.lineTo(-6.5, -22); g.bezierCurveTo(-6.5, -30, -2.3, -30, -2.1, -37); g.lineTo(-2.1, -45); g.lineTo(2.1, -45); g.lineTo(2.1, -37);
      g.bezierCurveTo(2.3, -30, 6.5, -30, 6.5, -22); g.lineTo(6.5, 0); g.closePath(); g.fill();
      const foil = g.createLinearGradient(-3, 0, 3, 0);
      foil.addColorStop(0, '#A9641B'); foil.addColorStop(.35, '#FFF1C9'); foil.addColorStop(.6, '#F3C46B'); foil.addColorStop(1, '#8A4E12');
      g.fillStyle = foil; g.beginPath();
      g.moveTo(-2.5, -46); g.lineTo(2.5, -46); g.lineTo(2.5, -43.6); g.lineTo(2.2, -43.6); g.lineTo(2.6, -34.5); g.lineTo(-2.6, -34.5); g.lineTo(-2.2, -43.6); g.lineTo(-2.5, -43.6); g.closePath(); g.fill();
      g.fillRect(-6.5, -19.6, 13, .7); g.fillRect(-6.5, -6.9, 13, .7);
      g.fillStyle = '#FBF3DF'; g.fillRect(-6.5, -18.4, 13, 11);
      g.fillStyle = '#7A1015'; g.textAlign = 'center'; g.font = '900 2.5px Inter, sans-serif'; g.fillText('K-Bridge', 0, -13);
      g.font = '700 1.7px Inter, sans-serif'; g.fillText('2026-2027', 0, -10);
      g.restore();
    }

    function frame(now) {
      const dt = Math.min(.09, (now - last) / 1000 || 0); last = now;
      if (canvas.clientWidth && Math.abs(canvas.clientWidth / canvas.clientHeight - W / H) > .01) size();
      g.clearRect(0, 0, W, H);
      if (on) {
        if ((wait -= dt) <= 0) { rocket(); if (Math.random() < .35) rocket(); wait = rnd(.45, 1.1); }
        conf += dt * (small ? 22 : 42);
        while (conf > 1) { conf--; if (paper.length < 260) paper.push({ x: rnd(0, W), y: -3 * u, v: rnd(13, 25) * u, w: rnd(.8, 1.5) * u, a: rnd(0, 6), s: rnd(2, 6), k: rnd(0, 6), c: any(CONFETTI) }); }
      }
      // Шампанск
      bottles.forEach((b) => {
        b.t += dt; const m = mouth(b), rate = !on ? 0 : b.t < 4.5 ? 230 : 60, power = b.t < 4.5 ? 1 : .62;
        for (let i = rate * dt + Math.random(); i > 1; i--) {
          const a = b.a + rnd(-.17, .17), v = rnd(48, 88) * u * power;
          foam.push({ x: m.x, y: m.y, vx: Math.sin(a) * v, vy: -Math.cos(a) * v, r: rnd(.25, .95) * u, life: 0, max: rnd(.9, 1.7), c: any(GOLD) });
        }
        const c = b.cork; c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 70 * u * dt; c.r += 9 * dt;
        if (c.y < H + 5 * u) { g.save(); g.translate(c.x, c.y); g.rotate(c.r); g.fillStyle = '#D9A668'; g.fillRect(-1.3 * u, -1.8 * u, 2.6 * u, 3.6 * u); g.fillStyle = '#F3C46B'; g.fillRect(-1.6 * u, -2.4 * u, 3.2 * u, 1.2 * u); g.restore(); }
      });
      foam = foam.filter((p) => (p.life += dt) < p.max && p.y < H + u);
      foam.forEach((p) => {
        p.vy += 62 * u * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        g.globalAlpha = Math.min(1, (1 - p.life / p.max) * 1.6); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill();
      });
      g.globalAlpha = 1; bottles.forEach(bottle);
      // Салют
      g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      rockets = rockets.filter((r) => {
        r.y -= r.v * dt; g.strokeStyle = '#FFE7AE'; g.lineWidth = .4 * u; g.beginPath(); g.moveTo(r.x, r.y); g.lineTo(r.x, r.y + 5 * u); g.stroke();
        if (r.y > r.to) return true;
        burst(r.x, r.y); return false;
      });
      sparks = sparks.filter((p) => (p.life += dt) < p.max);
      const drag = Math.exp(-1.5 * dt);
      sparks.forEach((p) => {
        p.px += (p.x - p.px) * Math.min(1, dt * 14); p.py += (p.y - p.py) * Math.min(1, dt * 14);
        p.vx *= drag; p.vy = p.vy * drag + 11 * u * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        g.globalAlpha = (1 - p.life / p.max) ** .8; g.strokeStyle = p.color; g.lineWidth = .42 * u; g.beginPath(); g.moveTo(p.px, p.py); g.lineTo(p.x, p.y); g.stroke();
      });
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      // Конфетти
      paper = paper.filter((p) => p.y < H + 3 * u);
      paper.forEach((p) => {
        p.y += p.v * dt; p.a += p.s * dt; p.x += Math.sin(p.a * .5 + p.k) * 6 * u * dt;
        g.save(); g.translate(p.x, p.y); g.rotate(p.k + p.a * .35); g.scale(1, Math.cos(p.a)); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.w * .3, p.w, p.w * .6); g.restore();
      });
      raf = on || sparks.length || paper.length || foam.length ? requestAnimationFrame(frame) : 0;
      if (!raf) { bottles = []; g.clearRect(0, 0, W, H); }
    }
    return {
      start({ champagne = false } = {}) {
        size(); on = true; wait = 0;
        if (champagne) pop(); else bottles = [];
        for (let i = 0; i < (small ? 2 : 4); i++) rocket();
        if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      },
      ease() { on = false; }, // шинээр гаргахаа болиод, байгааг нь дуустал үргэлжлүүлнэ
      clear() { on = false; cancelAnimationFrame(raf); raf = 0; sparks = []; rockets = []; paper = []; foam = []; bottles = []; g.clearRect(0, 0, W, H); },
    };
  }
  window.Celebrate = Celebrate; window.Celebrate.sound = sound;
})();
