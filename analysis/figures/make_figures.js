// The README's figures, drawn as SVG from the project's model and saved results. No dependency beyond node.
//   node analysis/figures/make_figures.js [outdir]     (default docs/figures)
// balance.svg   how the balance works (a diagram)
// origin.svg    the spark in time for one site: R(t), founders F(t), survival pi(t), Lambda(t), P(t)
// tested.svg    did the origin term pass its test: predicted against observed, linear form (I-0009) and site chain (I-0011)
// falsifier.svg what the falsifier needs: share on the correct side against readings at 2, 5 and 10 percent noise
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..", "..");
const OUT = path.resolve(process.argv[2] || path.join(ROOT, "docs", "figures"));
const M = require(path.join(ROOT, "maquette", "spark-model.js"));
const text = fs.readFileSync(path.join(ROOT, "maquette", "data.js"), "utf8");
const FOL = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
const J = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
fs.mkdirSync(OUT, { recursive: true });

const C = { ink: "#1b1d21", muted: "#5a5f69", line: "#d6d3ca", accent: "#1f5f99", amber: "#c98a12", green: "#1f6b4a", red: "#a63a2b", gold: "#b8860b", blue: "#2f6db3", bg: "#ffffff", panel: "#f7f6f2" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const f = (x) => (Math.round(x * 10) / 10).toString();
const T = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" font-size="${o.size || 13}" fill="${o.fill || C.ink}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""}${o.weight ? ` font-weight="${o.weight}"` : ""}${o.italic ? ' font-style="italic"' : ""}>${esc(s)}</text>`;
const svg = (w, h, title, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" role="img" aria-label="${esc(title)}">\n<title>${esc(title)}</title>\n<rect width="${w}" height="${h}" fill="${C.bg}"/>\n${body}\n</svg>\n`;
const poly = (pts, stroke, o = {}) => `<polyline fill="none" stroke="${stroke}" stroke-width="${o.width || 2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""} points="${pts.map(([x, y]) => f(x) + "," + f(y)).join(" ")}"/>`;
const box = (x, y, w, h, fill, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
const arrow = (x1, y1, x2, y2, col, label, lx, ly, o = {}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 9 * Math.cos(a), hy = y2 - 9 * Math.sin(a);
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(hx)}" y2="${f(hy)}" stroke="${col}" stroke-width="2"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>` +
    `<polygon points="${f(x2)},${f(y2)} ${f(hx - 5 * Math.sin(a))},${f(hy + 5 * Math.cos(a))} ${f(hx + 5 * Math.sin(a))},${f(hy - 5 * Math.cos(a))}" fill="${col}"/>` +
    (label ? T(lx, ly, label, { size: 12, fill: col, anchor: o.anchor }) : "");
};
// axes for a small chart: returns mapping functions and the drawn frame
function chart(x0, y0, w, h, xr, yr, o) {
  const X = (v) => x0 + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = (v) => y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h;
  let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${C.panel}" stroke="${C.line}"/>`;
  for (const v of o.yticks || []) s += `<line x1="${x0}" x2="${x0 + w}" y1="${f(Y(v))}" y2="${f(Y(v))}" stroke="${C.line}"/>` + T(x0 - 6, Y(v) + 4, o.yfmt ? o.yfmt(v) : v, { size: 11, fill: C.muted, anchor: "end" });
  for (const v of o.xticks || []) s += T(X(v), y0 + h + 15, o.xfmt ? o.xfmt(v) : v, { size: 11, fill: C.muted, anchor: "middle" });
  if (o.title) s += T(x0, y0 - 8, o.title, { size: 13, weight: 600 });
  if (o.xlabel) s += T(x0 + w / 2, y0 + h + 32, o.xlabel, { size: 12, fill: C.muted, anchor: "middle" });
  return { X, Y, s };
}

