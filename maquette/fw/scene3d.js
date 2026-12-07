// FORMULA-OF-LIFE maquette framework: a 3D view (FW.Scene3D). It draws what it is given (triangles, lines, balls,
// glows), orbits the camera on drag and zoom, picks the site nearest a click, and places HTML labels.
(function (root) {
  "use strict";
  const FW = (root.FW = root.FW || {});
  FW.Scene3D = function (canvas, tagBox, opts) {
    const o = Object.assign({ onPick: null, sites: 64, background: [0.05, 0.063, 0.086] }, opts || {});
    const gl = canvas.getContext("webgl2", { antialias: true });
    const api = { ok: Boolean(gl) };
    if (!gl) return Object.assign(api, { setLayout() {}, frame() {}, draw() {}, setCamera() {}, camera: {} });
    const G = FW.gl.setup(gl), P = G.progs;
    const buf = { tris: G.buffer(P.flat, false), lines: G.buffer(P.flat, false), pts: G.buffer(P.pts, true), glow: G.buffer(P.glow, true) };
    let layout = null, mvp = null, tagsFn = null;
    const cam = {};
    api.camera = cam;
    api.setLayout = (L) => { layout = L; Object.assign(cam, JSON.parse(JSON.stringify(L.camera))); };
    api.setCamera = (part) => Object.assign(cam, part);
    api.frame = (f, tags) => {
      for (const k of ["tris", "lines", "pts", "glow"]) FW.gl.upload(gl, buf[k], new Float32Array(f[k] || []));
      tagsFn = tags;
    };
    api.draw = () => {
      const dpr = window.devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(...o.background, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      const eye = [cam.target[0] + cam.dist * Math.cos(cam.el) * Math.sin(cam.az), cam.target[1] + cam.dist * Math.sin(cam.el), cam.target[2] + cam.dist * Math.cos(cam.el) * Math.cos(cam.az)];
      mvp = FW.gl.mul(FW.gl.persp(0.78, canvas.width / canvas.height, 0.1, cam.far || 200), FW.gl.lookAt(eye, cam.target, [0, 1, 0]));
      const m = new Float32Array(mvp);
      gl.useProgram(P.flat); gl.uniformMatrix4fv(gl.getUniformLocation(P.flat, "mvp"), false, m);
      gl.bindVertexArray(buf.tris.vao); gl.drawArrays(gl.TRIANGLES, 0, buf.tris.count);
      gl.bindVertexArray(buf.lines.vao); gl.drawArrays(gl.LINES, 0, buf.lines.count);
      for (const [prog, b] of [[P.pts, buf.pts], [P.glow, buf.glow]]) {
        gl.useProgram(prog);
        gl.uniformMatrix4fv(gl.getUniformLocation(prog, "mvp"), false, m);
        gl.uniform1f(gl.getUniformLocation(prog, "scale"), canvas.height / 32);
        if (prog === P.glow) { gl.depthMask(false); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); }
        gl.bindVertexArray(b.vao); gl.drawArrays(gl.POINTS, 0, b.count);
      }
      gl.depthMask(true); gl.bindVertexArray(null);
      if (tagBox) {
        tagBox.replaceChildren();
        for (const [pos, text, cls] of tagsFn ? tagsFn(mvp, w, h) : []) {
          const s = FW.gl.project(mvp, pos, w, h);
          if (!s || s[0] < 0 || s[0] > w || s[1] < 0 || s[1] > h) continue;
          const d = FW.el("div", { className: "tag" + (cls ? " " + cls : ""), textContent: text });
          d.style.left = s[0] + "px"; d.style.top = s[1] + "px";
          tagBox.append(d);
        }
      }
    };
    let drag = null, moved = 0;
    canvas.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; moved = 0; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", (e) => {
      if (!drag) return;
      moved += Math.abs(e.clientX - drag[0]) + Math.abs(e.clientY - drag[1]);
      cam.az -= (e.clientX - drag[0]) * 0.008;
      cam.el = Math.max(cam.elMin, Math.min(cam.elMax, cam.el + (e.clientY - drag[1]) * 0.006));
      drag = [e.clientX, e.clientY];
      api.draw();
    });
    canvas.addEventListener("pointerup", (e) => {
      drag = null;
      if (moved > 4 || !mvp || !layout || !o.onPick) return;
      const rect = canvas.getBoundingClientRect(), mx = e.clientX - rect.left, my = e.clientY - rect.top;
      let best = null, bestD = 40;
      for (let si = 0; si < o.sites; si++) {
        const q = FW.gl.project(mvp, layout.at(si, 0, 0, 0), rect.width, rect.height);
        if (!q) continue;
        const d = Math.hypot(q[0] - mx, q[1] - my);
        if (d < bestD) { bestD = d; best = si; }
      }
      o.onPick(best);
    });
    canvas.addEventListener("wheel", (e) => { e.preventDefault(); cam.dist = Math.max(cam.distMin, Math.min(cam.distMax, cam.dist * (1 + Math.sign(e.deltaY) * 0.08))); api.draw(); }, { passive: false });
    return api;
  };
})(this);
