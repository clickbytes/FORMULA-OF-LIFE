"""Write maquette/data.js from the results of the analyses, so that the maquette types no number.

    python analysis/maquette_data.py
"""
import csv
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
RES = ROOT / "analysis" / "results"
OUT = ROOT / "maquette" / "data.js"

import importlib.util  # noqa: E402
spec = importlib.util.spec_from_file_location("ident", ROOT / "analysis" / "identifiability.py")
ident = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ident)
spec_fs = importlib.util.spec_from_file_location("fit_study", ROOT / "analysis" / "q0002" / "fit_study.py")
fit_study = importlib.util.module_from_spec(spec_fs)
spec_fs.loader.exec_module(fit_study)


def table(name):
    with open(RES / name, encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


def num(x):
    return None if x in ("", None) else float(x)


def materials():
    return json.loads((ROOT / "data" / "materials" / "materials.json").read_text(encoding="utf-8"))


def presets():
    return json.loads((ROOT / "data" / "presets" / "presets.json").read_text(encoding="utf-8"))


def rna_law():
    return json.loads((ROOT / "data" / "lifetimes" / "rna_cleavage.json").read_text(encoding="utf-8"))


def entities():
    """Entities of the lab's records placed against the threshold, each value with where it comes from."""
    spark = json.loads((ROOT / "analysis" / "spark" / "results.json").read_text(encoding="utf-8"))
    fr2 = json.loads((ROOT / "analysis" / "q0008" / "results.json").read_text(encoding="utf-8"))["arms"]
    rib = spark["budget_self_copying_ribozyme"]
    qt45 = next(m for m in materials()["materials"] if m["id"] == "QT45-plus")
    mu_viroid = 1 / 400                                     # fate-of-carbon C-0064 (inventory): 1 per 400 per site
    q_vir = [(1 - mu_viroid) ** L for L in (246, 401)]       # viroid lengths, recalled
    return [
        {"name": "Lost City methane and C2-C4", "rung": "one-carbon", "log10_R": None, "kind": "no self-production",
         "note": "made without life; nothing makes more of itself (beta = 0)", "source": "fate-of-carbon C-0044, C-0045"},
        {"name": "iron catalyst (Chung)", "rung": "keeping", "log10_R": None, "kind": "held by supply",
         "note": "activity falls to 13.73 percent without iron supply", "source": "recurrent-abiogenesis FM-007"},
        {"name": "FR2 vesicle wells", "rung": "bodies", "log10_R": None, "kind": "split",
         "note": "donor-tracking share %.2f and %.2f of transfers" % (fr2["D"]["M"]["q"], fr2["S"]["M"]["q"]), "source": "C-0018"},
        {"name": "self-copying ribozyme QT45", "rung": "copied", "log10_R": qt45["logR"]["value"], "kind": "below",
         "note": "45 nt; %.1f percent of its own copies perfect, half-life %d days at -7 C (r, q and tau from one paper; R inferred). "
                 "An earlier budget gave %.1f using the complementary-strand fidelity (T-0003)"
                 % (100 * qt45["q"]["per_copy"], qt45["tau"]["half_life_days"], rib["log10_R"]),
         "source": "Gianni et al. 2026, Science 391:1022; C-0028"},
        {"name": "cross-catalytic RNA pair", "rung": "copied", "log10_R": None, "kind": "above, in the laboratory",
         "note": "doubling about every hour from ready-made halves made with life", "source": "fate-of-carbon C-0061"},
        {"name": "viroids", "rung": "variation", "log10_R": None, "kind": "at the error threshold",
         "note": "1 error per 400 sites; exact copies %.2f to %.2f for 246 to 401 nt (lengths recalled)" % (q_vir[0], q_vir[1]),
         "source": "fate-of-carbon C-0064"},
        {"name": "Desulforudis audaxviator", "rung": "lineage", "log10_R": 0.0, "kind": "held at one",
         "note": "a closed population at steady state reproduces itself exactly once per lifetime", "source": "C-0016"},
    ]


def genealogy():
    """FR2 transfers with the posterior probability that each one tracks its donor (model M of I-0005)."""
    import csv
    import math
    fr2 = json.loads((ROOT / "analysis" / "q0008" / "results.json").read_text(encoding="utf-8"))["arms"]
    rows = list(csv.DictReader(open(ROOT / "data" / "fr2" / "fr2.csv", encoding="utf-8")))
    by = {(r["arm"], int(r["generation"]), r["well"]): r for r in rows}
    out = {}
    for arm in ("D", "S"):
        M = fr2[arm]["M"]
        nodes = []
        for r in rows:
            if r["arm"] != arm:
                continue
            g, y = int(r["generation"]), float(r["endpoint"])
            post = None
            if g > 0:
                x = float(by[(arm, g - 1, r["parent"])]["endpoint"])
                k = M["q"] * math.exp(-0.5 * ((y - M["a"] - M["b"] * x) / M["s"]) ** 2) / M["s"]
                l = (1 - M["q"]) * math.exp(-0.5 * ((y - M["c"]) / M["s_lost"]) ** 2) / M["s_lost"]
                post = round(k / (k + l), 3)
            nodes.append([g, r["well"], r["parent"] or "", round(y, 3), post])
        out[arm] = nodes
    return out


def main():
    params = json.loads((RES / "balance_params.json").read_text(encoding="utf-8"))
    model = json.loads((RES / "balance_model.json").read_text(encoding="utf-8"))
    best = table("identifiability.csv")
    free = table("identifiability_null.csv")
    classes = json.loads((ROOT / "data" / "beta_classification.json").read_text(encoding="utf-8"))["items"]
    data = {
        "model": {"true": ident.TRUE, "k_true": fit_study.K, "R_values": ident.R_VALUES, "t_pre": ident.T_PRE, "t_win": ident.T_WIN,
                  "dt": ident.DT, "rel_noise": ident.REL_NOISE, "n_desc": ident.N_DESC,
                  "designs": {k: list(v) for k, v in ident.DESIGNS.items()}},
        "best": [{"R": float(r["R"]), "design": r["design"], "rank": int(r["rank_of_7"]),
                  "r": num(r["rel_se_r"]), "q": num(r["rel_se_q"]), "tau": num(r["rel_se_tau"]),
                  "logR": num(r["se_log_R"])} for r in best],
        "free": [{"R": float(r["R"]), "design": r["design"], "r": num(r["free_JI_se_r"]), "q": num(r["free_JI_se_q"]),
                  "tau": num(r["free_JI_se_tau"]), "logR": num(r["free_JI_se_log_R"]), "null_dimension": int(r["null_dimension"]), "null_loadings": r["null_loadings"]}
                 for r in free],
        "inventory": {"total": params["parameters_total"], "provenance": params["provenance_total"],
                      "by_term": params["by_term"], "by_term_provenance": params["by_term_provenance"],
                      "by_repo": params["by_repo"], "measured_numbers": params["measured_numbers_total"],
                      "identifiability_statements": params["identifiability_statements"]},
        "levels": {"axes": model["axes"], "K": model["K"], "A": model["A"], "M": model["M"],
                   "level1": model["level1"], "level2": model["level2"], "level3": model["level3"],
                   "copy_gap": model["copy_gap_orders"]},
        "beta_measured": classes,
        "entities": entities(),
        "materials": materials()["materials"],
        "presets": presets()["presets"],
        "rnaLaw": rna_law(),
        "rungs": model["axes"]["rungs"],
        "genealogy": genealogy(),
    }
    OUT.parent.mkdir(exist_ok=True)
    text = ("// Generated by analysis/maquette_data.py from analysis/results and data/. Do not edit by hand.\n"
            "window.FOL = " + json.dumps(data, indent=1, sort_keys=True, ensure_ascii=False) + ";\n")
    OUT.write_text(text, encoding="utf-8")
    print(OUT)


if __name__ == "__main__":
    main()