/* 1. the balance */
function balance() {
  let b = "";
  b += T(30, 34, "How the balance works", { size: 18, weight: 700 });
  b += T(30, 54, "Organised material is what was supplied, what arrived already old, and what existing material made, less what was lost.", { size: 13, fill: C.muted });
  b += box(40, 150, 150, 70, "#eef3f9", C.accent) + T(115, 182, "pool", { anchor: "middle", weight: 600 }) + T(115, 202, "building blocks", { size: 12, fill: C.muted, anchor: "middle" });
  b += box(330, 140, 200, 90, "#e3f1e9", C.green) + T(430, 177, "heritable units  n", { anchor: "middle", weight: 600 }) + T(430, 199, "each a pattern that copies itself", { size: 12, fill: C.muted, anchor: "middle" });
  b += box(640, 150, 150, 70, "#f3e1de", C.red) + T(715, 182, "error copies", { anchor: "middle", weight: 600 }) + T(715, 202, "cannot copy themselves", { size: 12, fill: C.muted, anchor: "middle" });
  b += arrow(10, 185, 40, 185, C.accent) + T(12, 140, "fresh supply  J", { size: 12, fill: C.accent }) + `<line x1="20" y1="146" x2="20" y2="180" stroke="${C.accent}" stroke-dasharray="3 3"/>`;
  b += arrow(190, 185, 330, 185, C.accent, "assembly  u", 260, 176, { anchor: "middle" });
  b += arrow(370, 86, 370, 140, C.gold, "influx  I  (arrives already old)", 362, 100, { anchor: "end" });
  b += `<path d="M 470 140 C 520 80, 580 100, 530 160" fill="none" stroke="${C.green}" stroke-width="2"/><polygon points="530,160 524,148 537,151" fill="${C.green}"/>` + T(575, 104, "makes new units at rate  r;", { size: 12, fill: C.green });
  b += T(575, 120, "a share  q  inherit the pattern", { size: 12, fill: C.green });
  b += arrow(530, 205, 640, 205, C.red, "a share  1 − q  copied with errors", 585, 238, { anchor: "middle" });
  b += arrow(430, 230, 430, 285, C.muted, "lost after a lifetime  τ", 438, 268);
  b += arrow(715, 220, 715, 285, C.muted, "lost", 723, 268);
  b += arrow(115, 220, 115, 285, C.muted, "decays", 123, 268);
  b += box(30, 300, 760, 92, C.panel, C.line);
  b += T(50, 330, "The threshold:   R  =  r · q · τ", { size: 17, weight: 700 });
  b += T(50, 354, "R is how many heritable units one unit leaves over its lifetime.", { size: 13 });
  b += T(50, 374, "R < 1: the pattern lasts only while supply or influx feeds it.   R > 1: it keeps itself after the drive is cut.", { size: 13, fill: C.muted });
  b += box(810, 90, 200, 302, "#fbf8ef", C.line);
  b += T(825, 116, "Several kinds of unit", { size: 13, weight: 600 }) + T(825, 136, "that make each other:", { size: 12, fill: C.muted });
  b += T(825, 162, "R = ρ(K), the largest", { size: 12 }) + T(825, 178, "eigenvalue of the matrix of", { size: 12 }) + T(825, 194, "offspring per lifetime.", { size: 12 });
  b += T(825, 226, "Compartments:", { size: 13, weight: 600 }) + T(825, 246, "q = (1 − 2⁻ᵐ)ᵏ for m copies", { size: 12 }) + T(825, 262, "of each of k essential kinds.", { size: 12 });
  b += T(825, 294, "Closure", { size: 13, weight: 600 }) + T(825, 314, "sets I to zero; cutting the", { size: 12 }) + T(825, 330, "drive sets J to zero. What", { size: 12 }) + T(825, 346, "stays then keeps itself.", { size: 12 });
  return svg(1030, 410, "How the balance works: supply, influx, production, errors, loss and the threshold R = r q tau", b);
}

