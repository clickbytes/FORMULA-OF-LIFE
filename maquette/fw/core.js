// FORMULA-OF-LIFE maquette framework: the core. Classic scripts under one namespace, window.FW, so that the page opens
// from file:// (ES modules do not load there). Each file of fw/ adds one part; none needs anything but the browser.
(function (root) {
  "use strict";
  const FW = (root.FW = root.FW || {});

  FW.$ = (id) => document.getElementById(id);
  // el("div", { className: "x", textContent: "y" }, child, child, ...)
  FW.el = (tag, props, ...kids) => {
    const e = Object.assign(document.createElement(tag), props || {});
    for (const k of kids) if (k !== null && k !== undefined) e.append(k);
    return e;
  };
  FW.opt = (value, text) => FW.el("option", { value, textContent: text });

  FW.fmtT = (t) => (Math.round(t * 10) / 10).toString();
  FW.fmtDays = (d) => {
    if (!isFinite(d)) return "–";
    if (d < 1 / 24) return `${(d * 1440).toPrecision(2)} min`;
    if (d < 1) return `${(d * 24).toPrecision(2)} h`;
    if (d < 365.25) return `${d.toPrecision(3)} d`;
    const y = d / 365.25;
    return y < 1e4 ? `${y.toPrecision(3)} yr` : `${y.toExponential(1)} yr`;
  };
  FW.css = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
  FW.ramp = (stops, x) => {
    x = Math.min(1, Math.max(0, x));
    const f = x * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(f)), w = f - i;
    return stops[i].map((c, k) => c * (1 - w) + stops[i + 1][k] * w);
  };
  FW.hash = (n) => { let x = Math.imul(n | 0, 0x9E3779B1) ^ 0x85EBCA6B; x = Math.imul(x ^ (x >>> 13), 0xC2B2AE35); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };

  // How a value is known: M measured, I inferred, X extrapolated, S secondary, "-" not measured.
  FW.flagClass = (f) => { const x = String(f || "-").trim(); return x === "-" ? "none" : ({ M: "m", I: "i", X: "x", S: "s" })[x[0]] || ""; };
  FW.badge = (f) => FW.el("span", { className: "flag " + FW.flagClass(f), textContent: f === "-" ? "not measured" : f });
  FW.links = (box, urls) => {
    const d = FW.el("div", { className: "src" });
    urls.forEach((u, i) => { if (i) d.append(" · "); d.append(FW.el("a", { href: u, textContent: u.replace(/^https?:\/\/(www\.)?/, ""), target: "_blank", rel: "noopener" })); });
    box.append(d);
  };

  // The page's address after '#': key=value pairs joined by '&'; a bare word is the view, as in the old '#gen'.
  FW.hashParams = () => {
    const out = {};
    for (const kv of location.hash.slice(1).split("&")) {
      if (!kv) continue;
      const i = kv.indexOf("=");
      if (i < 0) out.view = decodeURIComponent(kv);
      else out[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1));
    }
    return out;
  };

  // A small event bus between the parts of the page (the tabs tell the scene when it is shown).
  const handlers = {};
  FW.on = (name, fn) => { (handlers[name] = handlers[name] || []).push(fn); };
  FW.emit = (name, data) => { for (const fn of handlers[name] || []) fn(data); };
})(this);
