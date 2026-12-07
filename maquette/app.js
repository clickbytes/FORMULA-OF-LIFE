// FORMULA-OF-LIFE maquette. Every number comes from window.FOL (maquette/data.js) or from the sliders.
(function () {
  "use strict";
  const F = window.FOL;
  const $ = (id) => document.getElementById(id);
  const NS = "http://www.w3.org/2000/svg";
  const el = (name, attrs, parent) => {
    const e = document.createElementNS(NS, name);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const fmt = (v, d) => (v == null ? "" : Number(v).toLocaleString("en-GB", { maximumFractionDigits: d == null ? 3 : d }));

  /* ---------- tabs ---------- */
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function show(id) {
    tabs.forEach((t) => {
      const on = t.id === id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    });
    document.body.classList.toggle("app-mode", id === "tab-scene");   // the scene fills the window
    if (window.FW) FW.emit("tab", id);
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(t.id));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus();
      show(n.id);
    });
  });

  // a link such as index.html#view=gen (or the older index.html#gen) opens that tab
  const wanted = window.FW ? FW.hashParams().view : location.hash.slice(1);
  show(wanted && $("tab-" + wanted) ? "tab-" + wanted : tabs[0].id);

  /* ---------- simulator: the test model of I-0001 ---------- */
  const T = F.model.true;
  const R0 = 1.1;
  const S = {   // slider: [min, max, step, initial]
    J: ["supply J", 0, 3, 0.05, T.J], u: ["assembly u", 0.05, 2, 0.05, T.u], tauP: ["pool lifetime τP", 0.5, 10, 0.5, T.tauP],
    I: ["influx I", 0, 0.5, 0.01, T.I], q: ["fidelity q", 0, 1, 0.01, T.q], tau: ["lifetime τ", 1, 40, 1, T.tau],
    r: ["production rate r", 0, 0.3, 0.001, +(R0 / (T.q * T.tau)).toFixed(3)],
    cut: ["drive cut at time", 5, 80, 1, F.model.t_pre],
  };
  const state = {};
  let closed = false;
  const form = $("controls");
  for (const k in S) {
    const [label, min, max, step, init] = S[k];
    state[k] = init;
    const row = document.createElement("label");
    row.className = "ctl";
    const name = document.createElement("span");
    name.textContent = label;
    const input = document.createElement("input");
    Object.assign(input, { type: "range", min, max, step, value: init, id: "s-" + k });
    const val = document.createElement("output");
    val.textContent = fmt(init);
    input.addEventListener("input", () => { state[k] = +input.value; val.textContent = fmt(state[k]); draw(); });
    row.append(name, input, val);
    form.appendChild(row);
  }
  const cb = document.createElement("label");
  cb.className = "ctl check";
  const box = document.createElement("input");
  box.type = "checkbox";
  box.addEventListener("change", () => { closed = box.checked; draw(); });
  cb.append(box, document.createTextNode(" closure: influx set to zero (D5)"));
  form.appendChild(cb);

  function rhs(s, p, drive, influx) {
    const [P, N, W] = s;
    return [drive * p.J - P / p.tauP - drive * p.u * P,
            drive * p.u * P + influx + p.r * p.q * N - N / p.tau,
            p.r * (1 - p.q) * N - W / p.tau];
  }
  function simulate(p, influx) {
    const dt = F.model.dt * 5, tEnd = p.cut + F.model.t_win * 2, out = [];
    let s = [0, 0, 0];
    for (let t = 0; t <= tEnd + 1e-9; t += dt) {
      if (Math.round(t / dt) % 10 === 0) out.push([t, s[0], s[1], s[2]]);
      const d = t < p.cut ? 1 : 0;
      const k1 = rhs(s, p, d, influx);
      const k2 = rhs(s.map((a, i) => a + dt / 2 * k1[i]), p, d, influx);
      const k3 = rhs(s.map((a, i) => a + dt / 2 * k2[i]), p, d, influx);
      const k4 = rhs(s.map((a, i) => a + dt * k3[i]), p, d, influx);
      s = s.map((a, i) => a + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    }
    return out;
  }

  function draw() {
    const p = Object.assign({}, state);
    const influx = closed ? 0 : p.I;
    const R = p.r * p.q * p.tau;
    const rows = simulate(p, influx);
    const svg = $("plot");
    svg.replaceChildren();
    const W = 760, H = 340, X0 = 54, X1 = W - 16, Y0 = 14, Y1 = H - 36;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const tMax = rows[rows.length - 1][0];
    const yMax = Math.max(1e-9, ...rows.map((r) => Math.max(r[1], r[2], r[3])));
    const x = (t) => X0 + (t / tMax) * (X1 - X0), y = (v) => Y1 - (v / yMax) * (Y1 - Y0);
    for (let i = 0; i <= 4; i++) {
      const v = (yMax * i) / 4;
      el("line", { class: "grid", x1: X0, x2: X1, y1: y(v), y2: y(v) }, svg);
      el("text", { class: "lbl", x: X0 - 6, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = fmt(v, 2);
    }
    for (let i = 0; i <= 5; i++) {
      const t = (tMax * i) / 5;
      el("text", { class: "lbl", x: x(t), y: Y1 + 18, "text-anchor": "middle" }, svg).textContent = fmt(t, 0);
    }
    el("text", { class: "lbl", x: (X0 + X1) / 2, y: H - 4, "text-anchor": "middle" }, svg).textContent = "time";
    el("line", { class: "cut", x1: x(p.cut), x2: x(p.cut), y1: Y0, y2: Y1 }, svg);
    [["P", 1, "s1"], ["N", 2, "s2"], ["W", 3, "s3"]].forEach(([name, k, cls]) => {
      el("polyline", { class: "line " + cls, points: rows.map((r) => `${x(r[0])},${y(r[k])}`).join(" ") }, svg);
      const last = rows[rows.length - 1];
      el("text", { class: "lbl " + cls, x: X1 - 4, y: y(last[k]) - 6, "text-anchor": "end" }, svg).textContent = name;
    });
    const atCut = rows.reduce((a, r) => (Math.abs(r[0] - p.cut) < Math.abs(a[0] - p.cut) ? r : a))[2];
    const end = rows[rows.length - 1][2];
    let verdict, cls;
    if (R > 1) { verdict = "R > 1: the heritable units keep themselves after the drive is cut"; cls = "keeps"; }
    else if (influx > 0 && end > 0.05 * Math.max(atCut, 1e-12)) { verdict = "R < 1: after the cut the stock is held only by influx, not by itself"; cls = "held"; }
    else { verdict = "R < 1: after the cut the pattern decays; it lasted only while it was supplied"; cls = "decays"; }
    $("verdict").className = "verdict " + cls;
    $("verdict").textContent = `R = r·q·τ = ${fmt(R)} · ${verdict}`;
  }
  draw();

  /* ---------- what can be measured ---------- */
  const DESIGN_ORDER = ["D1", "D1+D2", "D2+D3", "D1+D2+D3", "D2+D3+D4", "D1+D2+D3+D4", "D2+D3+D4+D5", "all five", "D3 alone"];
  let Rsel = F.model.R_values[2];
  const chips = $("rchips");
  F.model.R_values.forEach((R) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = "R = " + fmt(R, 2);
    b.setAttribute("aria-pressed", String(R === Rsel));
    b.addEventListener("click", () => {
      Rsel = R;
      chips.querySelectorAll("button").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      ident();
    });
    chips.appendChild(b);
  });
  function fill(table, rows, cols) {
    table.replaceChildren();
    const hr = table.createTHead().insertRow();
    cols.forEach(([h]) => { const th = document.createElement("th"); th.textContent = h; hr.appendChild(th); });
    const tb = table.createTBody();
    rows.forEach((r) => {
      const tr = tb.insertRow();
      cols.forEach(([, f]) => {
        const td = tr.insertCell();
        const v = f(r);
        td.textContent = v == null || v === "" ? "—" : v;
        if (v == null || v === "") td.className = "none";
      });
    });
  }
  function ident() {
    const sel = (rows) => DESIGN_ORDER.map((d) => rows.find((r) => r.R === Rsel && r.design === d)).filter(Boolean);
    const se = (k) => (r) => (r[k] == null ? null : fmt(r[k], 3));
    fill($("best"), sel(F.best), [["design", (r) => r.design], ["rank of 7", (r) => r.rank], ["r", se("r")], ["q", se("q")], ["τ", se("tau")], ["log R", se("logR")]]);
    fill($("free"), sel(F.free), [["design", (r) => r.design], ["r", se("r")], ["q", se("q")], ["τ", se("tau")], ["log R", se("logR")]]);
    const gap = Math.log(1.1 / 0.9);
    const b = F.free.find((r) => r.R === Rsel && r.design === "D2+D3+D4");
    const a = F.free.find((r) => r.R === Rsel && r.design === "all five");
    $("identnote").textContent = `R just below and just above one differ by ${fmt(gap, 2)} in log R. With supply and influx unknown, D2+D3+D4 gives a standard error of log R of ${fmt(b.logR, 2)}, all five designs ${fmt(a.logR, 2)}: closure and the stock are what make the threshold measurable.`;
  }
  ident();

  /* ---------- entities against the threshold ---------- */
  (function () {
    const svg = $("linechart"), rungs = F.rungs, nonR = F.entities.filter((e) => e.log10_R === null).length;
    const W = 1040, X0 = 70, X1 = W - 20, Y0 = 20, Y1 = 330, H = Y1 + 44 + nonR * 18;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const LO = -7, HI = 2;
    const x = (r) => X0 + (rungs.indexOf(r) + 0.5) * (X1 - X0) / rungs.length;
    const y = (v) => Y0 + (HI - v) / (HI - LO) * (Y1 - Y0);
    for (let v = LO; v <= HI; v++) {
      el("line", { x1: X0, x2: X1, y1: y(v), y2: y(v), class: v === 0 ? "thr" : "grid" }, svg);
      el("text", { class: "lbl", x: X0 - 8, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = v === 0 ? "R = 1" : "10^" + v;
    }
    rungs.forEach((r) => {
      el("text", { class: "lbl", x: x(r), y: Y1 + 18, "text-anchor": "middle" }, svg).textContent = r;
    });
    let row = 0;
    F.entities.forEach((e) => {
      const cx = x(e.rung), right = cx > (X0 + X1) / 2;
      if (e.log10_R !== null) {
        el("circle", { cx, cy: y(e.log10_R), r: 7, class: "pt s2" }, svg);
        el("text", { class: "lbl", x: right ? cx - 12 : cx + 12, y: y(e.log10_R) - 9, "text-anchor": right ? "end" : "start" }, svg).textContent = e.name;
      } else {
        const yy = Y1 + 36 + row * 18;
        row += 1;
        el("line", { x1: cx, x2: cx, y1: Y1 + 24, y2: yy - 4, class: "grid" }, svg);
        el("rect", { x: cx - 5, y: yy - 9, width: 10, height: 10, class: "pt s1" }, svg);
        el("text", { class: "lbl", x: right ? cx - 10 : cx + 10, y: yy, "text-anchor": right ? "end" : "start" }, svg).textContent = e.name + ": " + e.kind;
      }
      const li = document.createElement("li");
      li.textContent = `${e.name} (${e.rung}): ${e.log10_R !== null ? "log10 R = " + fmt(e.log10_R, 1) + "; " : ""}${e.note}. Source: ${e.source}.`;
      $("linelist").appendChild(li);
    });
  })();

  /* ---------- FR2 genealogy ---------- */
  (function () {
    let arm = "D";
    const cv = $("genchart");
    function drawGen() {
      const c = cv.getContext("2d"), W = cv.width, H = cv.height, nodes = F.genealogy[arm];
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#0d1016"; c.fillRect(0, 0, W, H);
      const wells = [...new Set(nodes.map((n) => n[1]))].sort((a, b) => (a[0] + a.slice(1).padStart(2, "0")).localeCompare(b[0] + b.slice(1).padStart(2, "0")));
      const pos = (g, w) => [40 + g * (W - 80) / 10, 12 + wells.indexOf(w) * (H - 24) / (wells.length - 1)];
      const order = nodes.filter((n) => n[0] > 0 && n[4] !== null).sort((p, q) => q[4] - p[4]);   // donor-independent drawn last, on top
      for (const n of order) {
        const a = pos(n[0] - 1, n[2]), b = pos(n[0], n[1]), p = n[4];
        c.strokeStyle = `rgba(${Math.round(79 + (224 - 79) * p)},${Math.round(143 + (164 - 143) * p)},${Math.round(214 + (58 - 214) * p)},0.55)`;
        c.lineWidth = 1;
        c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
      }
      for (const n of nodes) {
        const [px, py] = pos(n[0], n[1]);
        c.fillStyle = "#d9dde5";
        c.beginPath(); c.arc(px, py, 0.8 + 2.2 * Math.min(1, n[3] / 0.9), 0, 2 * Math.PI); c.fill();
      }
      c.fillStyle = "#8a93a3"; c.font = "12px system-ui";
      for (let g = 0; g <= 10; g++) c.fillText("gen " + g, pos(g, wells[0])[0] - 14, H - 2);
      const posts = nodes.filter((n) => n[4] !== null).map((n) => n[4]);
      const tracked = posts.filter((p) => p > 0.5).length;
      $("gennote").textContent = `Arm ${arm}: ${tracked} of ${posts.length} transfers more likely to track their donor than not (posterior above one half). The mixture is the fitted model of I-0005; a covariate check (I-0006) did not remove it.`;
    }
    ["D", "S"].forEach((a) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = "arm " + a;
      b.setAttribute("aria-pressed", String(a === arm));
      b.addEventListener("click", () => { arm = a; $("armchips").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); drawGen(); });
      $("armchips").appendChild(b);
    });
    drawGen();
  })();

  /* ---------- how many parameters ---------- */
  const L = F.levels, inv = F.inventory;
  const steps = [
    [L.level1.total, "general equation, discretised on " + L.K + " rungs × " + L.A + " age bins × " + L.M + " drives"],
    [L.level2.total, "after the identifiability limits the sibling projects recorded"],
    [L.level3.total, "rung model: self-production from the rung keeping upward"],
    [L.level3.decisive, "decide the origin question: r, q and τ on the first two self-producing rungs"],
  ];
  const lv = $("levels");
  steps.forEach(([n, text]) => {
    const d = document.createElement("div");
    d.className = "level";
    const b = document.createElement("b");
    b.textContent = fmt(n, 0);
    const s = document.createElement("span");
    s.textContent = text;
    d.append(b, s);
    lv.appendChild(d);
  });
  const m = document.createElement("p");
  m.className = "note";
  m.textContent = `The six projects define ${fmt(inv.total, 0)} parameters, of which ${fmt(inv.provenance.measured, 0)} are measured, ${fmt(inv.provenance.fitted, 0)} fitted, ${fmt(inv.provenance.literature, 0)} from the literature and ${fmt(inv.provenance.assumed, 0)} assumed. Copying has been shown at nucleotide concentrations ${fmt(L.copy_gap["nucleotides 0.48 uM"][0], 1)}–${fmt(L.copy_gap["nucleotides 0.48 uM"][1], 1)} orders of magnitude above those measured in the environment.`;
  lv.appendChild(m);
  const TERMS = ["x", "a", "E", "lambda", "J", "beta", "O", "other"];
  const PROV = ["measured", "fitted", "literature", "assumed", "derived", "other"];
  const t = $("inv");
  const hr = t.createTHead().insertRow();
  ["term"].concat(PROV, ["total"]).forEach((h) => { const th = document.createElement("th"); th.textContent = h; hr.appendChild(th); });
  const tb = t.createTBody();
  TERMS.forEach((term) => {
    const tr = tb.insertRow();
    tr.insertCell().textContent = term === "lambda" ? "λ (loss)" : term === "beta" ? "β (production by existing material)" : term === "O" ? "observation" : term;
    const row = inv.by_term_provenance[term] || {};
    PROV.forEach((p) => { tr.insertCell().textContent = row[p] || 0; });
    tr.insertCell().textContent = inv.by_term[term];
    if (term === "beta") tr.className = "hl";
  });
  F.beta_measured.forEach((b) => {
    const li = document.createElement("li");
    li.textContent = `${b.name} (${b.repo}): ${b.where}. ${b.why}.`;
    $("betalist").appendChild(li);
  });
  const from = L.axes.rungs.indexOf("keeping");
  L.axes.rungs.forEach((r, i) => {
    const li = document.createElement("li");
    li.className = i >= from ? "self" : "";
    li.textContent = `${r} · ${L.axes.grades[r]}${i >= from ? " · may produce itself (β)" : ""}`;
    $("rungs").appendChild(li);
  });
})();