/* 2. the spark in time for one site (drying pool, no exchange) */
function origin() {
  const p = Object.assign(M.defaults(FOL), { scenario: "drying", mig: 0, I: 0 });
  const base = 0.2, th = M.sparkTheory(p, base, 0.25), ch = M.sparkSiteChain(p, base, 0.25);
  const n = th.n, h = th.h, ts = Array.from({ length: n + 1 }, (_, i) => i * h);
  const R = ts.map((t) => Math.pow(10, base + M.conditions(p, t).shift));
  const cross = ts[R.findIndex((v) => v > 1)];
  const L = th.Lambda, P = L.map((v) => 1 - Math.exp(-v)), half = ts[P.findIndex((v) => v >= 0.5)];
  const W = 1030, cw = 440, chh = 120;
  let b = T(30, 34, "The spark in time: one site of a drying pool", { size: 18, weight: 700 });
  b += T(30, 54, "Conditions improve, R crosses one, founders keep arriving, and the chance that one has founded a lasting lineage accumulates.", { size: 13, fill: C.muted });
  const panel = (x0, y0, title, ys, yr, col, o = {}) => {
    const c = chart(x0, y0, cw, chh, [0, p.tEnd], yr, { title, xticks: [0, 100, 200, 300], yticks: o.yticks, yfmt: o.yfmt });
    let s = c.s + poly(ts.map((t, i) => [c.X(t), c.Y(Math.min(yr[1], ys[i]))]), col, { width: 2.4 });
    for (const [v, lab] of o.hlines || []) s += `<line x1="${x0}" x2="${x0 + cw}" y1="${f(c.Y(v))}" y2="${f(c.Y(v))}" stroke="${C.muted}" stroke-dasharray="4 4"/>` + T(x0 + cw - 4, c.Y(v) - 4, lab, { size: 11, fill: C.muted, anchor: "end" });
    for (const [t, lab, colr] of o.vlines || []) s += `<line x1="${f(c.X(t))}" x2="${f(c.X(t))}" y1="${y0}" y2="${y0 + chh}" stroke="${colr}" stroke-dasharray="3 3"/>` + T(c.X(t) + 4, y0 + 14, lab, { size: 11, fill: colr });
    if (o.extra) s += o.extra(c);
    return s;
  };
  const vl = [[cross, "R = 1", C.amber], [p.cut, "drive cut", C.muted]];
  b += panel(70, 95, "R(t) = r q τ for this site", R, [0, 2], C.amber, { yticks: [0, 1, 2], hlines: [[1, "threshold"]], vlines: vl });
  b += panel(560, 95, "F(t): founders per time unit (assembly from the pool)", Array.from(th.F), [0, 0.07], C.accent, { yticks: [0, 0.03, 0.06], vlines: vl });
  b += panel(70, 265, "π(t): chance that a founder born at t keeps itself for ever", Array.from(th.pi), [0, 1], C.green, { yticks: [0, 0.5, 1], vlines: vl });
  b += panel(560, 265, "P(t): what the site holds", Array.from(ch.kept), [0, 1], C.ink, { yticks: [0, 0.5, 1], vlines: vl,
    extra: (c) => poly(ts.map((t, i) => [c.X(t), c.Y(P[i])]), C.gold, { width: 2, dash: "6 4" }) +
      (half !== undefined ? `<circle cx="${f(c.X(half))}" cy="${f(c.Y(0.5))}" r="4" fill="${C.gold}"/>` + T(c.X(half) + 6, c.Y(0.5) + 16, "Λ = ln 2: an even chance", { size: 11, fill: C.gold }) : "") });
  b += T(70, 425, "time (the lifetime of a unit is ten time units)", { size: 12, fill: C.muted });
  b += T(560, 425, "solid: P(the site holds any unit), the site as one chain — supplied units", { size: 12, fill: C.muted });
  b += T(560, 441, "count until the drive is cut; after it, only what keeps itself remains", { size: 12, fill: C.muted });
  b += T(560, 457, "dashed: P(a lasting lineage has been founded) = 1 − e⁻ᐞ, Λ = ∫ F π dt", { size: 12, fill: C.muted }).replace("e⁻ᐞ", "e^(−Λ)");
  b += T(30, 486, `For this site R passes one at t = ${f(cross)}; an even chance that a lasting lineage has been founded comes at t = ${half === undefined ? "–" : f(half)}.`, { size: 13 });
  b += T(30, 504, "The spark lags the threshold: each founder keeps itself only with probability π, so the founders must add up.", { size: 13 });
  return svg(W, 520, "The spark in time for one site: R(t), founders F(t), survival pi(t), and the probability P(t) that a lasting lineage has been founded", b);
}

