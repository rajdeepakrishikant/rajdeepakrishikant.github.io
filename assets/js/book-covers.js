/* =====================================================================
   Animated 3D book covers — Intermediate (Class 11 & 12)
   Usage:  BookCover.mount(element, 'math11' | 'math12' | 'phy11' | 'phy12')
   Every scene is drawn on a <canvas> with its own perspective projection
   (no libraries). Animation pauses off-screen and honours reduced motion.
   ===================================================================== */
(function () {
  'use strict';

  const BOOKS = {
    math11: {
      subject: 'Mathematics', cls: 'Class XI', topic: 'Conic Sections',
      bg: ['#FCE7F3', '#FEF3C7', '#DCFCE7', '#E0F2FE', '#EDE9FE'], ink: '#1E3A8A', scene: conics,
    },
    math12: {
      subject: 'Mathematics', cls: 'Class XII', topic: 'Integrals',
      bg: ['#E0F2FE', '#FCE7F3', '#FEF9C3', '#D1FAE5', '#FFE4E6'], ink: '#6D28D9', scene: integral,
    },
    phy11: {
      subject: 'Physics', cls: 'Class XI', topic: 'Gravitation',
      bg: ['#FEF3C7', '#E0E7FF', '#FCE7F3', '#CCFBF1', '#FFEDD5'], ink: '#0F766E', scene: orbit,
    },
    phy12: {
      subject: 'Physics', cls: 'Class XII', topic: 'Electromagnetic Waves',
      bg: ['#EDE9FE', '#DCFCE7', '#FFE4E6', '#FEF9C3', '#DBEAFE'], ink: '#BE185D', scene: emwave,
    },
  };

  /* ------------------------------------------------------------- styles */
  const CSS = `
  .bc{container-type:inline-size;position:relative;aspect-ratio:3/4;width:100%;border-radius:3px 12px 12px 3px;overflow:hidden;
      box-shadow:0 1px 2px rgba(15,23,42,.10),0 10px 28px rgba(15,23,42,.14);font-family:Georgia,'Times New Roman',serif;color:#0F172A;isolation:isolate}
  .bc-bg{position:absolute;inset:0;z-index:-2}
  .bc::before{content:'';position:absolute;left:0;top:0;bottom:0;width:5.5%;z-index:2;
      background:linear-gradient(90deg,rgba(15,23,42,.16),rgba(255,255,255,.35) 55%,rgba(15,23,42,.06));}
  .bc::after{content:'';position:absolute;inset:3.2% 3.2% 3.2% 8.6%;border:1px solid rgba(180,83,9,.38);border-radius:2px 8px 8px 2px;pointer-events:none}
  .bc-in{position:absolute;inset:6% 7% 5.5% 12%;display:flex;flex-direction:column}
  .bc-cls{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:4.4cqw;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#B45309}
  .bc-sub{font-size:11.5cqw;font-weight:700;line-height:1.02;margin-top:1.5cqw;letter-spacing:-.01em}
  .bc-rule{width:16cqw;height:.9cqw;border-radius:1cqw;margin-top:3cqw;background:linear-gradient(90deg,#D97706,#F59E0B)}
  .bc .bc-cv{flex:1;min-height:0;width:100%;height:auto;display:block;position:static!important;top:auto;left:auto}
  .bc-topic{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:4cqw;font-weight:700;letter-spacing:.08em;text-transform:uppercase;text-align:center;opacity:.85}
  .bc-by{font-size:4.4cqw;text-align:center;margin-top:2.5cqw;color:#334155;font-style:italic}`;
  function injectCSS() {
    if (document.getElementById('bc-css')) return;
    const s = document.createElement('style'); s.id = 'bc-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  function bgCSS(c) {
    return `radial-gradient(circle at 12% 10%, ${c[0]} 0, transparent 48%),
      radial-gradient(circle at 92% 18%, ${c[1]} 0, transparent 46%),
      radial-gradient(circle at 18% 88%, ${c[2]} 0, transparent 50%),
      radial-gradient(circle at 88% 86%, ${c[3]} 0, transparent 48%),
      radial-gradient(circle at 55% 50%, ${c[4]} 0, transparent 60%), #FFFDF7`;
  }

  /* --------------------------------------------------------- 3D camera */
  function camera(w, h, yaw, pitch, scale, cy) {
    const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), F = 5.5;
    const ox = w / 2, oy = cy != null ? cy : h / 2;
    return p => {
      const x1 = p[0] * cyw - p[2] * syw, z1 = p[0] * syw + p[2] * cyw;
      const y2 = p[1] * cp - z1 * sp, z2 = p[1] * sp + z1 * cp;
      const s = F / (F + z2);
      return [ox + x1 * s * scale, oy - y2 * s * scale, z2];
    };
  }
  function poly(ctx, pts, fill, stroke, lw) {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
  }
  function line(ctx, pts, stroke, lw, close) {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); if (close) ctx.closePath();
    ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke();
  }
  function label(ctx, text, x, y, size, color, align, weight) {
    ctx.font = `${weight || 600} ${size}px Cambria Math, Georgia, serif`;
    ctx.fillStyle = color; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y);
  }
  function arrow(ctx, a, b, color, lw, head) {
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (L < head * 0.8) return;
    ctx.beginPath(); ctx.moveTo(b[0], b[1]);
    ctx.lineTo(b[0] - head * Math.cos(ang - 0.42), b[1] - head * Math.sin(ang - 0.42));
    ctx.lineTo(b[0] - head * Math.cos(ang + 0.42), b[1] - head * Math.sin(ang + 0.42)); ctx.closePath(); ctx.fill();
  }

  /* ===================================================================
     Class XI Mathematics — a plane slicing a double cone
     y = k·x + c cuts x² + z² = y²: circle (k = 0), ellipse, parabola (k = 1), hyperbola
     =================================================================== */
  function conics(ctx, w, h, t) {
    const S = Math.min(w * 0.31, h * 0.33), P = camera(w, h, 0.5 + 0.35 * Math.sin(t * 0.25), 0.32, S, h * 0.47), H = 1.1, c = 0.42;
    const ph = (t * 0.32) % (Math.PI * 2), k = 0.8 * (1 - Math.cos(ph)); /* 0 → 1.6 → 0 */
    /* cone body: soft shaded nappes */
    [1, -1].forEach(sg => {
      const g = ctx.createLinearGradient(w * 0.3, 0, w * 0.7, 0);
      g.addColorStop(0, 'rgba(167,139,250,.30)'); g.addColorStop(0.5, 'rgba(224,242,254,.25)'); g.addColorStop(1, 'rgba(244,114,182,.28)');
      const rim = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2; rim.push(P([H * Math.cos(a), sg * H, H * Math.sin(a)])); }
      const apex = P([0, 0, 0]);
      let lx = rim[0], rx = rim[0];
      rim.forEach(p => { if (p[0] < lx[0]) lx = p; if (p[0] > rx[0]) rx = p; });
      poly(ctx, [apex, lx, rx], g); poly(ctx, rim, sg > 0 ? 'rgba(237,233,254,.55)' : 'rgba(252,231,243,.5)', '#7C3AED', 1.6);
    });
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2;
      line(ctx, [P([H * Math.cos(a), H, H * Math.sin(a)]), P([-H * Math.cos(a), -H, -H * Math.sin(a)])], 'rgba(109,40,217,.22)', 1);
    }
    [0.55, -0.55].forEach(y => { const r = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; r.push(P([Math.abs(y) * Math.cos(a), y, Math.abs(y) * Math.sin(a)])); } line(ctx, r, 'rgba(109,40,217,.25)', 1); });
    /* cutting plane */
    const R = 1.15, yc = x => k * x + c;
    poly(ctx, [P([-R, yc(-R), -R]), P([R, yc(R), -R]), P([R, yc(R), R]), P([-R, yc(-R), R])], 'rgba(52,211,153,.20)', 'rgba(5,150,105,.55)', 1.3);
    /* the conic */
    ctx.lineCap = 'round';
    let seg = [], prevT = null;
    const flush = () => { if (seg.length > 1) { line(ctx, seg, 'rgba(217,119,6,.35)', 7); line(ctx, seg, '#DB2777', 3.2); } seg = []; };
    for (let i = 0; i <= 720; i++) {
      const a = i / 720 * Math.PI * 2, d = 1 - k * Math.cos(a), tt = Math.abs(d) < 1e-4 ? 1e9 : c / d;
      if (Math.abs(tt) <= H && (prevT == null || Math.sign(tt) === Math.sign(prevT))) seg.push(P([tt * Math.cos(a), tt, tt * Math.sin(a)]));
      else { flush(); if (Math.abs(tt) <= H) seg.push(P([tt * Math.cos(a), tt, tt * Math.sin(a)])); }
      prevT = tt;
    }
    flush();
    const name = k < 0.03 ? 'circle' : k < 0.97 ? 'ellipse' : k < 1.03 ? 'parabola' : 'hyperbola';
    label(ctx, name, w / 2, h * 0.96, Math.max(8, w * 0.062), '#BE185D', 'center', 700);
  }

  /* ===================================================================
     Class XII Mathematics — Riemann sums rising to the definite integral
     =================================================================== */
  function integral(ctx, w, h, t) {
    const S = Math.min(w * 0.27, h * 0.36), P = camera(w, h, -0.55 + 0.18 * Math.sin(t * 0.3), 0.38, S, h * 0.6);
    const f = x => 0.45 + 0.55 * Math.sin(1.05 * x + 0.35) + 0.12 * Math.sin(3 * x);
    const a = 0, b = 3, X = x => x - 1.5, D = 0.32;
    const ns = [3, 4, 6, 8, 12, 16, 24, 32], n = ns[Math.floor(t / 1.3) % ns.length], dx = (b - a) / n;
    /* floor grid */
    for (let i = 0; i <= 6; i++) { const x = X(a + i * 0.5); line(ctx, [P([x, 0, -D]), P([x, 0, D])], 'rgba(100,116,139,.25)', 1); }
    line(ctx, [P([X(a) - 0.2, 0, D]), P([X(b) + 0.35, 0, D])], '#64748B', 1.4);
    line(ctx, [P([X(a), 0, D]), P([X(a), 1.45, D])], '#64748B', 1.4);
    /* bars, far to near */
    const pal = ['#F9A8D4', '#FDE68A', '#86EFAC', '#93C5FD', '#C4B5FD', '#FDBA74'];
    const bars = [];
    for (let i = 0; i < n; i++) {
      const x0 = X(a + i * dx), x1 = X(a + (i + 1) * dx), y = f(a + (i + 0.5) * dx);
      const v = [[x0, 0, -D], [x1, 0, -D], [x1, y, -D], [x0, y, -D], [x0, 0, D], [x1, 0, D], [x1, y, D], [x0, y, D]].map(P);
      bars.push({ v, z: P([(x0 + x1) / 2, y / 2, 0])[2], col: pal[i % pal.length] });
    }
    bars.sort((p, q) => q.z - p.z);
    const faces = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 4, 7, 3], [1, 5, 6, 2], [3, 2, 6, 7]];
    bars.forEach(bar => {
      faces.map(fc => ({ fc, z: fc.reduce((s, j) => s + bar.v[j][2], 0) / 4 })).sort((p, q) => q.z - p.z)
        .forEach(({ fc }, j) => poly(ctx, fc.map(i => bar.v[i]), bar.col, 'rgba(15,23,42,.35)', 0.8));
    });
    /* the curve as a ribbon on top */
    const top = [], back = [];
    for (let i = 0; i <= 80; i++) { const x = a + i / 80 * (b - a); top.push(P([X(x), f(x), D])); back.push(P([X(x), f(x), -D])); }
    poly(ctx, top.concat(back.slice().reverse()), 'rgba(219,39,119,.12)');
    line(ctx, back, 'rgba(190,24,93,.45)', 1.6);
    ctx.lineCap = 'round'; line(ctx, top, '#BE185D', 3.2);
    /* readout */
    let sum = 0; for (let i = 0; i < n; i++) sum += f(a + (i + 0.5) * dx) * dx;
    let ex = 0; for (let i = 0; i < 2000; i++) ex += f(a + (i + 0.5) * (b - a) / 2000) * (b - a) / 2000;
    const fs = Math.max(8, w * 0.058);
    label(ctx, `n = ${n}`, w * 0.06, h * 0.08, fs, '#6D28D9', 'left', 700);
    label(ctx, `Σ f(x)Δx = ${sum.toFixed(3)}`, w * 0.5, h * 0.82, fs, '#0F172A', 'center', 600);
    label(ctx, `→  ∫ f(x) dx = ${ex.toFixed(3)}`, w * 0.5, h * 0.82 + fs * 1.35, fs * 0.9, '#BE185D', 'center', 700);
  }

  /* ===================================================================
     Class XI Physics — Kepler orbit: equal areas in equal times
     =================================================================== */
  function orbit(ctx, w, h, t) {
    const S = Math.min(w * 0.3, h * 0.42), P0 = camera(w, h, 0.25 * Math.sin(t * 0.2), 0.95, S, h * 0.46), P = p => P0([p[0] + 0.84, p[1], p[2]]);
    const A = 1.35, e = 0.62, B = A * Math.sqrt(1 - e * e);
    const pos = M => { let E = M; for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return [A * (Math.cos(E) - e), 0, B * Math.sin(E)]; };
    /* orbital plane rings */
    for (let r = 0.5; r <= 1.9; r += 0.45) { const pts = []; for (let i = 0; i <= 60; i++) { const q = i / 60 * Math.PI * 2; pts.push(P([r * Math.cos(q) - 0.3, 0, r * Math.sin(q)])); } line(ctx, pts, 'rgba(99,102,241,.13)', 1); }
    const path = []; for (let i = 0; i <= 120; i++) { const E = i / 120 * Math.PI * 2; path.push(P([A * (Math.cos(E) - e), 0, B * Math.sin(E)])); }
    poly(ctx, path, 'rgba(224,231,255,.45)'); line(ctx, path, '#0F766E', 2, true);
    /* swept wedges: equal time slices */
    const M = (t * 0.55) % (Math.PI * 2), sun = P([0, 0, 0]), W = 0.7;
    const wedge = (m0, col) => { const pts = [sun]; for (let i = 0; i <= 24; i++) pts.push(P(pos(m0 + i / 24 * W))); poly(ctx, pts, col, 'rgba(15,23,42,.25)', 0.8); };
    wedge(Math.PI - W / 2, 'rgba(253,230,138,.65)');
    wedge(M - W, 'rgba(244,114,182,.5)');
    /* sun and planet, painter order */
    const pl = P(pos(M));
    const drawSun = () => {
      const r = S * 0.17, g = ctx.createRadialGradient(sun[0] - r * 0.3, sun[1] - r * 0.3, r * 0.1, sun[0], sun[1], r * 1.8);
      g.addColorStop(0, '#FFFBEB'); g.addColorStop(0.35, '#FCD34D'); g.addColorStop(0.6, 'rgba(251,146,60,.55)'); g.addColorStop(1, 'rgba(251,146,60,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sun[0], sun[1], r * 1.8, 0, Math.PI * 2); ctx.fill();
    };
    const drawPlanet = () => {
      const r = S * 0.07 * (5.5 / (5.5 + pl[2])), g = ctx.createRadialGradient(pl[0] - r * 0.4, pl[1] - r * 0.4, r * 0.1, pl[0], pl[1], r);
      g.addColorStop(0, '#E0F2FE'); g.addColorStop(0.5, '#38BDF8'); g.addColorStop(1, '#1E40AF');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(pl[0], pl[1], r, 0, Math.PI * 2); ctx.fill();
      const ah = P(pos(M + 0.02)), vx = ah[0] - pl[0], vy = ah[1] - pl[1], L = Math.hypot(vx, vy) || 1;
      const sp = Math.min(S * 0.5, S * 0.012 / Math.max(0.0001, 0.02) * Math.hypot(...pos(M + 0.02).map((v, i) => v - pos(M)[i])) * 1.6);
      arrow(ctx, pl, [pl[0] + vx / L * sp, pl[1] + vy / L * sp], '#D97706', 2.2, 8);
    };
    if (pl[2] > 0) { drawPlanet(); drawSun(); } else { drawSun(); drawPlanet(); }
    const fs = Math.max(8, w * 0.056);
    if (w >= 190) label(ctx, 'equal areas in equal times', w / 2, h * 0.95, fs, '#0F766E', 'center', 700);
  }

  /* ===================================================================
     Class XII Physics — an electromagnetic wave: E ⟂ B ⟂ direction of travel
     =================================================================== */
  function emwave(ctx, w, h, t) {
    const S = Math.min(w * 0.27, h * 0.4), P = camera(w, h, -0.75 + 0.2 * Math.sin(t * 0.25), 0.32, S, h * 0.46);
    const L = 1.75, A = 0.72, kk = 2.6, ph = t * 2.2, N = 34;
    line(ctx, [P([-L, 0, 0]), P([L, 0, 0])], '#475569', 1.6);
    arrow(ctx, P([L - 0.05, 0, 0]), P([L + 0.3, 0, 0]), '#475569', 1.6, 9);
    const Ec = [], Bc = [];
    for (let i = 0; i <= 140; i++) { const x = -L + i / 140 * 2 * L, s = Math.sin(kk * x - ph); Ec.push(P([x, A * s, 0])); Bc.push(P([x, 0, A * s])); }
    /* field sheets */
    const sheet = (curve, axisPts, col) => poly(ctx, curve.concat(axisPts.slice().reverse()), col);
    const axis = []; for (let i = 0; i <= 140; i++) axis.push(P([-L + i / 140 * 2 * L, 0, 0]));
    sheet(Bc, axis, 'rgba(147,197,253,.30)'); sheet(Ec, axis, 'rgba(249,168,212,.30)');
    for (let i = 0; i < N; i++) {
      const x = -L + (i + 0.5) / N * 2 * L, s = Math.sin(kk * x - ph), o = P([x, 0, 0]);
      line(ctx, [o, P([x, 0, A * s])], 'rgba(37,99,235,.75)', 1.6);
      line(ctx, [o, P([x, A * s, 0])], 'rgba(219,39,119,.8)', 1.6);
    }
    ctx.lineCap = 'round'; line(ctx, Bc, '#2563EB', 2.8); line(ctx, Ec, '#DB2777', 2.8);
    const fs = Math.max(8, w * 0.065), xl = -L + 0.1, sE = Math.sin(kk * xl - ph);
    const pe = P([-L - 0.15, A + 0.12, 0]), pb = P([-L - 0.15, 0, A + 0.2]), pc = P([L + 0.42, 0.12, 0]);
    label(ctx, 'E', pe[0], pe[1], fs, '#DB2777', 'center', 700);
    label(ctx, 'B', pb[0], pb[1], fs, '#2563EB', 'center', 700);
    label(ctx, 'c', pc[0], pc[1], fs, '#475569', 'center', 700);
    label(ctx, 'E ⟂ B ⟂ c', w / 2, h * 0.95, Math.max(8, w * 0.056), '#BE185D', 'center', 700);
    return sE;
  }

  /* ------------------------------------------------------------- mount */
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mount(el, id, opts) {
    const bk = BOOKS[id]; if (!bk) return;
    opts = opts || {};
    injectCSS();
    el.innerHTML = `<div class="bc" role="img" aria-label="${bk.subject} ${bk.cls} book cover: ${bk.topic}">
      <div class="bc-bg" style="background:${bgCSS(bk.bg)}"></div>
      <div class="bc-in"><div class="bc-cls">${bk.cls}</div><div class="bc-sub" style="color:${bk.ink}">${bk.subject}</div><div class="bc-rule"></div>
      <canvas class="bc-cv"></canvas><div class="bc-topic" style="color:${bk.ink}">${bk.topic}</div>${opts.byline === false ? '' : '<div class="bc-by">Dr. Rishikant Rajdeepak</div>'}</div></div>`;
    const cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
    let W = 0, H = 0, visible = true, raf = 0;
    const t0 = performance.now() - (opts.offset || 0) * 1000;
    function size() {
      const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = Math.max(1, Math.round(W * d)); cv.height = Math.max(1, Math.round(H * d));
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    function frame(now) {
      if (!W) size();
      ctx.clearRect(0, 0, W, H);
      bk.scene(ctx, W, H, reduce ? 6 : (now - t0) / 1000);
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    }
    size();
    if (window.ResizeObserver) new ResizeObserver(() => { size(); if (reduce || !visible) frame(performance.now()); }).observe(cv);
    if (window.IntersectionObserver) new IntersectionObserver(es => {
      const v = es[0].isIntersecting;
      if (v && !visible) { visible = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
      visible = v;
    }).observe(el);
    raf = requestAnimationFrame(frame);
  }

  window.BookCover = { mount, books: BOOKS };
})();
