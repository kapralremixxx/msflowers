{
  /* місток до js/effects.js: якщо ефекти не завантажились, магазин працює далі */
  const fx = (name, ...a) => {
    try {
      return window.MSFX?.[name]?.(...a);
    } catch (e) {
      console.error("fx", name, e);
    }
  };
  const palOf = (i) => conf(i).col[2].flat();
  const CAT = [
    [
      "buket-51-eustoma-miks",
      "eustoma",
      51,
      "mix",
      "Біла",
      70,
      154,
      "21.12",
      "Букет 51 Еустома Мікс",
    ],
    [
      "51-belaya-roza",
      "rose",
      51,
      "white",
      "Пудрова",
      60,
      129,
      "21.12",
      "Букет 51 Біла Троянда",
    ],
    [
      "buket-25-yarkix-xrizantem-miks",
      "chrys",
      25,
      "mix",
      "Персикова",
      32,
      69,
      "21.12",
      "Букет 25 Яскравих Хризантем Мікс",
    ],
    [
      "buket-51-belaya-xrizantema",
      "chrys",
      51,
      "white",
      "Композит світло-рожевий",
      62,
      124,
      "21.12",
      "Букет 51 Біла Хризантема",
    ],
    [
      "buket-101-persikovaya-roza",
      "rose",
      101,
      "peach",
      "Коралова",
      100,
      193,
      "21.12",
      "Букет 101 Персикова троянда",
    ],
    [
      "101-krasnaya-roza-prestizh",
      "rose",
      101,
      "red",
      "Без упаковки",
      130,
      234,
      "21.12",
      "Букет 101 Червона троянда Престиж",
    ],
    [
      "buket-101-belaya-roza",
      "rose",
      101,
      "white",
      "Пудрова",
      193,
      193,
      "",
      "Букет 101 Біла Троянда",
    ],
    [
      "101-rose",
      "rose",
      101,
      "red",
      "Без упаковки",
      233,
      233,
      "",
      "Букет 101 Червона Троянда Гран Прі",
    ],
    [
      "11-krasnyh-roz-prestizh",
      "rose",
      11,
      "red",
      "Персикова",
      32,
      32,
      "",
      "Букет 11 Червоних троянд Престиж",
    ],
    [
      "buket-19-roz-miss-piggi",
      "rose",
      19,
      "pink",
      "Блакитна",
      42,
      42,
      "",
      "Букет 19 Троянд Міс Піггі",
    ],
    [
      "buket-25-roz-miks",
      "rose",
      25,
      "mix",
      "Пудрова",
      36,
      57,
      "22.12",
      "Букет 25 Троянд Мікс",
    ],
    [
      "buket-19-roz-dzhumiliya",
      "rose",
      19,
      "pink",
      "Пудрова",
      48,
      48,
      "",
      "Букет 19 Троянд Джумілія",
    ],
    [
      "buket-11-roz-topaz",
      "rose",
      11,
      "pink",
      "Сіра",
      31,
      31,
      "",
      "Букет 11 Троянд Евер Пінк",
    ],
    [
      "buket-15-rozovyix-roz",
      "rose",
      15,
      "pink",
      "Блакитна",
      36,
      36,
      "",
      "Букет 15 Троянд Вем",
    ],
    [
      "15-zheltyh-tyulpanov",
      "tulip",
      15,
      "yellow",
      "Блакитна",
      32,
      32,
      "",
      "Букет 15 Жовтих тюльпанів",
    ],
    [
      "15-rozovyh-tyulpanov",
      "tulip",
      15,
      "pink",
      "Без упаковки",
      31,
      31,
      "",
      "Букет 15 Рожевих тюльпанів",
    ],
    [
      "15-fioletovyh-tyulpanov",
      "tulip",
      15,
      "purple",
      "Рожева",
      32,
      32,
      "",
      "Букет 15 Фіолетових Тюльпанів",
    ],
    [
      "25-belyh-tyulpanov",
      "tulip",
      25,
      "white",
      "Блакитна",
      47,
      47,
      "",
      "Букет 25 Білих тюльпанів",
    ],
    [
      "35-tyulpanov-miks",
      "tulip",
      35,
      "mix",
      "Блакитна",
      59,
      59,
      "",
      "Букет 35 Тюльпанів Мікс",
    ],
    [
      "25-fioletovyh-tyulpanov",
      "tulip",
      25,
      "purple",
      "Біла",
      47,
      47,
      "",
      "Букет 25 Фіолетових Тюльпанів",
    ],
    [
      "51-rozovyj-tyulpan",
      "tulip",
      51,
      "pink",
      "Графітова",
      87,
      87,
      "",
      "Букет 51 Рожевий тюльпан",
    ],
    [
      "51-zheltyj-tyulpan",
      "tulip",
      51,
      "yellow",
      "Прозора",
      87,
      87,
      "",
      "Букет 51 Жовтий тюльпан",
    ],
    [
      "buket-11-belyix-eustom",
      "eustoma",
      11,
      "white",
      "Фіолетова",
      46,
      46,
      "",
      "Букет 11 Білих Еустом",
    ],
    [
      "buket-11-rozovyix-eustom-eucalipt",
      "eustoma",
      11,
      "pink",
      "Біла",
      46,
      46,
      "",
      "Букет 11 Рожевих Еустом",
    ],
    [
      "buket-11-eustom-miks",
      "eustoma",
      11,
      "mix",
      "Кафін кремовий",
      42,
      42,
      "",
      "Букет 11 Еустом Мікс",
    ],
    [
      "buket-15-rozovyix-eustom",
      "eustoma",
      15,
      "pink",
      "Пудрова",
      59,
      59,
      "",
      "Букет 15 Рожевих Еустом",
    ],
    [
      "buket-25-dvuxczvetnyix-eustom",
      "eustoma",
      25,
      "bicolor",
      "Рожева",
      91,
      91,
      "",
      "Букет 25 Двокольорових Еустом",
    ],
    [
      "buket-31-belo-fioletovaya-eustoma",
      "eustoma",
      31,
      "white_purple",
      "Коралова",
      105,
      105,
      "",
      "Букет 31 Біло-Фіолетова Еустома",
    ],
    [
      "buket-101-eustoma-miks",
      "eustoma",
      101,
      "mix",
      "Прозора",
      296,
      296,
      "",
      "Букет 101 Еустома Мікс",
    ],
    [
      "buket-15-belo-rozovyix-eustom",
      "eustoma",
      15,
      "white_pink",
      "Червона",
      59,
      59,
      "",
      "Букет 15 Біло-Рожевих Еустом",
    ],
    [
      "buket-15-eustomyi-miks",
      "eustoma",
      15,
      "mix",
      "Прозора",
      53,
      53,
      "",
      "Букет 15 Еустом Мікс",
    ],
    [
      "buket-25-beloj-i-rozovoj-eustomyi-miks",
      "eustoma",
      25,
      "white_pink",
      "Блакитна",
      91,
      91,
      "",
      "Букет 25 Білої та Рожевої Еустоми Мікс",
    ],
    [
      "buket-101-iris",
      "iris",
      101,
      "blue",
      "Біла",
      99,
      99,
      "",
      "Букет 101 Ірис",
    ],
    [
      "buket-51-iris-miks",
      "iris",
      51,
      "mix",
      "Блакитна",
      61,
      61,
      "",
      "Букет 51 Ірис Мікс",
    ],
    [
      "25-irisov",
      "iris",
      25,
      "blue",
      "Сіра",
      36,
      36,
      "",
      "Букет 25 Ірисів",
    ],
    [
      "buket-35-irisov-miks",
      "iris",
      35,
      "mix",
      "Крафт",
      48,
      48,
      "",
      "Букет 35 Ірисів Мікс",
    ],
  ];
  const PROD = CAT.map(
    ([id, fl, n, col, wrap, now, reg, until, name]) => ({
      id,
      fl,
      n,
      col,
      wrap,
      now,
      reg,
      until,
      name,
    }),
  );
  const FL = {
    rose: {
      r: 23,
      f: ["троянда", "троянди", "троянд"],
      cols: [
        ["red", "Червоні", ["#B3203A"]],
        ["pink", "Рожеві", ["#EE97AB"]],
        ["peach", "Персикові", ["#F4AC82"]],
        ["white", "Білі", ["#F3EEE6"]],
        ["mix", "Мікс", ["#B3203A", "#EE97AB", "#F4AC82", "#F3EEE6"]],
      ],
    },
    tulip: {
      r: 22,
      f: ["тюльпан", "тюльпани", "тюльпанів"],
      cols: [
        ["white", "Білі", ["#F5F0E6"]],
        ["yellow", "Жовті", ["#F4C430"]],
        ["pink", "Рожеві", ["#EE8FAE"]],
        ["purple", "Фіолетові", ["#8A55B8"]],
        [
          "mix",
          "Мікс",
          ["#F4C430", "#EE8FAE", "#8A55B8", "#F5F0E6", "#F06A4E"],
        ],
      ],
    },
    eustoma: {
      r: 24,
      f: ["еустома", "еустоми", "еустом"],
      cols: [
        ["white", "Білі", [["#F7F4EE", "#DCD5C6"]]],
        ["pink", "Рожеві", [["#F2B9CE", "#D9739E"]]],
        ["white_pink", "Біло-рожеві", [["#F9F3F0", "#E07BA5"]]],
        ["white_purple", "Біло-фіолетові", [["#F8F5F1", "#7E4FA6"]]],
        ["bicolor", "Двоколірні", [["#F7EEF2", "#C2407A"]]],
        [
          "mix",
          "Мікс",
          [
            ["#F7F4EE", "#DCD5C6"],
            ["#F2B9CE", "#D9739E"],
            ["#F8F5F1", "#7E4FA6"],
            ["#DCCBEF", "#8E63C0"],
          ],
        ],
      ],
    },
    iris: {
      r: 22,
      f: ["ірис", "іриси", "ірисів"],
      cols: [
        ["blue", "Сині", ["#4A4FB8"]],
        ["mix", "Мікс", ["#4A4FB8", "#EFEBF6", "#8657B8", "#2F3F9E"]],
      ],
    },
    chrys: {
      r: 22,
      f: ["хризантема", "хризантеми", "хризантем"],
      cols: [
        ["white", "Білі", ["#F4F1E8"]],
        [
          "mix",
          "Яскравий мікс",
          ["#F4C430", "#E8742C", "#E66A9A", "#9B5BC4", "#F4F1E8"],
        ],
      ],
    },
  };
  const WRAPC = {
    "Без упаковки": null,
    Крафт: ["#C69C6D", 1],
    Пудрова: ["#E9CFC8", 1],
    Блакитна: ["#BFD3E6", 1],
    Біла: ["#F3F1EC", 1],
    Сіра: ["#A9ABAE", 1],
    Графітова: ["#4B4E54", 1],
    Прозора: ["#EAF2F5", 0.42],
    Фольга: ["#CDD2D8", 1],
    Рожева: ["#EFB7C4", 1],
    Персикова: ["#F4C2A1", 1],
    Коралова: ["#F2907A", 1],
    Фіолетова: ["#9B7BC0", 1],
    Червона: ["#C0303B", 1],
    "Кафін кремовий": ["#EFE3CC", 1],
    "Кафін лососевий": ["#F2B49B", 1],
    "Композит світло-рожевий": ["#F3D9DC", 1],
    "Градієнт фіолетовий": ["#A98BD0", 1],
  };
  for (const k in FL) {
    const F = FL[k],
      ps = PROD.filter((p) => p.fl === k);
    F.stems = [...new Set(ps.map((p) => p.n))].sort((a, b) => a - b);
    const cnt = {};
    ps.forEach((p) => (cnt[p.wrap] = (cnt[p.wrap] || 0) + 1));
    F.wraps = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]);
    ["Крафт", "Без упаковки"].forEach((w) => {
      if (!F.wraps.includes(w)) F.wraps.push(w);
    });
    const per = ps.map((p) => p.reg / p.n).sort((a, b) => a - b);
    F.per = per[Math.floor(per.length / 2)];
    F.ready = ps.sort((a, b) => a.n - b.n || a.now - b.now);
  }
  const BQ = [
    {
      fl: "tulip",
      s: "з тюльпанів",
      wm: "Т",
      def: "25-fioletovyh-tyulpanov",
      seed: 13,
      c: [
        "#2E4C9A",
        "#3F5EAE",
        "#6F8FE0",
        "#DCE3F6",
        "#EEF2FC",
        "#24407F",
      ],
    },
    {
      fl: "rose",
      s: "з троянд",
      wm: "Т",
      def: "buket-25-roz-miks",
      seed: 7,
      c: [
        "#7A2034",
        "#8F2E44",
        "#D45A6E",
        "#F2D7DC",
        "#FBEFF1",
        "#7A2034",
      ],
    },
    {
      fl: "eustoma",
      s: "з еустом",
      wm: "Е",
      def: "buket-15-rozovyix-eustom",
      seed: 11,
      c: [
        "#5B2B5E",
        "#6E3A71",
        "#B573B0",
        "#EBD8EA",
        "#F9EFF8",
        "#5B2B5E",
      ],
    },
    {
      fl: "iris",
      s: "з ірисів",
      wm: "І",
      def: "25-irisov",
      seed: 3,
      c: [
        "#C4862A",
        "#D29A42",
        "#E9BC6E",
        "#F4E3C2",
        "#FFF7EA",
        "#8A5A12",
      ],
    },
    {
      fl: "chrys",
      s: "з хризантем",
      wm: "Х",
      def: "buket-25-yarkix-xrizantem-miks",
      seed: 5,
      c: [
        "#26334F",
        "#334263",
        "#6F86B8",
        "#DDE3EF",
        "#EEF1F7",
        "#26334F",
      ],
    },
  ];
  BQ.forEach((b) => (b.lab = "Букет " + b.s));
  /* тексти головного екрана, порядок як у BQ */
  const STORY = [
    { t: "Подяка", g: "Дякую", s: "за тепло.", sub: "Тюльпани, коли хочеться сказати просто.", f: "Подруга, мама, колега", c: "«Ти стільки для мене робиш.»" },
    { t: "Зізнання", g: "Скажіть це", s: "трояндами.", sub: "Деякі слова легше подарувати, ніж вимовити.", f: "Перше побачення, річниця", c: "«Давно хочу тобі сказати.»" },
    { t: "Вибачення", g: "Ніжніше", s: "за слова.", sub: "Еустоми говорять тихо, але їх чують.", f: "Примирення, теплий вечір", c: "«Пробач. Дуже сумую.»" },
    { t: "Вітання", g: "Сьогодні", s: "твій день.", sub: "Глибокий синій для великих новин.", f: "Диплом, нова робота, іменини", c: "«Я тобою пишаюся.»" },
    { t: "Без приводу", g: "Просто", s: "так.", sub: "Яскравий мікс, щоб звичайний день запам’ятався.", f: "Звичайний вівторок", c: "«Це нагадало мені про тебе.»" },
  ];
  const N = BQ.length,
    AR = 300 / 420;
  const fromProd = (b, p) => {
    const F = FL[b.fl];
    return {
      col: Math.max(
        0,
        F.cols.findIndex((c) => c[0] === p.col),
      ),
      n: Math.max(0, F.stems.indexOf(p.n)),
      wrap: Math.max(0, F.wraps.indexOf(p.wrap)),
    };
  };
  const CFG = BQ.map((b) =>
    fromProd(
      b,
      PROD.find((p) => p.id === b.def),
    ),
  );
  const plural = (n, [a, b, c]) =>
    n % 10 === 1 && n % 100 !== 11
      ? a
      : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
        ? b
        : c;
  const conf = (i) => {
    const b = BQ[i],
      F = FL[b.fl],
      c = CFG[i];
    return {
      b,
      F,
      n: F.stems[c.n],
      col: F.cols[c.col],
      wrap: F.wraps[c.wrap],
    };
  };
  const match = (i) => {
    const { b, n, col, wrap } = conf(i);
    return PROD.find(
      (p) =>
        p.fl === b.fl && p.n === n && p.col === col[0] && p.wrap === wrap,
    );
  };
  const priceOf = (i) => {
    const m = match(i);
    if (m) return { p: m.now, m };
    const { F, n } = conf(i);
    return {
      p: Math.max(5, Math.round(F.per * n)),
      est: true,
    };
  };
  const money = (n) => n.toLocaleString("uk-UA") + "\u00a0€";

  /* ---------- drawing ---------- */
  const f = (v) => (+v).toFixed(1);
  const shade = (hex, p) => {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16,
      g = (n >> 8) & 255,
      b = n & 255;
    const t = p < 0 ? 0 : 255,
      a = Math.abs(p);
    r = Math.round(r + (t - r) * a);
    g = Math.round(g + (t - g) * a);
    b = Math.round(b + (t - b) * a);
    return (
      "#" + (16777216 + (r << 16) + (g << 8) + b).toString(16).slice(1)
    );
  };
  const rng = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pc = (v) => (Array.isArray(v) ? v : [v, shade(v, -0.22)]);
  const defs = (id) =>
    `<defs><radialGradient id="${id}h" cx=".34" cy=".3" r=".72"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="${id}s" cx=".5" cy=".46" r=".54"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient></defs>`;
  const drop = (x, y, r) =>
    `<circle cx="${f(x + r * 0.1)}" cy="${f(y + r * 0.2)}" r="${f(r)}" fill="#000" opacity=".16"/>`;
  const gloss = (x, y, r, id) =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#${id}s)"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#${id}h)"/>`;
  const G = (x, y, rot) =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
  const ring = (n, o, rx, ry, fill, stroke, sw, off = 0) => {
    let s = "";
    for (let i = 0; i < n; i++)
      s += `<ellipse cy="${f(-o)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${f(sw)}"` : ""} transform="rotate(${f((i * 360) / n + off)})"/>`;
    return s;
  };

  function rose(x, y, r, c, rot, id) {
    let s =
      drop(x, y, r) +
      G(x, y, rot) +
      ring(6, r * 0.52, r * 0.52, r * 0.44, shade(c, -0.14)) +
      `<circle r="${f(r * 0.74)}" fill="${c}"/>` +
      ring(
        5,
        r * 0.3,
        r * 0.38,
        r * 0.32,
        shade(c, 0.05),
        shade(c, -0.28),
        r * 0.035,
        36,
      );
    let d = "";
    for (let t = 0; t <= 1.001; t += 0.04) {
      const a = t * Math.PI * 5,
        rr = r * 0.5 * (1 - t) + r * 0.04;
      d +=
        (t ? "L" : "M") + f(Math.cos(a) * rr) + " " + f(Math.sin(a) * rr);
    }
    return (
      s +
      `<path d="${d}" fill="none" stroke="${shade(c, -0.38)}" stroke-width="${f(r * 0.06)}" stroke-linecap="round"/></g>` +
      gloss(x, y, r * 0.98, id)
    );
  }
  function tulip(x, y, r, c, rot, id) {
    const k = (v) => f(v * r);
    let s =
      `<ellipse cx="${f(x + r * 0.08)}" cy="${f(y + r * 0.2)}" rx="${k(0.55)}" ry="${k(0.78)}" fill="#000" opacity=".16"/>` +
      G(x, y, rot);
    s += `<ellipse cy="${k(-0.05)}" rx="${k(0.5)}" ry="${k(0.72)}" fill="${shade(c, -0.2)}"/>`;
    s += `<path d="M${k(-0.5)} ${k(-0.05)}C${k(-0.58)} ${k(-0.75)} ${k(-0.15)} ${k(-0.95)} 0 ${k(-0.78)}C${k(-0.1)} ${k(-0.3)} ${k(-0.05)} ${k(0.4)} 0 ${k(0.7)}C${k(-0.35)} ${k(0.65)} ${k(-0.48)} ${k(0.35)} ${k(-0.5)} ${k(-0.05)}Z" fill="${c}"/>`;
    s += `<path d="M${k(0.5)} ${k(-0.05)}C${k(0.58)} ${k(-0.75)} ${k(0.15)} ${k(-0.95)} 0 ${k(-0.78)}C${k(0.1)} ${k(-0.3)} ${k(0.05)} ${k(0.4)} 0 ${k(0.7)}C${k(0.35)} ${k(0.65)} ${k(0.48)} ${k(0.35)} ${k(0.5)} ${k(-0.05)}Z" fill="${shade(c, -0.07)}"/>`;
    s += `<path d="M${k(-0.28)} ${k(0.6)}C${k(-0.36)} ${k(-0.1)} ${k(-0.12)} ${k(-0.62)} 0 ${k(-0.74)}C${k(0.12)} ${k(-0.62)} ${k(0.36)} ${k(-0.1)} ${k(0.28)} ${k(0.6)}C${k(0.1)} ${k(0.72)} ${k(-0.1)} ${k(0.72)} ${k(-0.28)} ${k(0.6)}Z" fill="${shade(c, 0.12)}"/>`;
    s += `<path d="M0 ${k(-0.6)}V${k(0.6)}" stroke="${shade(c, -0.2)}" stroke-width="${k(0.03)}" opacity=".5"/></g>`;
    return (
      s +
      `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${k(0.55)}" ry="${k(0.78)}" fill="url(#${id}h)"/>`
    );
  }
  function eustoma(x, y, r, c, rot, id, e) {
    return (
      drop(x, y, r) +
      G(x, y, rot) +
      ring(5, r * 0.44, r * 0.5, r * 0.48, e) +
      ring(5, r * 0.36, r * 0.43, r * 0.39, c, null, 0, 4) +
      ring(
        4,
        r * 0.18,
        r * 0.27,
        r * 0.25,
        shade(c, -0.04),
        shade(e, 0.15),
        r * 0.03,
        40,
      ) +
      `<circle r="${f(r * 0.11)}" fill="${shade(e, -0.1)}"/><circle r="${f(r * 0.05)}" fill="#E8C45A"/></g>` +
      gloss(x, y, r * 0.98, id)
    );
  }
  function iris(x, y, r, c, rot, id) {
    let s = drop(x, y, r * 0.9) + G(x, y, rot);
    for (let i = 0; i < 3; i++)
      s += `<g transform="rotate(${i * 120})"><path d="M0 0C${f(-r * 0.42)} ${f(-r * 0.2)} ${f(-r * 0.36)} ${f(-r * 0.92)} 0 ${f(-r * 0.98)}C${f(r * 0.36)} ${f(-r * 0.92)} ${f(r * 0.42)} ${f(-r * 0.2)} 0 0Z" fill="${c}"/><path d="M0 ${f(-r * 0.15)}V${f(-r * 0.65)}" stroke="#F2C230" stroke-width="${f(r * 0.1)}" stroke-linecap="round"/><path d="M${f(-r * 0.12)} ${f(-r * 0.3)}L${f(-r * 0.2)} ${f(-r * 0.7)}M${f(r * 0.12)} ${f(-r * 0.3)}L${f(r * 0.2)} ${f(-r * 0.7)}" stroke="${shade(c, 0.45)}" stroke-width="${f(r * 0.025)}" opacity=".7"/></g>`;
    for (let i = 0; i < 3; i++)
      s += `<ellipse cy="${f(-r * 0.32)}" rx="${f(r * 0.2)}" ry="${f(r * 0.36)}" fill="${shade(c, 0.14)}" stroke="${shade(c, -0.2)}" stroke-width="${f(r * 0.025)}" transform="rotate(${i * 120 + 60})"/>`;
    return (
      s +
      `<circle r="${f(r * 0.1)}" fill="${shade(c, -0.3)}"/></g>` +
      gloss(x, y, r * 0.55, id)
    );
  }
  function chrys(x, y, r, c, rot, id) {
    return (
      drop(x, y, r * 0.95) +
      G(x, y, rot) +
      ring(
        24,
        r * 0.6,
        r * 0.08,
        r * 0.3,
        shade(c, -0.14),
        shade(c, -0.3),
        r * 0.015,
      ) +
      ring(
        18,
        r * 0.42,
        r * 0.085,
        r * 0.26,
        c,
        shade(c, -0.22),
        r * 0.015,
        7,
      ) +
      ring(
        12,
        r * 0.24,
        r * 0.08,
        r * 0.2,
        shade(c, 0.08),
        shade(c, -0.18),
        r * 0.015,
        3,
      ) +
      `<circle r="${f(r * 0.1)}" fill="${shade(c, -0.12)}"/></g>` +
      gloss(x, y, r * 0.9, id)
    );
  }
  const HEAD = { rose, tulip, eustoma, iris, chrys };
  const head = (fl, x, y, r, ce, rot, id) =>
    HEAD[fl](
      x,
      y,
      r,
      ce[0],
      fl === "tulip" ? rot * 0.15 : rot,
      id,
      ce[1],
    );

  /* ---------- photo sprites: one white flower of each kind (generated in Kling), recoloured in canvas ---------- */
  const SPR = window.MS_SPRITES;
  const SPRW = {
    rose: 2.5,
    tulip: 2.1,
    eustoma: 2.55,
    iris: 2.7,
    chrys: 2.75,
  };
  const IMG = {},
    TV = {};
  const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const hx = (h) => {
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  };
  const lumOf = (c) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
  const ent = (v) =>
    Array.isArray(v) ? [v[0], v[1] || null] : [v, null];
  const tkey = (k, c1, c2) => k + (c1 || "") + (c2 || "");
  const loadImg = (src) =>
    new Promise((res, rej) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = rej;
      im.src = src;
    });
  function tintCanvas(im, c1, c2, max) {
    const s = Math.min(1, max / Math.max(im.width, im.height)),
      w = Math.round(im.width * s),
      h = Math.round(im.height * s),
      cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const x = cv.getContext("2d", { willReadFrequently: true });
    x.drawImage(im, 0, 0, w, h);
    const A = c1 && hx(c1),
      B = c2 ? hx(c2) : A;
    if (!A || (!c2 && lumOf(A) > 0.9)) return cv;
    const d = x.getImageData(0, 0, w, h),
      p = d.data;
    for (let y = 0, i = 0; y < h; y++)
      for (let X = 0; X < w; X++, i += 4) {
        if (!p[i + 3]) continue;
        const r = p[i] / 255,
          g = p[i + 1] / 255,
          b = p[i + 2] / 255,
          mx = Math.max(r, g, b),
          mn = Math.min(r, g, b),
          sat = mx ? (mx - mn) / mx : 0;
        const wt =
          (1 - clamp(((g - Math.max(r, b)) * 255 - 14) / 16)) *
          (1 - clamp((sat - 0.42) / 0.15));
        if (wt <= 0) continue;
        const t = c2
            ? clamp(
                (Math.hypot(
                  (X - w / 2) / (w / 2),
                  (y - h / 2) / (h / 2),
                ) -
                  0.35) /
                  0.6,
              )
            : 0,
          c = [0, 1, 2].map((k) => A[k] + (B[k] - A[k]) * t);
        const sh = clamp((0.3 * r + 0.59 * g + 0.11 * b) / 0.96),
          gm = 1.25 + (1 - lumOf(c)) * 0.9,
          hl = clamp((sh - 0.93) / 0.07) * 0.25,
          pw = Math.pow(sh, gm);
        for (let k = 0; k < 3; k++) {
          let o = c[k] * pw;
          o += (1 - o) * hl;
          p[i + k] =
            255 * ((k ? (k === 1 ? g : b) : r) * (1 - wt) + o * wt);
        }
      }
    x.putImageData(d, 0, 0);
    return cv;
  }
  const toURL = (cv) =>
    new Promise((r) =>
      cv.toBlob(
        (b) => r(b ? URL.createObjectURL(b) : cv.toDataURL()),
        "image/webp",
        0.9,
      ),
    );
  async function tint(kind, c1, c2) {
    const k = tkey(kind, c1, c2);
    if (TV[k]) return TV[k];
    const cv = tintCanvas(
      IMG[kind],
      c1,
      c2,
      kind === "cone" ? 320 : kind === "euca" ? 300 : 240,
    );
    return (TV[k] = { u: await toURL(cv), a: cv.height / cv.width, cv });
  }
  async function prep() {
    await Promise.all(
      Object.keys(SPR).map(async (k) => (IMG[k] = await loadImg(SPR[k]))),
    );
    const jobs = [tint("euca")];
    for (const fl in FL)
      FL[fl].cols.forEach((c) =>
        c[2].forEach((v) => {
          const [a, b] = ent(v);
          jobs.push(tint(fl, a, b));
        }),
      );
    for (const w in WRAPC)
      if (WRAPC[w]) jobs.push(tint("cone", WRAPC[w][0]));
    jobs.push(tint("cone", "#C69C6D"));
    await Promise.all(jobs);
  }
  const PREP = prep().catch((e) => console.error("sprites", e));
  const img = (t, x, y, w, extra = "") =>
    t
      ? `<image href="${t.u}" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(w * t.a)}" preserveAspectRatio="none"${extra}/>`
      : "";
  function headImg(fl, x, y, r, v, rot) {
    const [a, b] = ent(v),
      t = TV[tkey(fl, a, b)];
    if (!t) return "";
    const w = r * SPRW[fl],
      h = w * t.a,
      cy = fl === "iris" || fl === "chrys" ? h * 0.42 : h * 0.5;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"><ellipse cx="${f(r * 0.12)}" cy="${f(r * 0.32)}" rx="${f(r * 1.05)}" ry="${f(r * 0.9)}" fill="url(#hs)"/>${img(t, -w / 2, -cy, w)}</g>`;
  }

  function bouquet(i, id) {
    const { b, F, n, col, wrap } = conf(i);
    return bouquetOf(b, F, n, col, wrap, CFG[i].n, id);
  }
  function bouquetOf(b, F, stems, col, wrap, ni, id, maxN = 70) {
    const W = WRAPC[wrap] === undefined ? ["#C69C6D", 1] : WRAPC[wrap];
    const k = Math.min(
      1.15,
      Math.max(
        0.72,
        0.72 + (0.43 * Math.log(stems / 11)) / Math.log(101 / 11),
      ),
    );
    const cx = 150,
      cy = 176 + (1 - k) * 40,
      rx = 84 * k,
      ry = 66 * k,
      R = rng(b.seed * 97 + ni * 7 + 1);
    const wt = W && TV[tkey("cone", W[0])],
      op = W ? W[1] : 1,
      rc = W && op === 1 ? shade(W[0], -0.24) : "#EFE2CC";
    let s = `<svg viewBox="0 0 300 420" aria-hidden="true"><defs><radialGradient id="hs"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><clipPath id="${id}f"><path d="M0 420V${f(cy + ry * 0.3)}H${f(cx - rx - 30)}Q${f(cx - rx * 0.2)} ${f(cy + ry * 0.66)} ${cx} ${f(cy + ry * 0.74)}Q${f(cx + rx * 0.2)} ${f(cy + ry * 0.66)} ${f(cx + rx + 30)} ${f(cy + ry * 0.3)}H300V420Z"/></clipPath></defs>`;
    s += `<ellipse cx="150" cy="411" rx="62" ry="5" fill="#000" opacity=".13"/>`;
    for (let j = 0; j < 9; j++) {
      const xt = 150 + (j - 4) * 2.6,
        xb = 150 + (j - 4) * 6.5;
      s += `<path d="M${f(xt)} 336L${f(xb)} 404" stroke="${j % 2 ? "#5F8550" : "#6E9660"}" stroke-width="3.6"/><ellipse cx="${f(xb)}" cy="404" rx="1.9" ry="1" fill="#C4D7AE"/>`;
    }
    const cw = 2 * (rx + 38),
      cTop = cy - ry * 1.3,
      cone = (extra) =>
        img(wt, cx - cw / 2, cTop, cw, extra).replace(
          /height="[^"]*"/,
          `height="${f(348 - cTop)}"`,
        );
    if (wt)
      s += `<g opacity="${op}" style="filter:brightness(.86)">${cone("")}</g>`;
    const eu = TV.euca,
      gN = 7 + Math.round(k * 5);
    for (let j = 0; j < gN; j++) {
      const a = -168 + j * (156 / (gN - 1)) + (R() - 0.5) * 12,
        len = (rx + 30 + R() * 22) * 1.05,
        w = len / eu.a;
      s += `<g transform="translate(${cx} ${f(cy + ry * 0.35)}) rotate(${f(a + 90)})">${img(eu, -w / 2, -len, w)}</g>`;
    }
    if (!W)
      for (let j = 0; j < 12; j++)
        s += `<path d="M${f(cx + (j - 5.5) * rx * 0.13)} ${f(cy + ry * 0.35)}L${f(150 + (j - 5.5) * 2.2)} 336" stroke="${j % 2 ? "#5F8550" : "#6E9660"}" stroke-width="3.4"/>`;
    const n = Math.min(stems, maxN),
      r0 = Math.min(
        F.r * 1.02,
        Math.max(F.r * 0.5, Math.sqrt((rx * ry * 2.2) / n)),
      ),
      P = [],
      pal = col[2];
    for (let j = 0; j < n; j++) {
      const rr = Math.sqrt((j + 0.5) / n),
        a = j * 2.39996 + R() * 0.3;
      P.push({
        x: cx + Math.cos(a) * rr * rx + (R() - 0.5) * 6,
        y: cy + Math.sin(a) * rr * ry * 0.92 + (R() - 0.5) * 6,
        j,
      });
    }
    P.sort((p, q) => p.y - q.y);
    const up = b.fl === "tulip" || b.fl === "iris";
    P.forEach((p) => {
      const r = r0 * (0.92 + R() * 0.16),
        rot = up
          ? ((p.x - cx) / rx) * 28 + (R() - 0.5) * 8
          : (R() - 0.5) * 50;
      s += headImg(
        b.fl,
        p.x,
        p.y,
        r,
        pal[(p.j * 7 + 3) % pal.length],
        rot,
      );
    });
    if (wt) {
      s += `<g opacity="${op}" clip-path="url(#${id}f)">${cone("")}</g>`;
      s += `<path d="M${f(cx - rx - 26)} ${f(cy + ry * 0.33)}Q${f(cx - rx * 0.2)} ${f(cy + ry * 0.66)} ${cx} ${f(cy + ry * 0.74)}Q${f(cx + rx * 0.2)} ${f(cy + ry * 0.66)} ${f(cx + rx + 26)} ${f(cy + ry * 0.33)}" fill="none" stroke="#fff" stroke-width="1" opacity="${op < 1 ? 0.7 : 0.35}"/>`;
    }
    s += `<rect x="126" y="328" width="48" height="15" rx="3" fill="${rc}" stroke="${shade(rc, -0.2)}" stroke-width=".6"/>`;
    s += `<path d="M150 336C128 314 104 330 120 346C130 354 142 344 150 338Z" fill="${shade(rc, -0.06)}" stroke="${shade(rc, -0.22)}" stroke-width=".6"/><path d="M150 336C172 314 196 330 180 346C170 354 158 344 150 338Z" fill="${rc}" stroke="${shade(rc, -0.22)}" stroke-width=".6"/>`;
    s += `<path d="M147 340L132 388L139 383L143 391L152 341Z" fill="${shade(rc, -0.14)}"/><path d="M153 340L170 384L163 381L160 389L148 341Z" fill="${rc}"/><ellipse cx="150" cy="338" rx="7" ry="8" fill="${shade(rc, -0.12)}"/></svg>`;
    return s;
  }

  function thumbHead(fl, hexes) {
    let h = "";
    if (hexes.length > 1)
      [
        [-13, 8],
        [13, 8],
        [0, -9],
      ].forEach(
        ([x, y], q) =>
          (h += headImg(
            fl,
            x,
            y,
            14,
            hexes[q % hexes.length],
            (q - 1) * 18,
          )),
      );
    else h = headImg(fl, 0, 0, fl === "tulip" ? 24 : 21, hexes[0], 0);
    return `<svg viewBox="-36 -36 72 72" aria-hidden="true"><defs><radialGradient id="hs"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>${h}</svg>`;
  }
  const wrapTh = (w) => {
    const W = WRAPC[w];
    if (W === null) return '<div class="wr none"></div>';
    const t = TV[tkey("cone", (W || ["#C69C6D"])[0])];
    return t
      ? `<img src="${t.u}" alt="" style="height:86%;width:auto;opacity:${W ? W[1] : 1}">`
      : `<div class="wr" style="--w:${(W || ["#C69C6D"])[0]}"></div>`;
  };
  const TABS = [
    {
      label: "Колір квітів",
      w: [112, 80],
      items: (F) =>
        F.cols.map(([, n, h], j) => ({
          cap: n,
          sub: "",
          th: thumbHead(curFl(), h, j),
          sel: (c) => c.col === j,
          set: (c) => (c.col = j),
        })),
    },
    {
      label: "Кількість",
      w: [88, 64],
      items: (F) =>
        F.stems.map((n, j) => ({
          cap: String(n),
          sub: plural(n, F.f),
          th: `<div class="sz">${n}</div>`,
          sel: (c) => c.n === j,
          set: (c) => (c.n = j),
        })),
    },
    {
      label: "Упаковка",
      w: [112, 80],
      items: (F) =>
        F.wraps.map((w, j) => ({
          cap: w,
          sub: "",
          th: wrapTh(w),
          sel: (c) => c.wrap === j,
          set: (c) => (c.wrap = j),
        })),
    },
    {
      label: "Готові букети з каталогу",
      w: [140, 100],
      items: (F) =>
        F.ready.map((p, j) => ({
          cap:
            p.n +
            " · " +
            F.cols.find((c) => c[0] === p.col)[1].toLowerCase(),
          sub: money(p.now) + (p.until ? " · акція" : ""),
          title: p.name,
          th: thumbHead(
            curFl(),
            F.cols.find((c) => c[0] === p.col)[2],
            "r" + j,
          ),
          sel: () => match(cur) === p,
          set: (c) => Object.assign(c, fromProd(BQ[cur], p)),
        })),
    },
  ];
  const curFl = () => BQ[cur].fl;

  /* ---------- motion helpers ---------- */
  const TOFF = 0.2,
    RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const Q = new URLSearchParams(location.search),
    STILL = Q.has("still");
  const $ = (id) => document.getElementById(id);
  const stage = $("stage"),
    panel = $("panel"),
    pillUI = $("pillUI"),
    pPlus = $("pPlus"),
    title = $("title"),
    openUI = $("openUI"),
    optsEl = $("opts");
  const E = {
    inOut3: (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    out3: (t) => 1 - Math.pow(1 - t, 3),
    out4: (t) => 1 - Math.pow(1 - t, 4),
    in2: (t) => t * t * (1.25 - 0.25 * t),
    lin: (t) => t,
  };
  function tween(ms, ease, fn) {
    return new Promise((res) => {
      if (RM || ms <= 0) {
        fn(1);
        res();
        return;
      }
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / ms);
        fn(ease(t));
        if (t < 1) requestAnimationFrame(step);
        else res();
      };
      requestAnimationFrame(step);
    });
  }
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- bouquets ---------- */
  const bqs = BQ.map(() => {
    const el = document.createElement("div");
    el.className = "bq";
    stage.appendChild(el);
    return el;
  });
  /* SVG-букет складається з сотні картинок. Запікаємо його в один canvas,
     щоб переходи не перемальовували все щокадру. */
  const bakeRun = [];
  async function bakeBq(i) {
    const run = (bakeRun[i] = (bakeRun[i] || 0) + 1),
      byUrl = {};
    for (const k in TV) byUrl[TV[k].u] = TV[k];
    const src = bqs[i].innerHTML
      .replace(/<svg [^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -20 360 460" width="1080" height="1380">')
      .replace(/href="([^"]+)"/g, (m, u) => {
        const t = byUrl[u];
        return t ? `href="${(t.d ||= t.cv.toDataURL("image/webp", 0.9))}"` : m;
      });
    const url = URL.createObjectURL(new Blob([src], { type: "image/svg+xml" }));
    try {
      const im = await loadImg(url);
      if (run !== bakeRun[i]) return;
      const c = document.createElement("canvas");
      c.width = 1080;
      c.height = 1380;
      c.getContext("2d").drawImage(im, 0, 0, 1080, 1380);
      bqs[i].replaceChildren(c);
    } catch (e) {
      /* лишаємо SVG */
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  const drawBq = (i) => {
    bqs[i].innerHTML = bouquet(i, "b" + i);
    bakeBq(i);
  };

  /* ---------- options ---------- */
  let tab = 0;
  function buildOpts(t) {
    tab = t;
    const F = FL[curFl()],
      c = CFG[cur],
      T = TABS[t],
      its = T.items(F);
    $("optLabel").textContent = T.label;
    document
      .querySelectorAll(".tab")
      .forEach((x) =>
        x.setAttribute("aria-selected", +x.dataset.t === t),
      );
    optsEl.innerHTML = its
      .map(
        (o, j) =>
          `<button class="opt" data-j="${j}" aria-pressed="${o.sel(c)}" aria-label="${T.label}: ${o.title || o.cap}"${o.title ? ` title="${o.title.replace(/"/g, "&quot;")}"` : ""}><div class="th">${o.th}</div><div class="cap">${o.cap}</div><div class="sub">${o.sub}</div></button>`,
      )
      .join("");
    optsEl.querySelectorAll(".opt").forEach(
      (el) =>
        (el.onclick = () => {
          its[+el.dataset.j].set(c);
          optsEl
            .querySelectorAll(".opt")
            .forEach((x, j) =>
              x.setAttribute("aria-pressed", its[j].sel(c)),
            );
          drawBq(cur);
          setTexts(cur);
          fx("config", palOf(cur));
        }),
    );
    layoutOpen();
    const s = optsEl.querySelector("[aria-pressed=true]");
    if (s)
      optsEl.scrollLeft = Math.max(
        0,
        s.offsetLeft - optsEl.clientWidth / 2 + s.offsetWidth / 2,
      );
  }
  document
    .querySelectorAll(".tab")
    .forEach((t) => (t.onclick = () => buildOpts(+t.dataset.t)));

  /* ---------- layout ---------- */
  let L = {};
  function computeLayout() {
    const vw = innerWidth,
      vh = innerHeight,
      mob = vw < 820 || vw / vh < 0.9;
    L = { vw, vh, mob };
    if (!mob) {
      const u = Math.min(vw / 1440, vh / 956),
        fx = (vw - 1440 * u) / 2,
        fy = (vh - 956 * u) / 2;
      Object.assign(L, { u, fx, fy });
      L.X = (x) => fx + x * u;
      L.Y = (y) => fy + y * u;
      L.cx = vw / 2 + 24 * u;
      L.w0 = 510 * u;
      L.d1 = L.w0 * 1.15;
      L.b0 = L.Y(868);
      L.pill = {
        x: L.cx - 210 * u,
        y: L.Y(200),
        w: 420 * u,
        h: 640 * u,
        r: [210 * u, 210 * u, 210 * u, 210 * u],
      };
      L.row = { cx: vw / 2, w: 330 * u, d: 232 * u, b: vh + 92 * u };
      L.open = {
        x: 0,
        y: 0,
        w: fx + 602 * u,
        h: vh,
        r: [0, 80 * u, 80 * u, 0],
      };
      L.ob = { x: fx + 111 * u, w: 380 * u, b: L.Y(772) };
    } else {
      const m = Math.min(vw / 390, vh / 844),
        ox = (vw - 390 * m) / 2;
      Object.assign(L, { u: m, fx: ox, fy: 0 });
      L.X = (x) => ox + x * m;
      L.Y = (y) => y * m;
      L.cx = vw / 2;
      L.w0 = 268 * m;
      L.d1 = L.w0 * 1.1;
      L.b0 = L.Y(606);
      L.pill = {
        x: L.cx - 110 * m,
        y: L.Y(240),
        w: 220 * m,
        h: 350 * m,
        r: [110 * m, 110 * m, 110 * m, 110 * m],
      };
      L.row = { cx: vw / 2, w: 176 * m, d: 70 * m, b: L.Y(716) };
      L.open = {
        x: 0,
        y: 0,
        w: vw,
        h: L.Y(392),
        r: [0, 0, 40 * m, 40 * m],
      };
      L.ob = { x: L.cx - 86 * m, w: 172 * m, b: L.Y(380) };
    }
  }
  function setRect(el, r) {
    el.style.left = r.x + "px";
    el.style.top = r.y + "px";
    el.style.width = r.w + "px";
    el.style.height = r.h + "px";
    if (r.r) el.style.borderRadius = r.r.map((v) => v + "px").join(" ");
  }
  function lerpRect(a, b, t) {
    return {
      x: lerp(a.x, b.x, t),
      y: lerp(a.y, b.y, t),
      w: lerp(a.w, b.w, t),
      h: lerp(a.h, b.h, t),
      r: a.r.map((v, i) => lerp(v, b.r[i], t)),
    };
  }
  const st = (el, o) => {
    for (const k in o)
      el.style[k] = typeof o[k] === "number" ? o[k] + "px" : o[k];
  };

  function layoutStatic() {
    stage.style.setProperty("--u", L.u + "px");
    stage.style.setProperty("--fx", L.fx + "px");
    stage.style.setProperty("--fy", L.fy + "px");
    const u = L.u,
      X = L.X,
      Y = L.Y,
      mob = L.mob,
      logo = $("logo"),
      links = $("links");
    if (!mob) {
      st(logo, { fontSize: 22 * u, left: X(70), top: Y(50) - 14 * u });
      st(links, {
        fontSize: Math.max(12, 14 * u),
        right: L.vw - X(1369),
        left: "auto",
        top: Y(48) - 10 * u,
        gap: 36 * u + "px",
      });
      $("bagLink").style.marginLeft = 24 * u + "px";
      links.querySelectorAll("a").forEach((a) => (a.style.display = ""));
    } else {
      st(logo, { fontSize: 21 * u, left: 24 * u, top: 26 * u });
      st(links, {
        fontSize: Math.max(13, 14 * u),
        right: 24 * u,
        left: "auto",
        top: 29 * u,
        gap: 18 * u + "px",
      });
      $("bagLink").style.marginLeft = 0;
      links
        .querySelectorAll("a")
        .forEach((a, i) => (a.style.display = i === 2 ? "none" : ""));
    }
    title.classList.add("two");
    if (!mob) st(title, { fontSize: 88 * u, left: X(70) - 2 * u, top: Y(262) });
    else st(title, { fontSize: 50 * u, left: X(22), top: Y(104) });
    title.querySelector(".s").style.fontSize = "1.1em";
    layoutOpen();
  }

  function layoutOpen() {
    if (!L.u) return;
    const u = L.u,
      X = L.X,
      Y = L.Y,
      mob = L.mob;
    const tabs = [...document.querySelectorAll(".tab")],
      opts = [...optsEl.querySelectorAll(".opt")],
      bk = $("back").querySelector("svg"),
      cw = TABS[tab].w[mob ? 1 : 0];
    if (!mob) {
      st($("oName"), { left: 70 * u, top: Y(122), fontSize: 50 * u });
      st($("oWm"), { left: 70 * u, top: Y(212), fontSize: 326 * u });
      st($("oPlab"), {
        left: 72 * u,
        right: "auto",
        textAlign: "left",
        top: Y(789),
        fontSize: Math.max(12, 18 * u),
      });
      st($("oPrice"), {
        left: 70 * u,
        right: "auto",
        top: Y(818),
        fontSize: 38 * u,
      });
      st($("oPlus"), {
        left: X(275),
        top: Y(803),
        width: 66 * u,
        height: 66 * u,
      });
      st($("back"), {
        left: X(790),
        top: Y(135),
        width: 110 * u,
        height: 42 * u,
        fontSize: Math.max(12, 14 * u),
      });
      bk.style.width = bk.style.height = 16 * u + "px";
      st($("ctitle"), { left: X(786), top: Y(196), fontSize: 76 * u });
      $("ctitle").querySelector(".s").style.fontSize = "1.2em";
      st($("tabs"), { left: X(790), top: Y(402), gap: 20 * u + "px" });
      tabs.forEach((t) => {
        st(t, { width: 98 * u, height: 85 * u, borderRadius: 14 * u });
        const s = t.querySelector("svg");
        s.style.width = s.style.height = 36 * u + "px";
      });
      st($("optLabel"), { left: X(790), top: Y(532), fontSize: 20 * u });
      st(optsEl, {
        left: X(789),
        top: Y(577),
        width: Math.min(L.vw - X(789) - 16, 600 * u),
        gap: 12 * u + "px",
      });
      opts.forEach((o) => {
        st(o, {
          width: cw * u,
          height: 156 * u,
          borderRadius: 14 * u,
          padding: `0 ${6 * u}px ${12 * u}px`,
        });
        st(o.children[0], {
          width: 72 * u,
          height: 72 * u,
          marginBottom: 10 * u,
          fontSize: (tab === 1 ? 22 : 24) * u,
        });
        st(o.children[1], { fontSize: Math.max(12, 14 * u) });
        st(o.children[2], {
          fontSize: Math.max(11, 12 * u),
          marginTop: 3 * u,
        });
      });
      st($("sum"), {
        left: X(790),
        top: Y(758),
        width: 580 * u,
        fontSize: Math.max(12, 15 * u),
        display: "",
      });
    } else {
      st($("oName"), { left: X(22), top: Y(84), fontSize: 24 * u });
      st($("oWm"), { left: X(18), top: Y(130), fontSize: 200 * u });
      st($("oPlab"), {
        left: "auto",
        right: L.vw - X(368) + 56 * u,
        top: Y(78),
        fontSize: 11,
        textAlign: "right",
      });
      st($("oPrice"), {
        left: "auto",
        right: L.vw - X(368) + 56 * u,
        top: Y(96),
        fontSize: 20 * u,
      });
      st($("oPlus"), {
        left: X(368) - 44 * u,
        top: Y(82),
        width: 44 * u,
        height: 44 * u,
      });
      st($("back"), {
        left: X(22),
        top: Y(410),
        width: 96 * u,
        height: 38 * u,
        fontSize: 13 * u,
      });
      bk.style.width = bk.style.height = 14 * u + "px";
      st($("ctitle"), { left: X(20), top: Y(460), fontSize: 40 * u });
      $("ctitle").querySelector(".s").style.fontSize = "1.2em";
      st($("tabs"), { left: X(22), top: Y(578), gap: 10 * u + "px" });
      tabs.forEach((t) => {
        st(t, { width: 79 * u, height: 58 * u, borderRadius: 12 * u });
        const s = t.querySelector("svg");
        s.style.width = s.style.height = 26 * u + "px";
      });
      st($("optLabel"), { left: X(22), top: Y(650), fontSize: 16 * u });
      st(optsEl, {
        left: X(22),
        top: Y(678),
        width: L.vw - X(22),
        gap: 8 * u + "px",
      });
      opts.forEach((o) => {
        st(o, {
          width: cw * u,
          height: 124 * u,
          borderRadius: 12 * u,
          padding: `0 ${4 * u}px ${8 * u}px`,
        });
        st(o.children[0], {
          width: 50 * u,
          height: 50 * u,
          marginBottom: 6 * u,
          fontSize: 17 * u,
        });
        st(o.children[1], { fontSize: Math.max(11, 11 * u) });
        st(o.children[2], { fontSize: 11, marginTop: 2 * u });
      });
      st($("sum"), { display: "none" });
    }
  }

  /* ---------- state + render ---------- */
  let pos = 1,
    cur = 1,
    openP = 0,
    settle = 0,
    busy = false,
    queued = 0,
    isOpen = false,
    fin = false,
    bagN = 0;
  let introP = STILL || RM ? 1 : 0;
  const wrapK = (k) => {
    k = ((k % N) + N) % N;
    return k > N / 2 ? k - N : k;
  };
  function render() {
    const intro = introP < 1 ? E.out4(introP) : 1;
    bqs.forEach((el, i) => {
      const k = wrapK(i - pos);
      let cx = L.cx + k * L.d1,
        w = L.w0,
        b = L.b0,
        op = Math.max(0, 1 - Math.abs(k) * 1.5) * intro;
      if (fin) {
        /* фінал: усі букети в ряд, троянди по центру */
        const j = [2, 0, 1, 3, 4].indexOf(i),
          d = j - 2;
        w = L.row.w * (d ? 1 : 1.1);
        cx = L.row.cx + d * L.row.d;
        b = L.row.b + (d % 2 ? 0 : 14 * L.u);
        op = 1;
        el.style.zIndex = d === 0 ? 3 : 2;
      } else {
        if (i === cur && openP > 0) {
          const t = E.inOut3(Math.min(1, openP));
          w = lerp(w, L.ob.w, t);
          cx = lerp(cx, L.ob.x + L.ob.w / 2, t);
          b = lerp(b, L.ob.b, t);
        } else if (openP > 0) op = 0;
        el.style.zIndex = i === cur ? 3 : 2;
      }
      const h = w / AR;
      el.style.width = w + "px";
      el.style.height = h + "px";
      el.style.transform = `translate3d(${cx - w / 2}px,${b - h + (1 - intro) * 60 * L.u}px,0)`;
      /* не 0: браузер тримає намальований шар, і зміна букета не смикається */
      el.style.opacity = Math.max(0.002, op);
      if (i === cur && !fin) fx("frame", el, cx, w, b, h, openP);
    });
    if (fin) {
      fx("frame", null, L.row.cx, L.row.d * (L.mob ? 3 : 3.8), L.row.b, L.row.w / AR, 0);
    }
    let r;
    if (openP <= 0) r = L.pill;
    else {
      const o = L.open,
        t = E.in2(Math.min(1, openP));
      r = lerpRect(L.pill, o, t);
      const over = (1 - settle) * 0.09 * o.w * Math.min(1, openP);
      if (!L.mob) r.w += over;
      else r.h += over * 0.5;
    }
    setRect(panel, r);
    panel.style.opacity = Math.min(1, openP * 5);
    const lo = Math.max(0, 1 - openP * 3) * (introP < 1 ? E.out3(Math.max(0, (introP - 0.3) / 0.7)) : 1);
    HERO.forEach((el) => {
      el.style.opacity = lo;
      el.style.visibility = lo > 0 && !(fin && el !== HERO[0] && el !== HERO[1]) ? "" : "hidden";
    });
    $("logo").style.color = openP > 0.35 ? "var(--on)" : "";
    $("nav").classList.toggle("inv", L.mob && openP > 0.35);
  }
  /* перші два видно і у фіналі */
  const HERO = ["ctrl", "count", "title", "eyebrow", "story", "info"].map($);
  const countTo = (i) => {
    $("count").innerHTML =
      String(i + 1).padStart(2, "0") +
      ' <span class="of">/ ' +
      String(N + 1).padStart(2, "0") +
      "</span>";
  };
  function setFinale(on) {
    fin = on;
    stage.classList.toggle("fin", on);
    $("finale").setAttribute("aria-hidden", !on);
    if (on) {
      countTo(N);
      const rs = document.documentElement.style;
      rs.setProperty("--plus", "#a98a4e");
      rs.setProperty("--pa", "#7a2034");
      rs.setProperty("--on", "#fbeff1");
      fx("scene", N, BQ.map((_, i) => palOf(i)).flat());
    }
  }
  function setTexts(i) {
    fx("scene", i, palOf(i));
    const b = BQ[i],
      rs = document.documentElement.style;
    ["--pa", "--pa2", "--plus", "--tint", "--on", "--acc"].forEach(
      (k, j) => rs.setProperty(k, b.c[j]),
    );
    const { F, n, col, wrap } = conf(i),
      pr = priceOf(i),
      m = pr.m;
    $("pLab").textContent = $("oName").textContent = b.lab;
    const S = STORY[i];
    $("eN").textContent = "№ " + String(i + 1).padStart(2, "0");
    $("eT").textContent = S.t;
    $("sSub").textContent = S.sub;
    $("iIn").textContent = `${n} ${plural(n, F.f)} · ${col[1].toLowerCase()} · ${wrap === "Без упаковки" ? "без упаковки" : "упаковка " + wrap.toLowerCase()}`;
    $("iFor").textContent = S.f;
    $("iCard").textContent = S.c;
    $("sPrice").textContent = (m ? "" : "≈ ") + money(pr.p);
    $("pPrice").textContent = $("oPrice").textContent = money(pr.p);
    $("pWm").textContent = $("oWm").textContent = b.wm;
    $("pPlab").textContent = m
      ? m.until
        ? "Акція до " + m.until
        : "Ціна"
      : "Орієнтовно";
    $("oPlab").textContent = m
      ? m.until
        ? `Акція до ${m.until} · потім ${money(m.reg)}`
        : "Ціна з каталогу"
      : "Орієнтовна ціна";
    const sum = $("sum");
    sum.textContent = `${n} ${plural(n, F.f)} · ${col[1].toLowerCase()} · ${wrap === "Без упаковки" ? "без упаковки" : "упаковка " + wrap.toLowerCase()} · `;
    if (m) {
      sum.append("є в каталозі: " + m.name);
    } else
      sum.append(
        "такого букета немає в каталозі, ціну пораховано за середньою вартістю стебла",
      );
    countTo(i);
  }
  function titleSet(i) {
    title.querySelector(".g").textContent = STORY[i].g;
    title.querySelector(".s").textContent = STORY[i].s;
  }
  function titleSwap(i) {
    if (!fx("title", title, STORY[i].g, STORY[i].s)) titleSet(i);
  }

  /* ---------- switching ---------- */
  /* слайди: N букетів і фінал. Букет розсипається, екран заливає колір, новий збирається */
  async function go(dir) {
    if (isOpen) return;
    if (busy) {
      queued = dir;
      return;
    }
    busy = true;
    const at = fin ? N : cur,
      to = (((at + dir) % (N + 1)) + N + 1) % (N + 1);
    await fx("leave", fin ? bqs : [bqs[cur]], dir, to);
    if (to === N) {
      setFinale(true);
      render();
      await fx("arrive", bqs, dir, true);
    } else {
      if (fin) setFinale(false);
      cur = to;
      pos = to;
      setTexts(cur);
      titleSwap(cur);
      render();
      await fx("arrive", [bqs[cur]], dir);
    }
    busy = false;
    if (queued) {
      const q = queued;
      queued = 0;
      go(q);
    }
  }

  /* ---------- open / close ---------- */
  const items = () => [...openUI.querySelectorAll(".item"), $("oWm")];
  async function open() {
    if (isOpen || busy || fin) return;
    busy = true;
    isOpen = true;
    openUI.classList.add("on");
    fx("opened", palOf(cur));
    openUI.setAttribute("aria-hidden", "false");
    buildOpts(tab);
    const its = items();
    its.forEach((el) => {
      el.style.opacity = 0;
      el.style.transform = `translateX(${40 * L.u}px)`;
    });
    settle = 0;
    const p1 = tween(600, E.lin, (t) => {
      openP = t;
      render();
    });
    setTimeout(
      () =>
        its.forEach((el, j) => {
          const onP = el.classList.contains("on-panel");
          setTimeout(
            () =>
              tween(600, E.out3, (t) => {
                el.style.opacity = t;
                el.style.transform = onP
                  ? `translateY(${(1 - t) * 16 * L.u}px)`
                  : `translateX(${(1 - t) * 40 * L.u}px)`;
              }),
            RM ? 0 : j * 55,
          );
        }),
      RM ? 0 : 380,
    );
    await p1;
    openP = 1;
    await tween(700, E.out3, (t) => {
      settle = t;
      render();
    });
    busy = false;
    $("back").focus({ preventScroll: true });
  }
  async function close() {
    if (!isOpen || busy) return;
    busy = true;
    const its = items();
    tween(250, E.lin, (t) =>
      its.forEach((el) => (el.style.opacity = 1 - t)),
    );
    await tween(850, E.out3, (t) => {
      openP = 1 - t;
      settle = 1;
      render();
    });
    openP = 0;
    settle = 0;
    isOpen = false;
    openUI.classList.remove("on");
    openUI.setAttribute("aria-hidden", "true");
    render();
    busy = false;
    $("cta").focus({ preventScroll: true });
  }

  /* ---------- add to bag ---------- */
  let toastT = 0;
  function addToBag() {
    const fly = $("fly"),
      src = bqs[cur],
      r = src.getBoundingClientRect(),
      bag = $("bag").getBoundingClientRect(),
      i = cur,
      { n } = conf(i),
      pr = priceOf(i);
    fly.innerHTML = bouquet(i, "fly");
    st(fly, { width: r.width, height: r.height, display: "block" });
    fx("shed", r, palOf(cur), 14);
    const sx = r.left,
      sy = r.top,
      ex = bag.left + bag.width / 2 - r.width / 2,
      ey = bag.top + bag.height / 2 - r.height / 2;
    tween(850, E.inOut3, (t) => {
      const x = lerp(sx, ex, t),
        y = lerp(sy, ey, t) - Math.sin(t * Math.PI) * 120 * L.u,
        s = lerp(1, 0.06, E.in2(t));
      fly.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
      fly.style.opacity = t > 0.85 ? (1 - t) / 0.15 : 1;
    }).then(() => {
      fly.style.display = "none";
      fly.innerHTML = "";
      addLine(lineFromCfg(i));
      fx("pop", $("bag"), palOf(i), 16);
      $("bag").animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(.8,1.15)" },
          { transform: "scale(1.15,.9)" },
          { transform: "scale(1)" },
        ],
        { duration: RM ? 0 : 420, easing: "cubic-bezier(.3,.7,.4,1)" },
      );
      toast(
        `Додано: ${BQ[i].lab}, ${n} шт. — ${money(pr.p)}`,
        "До кошика",
        () => {
          location.hash = "kosh";
        },
      );
    });
  }

  /* ---------- input ---------- */
  $("next").onclick = () => go(1);
  $("prev").onclick = () => go(-1);
  /* клік по букету струшує його; без ефектів відкриває конструктор */
  panel.addEventListener("click", () => {
    if (dragMoved || isOpen || fin) return;
    if (!fx("shake")) open();
  });
  $("cta").onclick = () => {
    if (!dragMoved) open();
  };
  $("back").onclick = close;
  pPlus.onclick = (e) => {
    e.stopPropagation();
    addToBag();
  };
  $("oPlus").onclick = addToBag;
  addEventListener("keydown", (e) => {
    if (SHOPON || (e.target.closest && e.target.closest(".opts"))) return;
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "Escape") close();
  });
  let wArmed = true,
    wTimer = 0,
    wLast = 0,
    wStep = 0;
  addEventListener(
    "wheel",
    (e) => {
      if (isOpen || SHOPON) return;
      const d =
          Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY,
        ad = Math.abs(d),
        now = performance.now();
      clearTimeout(wTimer);
      wTimer = setTimeout(() => {
        wArmed = true;
        wLast = 0;
      }, 220);
      if (
        !wArmed &&
        (!busy || (queued === 0 && now - wStep > 350)) &&
        (ad >= 60 || ad > wLast * 1.6 + 3)
      )
        wArmed = true;
      wLast = wLast * 0.6 + ad * 0.4;
      if (!wArmed || ad < 4) return;
      wArmed = false;
      wStep = now;
      go(d > 0 ? 1 : -1);
    },
    { passive: true },
  );
  let dragging = false,
    dragMoved = false,
    dx0 = 0,
    pos0 = 0,
    lastX = 0,
    lastT = 0,
    vel = 0;
  stage.addEventListener("pointerdown", (e) => {
    if (isOpen || busy || fin || e.button) return;
    if (e.target.closest("button,a")) return;
    dragging = true;
    dragMoved = false;
    dx0 = e.clientX;
    pos0 = pos;
    lastX = e.clientX;
    lastT = performance.now();
    vel = 0;
  });
  addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - dx0;
    if (!dragMoved && Math.abs(dx) > 8) {
      dragMoved = true;
    }
    if (dragMoved) {
      pos = pos0 - dx / L.d1;
      const now = performance.now();
      vel = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
      render();
    }
  });
  addEventListener("pointerup", async () => {
    if (!dragging) return;
    dragging = false;
    if (!dragMoved) return;
    const far = Math.abs(pos - pos0) > 0.16 || Math.abs(vel) > 0.5,
      dir = pos > pos0 ? 1 : -1;
    if (far) go(dir);
    else {
      busy = true;
      const from = pos;
      await tween(420, E.out3, (t) => {
        pos = lerp(from, pos0, t);
        render();
      });
      busy = false;
    }
    setTimeout(() => (dragMoved = false), 0);
  });

  /* ---------- shop: cart, catalog, subscriptions, checkout ---------- */
  const shop = $("shop"),
    shMain = $("shMain");
  let SHOPON = false,
    LAST = null,
    CART = [];
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const ymd = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dayL = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("uk-UA", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };
  const FEE = 3,
    FREE = 50,
    PROMO = "DEMO10";
  const FLN = {
    rose: "Троянди",
    tulip: "Тюльпани",
    eustoma: "Еустоми",
    iris: "Іриси",
    chrys: "Хризантеми",
  };
  const SLOTS = [
    "10:00–13:00",
    "13:00–16:00",
    "16:00–19:00",
    "19:00–22:00",
  ];
  const store = {
    get(k) {
      try {
        return JSON.parse(localStorage.getItem(k) || "null");
      } catch (e) {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (e) {}
    },
  };
  const tomorrow = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return ymd(d);
  };
  const CHK0 = () => ({
    recv: "courier",
    name: "",
    phone: "",
    email: "",
    other: false,
    rname: "",
    rphone: "",
    addr: "",
    flat: "",
    date: tomorrow(),
    slot: SLOTS[1],
    card: "",
    note: "",
    pay: "online",
    promo: "",
  });
  let CHK = CHK0();
  let SUB = {
    plan: "classic",
    freq: "biweekly",
    fl: "season",
    wrap: "Крафт",
    day: "sat",
  };
  let CATF = { fl: "all", sort: "def" };

  /* cart */
  const cartN = () => CART.reduce((s, l) => s + l.qty, 0);
  const syncBag = () => {
    bagN = cartN();
    document.querySelectorAll(".shN,#bagN").forEach((e) => {
      e.textContent = bagN;
      e.dataset.n = bagN;
    });
  };
  const saveCart = () => {
    store.set("ms_cart_eur", CART);
    syncBag();
  };
  function loadCart(d) {
    let c = d && Array.isArray(d.cart) ? d.cart : store.get("ms_cart_eur");
    CART = (Array.isArray(c) ? c : [])
      .filter((l) => l && FL[l.fl] && l.key && l.p > 0 && l.qty > 0)
      .map((l) => ({ ...l, qty: Math.min(20, Math.max(1, l.qty | 0)) }));
    if (d && d.chk && typeof d.chk === "object")
      for (const k in CHK)
        if (typeof d.chk[k] === typeof CHK[k]) CHK[k] = d.chk[k];
    syncBag();
  }
  function addLine(l) {
    const e = CART.find((x) => x.key === l.key);
    if (e) e.qty = Math.min(20, e.qty + 1);
    else CART.push({ ...l, qty: 1 });
    saveCart();
  }
  const lineFromProd = (p) => ({
    key: "p:" + p.id,
    fl: p.fl,
    n: p.n,
    col: p.col,
    wrap: p.wrap,
    p: p.now,
    reg: p.reg,
    until: p.until,
    name: p.name,
  });
  function lineFromCfg(i) {
    const { b, F, n, col, wrap } = conf(i),
      m = match(i);
    if (m) return lineFromProd(m);
    const pr = priceOf(i);
    return {
      key: `c:${b.fl}:${n}:${col[0]}:${wrap}`,
      fl: b.fl,
      n,
      col: col[0],
      wrap,
      p: pr.p,
      est: true,
      name: `${b.lab}, ${n} ${plural(n, F.f)} (власний)`,
    };
  }
  const colL = (fl, k) =>
    (FL[fl].cols.find((c) => c[0] === k) || [, ""])[1];
  const wrapL = (w) =>
    w === "Без упаковки" ? "без упаковки" : "упаковка " + w.toLowerCase();
  const spec = (l) =>
    l.sub
      ? `${l.sub.freqL} · ${l.sub.dayL} · ${l.sub.flL.toLowerCase()} · ${wrapL(l.wrap)}`
      : `${l.n} ${plural(l.n, FL[l.fl].f)} · ${colL(l.fl, l.col).toLowerCase()} · ${wrapL(l.wrap)}`;
  function mk(fl, n, colKey, wrap, id, maxN) {
    const F = FL[fl],
      b = BQ.find((x) => x.fl === fl),
      col = F.cols.find((c) => c[0] === colKey) || F.cols[0];
    return bouquetOf(
      b,
      F,
      n,
      col,
      wrap,
      Math.max(0, F.stems.indexOf(n)),
      id,
      maxN,
    );
  }
  const tintOf = (fl) => BQ.find((b) => b.fl === fl).c[3];
  function totals() {
    const sub = CART.reduce((s, l) => s + l.p * l.qty, 0),
      pickup = CHK.recv === "pickup",
      fee = !CART.length || pickup || sub >= FREE ? 0 : FEE,
      disc =
        CHK.promo.trim().toUpperCase() === PROMO
          ? Math.round(sub * 0.1)
          : 0;
    return {
      sub,
      fee,
      disc,
      total: sub - disc + fee,
      pickup,
      cnt: cartN(),
    };
  }
  let toastT2 = 0;
  function toast(msg, act, fn) {
    const tt = $("toast");
    tt.textContent = "";
    const sp = document.createElement("span");
    sp.textContent = msg;
    tt.append(sp);
    if (act) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = act;
      b.onclick = () => {
        tt.classList.remove("on");
        fn();
      };
      tt.append(b);
    }
    tt.classList.add("on");
    clearTimeout(toastT2);
    toastT2 = setTimeout(
      () => tt.classList.remove("on"),
      act ? 5000 : 2600,
    );
  }
  const crumbs = (i) =>
    `<ol class="crumbs" aria-label="Кроки замовлення">${["Кошик", "Оформлення", "Готово"].map((t, j) => `<li${j === i ? ' aria-current="step"' : ""}${j < i ? ' class="done"' : ""}>${j < i ? "✓ " : ""}${t}</li>`).join("")}</ol>`;
  const H1 = (a, b) =>
    `<h1 class="sh-h"><span class="g">${a}</span> <span class="s">${b}</span></h1>`;

  /* summary box */
  function sumHtml(t, btn) {
    const left = FREE - t.sub;
    return `<h2>Разом</h2>
 <div class="srow"><span>Букети (${t.cnt})</span><span>${money(t.sub)}</span></div>
 ${t.disc ? `<div class="srow"><span>Промокод ${PROMO}</span><span class="ok">−${money(t.disc)}</span></div>` : ""}
 <div class="srow"><span>${t.pickup ? "Самовивіз" : "Доставка"}</span><span>${t.fee ? money(t.fee) : "безкоштовно"}</span></div>
 ${!t.pickup && left > 0 ? `<div class="free" role="img" aria-label="До безкоштовної доставки"><i style="width:${Math.max(4, Math.min(100, (t.sub / FREE) * 100)).toFixed(0)}%"></i></div><p class="mut">Ще ${money(left)} до безкоштовної доставки</p>` : ""}
 <div class="srow tot"><span>До сплати</span><span>${money(t.total)}</span></div>
 ${CART.some((l) => l.est) ? '<p class="note">Для власних збірок ціна орієнтовна, остаточну підтвердить магазин.</p>' : ""}${btn || ""}`;
  }
  function promoHtml() {
    return `<div class="fld"><label for="promo">Промокод</label><div class="promo"><input id="promo" value="${esc(CHK.promo)}" placeholder="${PROMO}" autocomplete="off"><button class="btn ghost sm" id="promoB" type="button">Застосувати</button></div><div class="err" id="promoE" aria-live="polite"></div></div>`;
  }
  function bindPromo(redraw) {
    const msg = () => {
        const m = CHK.promo.trim(),
          ok = m.toUpperCase() === PROMO;
        $("promoE").style.color = ok ? "var(--ok)" : "";
        $("promoE").textContent = !m
          ? ""
          : ok
            ? "Знижку 10% застосовано."
            : "Такого коду немає. Демо-код: " + PROMO;
      },
      go = () => {
        CHK.promo = $("promo").value;
        msg();
        redraw();
      };
    $("promoB").onclick = go;
    $("promo").onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        go();
      }
    };
    msg();
  }

  /* catalog */
  function pgCatalog(el) {
    const cnt = (k) =>
      PROD.filter((p) => k === "all" || p.fl === k).length;
    el.innerHTML = `<section class="sh-in">${H1("Букети", "з каталогу")}<p class="lead">Обирайте готовий букет або змініть колір, кількість і упаковку в конструкторі.</p>
 <div class="bar"><div class="chips" role="group" aria-label="Вид квітів">${["all", ...Object.keys(FL)].map((k) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${CATF.fl === k}">${k === "all" ? "Усі" : FLN[k]}<small>${cnt(k)}</small></button>`).join("")}</div>
 <label class="sel">Сортування<select id="cSort"><option value="def">За замовчуванням</option><option value="asc">Спочатку дешевші</option><option value="desc">Спочатку дорожчі</option></select></label></div>
 <p class="mut cnt" id="cCnt" aria-live="polite"></p><div class="grid" id="cGrid"></div>
 <aside class="cta"><h2>Не знайшли свій букет? Складіть його самі</h2><a class="btn" href="#">Відкрити конструктор</a></aside></section>`;
    $("cSort").value = CATF.sort;
    const draw = () => {
      let ps = PROD.filter((p) => CATF.fl === "all" || p.fl === CATF.fl);
      if (CATF.sort === "asc") ps = [...ps].sort((a, b) => a.now - b.now);
      if (CATF.sort === "desc")
        ps = [...ps].sort((a, b) => b.now - a.now);
      $("cCnt").textContent =
        `Показано ${ps.length} з ${PROD.length} букетів`;
      $("cGrid").innerHTML = ps
        .map(
          (
            p,
            j,
          ) => `<article class="card"><div class="pic" style="background:${tintOf(p.fl)}">${mk(p.fl, p.n, p.col, p.wrap, "k" + j, 34)}${p.until ? `<span class="tag">Акція до ${p.until}</span>` : ""}</div>
  <h3>${esc(p.name)}</h3><p class="mut">${p.n} ${plural(p.n, FL[p.fl].f)} · ${colL(p.fl, p.col).toLowerCase()} · ${wrapL(p.wrap)}</p>
  <div class="row"><div><span class="pr">${money(p.now)}</span>${p.until ? `<small>потім ${money(p.reg)}</small>` : ""}</div><button class="btn sm" type="button" data-add="${p.id}">У кошик</button></div>
  <a class="lnk" href="#" data-edit="${p.id}">Налаштувати в конструкторі</a></article>`,
        )
        .join("");
    };
    draw();
    el.onclick = (e) => {
      const f = e.target.closest("[data-f]"),
        a = e.target.closest("[data-add]"),
        ed = e.target.closest("[data-edit]");
      if (f) {
        CATF.fl = f.dataset.f;
        el.querySelectorAll(".chip").forEach((c) =>
          c.setAttribute("aria-pressed", c === f),
        );
        draw();
      } else if (a) {
        const p = PROD.find((x) => x.id === a.dataset.add);
        addLine(lineFromProd(p));
        toast("Додано: " + p.name, "До кошика", () => {
          location.hash = "kosh";
        });
        fx("pop", a, (FL[p.fl].cols.find((c) => c[0] === p.col) || [, , ["#EE97AB"]])[2].flat(), 18);
        a.textContent = "Додано ✓";
        setTimeout(() => (a.textContent = "У кошик"), 1600);
      } else if (ed) {
        e.preventDefault();
        editIn(PROD.find((x) => x.id === ed.dataset.edit));
      }
    };
    $("cSort").onchange = (e) => {
      CATF.sort = e.target.value;
      draw();
    };
  }
  function editIn(p) {
    const idx = BQ.findIndex((b) => b.fl === p.fl);
    if (idx < 0) return;
    location.hash = "";
    showRoute();
    cur = idx;
    pos = idx;
    CFG[idx] = fromProd(BQ[idx], p);
    setTexts(cur);
    if (fin) setFinale(false);
    titleSet(idx);
    countTo(idx);
    drawBq(idx);
    if (isOpen) {
      buildOpts(0);
    }
    render();
    if (!isOpen) setTimeout(open, 60);
  }

  /* cart page */
  function pgCart(el) {
    if (!CART.length) {
      el.innerHTML = `<section class="sh-in empty">${H1("Кошик", "порожній")}<p class="lead">Додайте букет з каталогу або складіть свій у конструкторі.</p><div class="btns"><a class="btn" href="#katalog">Перейти до каталогу</a><a class="btn ghost" href="#">Скласти букет</a></div></section>`;
      return;
    }
    el.innerHTML = `<section class="sh-in">${crumbs(0)}${H1("Ваш", "кошик")}<div class="two"><div class="lines" id="cl"></div><aside class="sumbox" id="cs"></aside></div></section>`;
    const draw = () => {
      if (!CART.length) {
        pgCart(el);
        return;
      }
      $("cl").innerHTML = CART.map(
        (
          l,
          j,
        ) => `<article class="line"><div class="th" style="background:${tintOf(l.fl)}">${mk(l.fl, l.n, l.col, l.wrap, "t" + j, 24)}</div>
  <div><h3>${esc(l.name)}${l.est ? '<span class="est">орієнтовно</span>' : ""}</h3><p class="mut">${esc(spec(l))}</p>${l.until ? `<p class="mut">Акційна ціна до ${l.until}</p>` : ""}${l.sub ? '<p class="mut">Перша доставка оплачується зараз, далі за розкладом</p>' : ""}</div>
  <div class="price">${money(l.p * l.qty)}</div>
  <div class="ctl">${l.sub ? '<span class="mut">Підписка, 1 пакет</span>' : `<div class="qty" role="group" aria-label="Кількість"><button type="button" data-q="${j}" data-d="-1" aria-label="Менше">−</button><output>${l.qty}</output><button type="button" data-q="${j}" data-d="1" aria-label="Більше">+</button></div>`}<button class="rm" type="button" data-rm="${j}">Видалити</button></div></article>`,
      ).join("");
      side();
    };
    const side = () => {
      const t = totals();
      $("sb").innerHTML = sumHtml(t);
      $("sbT").textContent = money(t.total);
    };
    $("cs").innerHTML =
      '<div id="sb"></div>' +
      promoHtml() +
      '<a class="btn" href="#oformlennya">Оформити замовлення</a><a class="btn ghost" href="#katalog">Додати ще</a>';
    bindPromo(side);
    el.insertAdjacentHTML(
      "beforeend",
      '<div class="spacer"></div><div class="stick"><div><small>До сплати</small><b id="sbT"></b></div><a class="btn" href="#oformlennya">Оформити</a></div>',
    );
    draw();
    el.onclick = (e) => {
      const q = e.target.closest("[data-q]"),
        r = e.target.closest("[data-rm]");
      if (q) {
        const l = CART[+q.dataset.q];
        l.qty = Math.min(20, Math.max(1, l.qty + +q.dataset.d));
        saveCart();
        draw();
      } else if (r) {
        const i = +r.dataset.rm,
          gone = CART.splice(i, 1)[0];
        saveCart();
        draw();
        toast("Видалено: " + gone.name, "Повернути", () => {
          CART.splice(i, 0, gone);
          saveCart();
          pgCart(el);
        });
      }
    };
  }

  /* checkout */
  const fld = (id, label, o = {}) =>
    `<div class="fld${o.w ? " w" : ""}"><label for="${id}">${label}${o.req ? "" : ' <span class="hint">необов’язково</span>'}</label><input id="${id}" type="${o.type || "text"}" value="${esc(CHK[id])}" placeholder="${o.ph || ""}" autocomplete="${o.ac || "off"}"${o.type === "tel" ? ' inputmode="tel"' : ""}${o.min ? ` min="${o.min}"` : ""}${o.req ? " required" : ""}><div class="err" id="${id}E" aria-live="polite"></div></div>`;
  const radio = (name, val, title, sub) =>
    `<label class="ch"><input type="radio" name="${name}" value="${val}"${CHK[name] === val ? " checked" : ""}><span><b style="color:var(--ink)">${title}</b>${sub || ""}</span></label>`;
  function pgCheckout(el) {
    if (!CART.length) {
      location.hash = "kosh";
      return;
    }
    el.innerHTML = `<section class="sh-in">${crumbs(1)}${H1("Оформлення", "замовлення")}<form class="two" id="ckf" novalidate><div>
 <fieldset><legend>Отримання</legend><div class="chs" role="radiogroup" aria-label="Спосіб отримання">${radio("recv", "courier", "Кур’єр: Любек, Гамбург та околиці", `<br>${money(FEE)}, безкоштовно від ${money(FREE)}`)}${radio("recv", "pickup", "Самовивіз", "<br>Адресу магазину буде вказано")}</div>
 <div class="fg" id="gCourier" style="margin-top:14px">${fld("addr", "Адреса доставки", { w: 1, req: 1, ac: "street-address", ph: "Вулиця, будинок" })}${fld("flat", "Квартира, під’їзд, домофон")}
 ${fld("date", "Дата", { type: "date", req: 1, min: ymd(new Date()) })}</div>
 <div class="fld" style="margin-top:14px"><label>Час <span class="hint">вікно доставки або отримання</span></label><div class="slots" role="radiogroup" aria-label="Час">${SLOTS.map((s) => radio("slot", s, s)).join("")}</div></div></fieldset>
 <fieldset><legend>Ваші контакти</legend><div class="fg">${fld("name", "Ім’я", { req: 1, ac: "name" })}${fld("phone", "Телефон", { req: 1, type: "tel", ac: "tel", ph: "+49" })}${fld("email", "Email", { type: "email", ac: "email", w: 1 })}</div>
 <label class="ch" style="margin-top:14px"><input type="checkbox" id="other"${CHK.other ? " checked" : ""}><span><b style="color:var(--ink)">Букет отримає інша людина</b></span></label>
 <div class="fg" id="gOther" style="margin-top:14px">${fld("rname", "Ім’я одержувача", { req: 1 })}${fld("rphone", "Телефон одержувача", { req: 1, type: "tel", ph: "+49" })}</div></fieldset>
 <fieldset><legend>Листівка й побажання</legend><div class="fg"><div class="fld w"><label for="card">Текст листівки <span class="hint">до 200 символів</span></label><textarea id="card" maxlength="200">${esc(CHK.card)}</textarea><div class="note" id="cardN"></div></div>
 <div class="fld w"><label for="note">Коментар до замовлення <span class="hint">необов’язково</span></label><textarea id="note" maxlength="300">${esc(CHK.note)}</textarea></div></div></fieldset>
 <fieldset><legend>Оплата</legend><div class="chs" role="radiogroup" aria-label="Спосіб оплати">${radio("pay", "online", "Карткою онлайн", "<br>Перехід на сторінку платіжного сервісу")}${radio("pay", "cash", "Готівкою", "<br>Кур’єру або в магазині")}</div>
 <p class="note" style="margin-top:12px">Платіжний сервіс не підключено, оплата не проводиться, а дані картки сторінка не збирає. Замовлення зберігається лише у вашому браузері.</p></fieldset></div>
 <aside class="sumbox" id="cs"></aside></form></section>`;
    const ds = () => {
      const t = totals();
      $("sb").innerHTML = sumHtml(t);
      $("goB").textContent = "Підтвердити · " + money(t.total);
    };
    $("cs").innerHTML =
      '<div id="sb"></div>' +
      promoHtml() +
      '<button class="btn" type="submit" id="goB"></button><div class="err" id="fE" aria-live="polite"></div><a class="lnk" href="#kosh">Повернутися до кошика</a>';
    bindPromo(ds);
    const vis = () => {
      $("gCourier").children[0].hidden = $(
        "gCourier",
      ).children[1].hidden = CHK.recv === "pickup";
      $("gOther").hidden = !CHK.other;
      $("cardN").textContent = CHK.card.length + " / 200";
    };
    ds();
    vis();
    const f = $("ckf");
    f.addEventListener("input", (e) => {
      const t = e.target;
      if (t.type === "radio" || t.type === "checkbox") return;
      if (t.id in CHK) CHK[t.id] = t.value;
      if (t.id === "card") vis();
      if (t.getAttribute("aria-invalid")) {
        t.removeAttribute("aria-invalid");
        $(t.id + "E").textContent = "";
      }
    });
    f.addEventListener("change", (e) => {
      const t = e.target;
      if (t.type === "radio") {
        CHK[t.name] = t.value;
        vis();
        ds();
      } else if (t.id === "other") {
        CHK.other = t.checked;
        vis();
      }
    });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const dg = (s) => s.replace(/\D/g, "").length,
        er = [];
      if (CHK.recv === "courier" && !CHK.addr.trim())
        er.push(["addr", "Вкажіть адресу доставки"]);
      if (!CHK.date || CHK.date < ymd(new Date()))
        er.push(["date", "Оберіть дату не раніше сьогодні"]);
      if (!CHK.name.trim()) er.push(["name", "Вкажіть ім’я"]);
      if (dg(CHK.phone) < 8 || dg(CHK.phone) > 15)
        er.push([
          "phone",
          "Вкажіть телефон, наприклад +49 451 123456",
        ]);
      if (CHK.email.trim() && !/^\S+@\S+\.\S+$/.test(CHK.email.trim()))
        er.push(["email", "Перевірте email"]);
      if (CHK.other) {
        if (!CHK.rname.trim())
          er.push(["rname", "Вкажіть ім’я одержувача"]);
        if (dg(CHK.rphone) < 8 || dg(CHK.rphone) > 15)
          er.push(["rphone", "Вкажіть телефон одержувача"]);
      }
      f.querySelectorAll("[aria-invalid]").forEach((x) => {
        x.removeAttribute("aria-invalid");
        $(x.id + "E").textContent = "";
      });
      if (er.length) {
        er.forEach(([id, m]) => {
          $(id).setAttribute("aria-invalid", "true");
          $(id + "E").textContent = m;
        });
        $("fE").textContent = "Перевірте виділені поля";
        $(er[0][0]).focus();
        return;
      }
      const t = totals(),
        n = String(Date.now() % 100000).padStart(5, "0");
      LAST = {
        no: "MS-" + n,
        items: CART.map((l) => ({ ...l })),
        t,
        chk: { ...CHK },
        at: new Date().toLocaleString("uk-UA"),
      };
      store.set("ms_last_eur", LAST);
      const all = store.get("ms_orders_eur") || [];
      all.unshift(LAST);
      store.set("ms_orders_eur", all.slice(0, 20));
      CART = [];
      saveCart();
      CHK = {
        ...CHK0(),
        name: CHK.name,
        phone: CHK.phone,
        email: CHK.email,
      };
      CELEBRATE = true;
      location.hash = "diakuyemo";
    });
  }

  /* thanks */
  function pgThanks(el) {
    LAST = LAST || store.get("ms_last_eur");
    if (!LAST) {
      location.hash = "";
      return;
    }
    const o = LAST,
      c = o.chk,
      pick = o.t.pickup;
    el.innerHTML = `<section class="sh-in">${crumbs(3)}${H1("Дякуємо", "за замовлення")}<p class="ordno">№ ${esc(o.no)}</p><p class="lead">Замовлення нікуди не надсилалось. У справжньому магазині ви отримали б підтвердження на ${esc(c.email || c.phone)}.</p>
 <div class="tl" aria-label="Статус замовлення"><div class="on">Прийнято</div><div>Збираємо</div><div>${pick ? "Готове до видачі" : "У дорозі"}</div><div>${pick ? "Отримано" : "Доставлено"}</div></div>
 <div class="two"><div class="lines">${o.items.map((l, j) => `<article class="line"><div class="th" style="background:${tintOf(l.fl)}">${mk(l.fl, l.n, l.col, l.wrap, "o" + j, 24)}</div><div><h3>${esc(l.name)}${l.qty > 1 ? " × " + l.qty : ""}</h3><p class="mut">${esc(spec(l))}</p></div><div class="price">${money(l.p * l.qty)}</div></article>`).join("")}
 <div class="line" style="grid-template-columns:minmax(0,1fr)"><div><h3>${pick ? "Самовивіз" : "Доставка"}, ${esc(dayL(c.date))}, ${esc(c.slot)}</h3><p class="mut">${pick ? "Адресу магазину буде вказано." : esc(c.addr) + (c.flat ? ", " + esc(c.flat) : "")}</p>
 <p class="mut">${esc(c.other ? c.rname + ", " + c.rphone : c.name + ", " + c.phone)}</p>${c.card ? `<p class="mut">Листівка: «${esc(c.card)}»</p>` : ""}<p class="mut">Оплата: ${c.pay === "online" ? "карткою онлайн" : "готівкою"}</p></div></div></div>
 <aside class="sumbox">${sumHtml(o.t, '<a class="btn" href="#katalog">Продовжити покупки</a>')}</aside></div></section>`;
  }

  /* subscriptions */
  const PLANS = [
    {
      k: "mini",
      name: "Mini",
      stems: 15,
      p: 30,
      d: "Невеликий букет для столу чи кухні",
      f: ["15 стебел", "Упаковка на вибір", "Листівка"],
    },
    {
      k: "classic",
      name: "Classic",
      stems: 25,
      p: 50,
      d: "Основний букет для дому й офісу",
      f: [
        "25 стебел",
        "Додаткова зелень",
        "Упаковка на вибір",
        "Листівка",
      ],
    },
    {
      k: "signature",
      name: "Signature",
      stems: 51,
      p: 80,
      d: "Великий букет до події чи в подарунок",
      f: [
        "51 стебло",
        "Авторська збірка флориста",
        "Упаковка на вибір",
        "Листівка",
      ],
    },
  ];
  const FREQ = [
    ["weekly", "Щотижня", 4],
    ["biweekly", "Раз на 2 тижні", 2],
    ["monthly", "Раз на місяць", 1],
  ];
  const DAYS = [
    ["fri", "П’ятниця"],
    ["sat", "Субота"],
    ["sun", "Неділя"],
  ];
  const SFL = [
    ["season", "Мікс сезону", "rose"],
    ...Object.keys(FL).map((k) => [k, FLN[k], k]),
  ];
  const SWR = [
    "Крафт",
    "Біла",
    "Пудрова",
    "Блакитна",
    "Графітова",
    "Без упаковки",
  ].map((w) => [w, w]);
  function pgSub(el) {
    el.innerHTML = `<section class="sh-in">${H1("Квіти вдома", "за розкладом")}<p class="lead">Оберіть пакет, частоту й улюблені квіти. Свіжий букет приїжджатиме у ваш день, без повторного оформлення.</p>
 <div class="sg" id="sPlans"></div>
 <div class="sub2"><div id="sOpts"></div><aside class="prev" id="sPrev"></aside></div>
 <div class="steps"><div class="step"><b>1. Обираєте пакет</b><p>Розмір букета й частоту доставки можна змінити пізніше.</p></div><div class="step"><b>2. Ми збираємо</b><p>Флорист добирає квіти сезону або тих, що ви вказали.</p></div><div class="step"><b>3. Привозимо у ваш день</b><p>Кур’єр доставляє в обраний день і вікно часу.</p></div></div>
 <h2 style="font-size:26px;font-weight:700;margin:0 0 14px">Часті питання</h2>
 <details><summary>Можна призупинити або скасувати підписку?</summary><p>Умови такі: підписку можна призупинити чи скасувати без штрафів. Остаточні умови затверджує магазин.</p></details>
 <details><summary>Коли списуються гроші?</summary><p>Перша доставка оплачується при оформленні, наступні за розкладом. Автоматичні списання не підключено.</p></details>
 <details><summary>Чи можна вибрати квіти?</summary><p>Так, оберіть один вид або «Мікс сезону», тоді флорист збере найкращі квіти тижня.</p></details>
 <p class="note" style="margin-top:14px">Пакети й ціни демонстраційні, їх узгодить магазин.</p></section>`;
    const draw = () => {
      const pl = PLANS.find((p) => p.k === SUB.plan),
        fq = FREQ.find((x) => x[0] === SUB.freq),
        sf = SFL.find((x) => x[0] === SUB.fl),
        fl = sf[2];
      $("sPlans").innerHTML = PLANS.map(
        (p) =>
          `<button class="plan" type="button" data-p="${p.k}" aria-pressed="${p.k === SUB.plan}"><h3>${p.name}</h3><span class="pr">${money(p.p)}</span><span class="mut">за доставку</span><p class="mut">${p.d}</p><ul>${p.f.map((x) => `<li>${x}</li>`).join("")}</ul></button>`,
      ).join("");
      const chips = (arr, cur, key) =>
        arr
          .map(
            (a) =>
              `<button class="chip" type="button" data-s="${key}" data-v="${a[0]}" aria-pressed="${a[0] === cur}">${a[1]}</button>`,
          )
          .join("");
      $("sOpts").innerHTML =
        `<h2>Як часто</h2><div class="chips" role="group" aria-label="Як часто">${chips(FREQ, SUB.freq, "freq")}</div><h2>Квіти</h2><div class="chips" role="group" aria-label="Квіти">${chips(SFL, SUB.fl, "fl")}</div><h2>Упаковка</h2><div class="chips" role="group" aria-label="Упаковка">${chips(SWR, SUB.wrap, "wrap")}</div><h2>День доставки</h2><div class="chips" role="group" aria-label="День доставки">${chips(DAYS, SUB.day, "day")}</div>`;
      const mo = pl.p * fq[2];
      $("sPrev").innerHTML =
        `<div class="pv" style="background:${tintOf(fl)}">${mk(fl, pl.stems, "mix", SUB.wrap, "sp", 60)}</div><h3 style="font-size:20px">Пакет ${pl.name}</h3><p class="mut">${fq[1]} · ${DAYS.find((x) => x[0] === SUB.day)[1].toLowerCase()} · ${sf[1].toLowerCase()}</p>
  <div class="srow"><span>Одна доставка</span><b>${money(pl.p)}</b></div><div class="srow"><span>На місяць (${fq[2]} ${plural(fq[2], ["доставка", "доставки", "доставок"])})</span><b>${money(mo)}</b></div>
  <button class="btn" type="button" id="sAdd">Додати підписку в кошик</button><p class="note">Перша доставка оплачується при оформленні, далі за розкладом.</p>`;
      $("sAdd").onclick = () => {
        addLine({
          key: `s:${pl.k}:${SUB.freq}:${SUB.fl}:${SUB.wrap}:${SUB.day}`,
          fl,
          n: pl.stems,
          col: "mix",
          wrap: SUB.wrap,
          p: pl.p,
          name: "Підписка " + pl.name,
          sub: {
            plan: pl.k,
            freqL: fq[1],
            dayL: DAYS.find((x) => x[0] === SUB.day)[1],
            flL: sf[1],
          },
        });
        location.hash = "kosh";
      };
    };
    draw();
    el.onclick = (e) => {
      const p = e.target.closest("[data-p]"),
        s = e.target.closest("[data-s]");
      if (p) {
        SUB.plan = p.dataset.p;
        draw();
      } else if (s) {
        SUB[s.dataset.s] = s.dataset.v;
        draw();
      }
    };
  }

  /* delivery & payment */
  function pgInfo(el) {
    el.innerHTML = `<section class="sh-in info">${H1("Доставка", "й оплата")}<p class="lead">Усі умови нижче демонстраційні, їх замінять на дані магазину.</p>
 <div class="icards"><div class="icard"><h2>Любек, Гамбург та околиці</h2><div class="tbl"><div class="tr"><span>Кур’єр, замовлення до ${money(FREE)}</span><b>${money(FEE)}</b></div><div class="tr"><span>Кур’єр, замовлення від ${money(FREE)}</span><b>безкоштовно</b></div><div class="tr"><span>Самовивіз із магазину</span><b>безкоштовно</b></div></div>
 <p class="mut">Вікна: ${SLOTS.join(", ")}. Дату обираєте під час оформлення.</p></div>
 <div class="icard"><h2>Оплата</h2><div class="tbl"><div class="tr"><span>Карткою онлайн</span><b>на сайті</b></div><div class="tr"><span>Готівкою</span><b>при отриманні</b></div></div><p class="mut">Онлайн-оплату буде підключено через платіжний сервіс магазину.</p></div>
 <div class="icard"><h2>Свіжість і заміни</h2><p class="mut">Флорист збирає букет у день доставки. Якщо потрібного сорту немає, магазин запропонує схожу заміну в тій самій гамі й повідомить вас.</p></div></div>
 <h2 style="font-size:26px;font-weight:700;margin:44px 0 14px">Запитання</h2><details><summary>Як швидко привезуть?</summary><p>У справжньому магазині тут буде час у дорозі та правила замовлень на сьогодні.</p></details><details><summary>Можна доставити іншій людині?</summary><p>Так, при оформленні вкажіть одержувача та його телефон, а також текст листівки.</p></details>
 <div class="cta"><h2>Готові обрати букет?</h2><a class="btn" href="#katalog">До каталогу</a></div></section>`;
  }

  /* router */
  const ROUTES = {
    katalog: [pgCatalog, "Каталог букетів"],
    pidpyska: [pgSub, "Підписка на букети"],
    dostavka: [pgInfo, "Доставка й оплата"],
    kosh: [pgCart, "Кошик"],
    oformlennya: [pgCheckout, "Оформлення замовлення"],
    diakuyemo: [pgThanks, "Дякуємо за замовлення"],
  };
  let shown = null,
    CELEBRATE = false;
  function showRoute() {
    const h = location.hash.slice(1),
      r = ROUTES[h];
    shown = h;
    SHOPON = !!r;
    shop.hidden = !r;
    $("stage").style.visibility = r ? "hidden" : "";
    if (r) {
      shMain.onclick = null;
      shMain.innerHTML = "";
      r[0](shMain);
      shop
        .querySelectorAll("#shHead nav a")
        .forEach((a) =>
          a.dataset.r === h
            ? a.setAttribute("aria-current", "page")
            : a.removeAttribute("aria-current"),
        );
      shop.scrollTop = 0;
      document.title = r[1] + " — MS FLOWERS";
      const hh = shMain.querySelector("h1");
      if (hh) {
        hh.tabIndex = -1;
        hh.focus({ preventScroll: true });
      }
    } else {
      document.title = "MS FLOWERS: Blumen 🌸 Lübeck | Hamburg";
      if (L.u) relayout();
    }
    fx("shown", !!r, h, CELEBRATE);
    CELEBRATE = false;
  }
  addEventListener("hashchange", () => {
    const h = location.hash.slice(1);
    if (h === shown) return;
    if (!window.MSFX) return showRoute();
    fx("route", showRoute, ROUTES[h] ? ROUTES[h][1] : "Конструктор букетів");
  });
  $("skip").onclick = () => shMain.focus();

  /* ---------- boot ---------- */
  function relayout() {
    computeLayout();
    layoutStatic();
    render();
  }
  addEventListener("resize", relayout);
  let idleSince = performance.now();
  const poke = () => (idleSince = performance.now());
  ["wheel", "pointerdown", "keydown"].forEach((t) =>
    addEventListener(t, poke, { passive: true }),
  );
  const AUTO = !STILL && !Q.has("noauto");
  setInterval(() => {
    const now = performance.now();
    if (
      SHOPON ||
      busy ||
      isOpen ||
      dragging ||
      openP > 0 ||
      introP < 1 ||
      document.hidden
    ) {
      idleSince = now;
      return;
    }
    if (AUTO && now - idleSince >= 6500) {
      idleSince = now;
      go(1);
    }
  }, 100);

  async function start(d) {
    await PREP;
    if (d && d.v === 2 && Array.isArray(d.cfg) && d.cfg.length === N)
      d.cfg.forEach((c, i) => {
        const F = FL[BQ[i].fl],
          lim = {
            col: F.cols.length,
            n: F.stems.length,
            wrap: F.wraps.length,
          };
        for (const k in lim)
          if (Number.isInteger(c?.[k]) && c[k] >= 0 && c[k] < lim[k])
            CFG[i][k] = c[k];
      });
    loadCart(d);
    BQ.forEach((_, i) => drawBq(i));
    buildOpts(0);
    setTexts(cur);
    titleSet(cur);
    fx("bake", BQ.map((b) => FL[b.fl].cols.flatMap((c) => c[2]).flat()));
    relayout();
    showRoute();
    let booted = false;
    const boot = () => {
      if (booted) return;
      booted = true;
      document.body.classList.remove("pre");
      $("load")?.remove();
      if (introP >= 1) {
        render();
        return;
      }
      const els = [$("nav"), $("ctrl")];
      els.forEach((el) => (el.style.opacity = 0));
      tween(1500, E.lin, (t) => {
        introP = t;
        render();
      }).then(() => {
        introP = 1;
        render();
      });
      setTimeout(
        () =>
          els.forEach((el) =>
            el
              .animate(
                [
                  { opacity: 0, transform: "translateY(8px)" },
                  { opacity: 1, transform: "none" },
                ],
                {
                  duration: RM ? 0 : 700,
                  easing: "cubic-bezier(.2,.7,.2,1)",
                },
              )
              .finished.then(() => {
                el.style.opacity = "";
              }),
          ),
        RM ? 0 : 650,
      );
      setTimeout(() => {
        if (introP < 1) {
          introP = 1;
          render();
        }
        els.forEach((el) => (el.style.opacity = ""));
      }, 4000);
    };
    const fonts = Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 2500))]);
    Promise.all([fonts, fx("intro", !!ROUTES[location.hash.slice(1)])]).then(
      boot,
    );
    setTimeout(() => {
      if (!booted) fx("skipIntro");
      boot();
    }, 9000);
  }
  window.claude?.hot?.snapshot?.(() => ({
    v: 2,
    cfg: CFG,
    cart: CART,
    chk: CHK,
  }));
  window.claude?.hot?.ready
    ? window.claude.hot.ready(start)
    : start(window.claude?.hot?.data ?? {});
  window.__bq = {
    go,
    open,
    close,
    addToBag,
    buildOpts,
    get state() {
      return { pos, cur, openP, isOpen, busy, introP };
    },
  };
}
