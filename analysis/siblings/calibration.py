"""The balance equation read from the other side: a system where self-maintenance already holds.

Distant siblings (near-identical organisms in sites isolated for a long time) put three of the equation's
quantities into one observation: the production rate r (through the doubling time), the fidelity q (through
the mutation rate per generation) and closure (through the isolation age). For Candidatus Desulforudis
audaxviator the lab's literature note holds a number for each. This script sets them against each other.

    python analysis/siblings/calibration.py     writes analysis/siblings/results.json
Inputs: data/siblings_inputs.json (every value with its source and reading mark). No random numbers.
"""
import json
import math
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
D = json.loads((ROOT / "data" / "siblings_inputs.json").read_text(encoding="utf-8"))
c = {k: v["value"] for k, v in D["desulforudis"].items()}
MU_GENOME = D["recalled"]["mutations_per_genome_per_generation"]["value"]



def _round(x, digits=10):
    """Round floats to `digits` significant digits, so that saved results do not depend on the platform's last bit."""
    if isinstance(x, float):
        return float("%.*g" % (digits, x))
    if isinstance(x, dict):
        return {k: _round(v, digits) for k, v in x.items()}
    if isinstance(x, list):
        return [_round(v, digits) for v in x]
    return x

def main():
    out = {}
    # 1. Reproduce the published ages from the published counts and the borrowed rate: T = SNPs / (length * rate).
    out["age_core_recomputed_yr"] = c["snp_core"] / (c["core_length_bp"] * c["borrowed_rate"])
    out["age_variable_recomputed_yr"] = c["snp_variable"] / (c["variable_length_bp"] * c["borrowed_rate"])
    out["density_ratio_variable_to_core"] = (c["snp_variable"] / c["variable_length_bp"]) / (c["snp_core"] / c["core_length_bp"])

    # 2. The equation's link: substitutions per site per year = (mutations per site per generation) / doubling time.
    mu_site = MU_GENOME / c["core_length_bp"]                 # recalled value spread over the core length
    out["mu_site_per_generation_recalled"] = mu_site
    gen_core = c["snp_core"] / (c["core_length_bp"] * mu_site)
    gen_var = c["snp_variable"] / (c["variable_length_bp"] * mu_site)
    out["generations_since_separation"] = {"core": gen_core, "variable": gen_var}
    td_lo, td_hi = c["doubling_in_situ_yr"]
    T = c["water_age_yr"]
    # 3. Under closure for the water age at the measured doubling time: generations elapsed and core SNPs expected.
    g_closed = [T / td_hi, T / td_lo]
    out["generations_if_closed_for_water_age"] = g_closed
    out["core_snps_expected_if_closed"] = [g * c["core_length_bp"] * mu_site for g in g_closed]
    out["core_snps_observed"] = c["snp_core"]
    out["core_deficit_factor"] = [x / c["snp_core"] for x in out["core_snps_expected_if_closed"]]
    # 4. The three ways out, each as the value it requires.
    out["way_out_influx_last_contact_yr"] = [gen_core * td_lo, gen_core * td_hi]          # separation is recent
    out["way_out_doubling_time_yr"] = T / gen_core                                         # growth is far slower
    out["way_out_fidelity_gain"] = out["core_deficit_factor"]                              # copying is far more exact
    out["variable_region_implied_doubling_yr"] = T / gen_var
    # 5. Steady state in a closed setting: production times lifetime equals one (saturation holds R at one).
    r = [math.log(2) / td_hi, math.log(2) / td_lo]
    out["r_per_yr_lower_bounds"] = r
    out["r_times_tau"] = {k: [r[0] * v[0], r[1] * v[1]] for k, v in c["protein_turnover_yr"].items()}
    # 6. Fidelity per generation implied by the recalled genome rate: the share of copies with no change at all.
    out["q_exact_copy_recalled"] = math.exp(-MU_GENOME)
    (ROOT / "analysis" / "siblings" / "results.json").write_text(json.dumps(_round(out), indent=1, sort_keys=True), encoding="utf-8")
    for k, v in out.items():
        print("%-42s %s" % (k, v))


if __name__ == "__main__":
    main()
