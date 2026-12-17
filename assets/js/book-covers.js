/* =====================================================================
   Animated book covers — Intermediate (Class 11 & 12)
   Usage:  BookCover.mount(element, 'math11' | 'math12' | 'phy11' | 'phy12')
   Style follows the homepage cards: one light tint per book, a thin border
   in a deeper shade of the same hue, dark text, a small coloured tag.
   Scenes are drawn live on a <canvas> (not a GIF): no libraries, no text
   inside the picture. Animation pauses off-screen and honours reduced motion.
   ===================================================================== */
(function () {
  'use strict';

  /* tint → tint2: background wash · line: border · tag: label colour · c1/c2: picture colours */
  const BOOKS = {
    math11: { subject: 'Mathematics', cls: 'Class XI', alt: 'a plane slicing a double cone',
      tint: '#EFF6FF', tint2: '#F5F3FF', line: '#BFDBFE', tag: '#1D4ED8', scene: conics },
    math12: { subject: 'Mathematics', cls: 'Class XII', alt: 'rectangles filling the area under a curve',
      tint: '#F0FDF4', tint2: '#F0F9FF', line: '#BBF7D0', tag: '#047857', scene: integral },
    phy11:  { subject: 'Physics', cls: 'Class XI', alt: 'a planet orbiting the Sun',
      tint: '#FFF7ED', tint2: '#FEFCE8', line: '#FED7AA', tag: '#B45309', scene: orbit },
    phy12:  { subject: 'Physics', cls: 'Class XII', alt: 'an electromagnetic wave',
      tint: '#FAF5FF', tint2: '#FDF2F8', line: '#E9D5FF', tag: '#7E22CE', scene: emwave },
    crypto: { subject: 'Mathematics for Cryptography', cls: '', alt: 'two points on an elliptic curve being added',
      tint: '#FFFBEB', tint2: '#F8FAFC', line: '#FDE68A', tag: '#92400E', scene: ecadd, small: true },
    acm: { subject: 'Applied Computational Mathematics', cls: '', alt: 'a turning surface with a path running downhill along the gradient',
      tint: '#F0F9FF', tint2: '#F8FAFC', line: '#BAE6FD', tag: '#0369A1', scene: surfdescent, small: true },
  };

  /* ------------------------------------------------------------- styles */
  const CSS = `
  .bc{container-type:inline-size;position:relative;aspect-ratio:3/4;width:100%;border-radius:4px 12px 12px 4px;overflow:hidden;
      border:1px solid var(--bc-line);box-sizing:border-box;
      box-shadow:0 1px 2px rgba(15,23,42,.05),0 8px 22px rgba(15,23,42,.07);color:#0F172A;isolation:isolate}
  .bc-bg{position:absolute;inset:0;z-index:-2}
  .bc::before{content:'';position:absolute;left:0;top:0;bottom:0;width:5%;z-index:2;
      background:linear-gradient(90deg,rgba(15,23,42,.06),rgba(255,255,255,.6) 60%,rgba(15,23,42,.03));border-right:1px solid var(--bc-line)}
  .bc-in{position:absolute;inset:8% 8% 6% 13%;display:flex;flex-direction:column}
  .bc-cls{font-family:ui-monospace,'Cascadia Mono',Consolas,monospace;font-size:3.9cqw;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--bc-tag)}
  .bc-sub{font-family:Georgia,'Times New Roman',serif;font-size:10.5cqw;font-weight:600;line-height:1.05;margin-top:2cqw;color:#0F172A}
  .bc-rule{width:14cqw;height:2px;border-radius:2px;margin-top:3.5cqw;background:var(--bc-line)}
  .bc .bc-cv{flex:1;min-height:0;width:100%;height:auto;display:block;position:static!important;top:auto;left:auto;margin:2cqw 0}
  .bc-by{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:3.9cqw;font-weight:400;text-align:center;color:#64748B}`;
  function injectCSS() {
    if (document.getElementById('bc-css')) return;
    const s = document.createElement('style'); s.id = 'bc-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  /* --------------------------------------------------------- drawing kit */
  function camera(w, h, yaw, pitch, scale, cy, cx) {
    const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), F = 5.5;
    const ox = cx != null ? cx : w / 2, oy = cy != null ? cy : h / 2;
    return p => {
      const x1 = p[0] * cyw - p[2] * syw, z1 = p[0] * syw + p[2] * cyw;
      const y2 = p[1] * cp - z1 * sp, z2 = p[1] * sp + z1 * cp;
      const s = F / (F + z2);
      return [ox + x1 * s * scale, oy - y2 * s * scale, z2];
    };
  }
  function path(ctx, pts, close) { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); if (close) ctx.closePath(); }
  function fill(ctx, pts, col) { path(ctx, pts, true); ctx.fillStyle = col; ctx.fill(); }
  function stroke(ctx, pts, col, lw, close) { path(ctx, pts, close); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
  function arrow(ctx, a, b, col, lw, head) {
    stroke(ctx, [a, b], col, lw);
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < head) return;
    fill(ctx, [b, [b[0] - head * Math.cos(ang - 0.45), b[1] - head * Math.sin(ang - 0.45)], [b[0] - head * Math.cos(ang + 0.45), b[1] - head * Math.sin(ang + 0.45)]], col);
  }
  const ring = (P, r, y, n) => { const o = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; o.push(P([r * Math.cos(a), y, r * Math.sin(a)])); } return o; };

  /* ===================================================================
     Class XI Mathematics — a tilting plane slices a double cone:
     circle → ellipse → parabola → hyperbola and back
     =================================================================== */
  function conics(ctx, w, h, t) {
    const S = Math.min(w * 0.32, h * 0.36), P = camera(w, h, 0.5 + 0.35 * Math.sin(t * 0.25), 0.32, S, h * 0.5), H = 1.1, c = 0.42;
    const k = 0.8 * (1 - Math.cos((t * 0.32) % (Math.PI * 2)));
    [1, -1].forEach(sg => {
      const rim = ring(P, H, sg * H, 48), apex = P([0, 0, 0]);
      let lx = rim[0], rx = rim[0]; rim.forEach(p => { if (p[0] < lx[0]) lx = p; if (p[0] > rx[0]) rx = p; });
      fill(ctx, [apex, lx, rx], 'rgba(147,197,253,.16)');
      fill(ctx, rim, 'rgba(219,234,254,.45)'); stroke(ctx, rim, '#93C5FD', 1.3, true);
    });
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; stroke(ctx, [P([H * Math.cos(a), H, H * Math.sin(a)]), P([-H * Math.cos(a), -H, -H * Math.sin(a)])], 'rgba(96,165,250,.22)', 0.9); }
    [0.55, -0.55].forEach(y => stroke(ctx, ring(P, Math.abs(y), y, 40), 'rgba(96,165,250,.22)', 0.9));
    const R = 1.15, yc = x => k * x + c;
    const plane = [P([-R, yc(-R), -R]), P([R, yc(R), -R]), P([R, yc(R), R]), P([-R, yc(-R), R])];
    fill(ctx, plane, 'rgba(253,230,138,.32)'); stroke(ctx, plane, 'rgba(245,158,11,.45)', 1, true);
    let seg = [], prevT = null;
    const flush = () => { if (seg.length > 1) { stroke(ctx, seg, 'rgba(244,114,182,.22)', 6); stroke(ctx, seg, '#EC4899', 2.2); } seg = []; };
    for (let i = 0; i <= 720; i++) {
      const a = i / 720 * Math.PI * 2, d = 1 - k * Math.cos(a), tt = Math.abs(d) < 1e-4 ? 1e9 : c / d;
      const ok = Math.abs(tt) <= H;
      if (ok && (prevT == null || Math.sign(tt) === Math.sign(prevT))) seg.push(P([tt * Math.cos(a), tt, tt * Math.sin(a)]));
      else { flush(); if (ok) seg.push(P([tt * Math.cos(a), tt, tt * Math.sin(a)])); }
      prevT = tt;
    }
    flush();
  }

  /* ===================================================================
     Class XII Mathematics — 2D: rectangles under a curve multiply and
     close in on the area (Riemann sums → definite integral)
     =================================================================== */
  function integral(ctx, w, h, t) {
    const f = x => 0.42 + 0.5 * Math.sin(1.05 * x + 0.35) + 0.1 * Math.sin(3 * x);
    const a = 0, b = 3, padL = w * 0.1, padR = w * 0.06, base = h * 0.82, top = h * 0.1;
    const X = x => padL + (x - a) / (b - a) * (w - padL - padR), Y = y => base - y / 1.3 * (base - top);
    const ns = [2, 4, 8, 16, 32], step = 1.8, idx = Math.floor(t / step) % ns.length, frac = (t % step) / step;
    const curve = []; for (let i = 0; i <= 120; i++) { const x = a + i / 120 * (b - a); curve.push([X(x), Y(f(x))]); }
    /* exact area, very light */
    fill(ctx, [[X(a), base]].concat(curve, [[X(b), base]]), 'rgba(209,250,229,.55)');
    /* rectangles: fade from previous n to current n */
    const bars = (n, alpha) => {
      const dx = (b - a) / n;
      for (let i = 0; i < n; i++) {
        const x0 = a + i * dx, y = f(x0 + dx / 2), r = [[X(x0), base], [X(x0 + dx), base], [X(x0 + dx), Y(y)], [X(x0), Y(y)]];
        fill(ctx, r, `rgba(134,239,172,${0.5 * alpha})`); stroke(ctx, r, `rgba(16,185,129,${0.55 * alpha})`, 1, true);
      }
    };
    const fade = Math.min(1, frac / 0.25);
    if (fade < 1) bars(ns[(idx + ns.length - 1) % ns.length], 1 - fade);
    bars(ns[idx], fade);
    /* axes and curve */
    stroke(ctx, [[padL - 6, base], [w - padR * 0.4, base]], '#CBD5E1', 1.2);
    stroke(ctx, [[padL, base + 4], [padL, top - 6]], '#CBD5E1', 1.2);
    stroke(ctx, curve, '#10B981', 2.4);
    [[X(a), base], [X(b), base]].forEach(p => { ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, Math.PI * 2); ctx.fillStyle = '#059669'; ctx.fill(); });
  }

  /* ===================================================================
     Class XI Physics — a planet on an elliptical orbit sweeping equal
     areas in equal times
     =================================================================== */
  function orbit(ctx, w, h, t) {
    const S = Math.min(w * 0.31, h * 0.44), P0 = camera(w, h, 0.25 * Math.sin(t * 0.2), 0.95, S, h * 0.5), P = p => P0([p[0] + 0.84, p[1], p[2]]);
    const A = 1.35, e = 0.62, B = A * Math.sqrt(1 - e * e);
    const pos = M => { let E = M; for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return [A * (Math.cos(E) - e), 0, B * Math.sin(E)]; };
    for (let r = 0.5; r <= 1.9; r += 0.45) { const pts = []; for (let i = 0; i <= 60; i++) { const q = i / 60 * Math.PI * 2; pts.push(P([r * Math.cos(q) - 0.3, 0, r * Math.sin(q)])); } stroke(ctx, pts, 'rgba(251,146,60,.13)', 1); }
    const orb = []; for (let i = 0; i <= 120; i++) { const E = i / 120 * Math.PI * 2; orb.push(P([A * (Math.cos(E) - e), 0, B * Math.sin(E)])); }
    fill(ctx, orb, 'rgba(255,237,213,.45)'); stroke(ctx, orb, '#FDBA74', 1.6, true);
    const M = (t * 0.55) % (Math.PI * 2), sun = P([0, 0, 0]), W = 0.7;
    const wedge = (m0, col, ln) => { const pts = [sun]; for (let i = 0; i <= 24; i++) pts.push(P(pos(m0 + i / 24 * W))); fill(ctx, pts, col); stroke(ctx, pts, ln, 0.8, true); };
    wedge(Math.PI - W / 2, 'rgba(191,219,254,.55)', 'rgba(96,165,250,.45)');
    wedge(M - W, 'rgba(251,207,232,.6)', 'rgba(236,72,153,.4)');
    const pl = P(pos(M));
    const drawSun = () => {
      const r = S * 0.16, g = ctx.createRadialGradient(sun[0] - r * 0.3, sun[1] - r * 0.3, r * 0.1, sun[0], sun[1], r * 1.7);
      g.addColorStop(0, '#FFFBEB'); g.addColorStop(0.4, '#FDE68A'); g.addColorStop(0.65, 'rgba(253,186,116,.45)'); g.addColorStop(1, 'rgba(253,186,116,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sun[0], sun[1], r * 1.7, 0, Math.PI * 2); ctx.fill();
    };
    const drawPlanet = () => {
      const r = S * 0.065 * (5.5 / (5.5 + pl[2])), g = ctx.createRadialGradient(pl[0] - r * 0.4, pl[1] - r * 0.4, r * 0.1, pl[0], pl[1], r);
      g.addColorStop(0, '#F0F9FF'); g.addColorStop(0.55, '#7DD3FC'); g.addColorStop(1, '#3B82F6');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(pl[0], pl[1], r, 0, Math.PI * 2); ctx.fill();
      const p2 = pos(M + 0.02), p1 = pos(M), ah = P(p2), vx = ah[0] - pl[0], vy = ah[1] - pl[1], L = Math.hypot(vx, vy) || 1;
      const sp = Math.min(S * 0.45, S * 0.6 * Math.hypot(p2[0] - p1[0], p2[2] - p1[2]) / 0.02 * 0.35);
      arrow(ctx, pl, [pl[0] + vx / L * sp, pl[1] + vy / L * sp], 'rgba(217,119,6,.75)', 1.6, 7);
    };
    if (pl[2] > 0) { drawPlanet(); drawSun(); } else { drawSun(); drawPlanet(); }
  }

  /* ===================================================================
     Class XII Physics — an electromagnetic wave: E and B oscillate at
     right angles to each other and to the direction of travel
     =================================================================== */
  function emwave(ctx, w, h, t) {
    const S = Math.min(w * 0.28, h * 0.42), P = camera(w, h, -0.75 + 0.2 * Math.sin(t * 0.25), 0.32, S, h * 0.5);
    const L = 1.75, A = 0.72, kk = 2.6, ph = t * 2.2, N = 34;
    const axis = [], Ec = [], Bc = [];
    for (let i = 0; i <= 140; i++) { const x = -L + i / 140 * 2 * L, s = Math.sin(kk * x - ph); axis.push(P([x, 0, 0])); Ec.push(P([x, A * s, 0])); Bc.push(P([x, 0, A * s])); }
    fill(ctx, Bc.concat(axis.slice().reverse()), 'rgba(191,219,254,.38)');
    fill(ctx, Ec.concat(axis.slice().reverse()), 'rgba(233,213,255,.45)');
    for (let i = 0; i < N; i++) {
      const x = -L + (i + 0.5) / N * 2 * L, s = Math.sin(kk * x - ph), o = P([x, 0, 0]);
      stroke(ctx, [o, P([x, 0, A * s])], 'rgba(96,165,250,.45)', 1);
      stroke(ctx, [o, P([x, A * s, 0])], 'rgba(192,132,252,.5)', 1);
    }
    stroke(ctx, axis, '#CBD5E1', 1.3);
    arrow(ctx, P([L - 0.05, 0, 0]), P([L + 0.32, 0, 0]), '#94A3B8', 1.3, 8);
    stroke(ctx, Bc, '#60A5FA', 2.2); stroke(ctx, Ec, '#C084FC', 2.2);
  }

  /* ===================================================================
     Mathematics for Cryptography — adding points on the elliptic curve
     y² = x³ − x + 1: the line through P and Q meets the curve again, and
     the reflection of that point in the x-axis is P + Q. Q slides along
     the curve, so the line and the sum move with it.
     =================================================================== */
  function ecadd(ctx, w, h, t) {
    const x0 = -1.6, x1 = 2.1, yM = 2.95, f = x => x * x * x - x + 1, r0 = -1.3247;
    const X = x => w * 0.08 + (x - x0) / (x1 - x0) * w * 0.84, Y = y => h / 2 - y / yM * h * 0.47;
    const dot = (p, r, col) => { ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), r, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); };
    stroke(ctx, [[X(x0), Y(0)], [X(x1), Y(0)]], '#E2E8F0', 1.1);
    stroke(ctx, [[X(0), Y(-yM)], [X(0), Y(yM)]], '#E2E8F0', 1.1);
    const up = [], lo = [];
    for (let i = 0; i <= 160; i++) { const u = i / 160, x = r0 + (x1 - r0) * u * u, y = Math.sqrt(Math.max(0, f(x))); up.push([X(x), Y(y)]); lo.push([X(x), Y(-y)]); }
    const curve = lo.reverse().concat(up);
    stroke(ctx, curve, 'rgba(253,230,138,.7)', 6); stroke(ctx, curve, '#B45309', 2.2);
    const xp = -1.2, P = [xp, -Math.sqrt(f(xp))], xq = 1.1 + 0.7 * Math.sin(t * 0.45), Q = [xq, Math.sqrt(f(xq))];
    const L = (Q[1] - P[1]) / (Q[0] - P[0]), x3 = L * L - P[0] - Q[0], y3 = P[1] + L * (x3 - P[0]), S = [x3, -y3];
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    stroke(ctx, [[X(x0), Y(P[1] + L * (x0 - P[0]))], [X(x1), Y(P[1] + L * (x1 - P[0]))]], 'rgba(30,58,138,.55)', 1.4);
    ctx.setLineDash([4, 4]); stroke(ctx, [[X(x3), Y(y3)], [X(x3), Y(-y3)]], 'rgba(190,24,93,.6)', 1.3); ctx.setLineDash([]);
    ctx.restore();
    dot([x3, y3], 3.2, '#94A3B8');
    dot(P, 4.2, '#1E3A8A'); dot(Q, 4.2, '#1E3A8A');
    dot(S, 7, 'rgba(244,114,182,.3)'); dot(S, 4.6, '#BE185D');
  }

  /* ===================================================================
     Applied Computational Mathematics — the surface
     z = 0.35(x² + 2y²) − 0.5 e^{−(x−0.6)² − (y+0.4)²·2} turns slowly; a point
     runs downhill along −∇z from a corner, and its shadow traces the
     same path across the level curves on the floor.
     =================================================================== */
  function surfdescent(ctx, w, h, t) {
    const S = Math.min(w * 0.3, h * 0.36), P = camera(w, h, 0.6 + 0.5 * Math.sin(t * 0.18), 0.5, S, h * 0.56);
    const f = (x, y) => 0.22 * (x * x + 2 * y * y) - 0.55 * Math.exp(-((x - 0.5) ** 2) - 2 * (y + 0.3) ** 2);
    const R = 1.4, n = 18, base = -0.75, Q = (x, y, z) => P([x, z, y]);
    const g = (x, y) => [0.44 * x + 1.1 * (x - 0.5) * Math.exp(-((x - 0.5) ** 2) - 2 * (y + 0.3) ** 2), 0.88 * y + 2.2 * (y + 0.3) * Math.exp(-((x - 0.5) ** 2) - 2 * (y + 0.3) ** 2)];
    /* floor with level curves */
    fill(ctx, [Q(-R, -R, base), Q(R, -R, base), Q(R, R, base), Q(-R, R, base)], 'rgba(224,242,254,.5)');
    [-0.3, -0.15, 0, 0.2, 0.45].forEach(L => {
      for (let i = 0; i < 64; i++) for (let j = 0; j < 64; j++) {
        const x = -R + 2 * R * i / 64, y = -R + 2 * R * j / 64, d = 2 * R / 64, a = f(x, y) - L, b = f(x + d, y) - L, c = f(x, y + d) - L;
        if (a * b < 0) { const s = a / (a - b), p = Q(x + s * d, y, base); ctx.fillStyle = 'rgba(14,116,144,.35)'; ctx.fillRect(p[0], p[1], 1.1, 1.1); }
        if (a * c < 0) { const s = a / (a - c), p = Q(x, y + s * d, base); ctx.fillStyle = 'rgba(14,116,144,.35)'; ctx.fillRect(p[0], p[1], 1.1, 1.1); }
      }
    });
    /* the surface: quads painted back to front */
    const quads = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x0 = -R + 2 * R * i / n, x1 = x0 + 2 * R / n, y0 = -R + 2 * R * j / n, y1 = y0 + 2 * R / n;
      const c = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => Q(x, y, f(x, y)));
      quads.push({ c, d: (c[0][2] + c[2][2]) / 2, z: f((x0 + x1) / 2, (y0 + y1) / 2) });
    }
    quads.sort((a, b) => b.d - a.d);
    quads.forEach(q => { const k = Math.max(0, Math.min(1, (q.z + 0.4) / 1.3)); fill(ctx, q.c, `rgba(${Math.round(56 + 150 * k)},${Math.round(150 + 60 * k)},${Math.round(200 - 30 * k)},.62)`); stroke(ctx, q.c, 'rgba(255,255,255,.5)', 0.6, true); });
    /* the descent */
    const T = (t * 0.5) % 6, steps = Math.floor(T / 6 * 70);
    let x = -1.25, y = 1.15; const path = [[x, y]];
    for (let k = 0; k < steps; k++) { const [gx, gy] = g(x, y); x -= 0.09 * gx; y -= 0.09 * gy; path.push([x, y]); }
    stroke(ctx, path.map(([a, b]) => Q(a, b, base)), 'rgba(190,24,93,.45)', 1.4);
    stroke(ctx, path.map(([a, b]) => Q(a, b, f(a, b) + 0.02)), '#BE185D', 2.2);
    const e = Q(x, y, f(x, y) + 0.02); ctx.beginPath(); ctx.arc(e[0], e[1], 4.2, 0, Math.PI * 2); ctx.fillStyle = '#BE185D'; ctx.fill();
  }

  /* ------------------------------------------------------------- mount */
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mount(el, id, opts) {
    const bk = BOOKS[id]; if (!bk) return;
    opts = opts || {};
    injectCSS();
    el.innerHTML = `<div class="bc" role="img" aria-label="${bk.subject}${bk.cls ? ' ' + bk.cls : ''} book cover showing ${bk.alt}" style="--bc-line:${bk.line};--bc-tag:${bk.tag}">
      <div class="bc-bg" style="background:radial-gradient(circle at 78% 22%, rgba(255,255,255,.85) 0, transparent 55%), linear-gradient(160deg, ${bk.tint} 0%, ${bk.tint2} 100%)"></div>
      <div class="bc-in">${bk.cls ? `<div class="bc-cls">${bk.cls}</div>` : ''}<div class="bc-sub"${bk.small ? ' style="font-size:8.2cqw"' : ''}>${bk.subject}</div><div class="bc-rule"></div>
      <canvas class="bc-cv"></canvas>${opts.byline === false ? '' : '<div class="bc-by">Dr. Rishikant Rajdeepak</div>'}</div></div>`;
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
