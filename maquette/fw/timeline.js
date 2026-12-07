// FORMULA-OF-LIFE maquette framework: a timeline (FW.Timeline). An event lane on top, a plot below, time ticks, dashed
// marks, a cursor; click or drag to move in time. The caller passes what to draw; the timeline knows nothing of the model.
(function (root) {
  "use strict";
  const FW = (root.FW = root.FW || {});
  FW.Timeline = function (canvas, opts) {
    const o = Object.assign({ left: 70, right: 14, height: 176, lane: 24, onSeek: null }, opts || {});
    let last = null, dragging = false;
    const geom = () => {
      const W = canvas.clientWidth || 1000, H = canvas.clientHeight || o.height;
      const E0 = 8, E1 = E0 + o.lane, P0 = E1 + 20, P1 = H - 30;
      return { W, H, E0, E1, P0, P1 };
    };
    function draw(spec) {
      last = spec;
      const dpr = window.devicePixelRatio || 1, g = geom();
      if (canvas.width !== Math.round(g.W * dpr) || canvas.height !== Math.round(g.H * dpr)) { canvas.width = Math.round(g.W * dpr); canvas.height = Math.round(g.H * dpr); }
      const c = canvas.getContext("2d");
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, g.W, g.H);
      const X = (t) => o.left + (t / spec.tEnd) * (g.W - o.left - o.right);
      const Y = (v, max) => g.P1 - (v / (max || spec.yMax)) * (g.P1 - g.P0);
      c.font = "11px system-ui"; c.textAlign = "right"; c.fillStyle = "#8a93a3";
      if (spec.laneLabel) c.fillText(spec.laneLabel, o.left - 8, g.E0 + 16);
      for (const [v, text] of spec.yLabels || []) c.fillText(text, o.left - 8, Y(v) + 4);
      c.strokeStyle = "#232a35"; c.lineWidth = 1;
      for (const [v] of spec.yLabels || []) { c.beginPath(); c.moveTo(X(0), Y(v)); c.lineTo(X(spec.tEnd), Y(v)); c.stroke(); }
      c.textAlign = "center";
      for (const tk of spec.ticks || []) {
        c.fillStyle = "#8a93a3"; c.fillRect(X(tk.t) - 0.5, g.P1, 1, 4); c.fillText(tk.label, X(tk.t), g.P1 + 15);
        if (tk.sub) { c.fillStyle = "#5d6574"; c.fillText(tk.sub, X(tk.t), g.P1 + 27); }
      }
      for (const a of spec.areas || []) {
        c.fillStyle = a.fill; c.beginPath(); c.moveTo(X(0), Y(0, a.max));
        for (const [t, v] of a.values) c.lineTo(X(t), Y(v, a.max));
        c.lineTo(X(spec.tEnd), Y(0, a.max)); c.closePath(); c.fill();
      }
      for (const l of spec.lines || []) {
        c.strokeStyle = l.style; c.lineWidth = l.width || 1.5; c.setLineDash(l.dash || []); c.beginPath();
        l.values.forEach(([t, v], i) => (i ? c.lineTo(X(t), Y(v, l.max)) : c.moveTo(X(t), Y(v, l.max))));
        c.stroke(); c.setLineDash([]);
      }
      for (const e of spec.events || []) {
        const x = X(e.t), y = e.row === 1 ? g.E1 + 5 : e.row === 2 ? g.E1 + 12 : e.row === 3 ? g.E1 + 12 : null;
        c.fillStyle = e.colour; c.strokeStyle = e.colour;
        if (e.shape === "bar") c.fillRect(x - 0.75, g.E0, 1.5, g.E1 - g.E0);
        else if (e.shape === "dot") { c.beginPath(); c.arc(x, y, 2.5, 0, 2 * Math.PI); c.fill(); }
        else if (e.shape === "diamond") { c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x + 3, y); c.lineTo(x, y + 4); c.lineTo(x - 3, y); c.fill(); }
        else if (e.shape === "cross") { c.lineWidth = 1.2; c.beginPath(); c.moveTo(x - 3, y - 3); c.lineTo(x + 3, y + 3); c.moveTo(x + 3, y - 3); c.lineTo(x - 3, y + 3); c.stroke(); }
      }
      c.setLineDash([4, 4]); c.strokeStyle = "#9aa3b2"; c.lineWidth = 1.2; c.fillStyle = "#c9ced8"; c.textAlign = "left";
      for (const m of spec.marks || []) { c.beginPath(); c.moveTo(X(m.t), g.E0); c.lineTo(X(m.t), g.P1); c.stroke(); if (m.label) c.fillText(m.label, X(m.t) + 4, g.P0 + 12); }
      c.setLineDash([]);
      if (spec.overlay) spec.overlay(c, X, Y, g, o);
      if (spec.cursor !== undefined && spec.cursor !== null) {
        const xn = X(spec.cursor);
        c.fillStyle = "#ffffff"; c.fillRect(xn - 1, g.E0 - 4, 2, g.P1 - g.E0 + 4);
        c.beginPath(); c.moveTo(xn - 5, g.P1 + 1); c.lineTo(xn + 5, g.P1 + 1); c.lineTo(xn, g.P1 - 6); c.fill();
      }
    }
    const timeAt = (e) => { const r = canvas.getBoundingClientRect(); return Math.max(0, Math.min(last.tEnd, ((e.clientX - r.left - o.left) / (r.width - o.left - o.right)) * last.tEnd)); };
    canvas.addEventListener("pointerdown", (e) => { if (!last || !o.onSeek) return; dragging = true; canvas.setPointerCapture(e.pointerId); o.onSeek(timeAt(e)); });
    canvas.addEventListener("pointermove", (e) => { if (dragging) o.onSeek(timeAt(e)); });
    canvas.addEventListener("pointerup", () => { dragging = false; });
    return { draw, redraw: () => last && draw(last) };
  };
})(this);
