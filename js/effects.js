/* =========================================================
   MS FLOWERS: рушій ефектів. Без бібліотек, один requestAnimationFrame.
   app.js викликає методи window.MSFX у ключові моменти.
   ?still у адресі або «зменшити рух» у системі вимикають анімацію.
   ========================================================= */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const OFF = RM || new URLSearchParams(location.search).has("still");
  const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;
  const TAU = Math.PI * 2;

  /* порядок збігається з BQ в app.js: тюльпани, троянди, еустоми, іриси, хризантеми */
  const SCENES = [
    { word: "Тюльпани", c: "#eef1fd", e: "#c6d1f0", ink: "#17233f", dark: 0, shape: "long" },
    { word: "Троянди", c: "#24504a", e: "#0b1c1c", ink: "#f6efe8", dark: 1, shape: "round" },
    { word: "Еустоми", c: "#faedf1", e: "#e0bccb", ink: "#3b1a37", dark: 0, shape: "round" },
    { word: "Іриси", c: "#2a2d6b", e: "#090a22", ink: "#f3f0ff", dark: 1, shape: "long" },
    { word: "Хризантеми", c: "#fdf3e4", e: "#ecd0ad", ink: "#2b2434", dark: 0, shape: "thin" },
    { word: "MS Flowers", c: "#fdfaf5", e: "#e6dfd3", ink: "#241c1e", dark: 0, shape: "round" },
  ];
  const NS = SCENES.length;
  const LEAF = "#7f9a86";

  /* ---------- дрібні помічники ---------- */
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[(Math.random() * a.length) | 0];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lin = (t) => t;
  const io = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const rgb = (h) => {
    const n = parseInt(h.slice(1), 16);
    return [n >> 16, (n >> 8) & 255, n & 255];
  };
  const mix = (h, to, p) => {
    const a = rgb(h);
    return `rgb(${a.map((v, i) => Math.round(lerp(v, to[i], p))).join(",")})`;
  };
  const light = (h, p) => mix(h, [255, 255, 255], p);
  const dark = (h, p) => mix(h, [30, 6, 18], p);
  const tween = (ms, ease, fn) =>
    new Promise((res) => {
      const t0 = performance.now();
      const step = (now) => {
        const t = clamp((now - t0) / ms);
        fn(ease(t));
        t < 1 ? requestAnimationFrame(step) : res();
      };
      requestAnimationFrame(step);
    });

  /* ---------- пелюстки: малюються раз і кешуються ---------- */
  const cache = {};
  const mkCanvas = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  function outline(x, shape) {
    x.beginPath();
    x.moveTo(0, 54);
    if (shape === "round") {
      x.bezierCurveTo(-24, 47, -53, 18, -47, -14);
      x.bezierCurveTo(-42, -40, -22, -51, -6, -50);
      x.bezierCurveTo(6, -54, 34, -47, 45, -17);
      x.bezierCurveTo(54, 14, 26, 46, 0, 54);
    } else if (shape === "long") {
      x.bezierCurveTo(-24, 40, -36, -6, -20, -36);
      x.bezierCurveTo(-13, -50, -4, -54, 2, -56);
      x.bezierCurveTo(12, -50, 30, -26, 28, 2);
      x.bezierCurveTo(26, 28, 14, 46, 0, 54);
    } else if (shape === "thin") {
      x.bezierCurveTo(-12, 34, -17, -16, -10, -44);
      x.bezierCurveTo(-6, -56, 6, -56, 10, -44);
      x.bezierCurveTo(18, -12, 12, 36, 0, 54);
    } else {
      x.bezierCurveTo(-30, 34, -30, -14, 0, -54);
      x.bezierCurveTo(30, -14, 30, 34, 0, 54);
    }
    x.closePath();
  }
  function side(shape, col, back) {
    const c = mkCanvas(120, 120),
      x = c.getContext("2d");
    x.translate(60, 60);
    outline(x, shape);
    const g = x.createLinearGradient(-10, 56, 8, -56);
    g.addColorStop(0, back ? dark(col, 0.55) : dark(col, 0.42));
    g.addColorStop(0.35, back ? dark(col, 0.3) : dark(col, 0.08));
    g.addColorStop(0.8, back ? dark(col, 0.16) : col);
    g.addColorStop(1, light(col, back ? 0.05 : 0.28));
    x.fillStyle = g;
    x.fill();
    x.save();
    x.clip();
    x.strokeStyle = back ? dark(col, 0.5) : dark(col, 0.3);
    x.globalAlpha = 0.2;
    x.lineWidth = 1;
    const n = shape === "leaf" ? 0 : 6;
    for (let i = -n; i <= n; i++) {
      x.beginPath();
      x.moveTo(i * 0.6, 54);
      x.quadraticCurveTo(i * 6, 6, i * 7.5, -54);
      x.stroke();
    }
    if (!n) {
      x.globalAlpha = 0.5;
      x.beginPath();
      x.moveTo(0, 54);
      x.lineTo(0, -50);
      x.stroke();
    }
    x.globalAlpha = back ? 0.12 : 0.42;
    const h = x.createRadialGradient(-14, -20, 2, -14, -20, 46);
    h.addColorStop(0, "#fff");
    h.addColorStop(1, "#fff0");
    x.fillStyle = h;
    x.fillRect(-60, -60, 120, 120);
    x.restore();
    x.globalAlpha = 0.5;
    x.lineWidth = 1.2;
    x.lineJoin = "round";
    x.strokeStyle = light(col, 0.4);
    x.stroke();
    return c;
  }
  /* розфокус: два проходи усереднення зсунутих копій. Працює і без ctx.filter */
  function soften(src) {
    let from = src,
      pad = 32,
      box = 96;
    for (const [n, rad] of [[17, 17], [13, 8]]) {
      const o = mkCanvas(160, 160),
        x = o.getContext("2d");
      x.globalCompositeOperation = "lighter";
      x.globalAlpha = 1 / n;
      for (let i = 0; i < n; i++) {
        const r = rad * Math.sqrt((i + 0.5) / n),
          a = i * 2.39996;
        x.drawImage(from, pad + Math.cos(a) * r, pad + Math.sin(a) * r, box, box);
      }
      from = o;
      pad = 0;
      box = 160;
    }
    return from;
  }
  function petal(shape, col) {
    const k = shape + col;
    if (!cache[k]) {
      const f = side(shape, col, false),
        b = side(shape, col, true);
      cache[k] = { f, b, sf: soften(f), sb: soften(b) };
    }
    return cache[k];
  }

  /* ---------- система частинок ---------- */
  const cv = $("fxPetals"),
    cx = cv.getContext("2d");
  let W = 0,
    H = 0,
    D = 1,
    small = false,
    P = [],
    clean = true,
    wind = 0;
  function size() {
    W = innerWidth;
    H = innerHeight;
    small = W < 820;
    D = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.35);
    cv.width = Math.round(W * D);
    cv.height = Math.round(H * D);
  }
  size();
  addEventListener("resize", size);

  const cap = () => (small ? 140 : 340);
  function add(o) {
    if (P.length >= cap()) P.shift();
    P.push({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      z: 1,
      r: rnd(0, TAU),
      vr: rnd(-2.4, 2.4),
      f: rnd(0, TAU),
      vf: rnd(2, 6) * (Math.random() < 0.5 ? -1 : 1),
      s: small ? 22 : 30,
      life: 6,
      t: 0,
      drag: 1.6,
      g: 46,
      ...o,
    });
  }
  const sprite = (pal, shape) =>
    Math.random() < 0.13 ? petal("leaf", LEAF) : petal(shape, pick(pal));

  function blit(x, im, soft, px, py, rot, flip, s, a) {
    const c = Math.cos(flip),
      front = c >= 0,
      w = Math.max(0.1, Math.abs(c));
    x.globalAlpha = a;
    x.save();
    x.translate(px, py);
    x.rotate(rot);
    x.scale(w, 1);
    const k = soft ? s * 1.67 : s;
    x.drawImage(
      soft ? (front ? im.sf : im.sb) : front ? im.f : im.b,
      -k / 2,
      -k / 2,
      k,
      k,
    );
    x.restore();
  }
  function stepPetals(dt) {
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      if (p.delay > 0) {
        p.delay -= dt;
        continue;
      }
      p.t += dt;
      const k = Math.exp(-p.drag * dt);
      p.vx = p.vx * k + (wind * p.z * 26 + Math.sin(p.t * 1.7 + p.f) * 22) * dt;
      p.vy = p.vy * k + p.g * p.z * dt * 1.6;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += p.vr * dt;
      p.f += p.vf * dt;
      const m = p.s * p.z * 2 + 40;
      if (
        p.t > p.life ||
        p.y > H + m ||
        (p.x < -m && p.vx <= 0) ||
        (p.x > W + m && p.vx >= 0)
      )
        P.splice(i, 1);
    }
    P.sort((a, b) => a.z - b.z);
    for (const p of P) {
      if (p.delay > 0) continue;
      const a = Math.min(1, p.t * 6, (p.life - p.t) * 1.6);
      if (a > 0)
        blit(cx, p.im, p.z > 1.75, p.x, p.y, p.r, p.f, p.s * p.z, a * (p.z > 2.4 ? 0.9 : 1));
    }
  }

  /* порив: хмара нових пелюсток летить через увесь екран */
  function gust(pal, shape, dir, n = 1) {
    const N = Math.round((small ? 56 : 150) * n);
    for (let i = 0; i < N; i++) {
      const z = Math.random() < 0.25 ? rnd(2, 5) : rnd(0.45, 1.6);
      add({
        im: sprite(pal, shape),
        z,
        x: dir > 0 ? W + rnd(20, W * 0.35) : -rnd(20, W * 0.35),
        y: rnd(-0.15, 1.05) * H,
        vx: -dir * W * rnd(1.1, 2.5) * (0.75 + z * 0.22),
        vy: rnd(-0.32, 0.18) * H,
        delay: rnd(0, 0.42),
        life: z > 1.75 ? rnd(1, 1.7) : rnd(1.5, 3.4),
        drag: z > 1.75 ? 0.7 : 1.3,
      });
    }
  }
  /* розліт із прямокутника (букет, кнопка) */
  function burst(r, pal, shape, n, pow = 1, dir = 0) {
    for (let i = 0; i < n; i++) {
      const a = rnd(0, TAU),
        v = rnd(80, 460) * pow;
      add({
        im: sprite(pal, shape),
        z: rnd(0.5, 1.35),
        s: (small ? 20 : 27) * Math.min(1, 0.6 + pow * 0.4),
        x: r.x + rnd(0.12, 0.88) * r.w,
        y: r.y + rnd(0.05, 0.85) * r.h,
        vx: Math.cos(a) * v - dir * rnd(200, 760) * pow,
        vy: Math.sin(a) * v - 170 * pow,
        life: rnd(1.4, 3.4),
        drag: 2.1,
        g: 90,
      });
    }
  }

  /* маска, що «з'їдає» або відкриває букет. k: 0…1.25, null знімає маску */
  function sweep(el, k, dir, show) {
    let m = "";
    if (k !== null) {
      const a = (k * 100 - 25).toFixed(1),
        b = (k * 100).toFixed(1),
        [p, q] = show ? ["#000", "#0000"] : ["#0000", "#000"];
      m = `linear-gradient(${dir > 0 ? 280 : 80}deg, ${p} ${a}%, ${q} ${b}%)`;
    }
    el.style.webkitMaskImage = el.style.maskImage = m;
  }

  /* ---------- стан сцени ---------- */
  const stage = $("stage"),
    bg = $("fxBg").children,
    word = $("fxWord"),
    dash = $("fxDash").children;
  let scene = -1,
    shape = "round",
    pal = ["#B3203A", "#EE97AB"],
    shop = false,
    layer = 0,
    booted = false,
    amb = 0;
  const pals = [];
  const geo = { el: null, x: 0, w: 0, b: 0, h: 0, open: 0 };
  const bqRect = () => ({ x: geo.x - geo.w / 2, y: geo.b - geo.h, w: geo.w, h: geo.h * 0.62 });

  function setScene(i, p) {
    pal = p;
    if (i === scene) return;
    const first = scene < 0,
      s = SCENES[i];
    scene = i;
    shape = s.shape;
    const up = bg[(layer ^= 1)],
      low = bg[layer ^ 1];
    up.style.background = `radial-gradient(70% 80% at 50% 46%, ${s.c}, ${s.e})`;
    up.style.zIndex = 1;
    low.style.zIndex = 0;
    /* колір «заливає» екран колом від букета */
    if (!first && !OFF && !shop)
      up.animate(
        [
          { clipPath: "circle(0% at 50% 46%)" },
          { clipPath: "circle(78% at 50% 46%)" },
        ],
        { duration: 950, easing: "cubic-bezier(.6,0,.15,1)" },
      );
    const paint = () => {
      if (scene !== i) return;
      const st = stage.style;
      st.colorScheme = s.dark ? "dark" : "light";
      st.setProperty("--ink", s.ink);
      st.setProperty("--stage", s.dark ? s.e : s.c);
      st.setProperty("--muted", `color-mix(in srgb, ${s.ink} 74%, ${s.c})`);
    };
    first || OFF ? paint() : setTimeout(paint, 330);
    if (first || OFF) word.textContent = s.word;
    else {
      word.animate({ opacity: [1, 0] }, { duration: 260, fill: "forwards" }).finished.then(() => {
        word.textContent = SCENES[scene].word;
        word.animate({ opacity: [0, 1] }, { duration: 900, fill: "forwards" });
      });
    }
    [...dash].forEach((d, j) => d.classList.toggle("on", j === i));
    rib.goal = 0;
    rib.len = 0;
    clearTimeout(rib.timer);
    rib.timer = setTimeout(() => (rib.goal = 1), first ? 300 : 620);
  }

  /* ---------- шовкова стрічка навколо букета ---------- */
  const RW = 1100,
    RH = 520,
    ribs = [$("fxRibB"), $("fxRibF")],
    rcx = ribs.map((c) => {
      c.width = RW;
      c.height = RH;
      return c.getContext("2d");
    });
  const rib = { len: 0, goal: 0, spin: 0, a: 2.4, timer: 0 };
  function drawRibbon(t, dt) {
    rib.len += (rib.goal - rib.len) * Math.min(1, dt * (rib.goal ? 2.6 : 7));
    rib.spin *= Math.exp(-dt * 2.2);
    rib.a += dt * (0.22 + rib.spin);
    rcx.forEach((x) => x.clearRect(0, 0, RW, RH));
    if (!geo.w || rib.len < 0.02) return;
    const w = geo.w * (small ? 1.5 : 1.62),
      h = (w * RH) / RW,
      tr = `translate3d(${geo.x - w / 2}px,${geo.b - geo.h * 0.5 - h / 2}px,0)`;
    ribs.forEach((c) => {
      c.style.width = w + "px";
      c.style.height = h + "px";
      c.style.transform = tr;
    });
    const N = 96,
      span = TAU * 1.32 * rib.len,
      col = getComputedStyle(root).getPropertyValue("--plus").trim() || "#d45a6e";
    const pt = (i) => {
      const u = i / N,
        a = rib.a + u * span,
        wob = Math.sin(a * 2 + t * 1.3) * 12;
      return {
        x: RW / 2 + Math.cos(a) * (RW * 0.43 + wob),
        y: RH / 2 + Math.sin(a) * 74 + Math.cos(a + 0.6) * 46 + (u - 0.5) * 96 + wob,
        d: Math.sin(a),
        w: 17 * Math.cos(a * 1.5 + t * 0.9 + u * 2) * Math.min(1, u * 9, (1 - u) * 9),
        s: Math.cos(a * 1.5 + t * 0.9 + u * 2),
      };
    };
    let p = pt(0);
    for (let i = 1; i <= N; i++) {
      const q = pt(i),
        x = rcx[q.d > 0 ? 1 : 0],
        sh = (q.s + 1) / 2;
      const c = q.d > 0 ? light(col, 0.08 + sh * 0.42) : dark(col, 0.42 - sh * 0.2);
      const pw = p.w + Math.sign(p.w || 1) * 2.5,
        qw = q.w + Math.sign(q.w || 1) * 2.5;
      x.fillStyle = x.strokeStyle = c;
      x.lineWidth = 1.2;
      x.beginPath();
      x.moveTo(p.x, p.y - pw);
      x.lineTo(q.x, q.y - qw);
      x.lineTo(q.x, q.y + qw);
      x.lineTo(p.x, p.y + pw);
      x.closePath();
      x.fill();
      x.stroke();
      p = q;
    }
  }

  /* ---------- миша: паралакс, похитування, курсор ---------- */
  const M = { x: W / 2, y: H / 2, cx: W / 2, cy: H / 2, nx: 0, ny: 0, sp: 0, t: 0, in: false };
  const sway = { a: 0, v: 0, el: null };
  let shedAt = 0,
    magnet = null,
    tilt = null;
  const cur = $("fxCur"),
    curI = cur.children[0],
    curB = cur.children[1],
    curT = curB.firstElementChild;
  if (FINE && !OFF) root.classList.add("fx-cur");

  function cursorFor(t) {
    if (!t || !t.closest) return ["", ""];
    if (t.closest("#panel")) return geo.open || scene === NS - 1 ? ["", ""] : ["lab", "Струсити"];
    if (t.closest("a,button")) return ["hot", ""];
    return geo.open || scene === NS - 1 ? ["", ""] : ["lab", "Тягни"];
  }
  addEventListener(
    "pointermove",
    (e) => {
      if (OFF || e.pointerType === "touch") return;
      const now = performance.now(),
        dx = e.clientX - M.x,
        dy = e.clientY - M.y,
        dt = Math.max(8, now - M.t);
      M.sp = Math.hypot(dx, dy) / dt;
      M.x = e.clientX;
      M.y = e.clientY;
      M.t = now;
      if (!M.in) {
        M.cx = M.x;
        M.cy = M.y;
        M.in = true;
      }
      if (!shop) {
        /* струсити букет: швидкий рух миші над ним розсипає пелюстки */
        const r = bqRect();
        if (M.x > r.x && M.x < r.x + r.w && M.y > r.y && M.y < r.y + r.h * 1.5) {
          sway.v += clamp(dx, -40, 40) * 0.55;
          if (M.sp > 1.1 && now - shedAt > 90) {
            shedAt = now;
            burst({ x: M.x - 30, y: M.y - 30, w: 60, h: 60 }, pal, shape, 3, 0.5);
          }
        }
        const [c, l] = cursorFor(e.target);
        cur.className = "on " + c;
        if (l) curT.textContent = l;
      }
      /* магнітні кнопки */
      const b = e.target.closest?.(".btn,.cta-btn,.arrow");
      if (magnet && magnet !== b) {
        magnet.style.removeProperty("--mx");
        magnet.style.removeProperty("--my");
      }
      magnet = b;
      if (b) {
        const r = b.getBoundingClientRect(),
          k = Math.min(0.22, 10 / r.width + 0.05);
        b.style.setProperty("--mx", (M.x - r.left - r.width / 2) * k + "px");
        b.style.setProperty("--my", (M.y - r.top - r.height / 2) * k + "px");
      }
      /* 3D-нахил карток */
      const c = shop ? e.target.closest?.(".card,.icard,.step") : null;
      if (tilt && tilt !== c)
        ["--rx", "--ry"].forEach((v) => tilt.style.removeProperty(v));
      tilt = c;
      if (c) {
        const r = c.getBoundingClientRect(),
          px = (M.x - r.left) / r.width,
          py = (M.y - r.top) / r.height;
        c.style.setProperty("--ry", (px - 0.5) * 9 + "deg");
        c.style.setProperty("--rx", (0.5 - py) * 7 + "deg");
        c.style.setProperty("--gx", px * 100 + "%");
        c.style.setProperty("--gy", py * 130 + "%");
      }
    },
    { passive: true },
  );
  root.addEventListener("pointerleave", () => {
    M.in = false;
    cur.className = "";
  });

  /* ---------- головний цикл ---------- */
  let last = 0,
    introDraw = null;
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.04, (now - last) / 1000 || 0.016),
      t = now / 1000;
    last = now;
    if (P.length || introDraw || !clean) {
      cx.setTransform(1, 0, 0, 1, 0, 0);
      cx.clearRect(0, 0, cv.width, cv.height);
      cx.setTransform(D, 0, 0, D, 0, 0);
      clean = !P.length && !introDraw;
      introDraw?.(t, dt);
      stepPetals(dt);
      cx.globalAlpha = 1;
    }
    M.nx += ((M.x / W - 0.5) * 2 - M.nx) * Math.min(1, dt * 4);
    M.ny += ((M.y / H - 0.5) * 2 - M.ny) * Math.min(1, dt * 4);
    wind = M.nx * 2;
    if (shop || !booted) return;

    /* кілька пелюсток завжди тихо падають */
    amb -= dt;
    if (amb <= 0 && P.length < (small ? 9 : 18)) {
      amb = rnd(0.35, 0.9);
      const z = Math.random() < 0.12 ? rnd(1.9, 2.8) : rnd(0.45, 1.1);
      add({ im: sprite(pal, shape), z, x: rnd(0, W), y: -50, vy: rnd(20, 60), life: 14, drag: 0.7, g: 24 });
    }
    drawRibbon(t, dt);

    /* пружне похитування букета + нахил за мишею */
    sway.v += (-sway.a * 46 - sway.v * 4.2) * dt;
    sway.a += sway.v * dt;
    if (geo.el) {
      if (sway.el && sway.el !== geo.el && sway.el.firstElementChild)
        sway.el.firstElementChild.style.transform = "";
      sway.el = geo.el;
      const s = geo.el.firstElementChild;
      if (s)
        s.style.transform = `perspective(900px) rotateY(${(M.nx * 9).toFixed(2)}deg) rotateX(${(-M.ny * 4).toFixed(2)}deg) rotate(${(clamp(sway.a, -13, 13) + Math.sin(t * 1.1) * 0.8).toFixed(2)}deg)`;
    }
    word.style.transform = `translate(calc(-50% + ${(-M.nx * 34 + Math.sin(t * 0.25) * 30).toFixed(1)}px), calc(-50% + ${(-M.ny * 16).toFixed(1)}px))`;
    if (FINE) {
      M.cx += (M.x - M.cx) * Math.min(1, dt * 13);
      M.cy += (M.y - M.cy) * Math.min(1, dt * 13);
      curI.style.transform = `translate(${M.x}px,${M.y}px)`;
      curB.style.transform = `translate(${M.cx}px,${M.cy}px)`;
      cur.style.setProperty("--cur", geo.open > 0.3 ? (M.x < W * 0.42 ? "#fff" : SCENES[scene].ink) : SCENES[scene].ink);
    }
  }
  if (!OFF) requestAnimationFrame(loop);

  /* ---------- літери ---------- */
  function split(el, text) {
    el.textContent = "";
    return [...text].map((ch) => {
      const s = document.createElement("span");
      s.className = "fx-l";
      s.textContent = ch;
      el.append(s);
      return s;
    });
  }
  const lettersIn = (ls, delay = 0) =>
    Promise.all(
      ls.map(
        (l, i) =>
          l.animate(
            [
              {
                opacity: 0,
                transform: `translate(${rnd(10, 60)}px,${rnd(-50, 50)}px) rotate(${rnd(-40, 40)}deg) scale(${rnd(0.5, 1.5).toFixed(2)})`,
              },
              { opacity: 1, transform: "none" },
            ],
            { duration: 760, delay: delay + i * 32, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" },
          ).finished,
      ),
    );
  let titleRun = 0;

  /* ---------- поява блоків магазину ---------- */
  const see = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        see.unobserve(e.target);
        e.target.classList.add("in");
        if (e.target.classList.contains("cta")) {
          const r = e.target.getBoundingClientRect();
          burst({ x: r.left, y: r.top, w: r.width, h: r.height }, ["#EE97AB", "#F2D7DC", "#D45A6E"], "round", 26, 0.7);
        }
        /* прибрати клас, щоб не заважав hover-переходам */
        setTimeout(() => e.target.classList.remove("fx-r", "in"), 1700);
      }),
    { rootMargin: "0px 0px -6% 0px" },
  );
  function reveal(els) {
    if (OFF) return;
    [...els].forEach((e, i) => {
      e.style.setProperty("--d", (i % 4) * 0.07 + "s");
      e.classList.add("fx-r");
      see.observe(e);
    });
  }
  const shopEl = $("shop");
  const prog = document.createElement("div");
  prog.id = "fxProg";
  $("shHead").append(prog);
  shopEl.addEventListener(
    "scroll",
    () => {
      const m = shopEl.scrollHeight - shopEl.clientHeight;
      prog.style.transform = `scaleX(${m > 0 ? shopEl.scrollTop / m : 0})`;
    },
    { passive: true },
  );
  let gridObs = null;

  /* ---------- прелоадер: пелюстки збираються у квітку ---------- */
  let skip = null;
  function intro(toShop) {
    let seen = false;
    try {
      seen = sessionStorage.getItem("ms_intro") === "1";
      sessionStorage.setItem("ms_intro", "1");
    } catch (e) {}
    if (OFF || toShop || seen || document.hidden) return Promise.resolve();
    const el = $("fxLoader"),
      pct = $("fxPct"),
      cols = ["#B3203A", "#9C1A33", "#D45A6E", "#EE97AB", "#C93A50"],
      N = small ? 90 : 130;
    el.hidden = false;
    const cyy = () => H * 0.4,
      R = () => Math.min(W, H) * 0.2;
    const Q = Array.from({ length: N }, (_, i) => ({
      im: petal("round", cols[i % 5]),
      a: rnd(0, TAU),
      d: rnd(1.25, 2.1),
      f: rnd(0, TAU),
      vf: rnd(1.5, 4),
      ga: i * 2.39996,
      gr: Math.sqrt((i + 0.6) / N),
      lag: rnd(0, 0.35),
    }));
    let form = 0,
      zoom = 1,
      fade = 1;
    introDraw = (t) => {
      for (let i = N - 1; i >= 0; i--) {
        const q = Q[i],
          k = io(clamp((form - q.lag) / 0.65)),
          a = lerp(q.a + t * 0.55, q.ga + Math.ceil((q.a + t * 0.55 - q.ga) / TAU) * TAU, k),
          r = lerp(q.d, q.gr * 0.78, k) * R() * zoom,
          s = lerp(30, R() * lerp(0.34, 0.74, q.gr), k) * zoom;
        blit(cx, q.im, false, W / 2 + Math.cos(a) * r, cyy() + Math.sin(a) * r, a + Math.PI / 2, (1 - k) * (q.f + t * q.vf), s, fade);
      }
    };
    return new Promise((res) => {
      let done = false;
      const end = () => {
        if (done) return;
        done = true;
        introDraw = null;
        clean = false;
        el.hidden = true;
        for (let i = 0; i < N; i++) {
          const a = rnd(0, TAU),
            v = rnd(0.4, 1.5) * Math.max(W, H);
          add({ im: sprite(cols, "round"), z: Math.random() < 0.2 ? rnd(2, 4) : rnd(0.5, 1.5), x: W / 2 + Math.cos(a) * 60, y: cyy() + Math.sin(a) * 60, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(1, 2.4), drag: 1.5 });
        }
        res();
      };
      skip = end;
      el.onclick = end;
      addEventListener("keydown", end, { once: true });
      (async () => {
        await tween(850, (t) => t, (t) => (pct.textContent = Math.round(t * 60)));
        await tween(1300, (t) => t, (t) => {
          form = t;
          pct.textContent = Math.round(60 + t * 40);
        });
        await wait(260);
        await tween(620, (t) => t * t * t, (t) => {
          zoom = 1 + t * 10;
          el.style.opacity = 1 - clamp((t - 0.25) / 0.5);
          fade = 1 - clamp((t - 0.72) / 0.28);
        });
        end();
      })();
    });
  }

  /* ---------- шторка між сторінками ---------- */
  const wipe = $("fxWipe"),
    paths = wipe.querySelectorAll("path"),
    wtxt = wipe.querySelector("span");
  let wiping = false;
  const up = (y, b) => `M0 100V${y}Q50 ${y - b} 100 ${y}V100Z`;
  const off = (y, b) => `M0 0V${y}Q50 ${y - b} 100 ${y}V0Z`;
  async function route(swap, label) {
    if (OFF || wiping || document.hidden) return swap();
    wiping = true;
    wtxt.textContent = label;
    cur.className = "";
    paths.forEach((p) => p.setAttribute("d", ""));
    wipe.classList.add("on");
    gust(pal, shape, 1, 0.55);
    wtxt.animate(
      [
        { opacity: 0, transform: "translateY(60px) rotate(3deg)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 520, delay: 200, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" },
    );
    try {
      await tween(620, (t) => t, (t) => {
        paths.forEach((p, i) => {
          const k = io(clamp(t * 1.25 - i * 0.25));
          p.setAttribute("d", up(100 - k * 100, Math.sin(k * Math.PI) * 26));
        });
      });
      swap();
      await wait(140);
      wtxt.animate(
        { opacity: [1, 0], transform: ["none", "translateY(-70px)"] },
        { duration: 300, easing: "ease-in", fill: "both" },
      );
      await tween(700, (t) => t, (t) => {
        paths.forEach((p, i) => {
          const k = io(clamp(t * 1.25 - (1 - i) * 0.25));
          p.setAttribute("d", off(100 - k * 100, Math.sin(k * Math.PI) * 26));
        });
      });
    } finally {
      wipe.classList.remove("on");
      wiping = false;
    }
  }

  /* ---------- API для app.js ---------- */
  const flat = (r) => ({ x: r.left, y: r.top, w: r.width, h: r.height });
  window.MSFX = {
    scene: setScene,
    intro,
    skipIntro: () => skip?.(),
    route,
    frame(el, x, w, b, h, open) {
      Object.assign(geo, { el, x, w, b, h, open });
      stage.classList.toggle("is-open", open > 0.05);
    },
    /* спрайти готуємо наперед у паузах, щоб зміна букета не смикалась */
    bake(list) {
      if (OFF) return;
      const jobs = [["leaf", LEAF]];
      list.forEach((cols, i) => {
        pals[i] = cols;
        cols.forEach((c) => jobs.push([SCENES[i].shape, c]));
      });
      pals[NS - 1] = list.flat();
      list.flat().forEach((c) => jobs.push(["round", c]));
      const run = () => {
        const j = jobs.shift();
        if (!j) return;
        petal(...j);
        setTimeout(run, 12);
      };
      run();
    },
    /* букет розсипається на пелюстки від одного краю до іншого */
    leave(els, dir, to) {
      if (OFF) return;
      const r = bqRect(),
        n = small ? 40 : 95,
        nx = SCENES[to];
      r.h *= 1.35;
      setTimeout(() => gust(pals[to] || pal, nx.shape, dir), 130);
      rib.goal = 0;
      rib.spin = 7 * dir;
      sway.v += dir * -40;
      let sent = 0;
      return tween(520, lin, (t) => {
        const k = t * 1.25;
        els.forEach((el) => sweep(el, k, dir, false));
        const want = Math.round(n * t),
          ex = dir > 0 ? r.x + r.w * (1 - t) : r.x + r.w * t;
        if (want > sent) {
          burst({ x: ex - 25, y: r.y, w: 60, h: r.h }, pal, shape, want - sent, 0.75, dir);
          sent = want;
        }
      }).then(() => els.forEach((el) => sweep(el, 2, dir, false)));
    },
    /* новий букет збирається за хмарою пелюсток */
    arrive(els, dir, row) {
      if (OFF) return;
      sway.v += dir * 34;
      if (row) {
        els.forEach((el) => sweep(el, null));
        [2, 0, 1, 3, 4].forEach((i, j) =>
          els[i].firstElementChild.animate(
            [
              { translate: "0 70%", opacity: 0 },
              { translate: "0 0", opacity: 1 },
            ],
            { duration: 950, delay: 180 + Math.abs(j - 2) * 130, easing: "cubic-bezier(.16,1.15,.3,1)", fill: "backwards" },
          ),
        );
        const [g, s] = $("finale").querySelectorAll(".g,.s");
        const tg = g.textContent,
          ts = s.textContent;
        lettersIn(split(g, tg), 260).then(() => (g.textContent = tg));
        lettersIn(split(s, ts), 560).then(() => (s.textContent = ts));
        return wait(1300);
      }
      const all = stage.querySelectorAll(".bq");
      all.forEach((el) => els.includes(el) || sweep(el, null));
      els.forEach((el) => sweep(el, 0, dir, true));
      document.querySelectorAll(".hero-ui").forEach((el, i) =>
        el.animate(
          [
            { opacity: 0, translate: `${dir * 30}px 0` },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 800, delay: 260 + i * 110, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" },
        ),
      );
      return wait(170)
        .then(() => tween(760, io, (t) => els.forEach((el) => sweep(el, t * 1.25, dir, true))))
        .then(() => els.forEach((el) => sweep(el, null)));
    },
    title(box, g, s) {
      if (OFF) return false;
      const run = ++titleRun,
        eg = box.querySelector(".g"),
        es = box.querySelector(".s");
      Promise.all([lettersIn(split(eg, g), 200), lettersIn(split(es, s), 420)]).then(() => {
        if (run !== titleRun) return;
        eg.textContent = g;
        es.textContent = s;
      });
      return true;
    },
    shake() {
      if (OFF) return false;
      sway.v += (Math.random() < 0.5 ? -1 : 1) * 95;
      burst(bqRect(), pal, shape, small ? 22 : 38, 0.95);
      return true;
    },
    opened(p) {
      if (!OFF) burst(bqRect(), p, shape, small ? 18 : 40, 1);
      cur.className = "";
    },
    config(p) {
      if (OFF) return;
      pal = p;
      sway.v += rnd(0, 1) < 0.5 ? -30 : 30;
      burst(bqRect(), p, shape, small ? 10 : 20, 0.8);
      geo.el?.animate({ scale: ["1", ".95", "1.03", "1"] }, { duration: 480, easing: "ease-out" });
    },
    shed(r, p, n) {
      if (!OFF) burst(flat(r), p, shape, n, 0.8);
    },
    pop(el, p, n) {
      if (!OFF) burst(flat(el.getBoundingClientRect()), p, "round", n, 0.62);
    },
    shown(isShop, h, party) {
      shop = isShop;
      booted = true;
      cur.className = "";
      gridObs?.disconnect();
      if (OFF || !isShop) return;
      prog.style.transform = "scaleX(0)";
      const m = $("shMain");
      m.querySelectorAll(".sh-h").forEach((h1) => {
        [...h1.children].forEach((sp, j) => {
          const txt = sp.textContent;
          /* слова тримаємо цілими, щоб рядок не ламався посередині */
          if (txt.length > 24) return;
          sp.setAttribute("aria-label", txt);
          lettersIn(split(sp, txt), (wiping ? 260 : 60) + j * 140).then(() => {
            sp.textContent = txt;
            sp.removeAttribute("aria-label");
          });
        });
      });
      reveal(m.querySelectorAll(".lead,.bar,.card,.plan,.line,.sumbox,.prev,.step,.icard,.cta,details,fieldset,.tl"));
      const grid = $("cGrid");
      if (grid) {
        gridObs = new MutationObserver(() => reveal(grid.children));
        gridObs.observe(grid, { childList: true });
      }
      if (party) {
        const all = ["#B3203A", "#EE97AB", "#F4C430", "#8A55B8", "#F4AC82", "#4A4FB8"];
        setTimeout(() => gust(all, "round", 1, 1), 500);
        setTimeout(() => gust(all, "round", -1, 1), 1000);
      }
    },
  };
})();
