#!/usr/bin/env python3
"""C55: ponte entre I_excesso(C51) e T8/T9.

Conecta a decomposicao operacional de C51 com a linguagem de bits removidos:

    T8: bits removidos por assinatura = reducao de entropia/incerteza.
    T9: eficiencia = bits removidos por hiperplano usado.

Aqui a quantidade e operacional, baseada em log-loss fora da amostra:

    B_raw(k)     = L_spoke(k) - L_real(k)
    B_ctrl(k)    = L_spoke(k) - E[L_ctrl(k)]
    B_excesso(k) = B_raw(k) - B_ctrl(k)

`B_excesso` e a versao controlada de "bits removidos pela assinatura" em C51.
"""

from __future__ import annotations

import json
from pathlib import Path


BASE = Path("nova_pesquisa/pesquisas/coordenadas_primoriais")
C50_JSON = BASE / "resultados/c50_controle_negativo_mask8_300m_2026-05-14.json"
C51_JSON = BASE / "resultados/c51_decomposicao_mask8_horizonte_2026-05-14.json"
C52_JSON = BASE / "resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.json"


def load(path: Path) -> dict[str, object]:
    return json.loads(path.read_text(encoding="utf-8"))


def bits_table(c50: dict[str, object], c51: dict[str, object]) -> list[dict[str, object]]:
    real = c50["real"]["mask8_by_size"]
    spoke = c50["real"]["spoke_by_size"]
    paired = c51["signature_decomposition"]["shuffle_by_spoke"]
    q_count = c50["q_count"]
    rows = []
    for size in ["5", "10"]:
        raw = real[size]["gain_vs_spoke_bits"]["mean"]
        control = paired[size]["control_gain_mean_bits"]
        excess = paired[size]["excess_information_bits"]
        rows.append(
            {
                "horizon": int(size),
                "L_spoke_bits": spoke[size]["log_loss_bits"]["mean"],
                "L_mask8_real_bits": real[size]["log_loss_bits"]["mean"],
                "B_raw_signature_bits": raw,
                "B_control_baseline_bits": control,
                "B_excess_signature_bits": excess,
                "B_raw_per_q_bits": raw / q_count,
                "B_excess_per_q_bits": excess / q_count,
                "control_gain_is_negative": control < 0,
            }
        )
    return rows


def mass_table(c51: dict[str, object], q_count: int) -> dict[str, object]:
    paired = c51["horizon_decomposition"]["shuffle_by_spoke"]
    return {
        "H_real_bits": paired["real_delta_loss_size5_minus_size10_bits"],
        "H_mass_bits": paired["control_delta_loss_mean_bits"],
        "H_residual_bits": paired["residual_structural_delta_loss_bits"],
        "H_mass_share": paired["mass_component_share_of_real_delta_loss"],
        "H_residual_share": paired["residual_share_of_real_delta_loss"],
        "H_mass_per_q_bits": paired["control_delta_loss_mean_bits"] / q_count,
        "H_residual_per_q_bits": paired["residual_structural_delta_loss_bits"] / q_count,
    }


def bridge_statements(bits_rows: list[dict[str, object]], mass: dict[str, object]) -> dict[str, object]:
    min_excess = min(row["B_excess_signature_bits"] for row in bits_rows)
    max_mass_share = mass["H_mass_share"]
    return {
        "t8_operational_bridge": (
            "B_excess(k) is the control-adjusted operational analogue of H(Y|spoke)-H(Y|spoke,mask8)"
        ),
        "t9_operational_bridge": (
            "B_excess(k)/q_count is the control-adjusted operational analogue of bits removed per active q"
        ),
        "signature_information_supported": min_excess > 0,
        "horizon_is_mostly_mass": max_mass_share >= 0.90,
        "recommended_quantity_for_future": "B_excess_per_q_bits",
        "recommended_control": "shuffle_by_spoke",
    }


def main() -> None:
    c50 = load(C50_JSON)
    c51 = load(C51_JSON)
    c52 = load(C52_JSON)
    rows = bits_table(c50, c51)
    mass = mass_table(c51, c50["q_count"])
    statements = bridge_statements(rows, mass)
    checks = {
        "c50_ok": c50["status"] == "C50_CONTROLE_NEGATIVO_MASK8_300M_OK",
        "c51_ok": c51["status"] == "C51_DECOMPOSICAO_MASK8_HORIZONTE_OK",
        "c52_ok": c52["status"] == "C52_SINTESE_ROTA_ASSINATURA_INFORMACIONAL_OK",
        "same_alpha_c50_c51": c50["alpha"] == c51["parameters"]["alpha"],
    }
    checks.update(
        {
            "positive_excess_signature_bits_all_horizons": all(
                row["B_excess_signature_bits"] > 0
                for row in rows
            ),
            "positive_excess_per_q_all_horizons": all(
                row["B_excess_per_q_bits"] > 0
                for row in rows
            ),
            "mass_component_over_90pct": mass["H_mass_share"] >= 0.90,
            "control_baseline_not_positive_all_horizons": all(
                row["control_gain_is_negative"]
                for row in rows
            ),
        }
    )
    print(
        json.dumps(
            {
                "status": "C55_PONTE_IEXCESSO_T8_T9_OK" if all(checks.values()) else "C55_INCONCLUSIVO",
                "inputs": {
                    "c50": str(C50_JSON),
                    "c51": str(C51_JSON),
                    "c52": str(C52_JSON),
                },
                "scope": {
                    "kind": "operational_log_loss_bridge",
                    "not_exact_mutual_information": True,
                    "target": "classes locais de gaps",
                    "alpha": c50["alpha"],
                    "q_cut": c50["q_cut"],
                    "q_count": c50["q_count"],
                    "sampled_records_c50": c50["sampled_records"],
                    "seeds_c50": len(c50["seeds"]),
                },
                "definitions": {
                    "B_raw_signature_bits": "L_spoke(k) - L_mask8_real(k)",
                    "B_control_baseline_bits": "L_spoke(k) - E[L_mask8_control(k)]",
                    "B_excess_signature_bits": "B_raw_signature_bits - B_control_baseline_bits",
                    "B_excess_per_q_bits": "B_excess_signature_bits / q_count",
                    "H_mass_bits": "E[L_control(5) - L_control(10)]",
                    "H_residual_bits": "[L_real(5)-L_real(10)] - H_mass_bits",
                },
                "bits_removed_by_signature": rows,
                "bits_from_training_mass": mass,
                "bridge_statements": statements,
                "recommended_reporting": {
                    "primary_signature_metric": "B_excess_signature_bits",
                    "primary_cost_metric": "B_excess_per_q_bits",
                    "primary_horizon_metric": "H_mass_bits and H_residual_bits",
                    "do_not_report_as": "prova de lei geral dos gaps ou informacao mutua exata full-data",
                },
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