/* 3. did the origin term pass its test */
function tested() {
  const lin = J("analysis/q0013/results.json").scenarios, sat = J("analysis/q0014/results.json").results;
  let b = T(30, 34, "Did the origin term pass its test?", { size: 18, weight: 700 });
  b += T(30, 54, "Each point is one bin of sites: predicted share that keep a lineage against the share observed in the model, prediction fixed before the run.", { size: 13, fill: C.muted });
  const side = (x0, title, pts, note, col) => {
    const c = chart(x0, 90, 340, 340, [0, 1], [0, 1], { title, xticks: [0, 0.5, 1], yticks: [0, 0.5, 1], xlabel: "predicted" });
    let s = c.s + `<polygon points="${f(c.X(0))},${f(c.Y(0.05))} ${f(c.X(0.95))},${f(c.Y(1))} ${f(c.X(1))},${f(c.Y(1))} ${f(c.X(1))},${f(c.Y(0.95))} ${f(c.X(0.05))},${f(c.Y(0))} ${f(c.X(0))},${f(c.Y(0))}" fill="#e3f1e9" opacity="0.8"/>`;
    s += `<line x1="${f(c.X(0))}" y1="${f(c.Y(0))}" x2="${f(c.X(1))}" y2="${f(c.Y(1))}" stroke="${C.muted}" stroke-dasharray="4 4"/>`;
    for (const [px, py] of pts) s += `<circle cx="${f(c.X(px))}" cy="${f(c.Y(py))}" r="4.5" fill="${col}" fill-opacity="0.8"/>`;
    s += T(x0 - 40, 90 + 170, "observed", { size: 12, fill: C.muted, anchor: "middle" }).replace("<text", `<text transform="rotate(-90 ${x0 - 40} 260)"`);
    s += T(x0, 480, note, { size: 12 });
    return s;
  };
  const p1 = [], p2 = [];
  for (const v of Object.values(lin)) for (const bn of v.bins) if (bn.sites >= 200) p1.push([bn.predicted, bn.observed]);
  for (const k of Object.values(sat)) for (const v of Object.values(k)) for (const bn of v.bins) if (bn.sites >= 200) p2.push([bn.predicted, bn.observed]);
  b += side(90, "Founders × survival, linear (I-0009)", p1, "Failed: it overpredicts; saturation was missing (C-0025, C-0026).", C.red);
  b += side(560, "The site as one chain, with saturation (I-0011)", p2, "Passed: every bin within the green band (C-0032).", C.green);
  b += T(30, 506, "Green band: within five points of the diagonal. Both tests are inside the model that made the data; the laboratory test is still open (Q-0015).", { size: 12, fill: C.muted });
  return svg(1000, 520, "Calibration of the origin term: the linear form failed, the site chain with saturation passed", b);
}

/* 4. what the falsifier needs */
function falsifier() {
  const sh = (d, R) => d.conditions.find((c) => c.R === R && c.designs === "all five").correct_side;
  const N = [10, 20, 40, 64], series = [["2 percent noise", (n) => J(`analysis/q0011/n${n}.json`), C.green], ["5 percent noise", (n) => J(`analysis/q0012/n${n}_s0.05.json`), C.amber], ["10 percent noise", (n) => J(`analysis/q0012/n${n}_s0.10.json`), C.red]];
  let b = T(30, 34, "What the falsifier needs: precise readings", { size: 18, weight: 700 });
  b += T(30, 54, "Share of simulated experiments that put R = 0.9 and R = 1.1 on the correct side of one (converged fit).", { size: 13, fill: C.muted });
  const c = chart(90, 90, 600, 300, [5, 70], [0.5, 1], { xticks: N, yticks: [0.5, 0.6, 0.7, 0.8, 0.9, 1], xlabel: "readings after the drive cut" });
  b += c.s + `<line x1="90" x2="690" y1="${f(c.Y(0.8))}" y2="${f(c.Y(0.8))}" stroke="${C.ink}" stroke-dasharray="6 4"/>` + T(686, c.Y(0.8) - 6, "the bar the decisions use", { size: 11, anchor: "end" });
  for (const [name, load, col] of series) {
    for (const [R, dash] of [[0.9, null], [1.1, "6 4"]]) b += poly(N.map((n) => [c.X(n), c.Y(sh(load(n), R))]), col, { width: 2.4, dash });
    const last = load(64);
    b += T(700, c.Y(sh(last, 1.1)) + 4, name, { size: 12, fill: col });
  }
  b += T(90, 440, "Solid: true R = 0.9 · dashed: true R = 1.1 · a thousand experiments per point; one run is uncertain by about two points (C-0035).", { size: 12, fill: C.muted });
  b += T(90, 462, "With ten readings only about two percent noise clears the bar (D-0010); five percent needs twenty readings or more.", { size: 13 });
  return svg(900, 480, "Share on the correct side of one against the number of readings at two, five and ten percent noise", b);
}

const figs = { "balance.svg": balance(), "origin.svg": origin(), "tested.svg": tested(), "falsifier.svg": falsifier() };
for (const [name, body] of Object.entries(figs)) fs.writeFileSync(path.join(OUT, name), body);
console.log("wrote", Object.keys(figs).join(", "), "to", OUT);
