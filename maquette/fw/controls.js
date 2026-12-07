// FORMULA-OF-LIFE maquette framework: controls (FW.controls). Sliders, grouped selects, branch buttons, number fields.
(function (root) {
  "use strict";
  const FW = (root.FW = root.FW || {});
  const el = (...a) => FW.el(...a);

  // defs: [{ key, label, min, max, step, get(), set(v) }]; onInput(key) after a change. Returns { set(key, v), refresh() }.
  function sliders(form, defs, onInput) {
    const rows = {};
    for (const d of defs) {
      const input = el("input", { type: "range", min: d.min, max: d.max, step: d.step, value: d.get() });
      const out = el("output", { textContent: d.get() });
      input.addEventListener("input", () => { d.set(+input.value); out.textContent = input.value; onInput(d.key); });
      form.append(el("label", { className: "ctl" }, el("span", { textContent: d.label }), input, out));
      rows[d.key] = { d, input, out };
    }
    return {
      set(key, v) { const r = rows[key]; if (!r) return; r.d.set(v); r.input.value = v; r.out.textContent = v; },
      refresh() { for (const k in rows) { const r = rows[k]; r.input.value = r.d.get(); r.out.textContent = r.d.get(); } },
    };
  }

  // groups: [{ label, items: [[value, text], ...] }] (label null: no optgroup)
  function selectGroups(select, groups, onChange) {
    for (const g of groups) {
      const target = g.label ? el("optgroup", { label: g.label }) : select;
      for (const [v, t] of g.items) target.append(FW.opt(v, t));
      if (g.label) select.append(target);
    }
    select.addEventListener("change", () => onChange(select.value));
  }

  // branches: { key: { label } }; one pressed at a time
  function branchButtons(box, branches, current, onPick) {
    const b = el("div", { className: "branches" });
    for (const key in branches) {
      const btn = el("button", { type: "button", textContent: `branch ${key}: ${branches[key].label}` });
      btn.setAttribute("aria-pressed", String(current === key));
      btn.addEventListener("click", () => onPick(key));
      b.append(btn);
    }
    box.append(b);
  }

  // a grid of labelled number inputs and checkboxes, each with an optional flag line under it
  function fields(box, onChange) {
    const f = el("div", { className: "fields" });
    box.append(f);
    return {
      number(label, value, step, set, flag) {
        const inp = el("input", { type: "number", value, step });
        inp.addEventListener("change", () => { set(+inp.value); onChange(); });
        f.append(el("label", { textContent: label }), inp);
        if (flag) f.append(el("small", { textContent: flag }));
      },
      check(label, checked, set) {
        const inp = el("input", { type: "checkbox", checked });
        inp.addEventListener("change", () => { set(inp.checked); onChange(); });
        f.append(el("label", { textContent: label }), inp);
      },
      note(text) { f.append(el("small", { textContent: text })); },
    };
  }

  // segmented buttons, one pressed: items [[key, label]]
  function segmented(box, title, items, current, onPick) {
    box.replaceChildren(el("span", { textContent: title }));
    for (const [key, label] of items) {
      const b = el("button", { type: "button", textContent: label });
      b.dataset.key = key;
      b.setAttribute("aria-pressed", String(key === current));
      b.addEventListener("click", () => onPick(key));
      box.append(b);
    }
    return (key) => box.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.key === key)));
  }

  FW.controls = { sliders, selectGroups, branchButtons, fields, segmented };
})(this);
