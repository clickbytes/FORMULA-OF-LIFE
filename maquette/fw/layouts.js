// FORMULA-OF-LIFE maquette framework: where the sites stand in 3D (FW.layouts). A layout gives each site a frame
// (centre, normal, two tangents), heights for the levels drawn above it, the shape of its floor, and its own decor.
//   grid:   64 sites on an 8 x 8 floor; levels rise straight up.
//   sphere: 64 hydrothermal vents on the rocky core of Enceladus (most near the south pole); levels rise along the
//           local normal; the decor is the ocean, the ice shell, the plume and, on request, the Saturn system.
(function (root) {
  "use strict";
  const FW = (root.FW = root.FW || {});
  const V = () => FW.gl;

  function common(L) {
    L.at = (si, h, ja, jb) => { const f = L.frame(si); return [f.c[0] + f.n[0] * h + f.a[0] * ja + f.b[0] * jb, f.c[1] + f.n[1] * h + f.a[1] * ja + f.b[1] * jb, f.c[2] + f.n[2] * h + f.a[2] * ja + f.b[2] * jb]; };
    L.ring = (lines, si, r, lift, c, a) => {
      const k = L.ringSides, pts = [];
      for (let i = 0; i <= k; i++) {
        const ang = 2 * Math.PI * i / k + (k === 4 ? Math.PI / 4 : 0), rr = k === 4 ? r * Math.SQRT2 : r;
        pts.push(L.at(si, lift, rr * Math.cos(ang), rr * Math.sin(ang)));
      }
      for (let i = 0; i < k; i++) lines.push(...pts[i], ...c, a, ...pts[i + 1], ...c, a);
    };
    L.tile = (tris, si, c) => {
      const k = L.ringSides, r = L.half, centre = L.at(si, 0, 0, 0), pts = [];
      for (let i = 0; i <= k; i++) {
        const ang = 2 * Math.PI * i / k + (k === 4 ? Math.PI / 4 : 0), rr = k === 4 ? r * Math.SQRT2 : r;
        pts.push(L.at(si, 0.005, rr * Math.cos(ang), rr * Math.sin(ang)));
      }
      for (let i = 0; i < k; i++) tris.push(...centre, ...c, 1, ...pts[i], ...c, 1, ...pts[i + 1], ...c, 1);
    };
    return L;
  }

  function grid(G) {
    G = G || 8;
    const S = 1.6, EXT = (G / 2) * S;
    const L = {
      name: "grid", G, half: 0.6, ringSides: 4, jitter: 1.0, vjit: 0.28,
      level: { pool: 0.3, u0: 1.2, spark: 4.2, copy: 5.4, lamp: 6.7, beam: 9.5 },
      camera: { az: 0.72, el: 0.4, dist: 25, target: [0, 2.6, 0], elMin: 0.08, elMax: 1.45, distMin: 8, distMax: 45, far: 200 },
      siteName: (si) => `site ${si % G + 1},${Math.floor(si / G) + 1}`,
    };
    const frames = [];
    for (let si = 0; si < G * G; si++) frames.push({ c: [((si % G) - (G - 1) / 2) * S, 0, (Math.floor(si / G) - (G - 1) / 2) * S], n: [0, 1, 0], a: [1, 0, 0], b: [0, 0, 1] });
    L.frame = (si) => frames[si];
    L.postBase = (si) => L.at(si, 0.05, L.half, L.half);
    L.decor = (lines) => {
      const plane = (y, c, a) => { const r = [[-EXT, y, -EXT], [EXT, y, -EXT], [EXT, y, EXT], [-EXT, y, EXT]]; for (let k = 0; k < 4; k++) lines.push(...r[k], ...c, a, ...r[(k + 1) % 4], ...c, a); };
      plane(L.level.u0, [0.4, 0.45, 0.55], 0.35);
      plane(L.level.spark, [1.0, 0.85, 0.5], 0.55);
      plane(L.level.copy, [0.4, 0.45, 0.55], 0.3);
    };
    L.tags = (ctx, mvp, w, h) => {
      const near = V().project(mvp, [-EXT, 0, EXT], w, h), far = V().project(mvp, [EXT, 0, -EXT], w, h);
      const left = near && far ? (near[0] < far[0] ? [-EXT, EXT] : [EXT, -EXT]) : [-EXT, EXT];
      const lv = L.level;
      return [[[left[0], lv.pool, left[1]], "pool", "left"], [[left[0], (lv.u0 + lv.spark) / 2, left[1]], "heritable units: height = generation", "left"],
        [[left[0], lv.spark, left[1]], `spark level: generation ${ctx.gspark}`, "left hot"], [[left[0], lv.copy, left[1]], "error copies", "left"]];
    };
    return common(L);
  }

  function sphere() {
    const R_CORE = 7.4, R_OCEAN = 9.2, R_ICE = 10, SAT = [-60, 0, 0], RS = 60 / 3.95;
    const MOONS = [["Mimas", 3.08, 3.7, "trailing"], ["Tethys", 4.89, 2.2, "leading"], ["Dione", 6.26, 3.6, "leading"], ["Rhea", 8.74, 5.0, "leading"]];
    const L = {
      name: "sphere", half: 0.32, ringSides: 12, jitter: 0.55, vjit: 0.12,
      level: { pool: 0.12, u0: 0.3, spark: 1.45, copy: 1.75, lamp: 2.15, beam: 3.4 },
      camera: { az: 0.6, el: -0.25, dist: 34, target: [0, 0, 0], elMin: -1.45, elMax: 1.45, distMin: 14, distMax: 600, far: 2000 },
      siteName: (si) => `vent ${si + 1}`, SAT, RS,
    };
    const frames = [];
    for (let si = 0; si < 64; si++) {
      const south = si < 48, h1 = FW.hash(si * 31 + 7), h2 = FW.hash(si * 17 + 3);
      const lat = (south ? -1 : 1) * (62 + 28 * h1) * Math.PI / 180, lon = 2 * Math.PI * h2;
      const n = [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)];
      const a = V().norm(V().cross(Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], n)), b = V().cross(n, a);
      frames.push({ c: [n[0] * R_CORE, n[1] * R_CORE, n[2] * R_CORE], n, a, b });
    }
    L.frame = (si) => frames[si];
    L.postBase = (si) => L.at(si, 0.05, 0, 0);
    function shell(lines, c, r, col, alpha, nLat, nLon) {
      for (let i = 1; i < nLat; i++) {
        const la = -Math.PI / 2 + Math.PI * i / nLat;
        for (let j = 0; j < 48; j++) {
          const l0 = 2 * Math.PI * j / 48, l1 = 2 * Math.PI * (j + 1) / 48;
          lines.push(c[0] + r * Math.cos(la) * Math.cos(l0), c[1] + r * Math.sin(la), c[2] + r * Math.cos(la) * Math.sin(l0), ...col, alpha,
            c[0] + r * Math.cos(la) * Math.cos(l1), c[1] + r * Math.sin(la), c[2] + r * Math.cos(la) * Math.sin(l1), ...col, alpha);
        }
      }
      for (let j = 0; j < nLon; j++) {
        const lo = 2 * Math.PI * j / nLon;
        for (let i = 0; i < 24; i++) {
          const a0 = -Math.PI / 2 + Math.PI * i / 24, a1 = -Math.PI / 2 + Math.PI * (i + 1) / 24;
          lines.push(c[0] + r * Math.cos(a0) * Math.cos(lo), c[1] + r * Math.sin(a0), c[2] + r * Math.cos(a0) * Math.sin(lo), ...col, alpha,
            c[0] + r * Math.cos(a1) * Math.cos(lo), c[1] + r * Math.sin(a1), c[2] + r * Math.cos(a1) * Math.sin(lo), ...col, alpha);
        }
      }
    }
    function circle(lines, c, r, col, alpha) {
      for (let j = 0; j < 96; j++) {
        const a0 = 2 * Math.PI * j / 96, a1 = 2 * Math.PI * (j + 1) / 96;
        lines.push(c[0] + r * Math.cos(a0), c[1], c[2] + r * Math.sin(a0), ...col, alpha, c[0] + r * Math.cos(a1), c[1], c[2] + r * Math.sin(a1), ...col, alpha);
      }
    }
    L.decor = (lines, pts, glow, ctx) => {
      shell(lines, [0, 0, 0], R_CORE, [0.62, 0.42, 0.25], 0.3, 9, 16);
      shell(lines, [0, 0, 0], R_CORE + L.level.spark, [1.0, 0.85, 0.5], 0.08, 7, 12);
      shell(lines, [0, 0, 0], R_OCEAN, [0.3, 0.55, 0.95], 0.16, 9, 16);
      shell(lines, [0, 0, 0], R_ICE, [0.9, 0.93, 1.0], 0.2, 7, 12);
      // the plume at the south pole: water always; organised units in proportion to what the vents export now
      const organic = Math.min(240, Math.round(ctx.exportRate * 20)), n = 60 + organic;
      for (let j = 0; j < n; j++) {
        const ph = (FW.hash(j * 7919 + 11) + ctx.t * 0.05) % 1, r = 0.15 + 2.2 * FW.hash(j * 31 + 1) * ph, ang = 2 * Math.PI * FW.hash(j * 131 + 9);
        const org = j < organic;
        pts.push(r * Math.cos(ang), -R_ICE - 0.2 - 9 * ph, r * Math.sin(ang), org ? 1.0 : 0.75, org ? 0.8 : 0.85, org ? 0.35 : 0.95, 1 - ph * 0.8, org ? 2.6 : 1.6);
      }
      if (!ctx.system) return;
      shell(lines, SAT, RS, [0.95, 0.85, 0.6], 0.3, 9, 18);
      for (const rr of [1.24, 1.53, 1.95, 2.27]) circle(lines, SAT, rr * RS, [0.95, 0.88, 0.7], 0.35);
      circle(lines, SAT, 3.95 * RS, [0.7, 0.8, 1.0], 0.35);
      for (let j = 0; j < 1400; j++) {   // the E ring: from about 3 to 8 Saturn radii, densest near Enceladus
        const rr = (3 + 5 * Math.pow(FW.hash(j * 3 + 1), 1.6)) * RS, a = 2 * Math.PI * FW.hash(j * 5 + 2), y = (FW.hash(j * 7 + 3) - 0.5) * 6;
        pts.push(SAT[0] + rr * Math.cos(a), y, SAT[2] + rr * Math.sin(a), 0.75, 0.82, 0.95, 0.55, 1.3);
      }
      for (const [, r, phase, side] of MOONS) {
        const c = [SAT[0] + r * RS * Math.cos(phase), 0, SAT[2] + r * RS * Math.sin(phase)], lead = [-Math.sin(phase), 0, Math.cos(phase)], sgn = side === "leading" ? 1 : -1;
        glow.push(...c, 0.95, 0.95, 1.0, 1, 14, c[0] + sgn * lead[0] * 1.2, 0, c[2] + sgn * lead[2] * 1.2, 1.0, 1.0, 1.0, 0.9, 9);
        circle(lines, SAT, r * RS, [0.8, 0.8, 0.85], 0.2);
      }
    };
    L.tags = (ctx) => {
      if (!ctx.system) return [[[0, -R_ICE - 9.5, 0], "plume (export)"], [[R_CORE * 0.7, -R_CORE * 0.75, 0], "vents on the core"], [[0, R_ICE + 1.2, 0], "ice shell"]];
      const out = [[[0, R_ICE + 4, 0], "Enceladus"], [SAT, "Saturn"]];
      for (const [name, r, phase, side] of MOONS) out.push([[SAT[0] + r * RS * Math.cos(phase), 0, SAT[2] + r * RS * Math.sin(phase)], `${name} (${side} side coated)`, "moon"]);
      return out;
    };
    L.systemCamera = { dist: 330, target: [SAT[0], 0, 0], el: 0.55 };
    return common(L);
  }

  FW.layouts = { grid, sphere };
})(this);
