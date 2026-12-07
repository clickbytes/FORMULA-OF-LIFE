// FORMULA-OF-LIFE maquette framework: status lamps (FW.Lamps). A lamp is off, dim, on or flashing, with a line of text.
(function (root) {
  "use strict";
  const FW = (root.FW = root.FW || {});
  // defs: [[id, label, colour]]
  FW.Lamps = function (box, defs) {
    const lamps = {};
    box.replaceChildren();
    for (const [id, label, colour] of defs) {
      const b = FW.el("b", { textContent: label }), s = FW.el("small");
      const d = FW.el("div", { className: "lamp" }, FW.el("i"), FW.el("span", null, b, s));
      d.style.setProperty("--lamp", colour);
      box.append(d);
      lamps[id] = { d, s, b };
    }
    return {
      set(id, mode, text) { const l = lamps[id]; l.d.className = "lamp" + (mode ? " " + mode : ""); l.s.textContent = text; },
      label(id, text) { lamps[id].b.textContent = text; },
    };
  };
})(this);
