/* =========================================================
   РобоБалдырған — ортақ скрипт
   Кейіпкерлер (SVG), мәзір, жұлдыздар, дыбыс, модаль терезе
   ========================================================= */
(function () {
  "use strict";
  const RB = (window.RB = {});
  const BASE = document.body.dataset.base || "";

  /* ---------------- Кейіпкерлер ---------------- */
  const SKIN = "#f7cfa6", SKIN_D = "#e9b487";

  function face(cx, cy, opts = {}) {
    const eyeY = cy + 4;
    return `
      <ellipse cx="${cx - 16}" cy="${eyeY}" rx="5.5" ry="7.5" fill="#2b1a10"/>
      <ellipse cx="${cx + 16}" cy="${eyeY}" rx="5.5" ry="7.5" fill="#2b1a10"/>
      <circle cx="${cx - 14}" cy="${eyeY - 3}" r="2.2" fill="#fff"/>
      <circle cx="${cx + 18}" cy="${eyeY - 3}" r="2.2" fill="#fff"/>
      <path d="M${cx - 24} ${eyeY - 13} q8 -5 15 -1" stroke="#3b2314" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M${cx + 9} ${eyeY - 14} q8 -4 15 1" stroke="#3b2314" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="${cx - 25}" cy="${cy + 18}" rx="8" ry="5" fill="#ff8fa3" opacity=".55"/>
      <ellipse cx="${cx + 25}" cy="${cy + 18}" rx="8" ry="5" fill="#ff8fa3" opacity=".55"/>
      <path d="M${cx - 3} ${cy + 12} q3 3 6 0" stroke="${SKIN_D}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      ${opts.bigSmile
        ? `<path d="M${cx - 12} ${cy + 20} Q${cx} ${cy + 34} ${cx + 12} ${cy + 20} Z" fill="#9b2c2c"/><path d="M${cx - 7} ${cy + 26} q7 5 14 0" fill="#ff8fa3"/>`
        : `<path d="M${cx - 10} ${cy + 21} Q${cx} ${cy + 30} ${cx + 10} ${cy + 21}" stroke="#9b2c2c" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
    `;
  }

  // Үкі (owl feather plume)
  function uki(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="-7" cy="-16" rx="6" ry="16" transform="rotate(-22 -7 -16)" fill="#fff" stroke="#cfd5e3" stroke-width="2"/>
      <ellipse cx="7" cy="-16" rx="6" ry="16" transform="rotate(22 7 -16)" fill="#fff" stroke="#cfd5e3" stroke-width="2"/>
      <ellipse cx="0" cy="-22" rx="6.5" ry="19" fill="#fff" stroke="#cfd5e3" stroke-width="2"/>
      <path d="M0 -36 v24 M-7 -26 l3 10 M7 -26 l-3 10" stroke="#9aa3b8" stroke-width="1.4" fill="none"/>
      <circle cx="0" cy="0" r="5" fill="#ffc627" stroke="#e8a400" stroke-width="2"/>
    </g>`;
  }

  // Қошқар мүйіз ою (кіші)
  function horn(x, y, s = 1, color = "#ffc627", w = 3) {
    return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 8 V0 C0 -8 -8 -11 -12 -6 C-15 -2 -11 2 -7 -1 M0 0 C0 -8 8 -11 12 -6 C15 -2 11 2 7 -1" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  }

  const CHARS = {
    ayaru: () => `
<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Айару">
  <ellipse cx="100" cy="272" rx="54" ry="7" fill="#000" opacity=".12"/>
  <path d="M60 104 C46 130 54 170 50 196" stroke="#3b2314" stroke-width="13" fill="none" stroke-linecap="round"/>
  <path d="M140 104 C154 130 146 170 150 196" stroke="#3b2314" stroke-width="13" fill="none" stroke-linecap="round"/>
  <circle cx="50" cy="200" r="7" fill="#e5484d"/><circle cx="150" cy="200" r="7" fill="#e5484d"/>
  <path d="M80 248 h17 v18 h-25 q-2 -10 8 -18z" fill="#b8282e"/>
  <path d="M103 248 h17 q10 8 8 18 h-25z" fill="#b8282e"/>
  <path d="M72 148 L58 246 Q100 260 142 246 L128 148 Z" fill="#ffffff" stroke="#eadccb" stroke-width="2"/>
  <path d="M59 240 q10 11 21 0 q10 11 20 0 q10 11 21 0 q10 11 20 0" fill="none" stroke="#f59fb0" stroke-width="5" stroke-linecap="round"/>
  <path d="M72 150 q-24 28 -18 60" stroke="#fff" stroke-width="17" stroke-linecap="round" fill="none"/>
  <path d="M128 150 q24 28 18 60" stroke="#fff" stroke-width="17" stroke-linecap="round" fill="none"/>
  <path d="M72 150 q-24 28 -18 60" stroke="#eadccb" stroke-width="1.5" fill="none"/>
  <circle cx="54" cy="214" r="9" fill="${SKIN}"/><circle cx="146" cy="214" r="9" fill="${SKIN}"/>
  <path d="M72 140 Q100 131 128 140 L137 210 Q100 222 63 210 Z" fill="#d7263d"/>
  <path d="M100 141 L91 214 Q100 216 109 214 Z" fill="#fff"/>
  <path d="M72 140 L63 210 Q100 222 137 210 L128 140" fill="none" stroke="#ffc627" stroke-width="4" stroke-linejoin="round"/>
  <path d="M100 141 L91 214 M100 141 L109 214" stroke="#ffc627" stroke-width="3"/>
  ${horn(80, 176, 0.9)}${horn(120, 176, 0.9)}
  <circle cx="95" cy="160" r="3" fill="#ffc627"/><circle cx="105" cy="160" r="3" fill="#ffc627"/>
  <circle cx="94" cy="182" r="3" fill="#ffc627"/><circle cx="106" cy="182" r="3" fill="#ffc627"/>
  <rect x="91" y="128" width="18" height="16" rx="6" fill="${SKIN}"/>
  <circle cx="100" cy="94" r="43" fill="${SKIN}"/>
  <path d="M57 98 Q58 50 100 49 Q142 50 143 98 Q134 70 100 72 Q66 70 57 98Z" fill="#3b2314"/>
  <circle cx="58" cy="112" r="4" fill="#ffc627"/><circle cx="142" cy="112" r="4" fill="#ffc627"/>
  <path d="M64 70 Q100 24 136 70 Q100 60 64 70Z" fill="#b8282e"/>
  <path d="M64 70 Q100 59 136 70" stroke="#ffc627" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${horn(100, 50, 0.9)}
  <circle cx="80" cy="56" r="2.5" fill="#ffc627"/><circle cx="120" cy="56" r="2.5" fill="#ffc627"/>
  ${uki(100, 40, 0.95)}
  ${face(100, 94)}
</svg>`,

    erasyl: () => `
<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ерасыл">
  <ellipse cx="100" cy="272" rx="54" ry="7" fill="#000" opacity=".12"/>
  <path d="M78 240 h18 v26 h-26 q-2 -10 8 -12z" fill="#2b2b2b"/>
  <path d="M104 240 h18 v14 q10 2 8 12 h-26z" fill="#2b2b2b"/>
  <path d="M66 140 Q100 130 134 140 L146 240 Q100 250 54 240 Z" fill="#2563eb"/>
  <path d="M100 142 L100 244" stroke="#ffc627" stroke-width="4"/>
  <path d="M66 140 L54 240 Q100 250 146 240 L134 140" fill="none" stroke="#ffc627" stroke-width="4" stroke-linejoin="round"/>
  <path d="M60 222 Q100 232 140 222" stroke="#ffc627" stroke-width="3" fill="none"/>
  ${horn(78, 214, 0.8)}${horn(122, 214, 0.8)}
  <path d="M68 150 q-22 26 -16 58" stroke="#2563eb" stroke-width="18" stroke-linecap="round" fill="none"/>
  <path d="M132 150 q22 26 16 58" stroke="#2563eb" stroke-width="18" stroke-linecap="round" fill="none"/>
  <path d="M46 200 l14 4 M140 204 l14 -4" stroke="#ffc627" stroke-width="5" stroke-linecap="round"/>
  <circle cx="52" cy="214" r="9" fill="${SKIN}"/><circle cx="148" cy="214" r="9" fill="${SKIN}"/>
  <rect x="62" y="186" width="76" height="12" rx="5" fill="#7a4419"/>
  <rect x="92" y="184" width="16" height="16" rx="4" fill="#ffc627" stroke="#e8a400" stroke-width="2"/>
  <path d="M86 140 L100 162 L114 140" fill="#fff" stroke="#e5e7eb" stroke-width="2"/>
  <rect x="91" y="126" width="18" height="16" rx="6" fill="${SKIN}"/>
  <circle cx="100" cy="94" r="43" fill="${SKIN}"/>
  <path d="M58 92 Q60 56 100 55 Q140 56 142 92 Q132 76 112 78 Q100 70 88 78 Q68 76 58 92Z" fill="#2b1a10"/>
  <path d="M60 78 Q100 30 140 78 Q100 68 60 78Z" fill="#1e2a4a"/>
  <path d="M60 78 Q100 67 140 78" stroke="#ffc627" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${horn(100, 54, 1.1, "#ffffff", 3)}${horn(78, 64, 0.6, "#ffffff", 3)}${horn(122, 64, 0.6, "#ffffff", 3)}
  <ellipse cx="57" cy="100" rx="6" ry="9" fill="${SKIN_D}"/><ellipse cx="143" cy="100" rx="6" ry="9" fill="${SKIN_D}"/>
  ${face(100, 94, { bigSmile: true })}
</svg>`,

    bot: () => `
<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Балдырған-бот">
  <ellipse cx="100" cy="272" rx="50" ry="7" fill="#000" opacity=".12"/>
  <rect x="72" y="226" width="18" height="30" rx="8" fill="#94a3b8"/>
  <rect x="110" y="226" width="18" height="30" rx="8" fill="#94a3b8"/>
  <rect x="62" y="252" width="34" height="14" rx="7" fill="#1e2a4a"/>
  <rect x="104" y="252" width="34" height="14" rx="7" fill="#1e2a4a"/>
  <path d="M60 162 q-24 10 -26 40" stroke="#22a99c" stroke-width="14" stroke-linecap="round" fill="none"/>
  <path d="M140 162 q24 10 26 40" stroke="#22a99c" stroke-width="14" stroke-linecap="round" fill="none"/>
  <path d="M26 204 a8 8 0 1 0 16 0 M158 204 a8 8 0 1 0 16 0" stroke="#1e2a4a" stroke-width="6" fill="none" stroke-linecap="round"/>
  <rect x="56" y="140" width="88" height="92" rx="26" fill="#2ec4b6" stroke="#1f9e92" stroke-width="4"/>
  <rect x="72" y="158" width="56" height="50" rx="14" fill="#e8fbf9"/>
  ${horn(100, 186, 1.4, "#e5484d", 4)}
  <circle cx="84" cy="220" r="4" fill="#ffc627"/><circle cx="100" cy="220" r="4" fill="#ff6b6b"/><circle cx="116" cy="220" r="4" fill="#6cc04a"/>
  <rect x="88" y="128" width="24" height="16" rx="5" fill="#94a3b8"/>
  <circle cx="44" cy="96" r="12" fill="#e5484d"/><circle cx="156" cy="96" r="12" fill="#e5484d"/>
  <rect x="46" y="54" width="108" height="84" rx="32" fill="#eef8ff" stroke="#b9d9ee" stroke-width="4"/>
  <rect x="60" y="68" width="80" height="56" rx="20" fill="#1e2a4a"/>
  <rect x="74" y="82" width="14" height="20" rx="7" fill="#5ff2ff"/>
  <rect x="112" y="82" width="14" height="20" rx="7" fill="#5ff2ff"/>
  <path d="M86 108 q14 10 28 0" stroke="#5ff2ff" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M64 58 Q100 18 136 58 Q100 50 64 58Z" fill="#b8282e"/>
  <path d="M64 58 Q100 48 136 58" stroke="#ffc627" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${horn(100, 40, 0.9)}
  <path d="M100 30 V16" stroke="#94a3b8" stroke-width="4"/><circle cx="100" cy="13" r="7" fill="#ffc627" stroke="#e8a400" stroke-width="2"/>
</svg>`,

    aje: () => `
<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Әже">
  <ellipse cx="100" cy="272" rx="54" ry="7" fill="#000" opacity=".12"/>
  <path d="M68 146 L56 258 Q100 268 144 258 L132 146 Z" fill="#7c3aed"/>
  <path d="M70 146 Q100 136 130 146 L136 214 Q100 224 64 214 Z" fill="#4c1d95"/>
  <path d="M70 146 L64 214 Q100 224 136 214 L130 146" fill="none" stroke="#ffc627" stroke-width="4"/>
  ${horn(100, 186, 1.1)}
  <path d="M68 154 q-22 26 -16 58" stroke="#7c3aed" stroke-width="17" stroke-linecap="round" fill="none"/>
  <path d="M132 154 q22 26 16 58" stroke="#7c3aed" stroke-width="17" stroke-linecap="round" fill="none"/>
  <circle cx="52" cy="216" r="9" fill="${SKIN}"/><circle cx="148" cy="216" r="9" fill="${SKIN}"/>
  <path d="M50 96 Q50 40 100 38 Q150 40 150 96 L150 150 Q100 166 50 150 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="3"/>
  <circle cx="100" cy="100" r="38" fill="${SKIN}"/>
  <path d="M62 92 Q100 50 138 92" fill="none" stroke="#f1f5f9" stroke-width="10"/>
  <path d="M60 140 Q100 152 140 140" stroke="#e5484d" stroke-width="4" fill="none"/>
  ${horn(100, 142, 0.8, "#e5484d")}
  <path d="M76 92 q8 -4 14 0 M110 92 q8 -4 14 0" stroke="#3b2314" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M78 104 q6 5 12 0 M110 104 q6 5 12 0" stroke="#2b1a10" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <ellipse cx="76" cy="116" rx="7" ry="4" fill="#ff8fa3" opacity=".5"/><ellipse cx="124" cy="116" rx="7" ry="4" fill="#ff8fa3" opacity=".5"/>
  <path d="M90 120 Q100 128 110 120" stroke="#9b2c2c" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`,

    ata: () => `
<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ата">
  <ellipse cx="100" cy="272" rx="54" ry="7" fill="#000" opacity=".12"/>
  <path d="M66 142 Q100 132 134 142 L146 258 Q100 268 54 258 Z" fill="#7a4419"/>
  <path d="M66 142 L54 258 Q100 268 146 258 L134 142" fill="none" stroke="#ffc627" stroke-width="4"/>
  <path d="M100 144 V262" stroke="#ffc627" stroke-width="3"/>
  <path d="M68 152 q-22 26 -16 58" stroke="#7a4419" stroke-width="18" stroke-linecap="round" fill="none"/>
  <path d="M132 152 q22 26 16 58" stroke="#7a4419" stroke-width="18" stroke-linecap="round" fill="none"/>
  <circle cx="52" cy="214" r="9" fill="${SKIN}"/><circle cx="148" cy="214" r="9" fill="${SKIN}"/>
  <path d="M152 200 V270" stroke="#a8642e" stroke-width="6" stroke-linecap="round"/>
  <circle cx="100" cy="96" r="40" fill="${SKIN}"/>
  <path d="M66 108 Q70 160 100 170 Q130 160 134 108 Q120 126 100 124 Q80 126 66 108Z" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
  <path d="M84 118 q16 -8 32 0" stroke="#f8fafc" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M56 74 Q100 22 144 74 Q100 64 56 74Z" fill="#fefefe" stroke="#d1d5db" stroke-width="2"/>
  <path d="M52 76 Q100 62 148 76 L146 84 Q100 72 54 84 Z" fill="#1e2a4a"/>
  ${horn(100, 52, 0.9, "#1e2a4a")}
  <path d="M78 92 q8 -5 14 0 M108 92 q8 -5 14 0" stroke="#e5e7eb" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="85" cy="100" r="4.5" fill="#2b1a10"/><circle cx="115" cy="100" r="4.5" fill="#2b1a10"/>
  <path d="M93 128 Q100 134 107 128" stroke="#9b2c2c" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`,

    tulpar: () => `
<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Тұлпар-бот">
  <ellipse cx="58" cy="94" rx="40" ry="5" fill="#000" opacity=".15"/>
  <path d="M26 56 C10 56 8 72 14 80" stroke="#e5484d" stroke-width="7" fill="none" stroke-linecap="round"/>
  <rect x="32" y="62" width="9" height="28" rx="4" fill="#64748b"/><rect x="44" y="64" width="9" height="26" rx="4" fill="#94a3b8"/>
  <rect x="70" y="64" width="9" height="26" rx="4" fill="#94a3b8"/><rect x="82" y="62" width="9" height="28" rx="4" fill="#64748b"/>
  <ellipse cx="60" cy="56" rx="36" ry="19" fill="#cbd5e1" stroke="#94a3b8" stroke-width="3"/>
  <path d="M84 50 L96 18 L110 24 L100 54 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>
  <rect x="96" y="12" width="22" height="16" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
  <circle cx="108" cy="18" r="2.6" fill="#1e2a4a"/>
  <path d="M96 12 l-2 -8 l6 5" fill="#e5484d"/>
  <path d="M92 20 q-6 8 -4 16 q-6 6 -4 14" stroke="#e5484d" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M44 38 Q60 30 76 38 L74 50 Q60 46 46 50 Z" fill="#b8282e"/>
  <path d="M46 48 Q60 44 74 48" stroke="#ffc627" stroke-width="3" fill="none"/>
  <circle cx="60" cy="56" r="5" fill="#ffc627"/>
</svg>`,

    asyk: (fill = "#f3e2c0", stroke = "#a8642e") => `
<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Асық">
  <ellipse cx="30" cy="52" rx="18" ry="4" fill="#000" opacity=".15"/>
  <path d="M12 18 Q20 10 30 16 Q40 10 48 18 Q54 30 48 42 Q40 50 30 44 Q20 50 12 42 Q6 30 12 18Z" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
  <path d="M22 28 Q30 34 38 28" stroke="${stroke}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="20" cy="22" r="2.5" fill="#fff" opacity=".7"/>
</svg>`,

    yurt: () => `
<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Киіз үй">
  <ellipse cx="100" cy="150" rx="86" ry="8" fill="#000" opacity=".12"/>
  <path d="M24 84 Q100 6 176 84 Z" fill="#fffaf0" stroke="#d6c4a0" stroke-width="3"/>
  <rect x="24" y="82" width="152" height="64" fill="#fffaf0" stroke="#d6c4a0" stroke-width="3"/>
  <path d="M24 98 H176" stroke="#e5484d" stroke-width="7"/>
  ${[44, 72, 128, 156].map((x) => horn(x, 96, 0.7, "#ffc627", 2.5)).join("")}
  <path d="M84 146 V108 Q100 98 116 108 V146 Z" fill="#e5484d" stroke="#b8282e" stroke-width="3"/>
  ${horn(100, 126, 0.9)}
  <circle cx="100" cy="30" r="10" fill="#a8642e" stroke="#7a4419" stroke-width="3"/>
  <path d="M100 20 V40 M90 30 H110" stroke="#ffc627" stroke-width="2.5"/>
  <path d="M44 64 Q100 30 156 64" stroke="#e5484d" stroke-width="4" fill="none"/>
</svg>`,
  };

  RB.char = (name, ...args) => (CHARS[name] ? CHARS[name](...args) : "");
  RB.horn = horn;

  // data-char="..." атрибуты бар элементтерді толтыру
  function renderChars(root = document) {
    root.querySelectorAll("[data-char]").forEach((el) => {
      if (!el.dataset.rendered) {
        el.innerHTML = RB.char(el.dataset.char);
        el.dataset.rendered = "1";
      }
    });
  }
  RB.renderChars = renderChars;

  /* ---------------- Сақтау (жұлдыздар) ---------------- */
  const KEY = "robobaldyrgan_progress_v1";
  let memStore = {};
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return memStore; }
  }
  function save(data) {
    memStore = data;
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* жадта қалады */ }
  }
  RB.progress = {
    get(game) { return load()[game] || {}; },
    set(game, level, stars) {
      const d = load();
      d[game] = d[game] || {};
      d[game][level] = Math.max(d[game][level] || 0, stars);
      save(d);
      updateStarPill();
    },
    stars(game) { return Object.values(this.get(game)).reduce((a, b) => a + b, 0); },
    total() {
      const d = load();
      return Object.values(d).reduce((s, g) => s + Object.values(g).reduce((a, b) => a + b, 0), 0);
    },
    reset() { save({}); updateStarPill(); },
  };

  /* ---------------- Дыбыс ---------------- */
  let audioCtx = null;
  let soundOn = true;
  try { soundOn = localStorage.getItem("rb_sound") !== "off"; } catch (e) {}
  function tone(freq, dur, type = "sine", delay = 0, vol = 0.12) {
    if (!soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const t = audioCtx.currentTime + delay;
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t + dur + 0.02);
    } catch (e) {}
  }
  RB.sound = function (kind) {
    switch (kind) {
      case "click": tone(660, 0.07, "triangle"); break;
      case "step": tone(520, 0.08, "square", 0, 0.05); break;
      case "ok": tone(784, 0.12, "triangle"); tone(1046, 0.16, "triangle", 0.1); break;
      case "fail": tone(300, 0.18, "sawtooth", 0, 0.07); tone(220, 0.25, "sawtooth", 0.15, 0.07); break;
      case "hit": tone(180, 0.1, "square", 0, 0.1); tone(880, 0.08, "triangle", 0.05); break;
      case "win": // домбыра әуеніне ұқсас қысқа фраза
        [523, 587, 659, 784, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, "triangle", i * 0.11));
        break;
    }
  };

  /* ---------------- UI көмекшілері ---------------- */
  RB.sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  RB.$ = (s, r = document) => r.querySelector(s);
  RB.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  RB.toast = function (msg, ms = 2600) {
    let t = RB.$(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite"); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), ms);
  };

  RB.confetti = function (n = 70) {
    try { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) {}
    const colors = ["#e5484d", "#ffc627", "#2ea7e0", "#6cc04a", "#8b5cf6"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = 1.8 + Math.random() * 1.8 + "s";
      c.style.animationDelay = Math.random() * 0.4 + "s";
      c.style.borderRadius = Math.random() > 0.5 ? "50%" : "3px";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4200);
    }
  };

  RB.modal = function ({ title, stars = null, text = "", proverb = "", char = "bot", buttons = [] }) {
    let bg = RB.$(".modal-bg");
    if (!bg) { bg = document.createElement("div"); bg.className = "modal-bg"; document.body.appendChild(bg); }
    const starHtml = stars === null ? "" :
      `<div class="big-stars">${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</div>`;
    const opener = document.activeElement;
    bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div class="modal-char" aria-hidden="true">${RB.char(char)}</div>
        <h2 id="modalTitle">${title}</h2>${stars === null ? "" : `<span class="sr-only">${stars} жұлдыз</span>`}${starHtml.replace('class="big-stars"', 'class="big-stars" aria-hidden="true"')}
        <p>${text}</p>
        ${proverb ? `<div class="proverb">📜 ${proverb}</div>` : ""}
        <div class="actions"></div></div>`;
    const act = bg.querySelector(".actions");
    (buttons.length ? buttons : [{ label: "Жақсы", cls: "green" }]).forEach((b) => {
      const btn = document.createElement("button");
      btn.className = "btn " + (b.cls || "");
      btn.textContent = b.label;
      btn.onclick = () => { close(); RB.sound("click"); b.onClick && b.onClick(); };
      act.appendChild(btn);
    });
    function close() {
      bg.classList.remove("open");
      document.removeEventListener("keydown", onKey);
      if (opener && opener.focus && document.contains(opener)) opener.focus();
    }
    function onKey(e) {
      const btns = Array.from(act.querySelectorAll("button"));
      if (e.key === "Escape") { e.preventDefault(); btns[btns.length - 1].click(); }
      if (e.key === "Tab") { // фокус терезе ішінде қалады
        const i = btns.indexOf(document.activeElement);
        e.preventDefault();
        btns[(i + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
      }
    }
    document.addEventListener("keydown", onKey);
    bg.classList.add("open");
    const primary = act.querySelector("button:last-child");
    if (primary) setTimeout(() => primary.focus(), 50);
  };

  /* ---------------- Мәзір және төменгі бөлім ---------------- */
  const NAV = [
    ["index.html", "Басты бет"],
    ["index.html#games", "Ойындар"],
    ["badges.html", "Менің белгілерім"],
    ["teachers.html", "Мұғалімдерге"],
    ["research.html", "Зерттеу"],
    ["about.html", "Жоба туралы"],
  ];

  function logoSvg() {
    return `<svg class="logo-badge" viewBox="0 0 60 60" aria-hidden="true" focusable="false">
      <circle cx="30" cy="30" r="28" fill="#2ea7e0"/>
      <circle cx="30" cy="30" r="22" fill="#ffc627"/>
      <rect x="16" y="22" width="28" height="22" rx="9" fill="#eef8ff"/>
      <rect x="20" y="26" width="20" height="13" rx="6" fill="#1e2a4a"/>
      <circle cx="26" cy="32" r="2.5" fill="#5ff2ff"/><circle cx="34" cy="32" r="2.5" fill="#5ff2ff"/>
      <path d="M18 22 Q30 8 42 22 Q30 19 18 22Z" fill="#b8282e"/>
      ${horn(30, 49, 0.7, "#e5484d", 3)}
    </svg>`;
  }

  function updateStarPill() {
    const el = RB.$("#starTotal");
    if (el) el.textContent = RB.progress.total();
  }

  function buildHeader() {
    const holder = RB.$("#site-header");
    if (!holder) return;
    const active = document.body.dataset.page || "";
    holder.outerHTML = `
    <a class="skip-link" href="#main">Негізгі мазмұнға өту</a>
    <header class="site-header">
      <div class="oyu-strip" style="height:10px;background-size:26px 10px"></div>
      <div class="container nav">
        <a class="logo" href="${BASE}index.html">${logoSvg()}
          <span class="logo-text">Робо<b>Балдырған</b><small>Ұлттық құндылықтар әлемі</small></span></a>
        <button class="menu-btn" aria-label="Мәзір" aria-expanded="false" aria-controls="navLinks">☰</button>
        <nav class="nav-links" id="navLinks" aria-label="Негізгі мәзір">
          ${NAV.map(([h, l]) => `<a href="${BASE}${h}" class="${active && h === active ? "active" : ""}" ${active && h === active ? 'aria-current="page"' : ""}>${l}</a>`).join("")}
        </nav>
        <span class="stars-pill" title="Жинаған жұлдыздарың" aria-label="Жинаған жұлдыздарың">⭐ <span id="starTotal">0</span></span>
        <button class="sound-btn" aria-label="Дыбыс" aria-pressed="${soundOn}">${soundOn ? "🔊" : "🔇"}</button>
      </div>
    </header>`;
    RB.$(".menu-btn").onclick = (e) => { const o = RB.$(".nav-links").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); };
    RB.$(".sound-btn").onclick = (e) => {
      soundOn = !soundOn;
      try { localStorage.setItem("rb_sound", soundOn ? "on" : "off"); } catch (er) {}
      e.currentTarget.textContent = soundOn ? "🔊" : "🔇";
      e.currentTarget.setAttribute("aria-pressed", soundOn);
      RB.sound("click");
    };
    updateStarPill();
  }

  function buildFooter() {
    const holder = RB.$("#site-footer");
    if (!holder) return;
    holder.outerHTML = `
    <div class="oyu-strip"></div>
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <h4>РобоБалдырған — ұлттық құндылықтар әлемі</h4>
          <p>Бастауыш сынып (1–4) оқушыларына робототехника мен алгоритмдік ойлауды қазақтың ұлттық ойындары, салт-дәстүрі мен ою-өрнегі арқылы үйрететін платформа.</p>
          <p class="muted" style="color:#9fb0d6">«Жас ғалым» ғылыми жобасы аясында әзірленді · ЖТН AP25794885</p>
        </div>
        <div>
          <h4>Ойындар</h4>
          <ul>
            <li><a href="${BASE}games/baige.html">Бәйге жолы</a></li>
            <li><a href="${BASE}games/kiiz-ui.html">Киіз үй тігу</a></li>
            <li><a href="${BASE}games/asyk.html">Асық ату</a></li>
            <li><a href="${BASE}games/dastarkhan.html">Дастарқан-бот</a></li>
            <li><a href="${BASE}games/oyu.html">Ою-өрнек шебері</a></li>
            <li><a href="${BASE}games/togyz.html">Тоғызқұмалақ</a></li>
          </ul>
        </div>
        <div>
          <h4>Сілтемелер</h4>
          <ul>
            <li><a href="${BASE}teachers.html">Мұғалімдерге</a></li>
            <li><a href="${BASE}research.html">Әлемдік платформалар шолуы</a></li>
            <li><a href="${BASE}about.html">Жоба туралы</a></li>
            <li><a href="https://robobaldyrgan.kz" target="_blank" rel="noopener">robobaldyrgan.kz</a></li>
          </ul>
        </div>
      </div>
      <div class="container copyright">© ${new Date().getFullYear()} РобоБалдырған · Каратаев Н.С., Өзбекәлі Жәнібеков атындағы ОҚПУ</div>
    </footer>`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const mainEl = document.querySelector("main") || document.querySelector("section");
    if (mainEl && !document.getElementById("main")) { mainEl.id = "main"; mainEl.setAttribute("tabindex", "-1"); }
    buildHeader();
    buildFooter();
    renderChars();
  });
})();
