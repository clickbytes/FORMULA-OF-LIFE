# sparkcore

The model of the 3D scene (`maquette/spark-model.js`) for independent sites, simulated exactly in continuous time, and the
site chain (`sparkSiteChain` there, `site_chain_kept` here) for each site. C++20, standard library and threads only.

```
cmake -S simulations/sparkcore -B simulations/sparkcore/build -G Ninja && cmake --build simulations/sparkcore/build
simulations/sparkcore/build/test_spark                       # exactness check against the chain (q = 1)
simulations/sparkcore/build/sparkcore --scenario drying --sites 128000 --seed 1 --K 40 --out result.json
```

Options: `--scenario` (drying, cycles, mineral, copies, fixed), `--sites`, `--seed`, `--K`, `--k`, `--m`, `--J`, `--u`,
`--I`, `--cut`, `--close`, `--tEnd`, `--meanLogR`, `--spread`, `--threads`, `--no-chain`, `--out`. No exchange between
sites. The output gives the share of sites that hold a heritable unit at the end, the median founding time of the
earliest lasting lineage, ignitions (a lineage of `gspark` generations), the mean number of founders, and, unless
`--no-chain`, the chain's prediction with its calibration in five bins.

**How it is exact.** The rates change in time, so candidate events are drawn at a constant rate that bounds every true
rate, and each is accepted with probability true rate / bound at its time (thinning; Lewis and Shedler 1979). There is
no time step. The scene's model steps time by `dt` and is an approximation of this one.

**Random streams.** Each site's generator starts from a hash of its seed. A linear start, `seed * G + c` with `G` the
SplitMix64 increment (as in `simulations/fitcore`), gives consecutive seeds the same stream shifted by one draw: the
sites become dependent, and the sampling error is larger than the binomial one. Found on 2026-12-07 when this engine,
seeded linearly, missed closed-form results by up to 12 binomial standard errors; with hashed seeds it agrees with the
closed form, the founder count and the site chain within one.

**What `test_spark` checks, and what it does not.** It compares the share of sites that keep a unit with the site chain
within four standard errors (plus 0.002), for the `fixed` scenario with `k = 0` (so q = 1), `K = 30`, three site values
and 40,000 sites. It also compares the C++ chain with the JavaScript one on nine cases, including the JavaScript default
`mig = 0.01`, to 1e-9; before `Params::mig` existed the two differed by up to 0.21 there (`tests/reference_chain.inc`,
made by `tests/make_reference.js`, kept current by `tests/test_sparkcore_reference.py`). The agreement with the closed form and with the founder count was checked by hand on 2026-12-07 and is not in the
test; nor are the other scenarios, influx, or any comparison with the JavaScript chain.
