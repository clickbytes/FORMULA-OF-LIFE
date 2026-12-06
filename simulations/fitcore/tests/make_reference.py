"""Write tests/reference.json: the observables of the saturating truth at R = 0.9 and 1.1, computed by the
Python fit study (analysis/q0002/fit_study.py). The C++ test compares its own observables with these."""
import importlib.util
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[3]
spec = importlib.util.spec_from_file_location("fs", ROOT / "analysis" / "q0002" / "fit_study.py")
fs = importlib.util.module_from_spec(spec)
spec.loader.exec_module(fs)
out = {}
for R in (0.9, 1.1):
    o = fs.observe(fs.truth(R), True)
    out["R%.1f" % R] = [o["D1"][0], o["D2"][0]] + o["D3"] + [o["D4"][0], o["D5"][0]]
(pathlib.Path(__file__).resolve().parent / "reference.json").write_text(json.dumps(out, indent=1), encoding="utf-8")
