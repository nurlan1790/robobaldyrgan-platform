/* Ойындар тізімі: басты бет, белгілер және мұғалім беті осыны қолданады */
(function () {
  const h = (...a) => RB.horn(...a);
  const oyuThumb = () => {
    let g = "";
    for (let i = 0; i < 8; i++) g += `<g transform="rotate(${i * 45} 80 80)">${h(80, 46, 2.2, i % 2 ? "#e5484d" : "#2ea7e0", 3)}</g>`;
    return `<svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="74" fill="#fff6e5" stroke="#ffc627" stroke-width="6"/>${g}<circle cx="80" cy="80" r="9" fill="#ffc627"/></svg>`;
  };
  const togyzThumb = () => {
    let s = `<svg viewBox="0 0 220 120"><rect x="6" y="10" width="208" height="100" rx="18" fill="#a8642e" stroke="#7a4419" stroke-width="5"/>`;
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) {
      const x = 22 + i * 22, y = 34 + r * 52;
      s += `<circle cx="${x}" cy="${y}" r="9" fill="#7a4419"/>`;
      for (let k = 0; k < 3; k++) s += `<circle cx="${x - 4 + k * 4}" cy="${y + (k % 2 ? 2 : -2)}" r="2.6" fill="#fff6e5"/>`;
    }
    s += `<rect x="20" y="52" width="180" height="16" rx="8" fill="#7a4419"/></svg>`;
    return s;
  };
  const dastarkhanThumb = () => `<svg viewBox="0 0 220 140">
      <ellipse cx="110" cy="96" rx="104" ry="36" fill="#e5484d"/><ellipse cx="110" cy="92" rx="96" ry="30" fill="#fff6e5"/>
      ${[50, 90, 130, 170].map((x) => `<path d="M${x - 12} 80 h24 l-4 16 h-16z" fill="#fff" stroke="#2ea7e0" stroke-width="3"/>`).join("")}
      <ellipse cx="110" cy="104" rx="26" ry="8" fill="#e8a400"/>
      ${[96, 106, 116, 124, 101, 112].map((x, i) => `<circle cx="${x}" cy="${100 - (i > 3 ? 6 : 0)}" r="5" fill="#d98a2b"/>`).join("")}
      <g transform="translate(150 0) scale(.28)">${RB.char("bot").replace(/<svg[^>]*>|<\/svg>/g, "")}</g></svg>`;

  RB.GAMES = [
    {
      id: "baige", file: "baige.html", icon: "🐎", title: "Бәйге жолы",
      short: "Тұлпар-ботты мәреге жеткіз: көрсеткілермен алгоритм құрастыр.",
      grade: "1–2 сынып", concept: "Алгоритм, реттілік", value: "Табандылық", levels: 6,
      bg: "linear-gradient(180deg,#bfe9ff,#9ed77c)", thumb: () => RB.char("tulpar"),
      badge: "Жүйрік шабандоз",
    },
    {
      id: "kiiz", file: "kiiz-ui.html", icon: "🏠", title: "Киіз үй тігу",
      short: "Киіз үйді дұрыс ретпен тік: кереге, шаңырақ, уық, туырлық…",
      grade: "1–2 сынып", concept: "Қадамдар реті", value: "Бірлік, қонақжайлық", levels: 3,
      bg: "linear-gradient(180deg,#fff1d0,#ffe0b0)", thumb: () => RB.char("yurt"),
      badge: "Шаңырақ иесі",
    },
    {
      id: "asyk", file: "asyk.html", icon: "🦴", title: "Асық ату",
      short: "Роботқа бұрылуды үйрет, «қайтала» блогымен барлық асықты құлат.",
      grade: "2–3 сынып", concept: "Цикл, бағыт", value: "Достық, әділдік", levels: 6,
      bg: "linear-gradient(180deg,#e8f7ff,#d6c4a0)",
      thumb: () => `<svg viewBox="0 0 200 120">${[20, 70, 120].map((x, i) => `<g transform="translate(${x} ${30 + (i % 2) * 10}) scale(1)">${RB.char("asyk", i === 1 ? "#e5484d" : "#f3e2c0", i === 1 ? "#b8282e" : "#a8642e").replace(/<svg[^>]*>|<\/svg>/g, "")}</g>`).join("")}</svg>`,
      badge: "Мерген сақашы",
    },
    {
      id: "dastarkhan", file: "dastarkhan.html", icon: "🍵", title: "Дастарқан-бот",
      short: "«Егер…, онда…» ережесімен қонақтарға шай құй, үлкенді сыйла.",
      grade: "2–4 сынып", concept: "Шарт (егер/әйтпесе)", value: "Үлкенді сыйлау", levels: 3,
      bg: "linear-gradient(180deg,#ffe9ea,#fff6e5)", thumb: dastarkhanThumb,
      badge: "Қонақжай бала",
    },
    {
      id: "oyu", file: "oyu.html", icon: "🎨", title: "Ою-өрнек шебері",
      short: "Қошқар мүйізді «қайтала» және «бұрыл» командаларымен өрнекке айналдыр.",
      grade: "3–4 сынып", concept: "Цикл, бұрыш, симметрия", value: "Өнерге құрмет", levels: 4,
      bg: "linear-gradient(180deg,#fff6e5,#ffe9ea)", thumb: oyuThumb,
      badge: "Өрнекші шебер",
    },
    {
      id: "togyz", file: "togyz.html", icon: "🧠", title: "Тоғызқұмалақ",
      short: "Құмалақ қай отауға түседі? Алгоритмді ойша орында, роботпен жарыс.",
      grade: "3–4 сынып", concept: "Алгоритмді орындау, санау", value: "Ақыл-парасат", levels: 3,
      bg: "linear-gradient(180deg,#f3e2c0,#e2c08f)", thumb: togyzThumb,
      badge: "Дана ойыншы",
    },
  ];
})();
