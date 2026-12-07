// FORMULA-OF-LIFE: the model behind the 3D scene. No DOM; runs in a browser (window.SPARK) and in node (require).
//
// 64 microsites on an 8 x 8 grid. Each runs the test model of I-0001 with the saturation of I-0002, as discrete units:
//   pool    : supplied at rate J while the drive is on; decays with lifetime tauP; assembles into a heritable unit at
//             rate u while the drive is on. Such a unit is a founder made on the site ("own").
//   unit    : decays with lifetime tau(t); makes a new unit at rate r(t) * g, g = max(0, 1 - (units + copies) / K);
//             the new unit is heritable with probability q(t), otherwise an error copy (not heritable).
//   R(t)    = r(t) * q(t) * tau(t) per site. Sites differ by a fixed log10 R drawn once; a scenario moves all sites
//             together by changing one factor in time.
//   influx  : old units arriving from outside at rate I until closure ("seeded").
//   exchange: a unit moves to a random neighbouring site at rate mig until closure ("caught").
// Lineages: a founder (own, caught or seeded) starts a lineage on its site with generation 0; each unit it makes has
// its parent's generation plus one. A lineage that reaches `gspark` generations made on the site is called
// established; the moment a site with no established lineage gets one is an ignition, and an ignition by an own
// founder is a spark. A site whose established lineages all die out goes dark ("out").
// The criterion is a definition for display: lineages on sites with R <= 1 can reach it by chance, and the drive cut
// with closure is the test of what keeps itself.
(function (root) {
  "use strict";
  const G = 8, NS = G * G;

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function normal(rng) {
    const u = Math.max(rng(), 1e-12), v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function poisson(rng, mean) {
    if (mean <= 0) return 0;
    const L = Math.exp(-mean);
    let k = 0, p = 1;
    do { k++; p *= rng(); } while (p > L);
    return k - 1;
  }
  const smooth = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
  const fidelity = (m, k) => Math.pow(1 - Math.pow(2, -m), k);
  // A capacity that grows (Q-0021): the factor on K at time t, 1 + (f - 1) smooth(t; 2 tau, 14 tau), the schedule the
  // scenarios use for their own conditions. f = p.Kgrow, default 1, and then the factor is exactly 1, so every result
  // is unchanged. In this model capacity changes g and nothing else: a unit's rate does not depend on the volume it
  // sits in, so there is no dilution here (that is the second branch of Q-0021, and the model has no term for it).
  const capacityFactor = (p, t) => { const f = p.Kgrow == null ? 1 : p.Kgrow; return f === 1 ? 1 : 1 + (f - 1) * smooth(t, 2 * p.tau, 14 * p.tau); };

  // Each scenario changes one factor of R in time; at its end conditions are the reference ones (for the cycles, the
  // reference is the dry peak). Times are in lifetimes tau: conditions improve from 2 tau to 14 tau.
  const T1 = 2, T2 = 14, PERIOD = 3;
  const SCENARIOS = {
    drying: {
      title: "Drying pool",
      factor: "r",
      note: "Water evaporates: the volume falls eightfold between 2 and 14 lifetimes, and the concentration, so the rate r, rises with it. The sites differ by a fixed log R; the drying moves all of them up together.",
      at: (t, p) => { const V = 1 - 0.875 * smooth(t, T1 * p.tau, T2 * p.tau); return { fr: 0.125 / V, ftau: 1, m: null }; },
    },
    cycles: {
      title: "Wet–dry cycles",
      factor: "r",
      note: "The rate r rises in each dry phase and falls in each wet one, with a period of three lifetimes. A lineage founded in a dry phase must outlast the next wet phase. R averaged over a cycle, R̄, decides only when the cycle is short against a unit's lifetime; here it lasts three lifetimes, so the phase at which a founder appears matters as well (Carmona and Gandon 2020).",
      at: (t, p) => ({ fr: Math.pow(10, -0.45 + 0.45 * Math.sin(2 * Math.PI * t / (PERIOD * p.tau) - Math.PI / 2)), ftau: 1, m: null }),
      period: (p) => PERIOD * p.tau,
    },
    mineral: {
      title: "Mineral protection",
      factor: "τ",
      note: "Units bind to a mineral surface and break down more slowly: the lifetime τ grows about sevenfold between 2 and 14 lifetimes. A longer life means more offspring per unit.",
      at: (t, p) => ({ fr: 1, ftau: Math.pow(10, -0.824 * (1 - smooth(t, T1 * p.tau, T2 * p.tau))), m: null }),
    },
    copies: {
      title: "More copies per compartment",
      factor: "q",
      note: "Compartments carry more copies of each essential kind, from one to m between 2 and 14 lifetimes, so a new unit more often gets all k kinds: q = (1 − 2⁻ᵐ)ᵏ (D-0005) rises in steps.",
      at: (t, p) => ({ fr: 1, ftau: 1, m: 1 + Math.round((p.m - 1) * smooth(t, T1 * p.tau, T2 * p.tau)) }),
    },
    env: {
      title: "Environment (physical units)",
      factor: "env",
      note: "An environment preset in physical units: temperature, pH and their time structure set the lifetime τ through the measured RNA cleavage law (for RNA materials), and drying multiplies the rate r by a concentration factor (an assumption: r first order in substrate). Every value flagged free or model is a default to edit.",
      at: (t, p) => envAt(t, p),
      period: (p) => (p.env && p.env.cycle ? p.env.cycle.period_days * 10 / p.tauRefDays : null),
    },
    fixed: {
      title: "Fixed conditions",
      factor: "none",
      note: "Nothing changes in time: every site has its R from the start. Sparks come only from chance founders on sites already above one.",
      at: () => ({ fr: 1, ftau: 1, m: null }),
    },
  };

  // ---- environments in physical units ----
  // Relative RNA cleavage rate under conditions (T in °C, pH, Mg2+ at 10 mM or not), from the law in data.js; only
  // ratios between two conditions are used, with the cations otherwise held fixed.
  function rnaRate(law, T, pH, Mg10) {
    let x = Math.pow(10, law.pH_slope * pH + law.T_slope * T);
    if (Mg10) x *= Math.max(1, law.Mg.a * Math.pow(0.010, law.Mg.b) * law.Mg.c * Math.pow(law.K_default_M, law.Mg.d));
    return x;
  }
  // The scene's time unit is a tenth of the unit's mean lifetime at its reference conditions (p.tauRefDays).
  function envAt(t, p) {
    const e = p.env, days = t * p.tauRefDays / 10;
    if (e.nonaqueous) return { fr: 0, ftau: 1, m: null, T: e.T_C, pH: null, dry: false, days, tauDays: p.tauRefDays };
    let T = e.T_C;
    if (e.cooling) T = e.T_C + (e.cooling.T_end_C - e.T_C) * Math.min(1, t / p.tEnd);
    const pH = e.pH;
    let dry = false;
    if (e.cycle) dry = ((days % e.cycle.period_days) / e.cycle.period_days) >= 1 - e.cycle.dry_fraction;
    let ftau = 1;
    if (p.tauLaw === "rna" && p.law) {
      const ref = rnaRate(p.law, p.ref.T_C, p.ref.pH, p.ref.Mg10);
      const cold = rnaRate(p.law, T, pH, e.Mg10) / ref;
      const rel = e.vent ? (1 - e.vent.f_hot) * cold + e.vent.f_hot * rnaRate(p.law, e.vent.T_hot_C, pH, e.Mg10) / ref : cold;
      ftau = 1 / rel;
    }
    if (e.export_per_day > 0) ftau = 1 / (1 / ftau + e.export_per_day * p.tauRefDays);   // plume export as an added loss
    const fr = dry && e.cycle ? e.cycle.concentration : 1;
    return { fr, ftau, m: null, T, pH, dry, days, tauDays: p.tauRefDays * ftau };
  }

  function conditions(p, t) {
    const c = SCENARIOS[p.scenario].at(t, p);
    const m = c.m === null ? p.m : c.m;
    const q = p.qOverride != null ? p.qOverride : fidelity(m, p.k), qRef = p.qOverride != null ? p.qOverride : fidelity(p.m, p.k);
    const out = { fr: c.fr, ftau: c.ftau, m, q, shift: c.fr > 0 ? Math.log10(c.fr * c.ftau * q / qRef) : -Infinity };
    if (c.days !== undefined) Object.assign(out, { T: c.T, pH: c.pH, dry: c.dry, days: c.days, tauDays: c.tauDays });
    return out;
  }

  // The shift of log10 R that decides persistence: for periodic conditions, R averaged over one period (the growth
  // rate of a lineage is linear in r, so the arithmetic mean of R over a cycle sets it); otherwise R now.
  function effectiveShift(p, t) {
    const sc = SCENARIOS[p.scenario];
    if (!sc.period || !sc.period(p)) return conditions(p, t).shift;
    const P = sc.period(p), n = 60;
    let s = 0;
    for (let i = 0; i < n; i++) s += Math.pow(10, conditions(p, (i + 0.5) * P / n).shift);
    return Math.log10(s / n);
  }

  function neighbours(si) {
    const x = si % G, y = Math.floor(si / G), out = [];
    if (x > 0) out.push(si - 1);
    if (x < G - 1) out.push(si + 1);
    if (y > 0) out.push(si - G);
    if (y < G - 1) out.push(si + G);
    return out;
  }

  // Snapshot record of a unit or copy:
  // 0 site, 1 type (1 unit, 2 copy), 2 birth, 3 id, 4 parent id (-1 none), 5 origin (0 own, 1 caught, 2 seeded),
  // 6 generation on its site, 7 in an established lineage (0/1), 8 time of its last move (-1 none), 9 site it came from
  const REC = 10;

  // The fixed log10 R of every site at the reference conditions: the first NS draws of the run's generator.
  function siteBases(p, rng) {
    rng = rng || mulberry32(p.seed);
    const out = [];
    for (let s = 0; s < NS; s++) { const z = normal(rng); out.push({ z, base: p.meanLogR + p.spread * z }); }
    return out;
  }

  function simulate(p) {
    const rng = mulberry32(p.seed);
    const qRef = p.qOverride != null ? p.qOverride : fidelity(p.m, p.k);
    const sites = siteBases(p, rng).map(({ z, base }, s) =>
      ({ z, base, rRef: Math.pow(10, base) / (qRef * p.tau), pool: 0, parts: [], est: new Map(), alive: 0, nb: neighbours(s) }));
    let nextId = 1, exported = 0;
    const snaps = [], events = [];
    const steps = Math.round(p.tEnd / p.dt), every = p.snap > 0 ? Math.round(p.snap / p.dt) : 0;
    const pk = (rate) => 1 - Math.exp(-rate * p.dt);
    const pPoolDie = pk(1 / p.tauP), pAsm = pk(p.u), pMig = pk(p.mig);

    function snapshot(t, c) {
      let n = 0;
      for (const s of sites) n += s.parts.length;
      const a = new Float32Array(n * REC), pool = new Uint8Array(NS), lit = new Int8Array(NS).fill(-1);
      let i = 0;
      sites.forEach((s, si) => {
        pool[si] = Math.min(255, s.pool);
        for (const u of s.parts) {
          const est = u.type === 1 && s.est.has(u.root) ? 1 : 0;
          if (est && (lit[si] < 0 || u.origin < lit[si])) lit[si] = u.origin;
          a.set([si, u.type, u.birth, u.id, u.parent, u.origin, u.gen, est, u.moved, u.from], i);
          i += REC;
        }
      });
      return { t, a, n, pool, lit, shift: c.shift, eff: effectiveShift(p, t), m: c.m, q: c.q, fr: c.fr, ftau: c.ftau,
        T: c.T, pH: c.pH, dry: c.dry, tauDays: c.tauDays, exported };
    }

    for (let step = 0; step <= steps; step++) {
      const t = step * p.dt;
      const c = conditions(p, t);
      if (p.snap > 0 && step % every === 0) snaps.push(snapshot(t, c));
      const drive = p.cut === null || t < p.cut, open = p.close === null || t < p.close;
      const pDie = pk(1 / (p.tau * c.ftau));
      // the share of losses that leave by the plume (an environment's export, counted for the Enceladus view)
      const exportShare = p.env && p.env.export_per_day > 0 ? Math.min(1, p.env.export_per_day * p.tauRefDays / 10 * p.tau * c.ftau) : 0;
      const migrants = [];
      sites.forEach((s, si) => {
        let full = 0;
        for (const u of s.parts) full++;
        const g = Math.max(0, 1 - full / (p.K * capacityFactor(p, t)));
        const pBirth = pk(s.rRef * c.fr * g);
        // pool
        let pool = s.pool, made = 0;
        for (let i = 0; i < s.pool; i++) {
          if (rng() < pPoolDie) { pool--; continue; }
          if (drive && rng() < pAsm) { pool--; made++; }
        }
        if (drive) pool += poisson(rng, p.J * p.dt);
        s.pool = pool;
        // units and copies
        const keep = [], born = [], newly = new Map();
        for (const u of s.parts) {
          if (rng() < pDie) { if (exportShare > 0 && rng() < exportShare) exported++; continue; }
          if (u.type === 1) {
            if (open && pMig > 0 && rng() < pMig) { migrants.push([si, u]); continue; }
            if (rng() < pBirth) {
              const heritable = rng() < c.q;
              const child = { id: nextId++, type: heritable ? 1 : 2, birth: t, parent: u.id, origin: u.origin, root: heritable ? u.root : -1,
                rootBirth: u.rootBirth, gen: u.gen + 1, moved: -1, from: -1 };
              born.push(child);
              if (heritable && child.gen >= p.gspark && !s.est.has(u.root)) newly.set(u.root, u.origin);
            }
          }
          keep.push(u);
        }
        for (; made > 0; made--) { const id = nextId++; born.push({ id, type: 1, birth: t, parent: -1, origin: 0, root: id, rootBirth: t, gen: 0, moved: -1, from: -1 }); }
        if (open) for (let n = poisson(rng, p.I * p.dt); n > 0; n--) {
          const id = nextId++;
          born.push({ id, type: 1, birth: t - 20 - 60 * rng(), parent: -1, origin: 2, root: id, rootBirth: t, gen: 0, moved: -1, from: -1 });
        }
        s.parts = keep.concat(born);
        let firstKind = -1;
        for (const [r, o] of newly) { s.est.set(r, o); if (firstKind < 0 || o < firstKind) firstKind = o; }
        // lineage bookkeeping: count units of established lineages; ignition and going out are changes of that count
        let alive = 0;
        for (const u of s.parts) if (u.type === 1 && s.est.has(u.root)) alive++;
        if (s.alive === 0 && alive > 0) events.push({ t, site: si, kind: ["own", "caught", "seeded"][firstKind] });
        if (s.alive > 0 && alive === 0) events.push({ t, site: si, kind: "out" });
        s.alive = alive;
        if (s.est.size > 64) for (const r of s.est.keys()) { if (!s.parts.some((u) => u.root === r)) s.est.delete(r); }
      });
      for (const [from, u] of migrants) {
        const nb = sites[from].nb, to = nb[Math.floor(rng() * nb.length)];
        Object.assign(u, { origin: 1, root: u.id, rootBirth: t, gen: 0, moved: t, from });
        sites[to].parts.push(u);
      }
    }
    return { sites, snaps, events, qRef, REC, G, NS, exported };
  }

  // ---- The spark function ----
  // A lineage founded at time s on a site, alone: heritable births at b(t) = r(t) q(t), with r(t) = rRef fr(t) (saturation
  // left out: g = 1 for a founder on a site holding few units), losses at d(t) = 1 / tau(t), plus emigration mig while
  // the site is open. For this linear birth-death process with rates that change in time (Kendall 1948),
  //   P(alive at T | founded at s) = 1 / ( exp(-rho(s,T)) + integral_s^T b(u) exp(-rho(s,u)) du ),  rho(s,u) = integral_s^u (b - d),
  // and survival for ever follows with the conditions held at their last values after T. With constant rates it is
  // 1 - 1/R for R > 1 and 0 otherwise. Founders arrive at F(t): assembly u * pool(t) while the drive is on (pool(t) the
  // mean pool, from J, tauP and u), plus influx I while the site is open. Exchange with neighbours is not in F here.
  //   sigma(t) = F(t) pi(t),  Lambda(t) = integral_0^t sigma,  P(the site keeps a lineage) = 1 - exp(-Lambda),
  // and the founding time of the first lineage that keeps itself has density sigma(s) exp(-Lambda(s)).
  // Returns arrays on a grid of step h: survival to the end of the run (piT) and for ever (pi), with their sigma and Lambda.
  // The conditions on a grid of step h do not depend on the site (only on p and t): nodeConds computes them once, with
  // the mean pool and the founders F they give, and the forms below take them as `pre` when many sites share them.
  function nodeConds(p, h) {
    const n = Math.round(p.tEnd / h);
    const fr = new Float64Array(n + 1), q = new Float64Array(n + 1), d = new Float64Array(n + 1), F = new Float64Array(n + 1);
    let pool = 0;
    for (let i = 0; i <= n; i++) {
      const t = i * h, c = conditions(p, t);
      const drive = p.cut === null || t < p.cut, open = p.close === null || t < p.close;
      fr[i] = c.fr; q[i] = c.q;
      d[i] = 1 / (p.tau * c.ftau) + (open ? p.mig : 0);
      F[i] = (drive ? p.u * pool : 0) + (open ? p.I : 0);
      const k = 1 / p.tauP + (drive ? p.u : 0), target = drive ? p.J / k : 0;   // the mean pool, exactly over one step
      pool = target + (pool - target) * Math.exp(-k * h);
    }
    return { h, n, fr, q, d, F };
  }

  function sparkTheory(p, base, h, pre) {
    h = h || 0.05;
    if (!pre || pre.h !== h) pre = nodeConds(p, h);
    const n = pre.n, rRef = Math.pow(10, base) / ((p.qOverride != null ? p.qOverride : fidelity(p.m, p.k)) * p.tau);
    const b = new Float64Array(n + 1), d = pre.d, F = pre.F;
    for (let i = 0; i <= n; i++) b[i] = rRef * pre.fr[i] * pre.q[i];
    // backwards: Gt[i] = integral_{s_i}^T b(u) exp(-rho(s_i,u)) du, E[i] = rho(s_i, T)
    const Gt = new Float64Array(n + 1), E = new Float64Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
      const step = h * ((b[i] - d[i]) + (b[i + 1] - d[i + 1])) / 2, w = Math.exp(-step);
      Gt[i] = w * Gt[i + 1] + h * (b[i] + b[i + 1] * w) / 2;
      E[i] = E[i + 1] + step;
    }
    const bT = b[n], dT = d[n];
    const piT = new Float64Array(n + 1), pi = new Float64Array(n + 1);
    for (let i = 0; i <= n; i++) {
      piT[i] = 1 / (Math.exp(-E[i]) + Gt[i]);
      pi[i] = bT > dT ? 1 / (Gt[i] + bT * Math.exp(-E[i]) / (bT - dT)) : 0;
    }
    const cum = (x) => { const L = new Float64Array(n + 1); for (let i = 1; i <= n; i++) L[i] = L[i - 1] + h * (F[i - 1] * x[i - 1] + F[i] * x[i]) / 2; return L; };
    return { h, n, b, d, F, piT, pi, LambdaT: cum(piT), Lambda: cum(pi) };
  }

  // ---- The spark function with saturation (Q-0014) ----
  // The same founder, but on a site of finite capacity: the lineage is a birth-death chain on n = 0..N units, with
  // heritable births n b(t) g(n) and losses n d(t), g(n) = 1 - n / (q K) (error copies take room: at balance a
  // lineage of n units holds about n (1 - q) / q copies). Other lineages on the site are left out. The probability
  // that a lineage founded at s by one unit is alive at T solves the backward Kolmogorov equation
  //   -du_n/ds = λ_n (u_{n+1} - u_n) + μ_n (u_{n-1} - u_n),  u_0 = 0,  u_n(T) = 1 (n ≥ 1),
  // integrated from T back to 0. With K large it returns the linear survival of sparkTheory().
  function sparkTheorySat(p, base, h, pre) {
    h = h || 0.05;
    if (!pre || pre.h !== h) pre = nodeConds(p, h);
    const n = pre.n, qRef = p.qOverride != null ? p.qOverride : fidelity(p.m, p.k);
    const rRef = Math.pow(10, base) / (qRef * p.tau);
    const b = new Float64Array(n + 1), d = pre.d, F = pre.F, qq = pre.q;
    for (let i = 0; i <= n; i++) b[i] = rRef * pre.fr[i] * pre.q[i];
    const N = Math.max(1, Math.floor(qRef * p.K));
    let u = new Float64Array(N + 2).fill(1), v = new Float64Array(N + 2).fill(1); u[0] = 0; v[0] = 0;   // u[N+1] = 1, u[0] = 0 for good
    const lamA = new Float64Array(N + 1), muA = new Float64Array(N + 1);
    const piT = new Float64Array(n + 1);
    piT[n] = 1;
    for (let i = n - 1; i >= 0; i--) {
      // rates at the middle of the step; explicit sub-steps small enough for the fastest state
      const bb = (b[i] + b[i + 1]) / 2, dd = (d[i] + d[i + 1]) / 2, cap = (qq[i] + qq[i + 1]) / 2 * p.K;
      const maxRate = N * (bb + dd), sub = Math.max(1, Math.ceil(h * maxRate / (p.satStep || 0.3))), hs = h / sub;
      for (let m = 1; m <= N; m++) { lamA[m] = m * bb * Math.max(0, 1 - m / cap); muA[m] = m * dd; }
      for (let s = 0; s < sub; s++) {
        for (let m = 1; m <= N; m++) {
          const um = u[m];
          v[m] = um + hs * (lamA[m] * ((m < N ? u[m + 1] : um) - um) + muA[m] * (u[m - 1] - um));
        }
        const t = u; u = v; v = t;
      }
      piT[i] = u[1];
    }
    const LambdaT = new Float64Array(n + 1);
    for (let i = 1; i <= n; i++) LambdaT[i] = LambdaT[i - 1] + h * (F[i - 1] * piT[i - 1] + F[i] * piT[i]) / 2;
    return { h, n, N, F, piT, LambdaT };
  }

  // ---- The site as one chain (Q-0014) ----
  // All heritable units of a site together: births n b(t) g(n) with g(n) = 1 - n / (q K), losses n d(t), and founders
  // arriving at F(t) from the pool (they are added whatever the room, as in the model). The forward Kolmogorov equation
  // from n = 0 gives P(the site holds a unit at t) directly; lineages need not be independent. Λ = ∫ F π is its limit
  // when founders are rare and the site far from full.
  // The conditions at the middle of every step do not depend on the site: chainSteps computes them once (and the pool
  // they give), and sites share them as `pre`.
  function chainSteps(p, h) {
    const n = Math.round(p.tEnd / h), steps = new Array(n);
    let pool = 0;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) * h, c = conditions(p, t);
      const drive = p.cut === null || t < p.cut, open = p.close === null || t < p.close;
      const k = 1 / p.tauP + (drive ? p.u : 0), target = drive ? p.J / k : 0;
      pool = target + (pool - target) * Math.exp(-k * h / 2);
      steps[i] = { fr: c.fr, q: c.q, ftau: c.ftau, open, Kf: capacityFactor(p, t), F: (drive ? p.u * pool : 0) + (open ? p.I : 0) };
      pool = target + (pool - target) * Math.exp(-k * h / 2);
    }
    return { h, n, steps };
  }

  // Fext (optional): extra founders per unit time at each step, e.g. units arriving from neighbouring sites (Q-0017).
  // pre (optional): chainSteps(p, h). Returns P(the site holds a unit) and the expected number of units at the end of
  // every step. Explicit scheme with sub-steps, as before; the same additions in the same order, so the numbers are
  // the same bit for bit, but with the rates of a step computed once, two buffers swapped instead of one allocated per
  // sub-step, and the loops over the states that can hold probability only (the support grows by one state per sub-step).
  function sparkSiteChain(p, base, h, Fext, pre) {
    h = h || 0.05;
    if (!pre || pre.h !== h) pre = chainSteps(p, h);
    const n = pre.n, qRef = p.qOverride != null ? p.qOverride : fidelity(p.m, p.k);
    const rRef = Math.pow(10, base) / (qRef * p.tau);
    const N = Math.max(1, Math.floor(qRef * p.K * Math.max(1, p.Kgrow == null ? 1 : p.Kgrow))) + 12;   // room above the largest capacity, for founders
    let P = new Float64Array(N + 1), Q = new Float64Array(N + 1);
    P[0] = 1;
    const lamA = new Float64Array(N + 1), muA = new Float64Array(N + 1);
    const kept = new Float64Array(n + 1), meanN = new Float64Array(n + 1);
    let hi = 0;                                                 // highest state that holds probability
    for (let i = 0; i < n; i++) {
      const c = pre.steps[i];
      const b = rRef * c.fr * c.q, d = 1 / (p.tau * c.ftau) + (c.open ? p.mig : 0), cap = c.q * p.K * c.Kf;
      const F = c.F + (Fext ? Fext[i] : 0);
      const maxRate = N * (b + d) + F, sub = Math.max(1, Math.ceil(h * maxRate / 0.3)), hs = h / sub;
      for (let m = 0; m <= N; m++) { lamA[m] = m * b * Math.max(0, 1 - m / cap); muA[m] = m * d; }
      for (let s = 0; s < sub; s++) {
        const top = Math.min(N, hi + 1);
        let carry = 0;                                          // probability moving up from state m - 1
        for (let m = 0; m <= top; m++) {
          const pm = P[m], imm = m < N ? F : 0;
          const out = hs * (lamA[m] + muA[m] + imm) * pm, down = m < N ? hs * muA[m + 1] * P[m + 1] : 0;
          Q[m] = pm + ((carry - out) + down);
          carry = hs * (lamA[m] + imm) * pm;
        }
        const T = P; P = Q; Q = T;                              // states above top are zero in both buffers
        if (top > hi && P[top] !== 0) hi = top;
      }
      kept[i + 1] = 1 - P[0];
      let mn = 0; for (let m = 1; m <= hi; m++) mn += m * P[m];
      meanN[i + 1] = mn;
    }
    return { h, n, kept, meanN };
  }

  // The grid as coupled chains (Q-0017): each site's founders include units moving in from its neighbours, at rate
  // mig times the neighbour's expected number of units shared among the neighbour's neighbours, while sites are open.
  // A mean-field approximation, iterated: it uses the neighbours' expected numbers, not their random states, so by
  // Jensen's inequality it should overpredict the share of sites that keep a unit when exchange matters.
  function sparkGridChain(p, h, iterations, tol) {
    h = h || 0.25; iterations = iterations || 8; tol = tol || 0.002;
    const bases = siteBases(p).map((s) => s.base), nb = bases.map((_, i) => neighbours(i)), pre = chainSteps(p, h), n = pre.n;
    let chains = bases.map((b) => sparkSiteChain(p, b, h, null, pre));
    let last = chains.map((c) => c.kept[c.n]);   // iterate until no site's share moves by more than tol
    for (let it = 0; it < iterations && p.mig > 0; it++) {
      chains = bases.map((b, i) => {
        const Fext = new Float64Array(n);
        for (let s = 0; s < n; s++) {
          if (!pre.steps[s].open) continue;
          let f = 0;
          for (const j of nb[i]) f += p.mig * (chains[j].meanN[s] + chains[j].meanN[s + 1]) / 2 / nb[j].length;
          Fext[s] = f;
        }
        return sparkSiteChain(p, b, h, Fext, pre);
      });
      let change = 0;
      for (let i = 0; i < chains.length; i++) change = Math.max(change, Math.abs(chains[i].kept[chains[i].n] - last[i]));
      last = chains.map((c) => c.kept[c.n]);
      if (change < tol) break;
    }
    return { bases, chains };
  }

  // Defaults: the model's values come from the generated data file (I-0001, capacity K of I-0002); the rest are
  // display choices, stated as such in the scene.
  function defaults(F) {
    const T0 = F.model.true;
    return {
      scenario: "drying", seed: 20261207, meanLogR: 0.1, spread: 0.3, k: 5, m: 6, K: F.model.k_true,
      J: T0.J, u: 0.03, I: 0, mig: 0.01, gspark: 10, tau: T0.tau, tauP: T0.tauP,
      cut: 20 * T0.tau, close: 20 * T0.tau, tEnd: 30 * T0.tau, dt: 0.1, snap: 1,
      // a material and an environment, when chosen: q of a whole copy, the lifetime at the reference conditions in days,
      // which law moves the lifetime, the reference conditions, the environment, and the law's parameters
      qOverride: null, tauRefDays: 10, tauLaw: "none", ref: { T_C: 25, pH: 7, Mg10: false }, env: null, law: F.rnaLaw || null,
    };
  }

  const api = { simulate, siteBases, neighbours, nodeConds, chainSteps, capacityFactor, sparkTheory, sparkTheorySat, sparkSiteChain, sparkGridChain, rnaRate, conditions, effectiveShift, defaults, fidelity, SCENARIOS, REC, G, NS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SPARK = api;
})(this);
