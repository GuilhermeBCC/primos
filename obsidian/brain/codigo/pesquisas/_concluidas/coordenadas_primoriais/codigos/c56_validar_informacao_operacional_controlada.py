#!/usr/bin/env python3
"""C56: valida a definicao de informacao operacional controlada.

Este script verifica a algebra da ponte C55:

    B_raw      = L_base - L_real
    B_ctrl     = L_base - E[L_ctrl]
    B_excesso  = B_raw - B_ctrl = E[L_ctrl] - L_real
    E_control  = B_excesso / C

onde C e o custo da assinatura, aqui `q_count`.
"""

from __future__ import annotations

import json
from pathlib import Path


BASE = Path("nova_pesquisa/pesquisas/coordenadas_primoriais")
C55_JSON = BASE / "resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.json"
EPS = 1e-12


def close(a: float, b: float) -> bool:
    return abs(a - b) <= EPS


def main() -> None:
    data = json.loads(C55_JSON.read_text(encoding="utf-8"))
    q_count = data["scope"]["q_count"]
    rows = []
    for row in data["bits_removed_by_signature"]:
        b_raw = row["B_raw_signature_bits"]
        b_ctrl = row["B_control_baseline_bits"]
        b_excess = row["B_excess_signature_bits"]
        b_excess_per_q = row["B_excess_per_q_bits"]
        rows.append(
            {
                "horizon": row["horizon"],
                "identity_excess_ok": close(b_excess, b_raw - b_ctrl),
                "identity_per_q_ok": close(b_excess_per_q, b_excess / q_count),
                "positive_excess": b_excess > 0,
                "positive_efficiency": b_excess_per_q > 0,
                "B_raw": b_raw,
                "B_ctrl": b_ctrl,
                "B_excess": b_excess,
                "B_excess_per_q": b_excess_per_q,
            }
        )

    mass = data["bits_from_training_mass"]
    mass_checks = {
        "mass_decomposition_ok": close(
            mass["H_real_bits"],
            mass["H_mass_bits"] + mass["H_residual_bits"],
        ),
        "mass_share_ok": close(
            1.0,
            mass["H_mass_share"] + mass["H_residual_share"],
        ),
        "mass_per_q_ok": close(
            mass["H_mass_per_q_bits"],
            mass["H_mass_bits"] / q_count,
        ),
        "residual_per_q_ok": close(
            mass["H_residual_per_q_bits"],
            mass["H_residual_bits"] / q_count,
        ),
    }
    checks = {
        "c55_status_ok": data["status"] == "C55_PONTE_IEXCESSO_T8_T9_OK",
        "all_excess_identities_ok": all(row["identity_excess_ok"] for row in rows),
        "all_per_q_identities_ok": all(row["identity_per_q_ok"] for row in rows),
        "all_positive_excess": all(row["positive_excess"] for row in rows),
        "all_positive_efficiency": all(row["positive_efficiency"] for row in rows),
        "mass_checks_ok": all(mass_checks.values()),
    }
    print(
        json.dumps(
            {
                "status": "C56_INFO_OPERACIONAL_CONTROLADA_OK" if all(checks.values()) else "C56_INCONCLUSIVO",
                "input": str(C55_JSON),
                "definitions_validated": {
                    "B_excesso": "B_raw - B_ctrl",
                    "B_excesso_por_custo": "B_excesso / q_count",
                    "H_real": "H_massa + H_residuo",
                },
                "scope": {
                    "q_count": q_count,
                    "kind": data["scope"]["kind"],
                    "not_exact_mutual_information": data["scope"]["not_exact_mutual_information"],
                    "alpha": data["scope"]["alpha"],
                },
                "rows": rows,
                "mass_checks": mass_checks,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
