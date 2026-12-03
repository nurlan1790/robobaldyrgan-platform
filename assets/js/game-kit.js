/* =========================================================
   Ойын құралдары: деңгей жолағы, тор алаң, блоктық редактор
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Иконкалар ---------- */
  RB.ICONS = {
    rock: `<svg viewBox="0 0 60 60"><ellipse cx="30" cy="50" rx="22" ry="5" fill="#000" opacity=".15"/><path d="M10 44 Q8 28 20 20 Q30 10 42 18 Q54 26 50 44 Z" fill="#94a3b8" stroke="#64748b" stroke-width="3"/><path d="M20 26 Q26 22 30 26" stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
    bush: `<svg viewBox="0 0 60 60"><ellipse cx="30" cy="50" rx="22" ry="5" fill="#000" opacity=".15"/><circle cx="20" cy="34" r="13" fill="#3f9a2a"/><circle cx="38" cy="32" r="14" fill="#4caf38"/><circle cx="30" cy="22" r="12" fill="#5cbf45"/></svg>`,
    gift: `<svg viewBox="0 0 60 60"><path d="M22 6 L30 20 L38 6" fill="#2ea7e0"/><circle cx="30" cy="34" r="17" fill="#ffc627" stroke="#e8a400" stroke-width="4"/><path d="M30 24 l3 7 h7 l-6 4 l2 7 l-6 -4 l-6 4 l2 -7 l-6 -4 h7z" fill="#fff6e5"/></svg>`,
    flag: `<svg viewBox="0 0 60 60"><ellipse cx="22" cy="54" rx="12" ry="3" fill="#000" opacity=".15"/><rect x="18" y="6" width="5" height="48" rx="2" fill="#7a4419"/><path d="M23 8 H52 L46 18 L52 28 H23 Z" fill="#2ea7e0"/><circle cx="36" cy="18" r="5" fill="#ffc627"/></svg>`,
    target: `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="24" fill="#fff" stroke="#e5484d" stroke-width="5"/><circle cx="30" cy="30" r="13" fill="#fff" stroke="#e5484d" stroke-width="5"/><circle cx="30" cy="30" r="4" fill="#e5484d"/></svg>`,
  };

  /* ---------- Деңгей жолағы ---------- */
  RB.levelBar = function (el, gameId, count, current, onSelect) {
    const prog = RB.progress.get(gameId);
    el.innerHTML = "";
    for (let i = 1; i <= count; i++) {
      const b = document.createElement("button");
      const done = (prog[i] || 0) > 0;
      const unlocked = i === 1 || (prog[i - 1] || 0) > 0 || done;
      b.className = "level-dot" + (done ? " done" : "") + (i === current ? " current" : "") + (unlocked ? "" : " locked");
      b.textContent = unlocked ? i : "🔒";
      b.title = done ? `${i}-деңгей: ${"⭐".repeat(prog[i])}` : `${i}-деңгей`;
      b.setAttribute("aria-label", `${i}-деңгей` + (done ? `, ${prog[i]} жұлдыз` : unlocked ? "" : ", жабық"));
      if (i === current) b.setAttribute("aria-current", "step");
      b.onclick = () => {
        if (!unlocked) { RB.toast("Алдымен алдыңғы деңгейді өт! 🔒"); RB.sound("fail"); return; }
        RB.sound("click"); onSelect(i);
      };
      el.appendChild(b);
    }
  };

  /* ---------- Деңгейді аяқтау ---------- */
  RB.finishLevel = function ({ game, level, total, stars, title, text, proverb, char = "bot", onNext, onRetry }) {
    RB.progress.set(game, level, stars);
    RB.sound("win");
    RB.confetti();
    const last = level >= total;
    RB.modal({
      title: title || (last ? "Барлық деңгей өтілді! 🏆" : "Жарайсың! 🎉"),
      stars, text, proverb, char,
      buttons: [
        { label: "↺ Қайта", cls: "ghost", onClick: onRetry },
        last
          ? { label: "Басқа ойындар", cls: "green", onClick: () => (location.href = "../index.html#games") }
          : { label: "Келесі деңгей ➜", cls: "green", onClick: onNext },
      ],
    });
  };

  /* ---------- Тор алаң ---------- */
  class Grid {
    constructor(el, rows) {
      this.el = el;
      this.rows = rows;
      this.h = rows.length;
      this.w = rows[0].length;
      el.innerHTML = "";
      el.style.gridTemplateColumns = `repeat(${this.w}, 1fr)`;
      el.style.aspectRatio = `${this.w} / ${this.h}`;
      el.setAttribute("role", "img");
      el.setAttribute("aria-label", `Ойын алаңы: ${this.w} баған, ${this.h} жол`);
      this.cells = [];
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        const c = document.createElement("div");
        c.className = "cell";
        el.appendChild(c);
        this.cells.push(c);
      }
      this.actors = [];
      this._onResize = () => this.actors.forEach((a) => this.place(a.el, a.x, a.y, a.rot, a.flip, true));
      window.addEventListener("resize", this._onResize);
    }
    cell(x, y) { return this.cells[y * this.w + x]; }
    inside(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h; }
    at(x, y) { return this.inside(x, y) ? this.rows[y][x] : "#"; }
    addActor(svg) {
      const a = document.createElement("div");
      a.className = "actor";
      a.innerHTML = svg;
      this.el.appendChild(a);
      const rec = { el: a, x: 0, y: 0, rot: 0, flip: false };
      this.actors.push(rec);
      return rec;
    }
    place(el, x, y, rot = 0, flip = false, instant = false) {
      const c = this.cell(x, y);
      if (!c) return;
      const rec = this.actors.find((r) => r.el === el);
      if (rec) Object.assign(rec, { x, y, rot, flip });
      if (instant) el.style.transition = "none";
      el.style.left = c.offsetLeft + "px";
      el.style.top = c.offsetTop + "px";
      el.style.width = c.offsetWidth + "px";
      el.style.height = c.offsetHeight + "px";
      el.style.transform = `rotate(${rot}deg) scaleX(${flip ? -1 : 1})`;
      if (instant) { void el.offsetWidth; el.style.transition = ""; }
    }
    destroy() { window.removeEventListener("resize", this._onResize); }
  }
  RB.Grid = Grid;

  /* ---------- Блоктық редактор ----------
     commands: { id: {label, icon, cls} }
     opts: { main: el, palette: el, loop: {box, body, counter} | null, maxMain, maxLoop }
  */
  class Editor {
    constructor(opts) {
      this.o = opts;
      this.main = [];
      this.loopBody = [];
      this.loopCount = 2;
      this.target = "main"; // қайда қосамыз
      this.render();
    }
    blockHtml(id, extra = "") {
      const c = this.o.commands[id];
      return `<button class="block ${c.cls}" data-id="${id}" ${extra} aria-label="${c.label} блогын қосу"><span class="ar" aria-hidden="true">${c.icon}</span>${c.label}</button>`;
    }
    buildPalette(ids) {
      const p = this.o.palette;
      p.innerHTML = ids.map((id) => this.blockHtml(id)).join("");
      p.querySelectorAll(".block").forEach((b) => (b.onclick = () => this.add(b.dataset.id)));
    }
    add(id) {
      const toLoop = this.target === "loop" && id !== "loop" && this.o.loop;
      const list = toLoop ? this.loopBody : this.main;
      const max = toLoop ? this.o.maxLoop : this.o.maxMain;
      if (id === "loop" && this.main.includes("loop") && this.o.singleLoop) {
        RB.toast("«Қайтала» блогы бағдарламада бар. Оны тағы қоюға болады — бірақ денесі ортақ!");
      }
      if (list.length >= max) {
        RB.sound("fail");
        RB.toast(toLoop ? `«Қайтала» ішіне ең көбі ${max} блок сияды` : `Бағдарламаға ең көбі ${max} блок сияды. «Қайтала» блогын қолданып көр!`);
        return;
      }
      list.push(id);
      RB.sound("click");
      this.render();
    }
    remove(where, i) {
      (where === "loop" ? this.loopBody : this.main).splice(i, 1);
      RB.sound("click");
      this.render();
    }
    clear() { this.main = []; this.loopBody = []; this.render(); }
    setTarget(t) { this.target = t; this.render(); }
    render() {
      const draw = (el, list, where) => {
        el.classList.toggle("empty", list.length === 0);
        el.innerHTML = list.map((id, i) => {
          const c = id === "loop"
            ? { cls: "b-loop", icon: "🔁", label: `×${this.loopCount}` }
            : this.o.commands[id];
          return `<button class="block ${c.cls}" data-i="${i}" title="Өшіру үшін бас" aria-label="${c.label} — өшіру"><span class="ar" aria-hidden="true">${c.icon}</span>${c.label}<span class="x">✕</span></button>`;
        }).join("");
        el.querySelectorAll(".block").forEach((b) => (b.onclick = () => this.remove(where, +b.dataset.i)));
      };
      draw(this.o.main, this.main, "main");
      if (this.o.loop) {
        draw(this.o.loop.body, this.loopBody, "loop");
        this.o.loop.countEl.textContent = this.loopCount;
        const loopOn = !this.o.loop.box.classList.contains("hidden");
        this.o.loop.box.style.outline = loopOn && this.target === "loop" ? "4px solid #0e6fa8" : "none";
        this.o.main.style.outline = loopOn && this.target === "main" ? "4px solid #0e6fa8" : "none";
      }
      if (this.o.onChange) this.o.onChange();
    }
    // Орындалатын тізім: [{cmd, where, i}]
    flatten() {
      const out = [];
      this.main.forEach((id, i) => {
        if (id === "loop") {
          for (let k = 0; k < this.loopCount; k++)
            this.loopBody.forEach((lid, j) => out.push({ cmd: lid, where: "loop", i: j, parent: i }));
        } else out.push({ cmd: id, where: "main", i });
      });
      return out;
    }
    highlight(step) {
      RB.$$(".program .block.running").forEach((b) => b.classList.remove("running"));
      if (!step) return;
      const el = step.where === "loop" ? this.o.loop.body : this.o.main;
      const b = el.querySelector(`[data-i="${step.i}"]`);
      if (b) b.classList.add("running");
      if (step.where === "loop") {
        const p = this.o.main.querySelector(`[data-i="${step.parent}"]`);
        if (p) p.classList.add("running");
      }
    }
    blockCount() { return this.main.length + this.loopBody.length; }
  }
  RB.Editor = Editor;

  /* ---------- Тапсырма қорабы ---------- */
  RB.task = function (el, char, html) {
    el.innerHTML = `<div class="mini-char">${RB.char(char)}</div><div class="speech"><p>${html}</p></div>`;
  };
})();
