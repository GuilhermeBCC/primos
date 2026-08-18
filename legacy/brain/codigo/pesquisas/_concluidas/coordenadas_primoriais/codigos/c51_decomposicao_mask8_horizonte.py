#!/usr/bin/env python3
"""C51: decomposicao de dois efeitos em C50/C44-C46.

Efeito A: ganho informacional real de mask8 contra controles negativos.
Efeito B: vantagem operacional do horizonte 10 atribuivel a massa estatistica
          de treino, estimada por controles embaralhados.
"""

from __future__ import annotations

import json
from pathlib import Path


BASE = Path("nova_pesquisa/pesquisas/coordenadas_primoriais")
C50_JSON = BASE / "resultados/c50_controle_negativo_mask8_300m_2026-05-14.json"
C44_JSON = BASE / "resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.json"


def z_score(value: float, mean: float, std: float) -> float | None:
    if std == 0:
        return None
    return (value - mean) / std


def find_control(c50: dict[str, object], name: str) -> dict[str, object]:
    for control in c50["controls"]:
        if control["name"] == name:
            return control
    raise KeyError(name)


def signature_decomposition(c50: dict[str, object]) -> dict[str, object]:
    real = c50["real"]["mask8_by_size"]
    controls = {}
    for control in c50["controls"]:
        control_rows = {}
        for size in ["5", "10"]:
            real_gain = real[size]["gain_vs_spoke_bits"]["mean"]
            real_loss = real[size]["log_loss_bits"]["mean"]
            summary = control["summary"]["by_size"][size]
            ctrl_gain = summary["gain_vs_spoke_bits"]["mean"]
            ctrl_gain_std = summary["gain_vs_spoke_bits"]["std"]
            ctrl_loss = summary["loss_bits"]["mean"]
            control_rows[size] = {
                "real_mask8_loss_bits": real_loss,
                "real_gain_vs_spoke_bits": real_gain,
                "control_loss_mean_bits": ctrl_loss,
                "control_loss_std_bits": summary["loss_bits"]["std"],
                "control_gain_mean_bits": ctrl_gain,
                "control_gain_std_bits": ctrl_gain_std,
                "excess_information_bits": real_gain - ctrl_gain,
                "equivalent_control_loss_minus_real_loss_bits": ctrl_loss - real_loss,
                "excess_gain_z_score": z_score(real_gain, ctrl_gain, ctrl_gain_std),
                "real_gain_above_control_max": summary["real_gain_above_control_max"],
            }
        controls[control["name"]] = control_rows
    return controls


def horizon_decomposition(c50: dict[str, object]) -> dict[str, object]:
    real_delta_loss = c50["real"]["delta_loss_size5_minus_size10_bits"]
    real_delta_gain = c50["real"]["delta_gain_size5_minus_size10_bits"]
    controls = {}
    for control in c50["controls"]:
        loss_summary = control["summary"]["delta_loss_size5_minus_size10_bits"]
        gain_summary = control["summary"]["delta_gain_size5_minus_size10_bits"]
        ctrl_delta_loss = loss_summary["mean"]
        ctrl_delta_gain = gain_summary["mean"]
        residual_loss = real_delta_loss - ctrl_delta_loss
        residual_gain = real_delta_gain - ctrl_delta_gain
        controls[control["name"]] = {
            "real_delta_loss_size5_minus_size10_bits": real_delta_loss,
            "control_delta_loss_mean_bits": ctrl_delta_loss,
            "control_delta_loss_std_bits": loss_summary["std"],
            "control_delta_loss_range_bits": [loss_summary["min"], loss_summary["max"]],
            "residual_structural_delta_loss_bits": residual_loss,
            "mass_component_share_of_real_delta_loss": (
                ctrl_delta_loss / real_delta_loss if real_delta_loss else None
            ),
            "residual_share_of_real_delta_loss": (
                residual_loss / real_delta_loss if real_delta_loss else None
            ),
            "real_delta_loss_z_vs_control": z_score(real_delta_loss, ctrl_delta_loss, loss_summary["std"]),
            "real_delta_gain_size5_minus_size10_bits": real_delta_gain,
            "control_delta_gain_mean_bits": ctrl_delta_gain,
            "control_delta_gain_std_bits": gain_summary["std"],
            "residual_structural_delta_gain_bits": residual_gain,
        }
    return controls


def full_data_context(c44: dict[str, object]) -> dict[str, object]:
    baseline_rows = c44["baseline_summary"]["rows"]
    c46_rows = c44["c46_summary"]["rows"]
    critical_alpha = c44["critical_alpha"]
    return {
        "critical_alpha": critical_alpha,
        "baseline_rows": [
            {
                "alpha": row["alpha"],
                "design_name": row["design_name"],
                "delta_loss_size5_minus_size10_bits": row["size5_minus_size10_mask8_loss"],
                "size5_better_loss_windows": row["size5_better_mask8_loss_windows"],
                "size5_efficiency": row["size5_efficiency"],
                "size10_efficiency": row["size10_efficiency"],
            }
            for row in baseline_rows
        ],
        "shifted_rows_at_critical_alpha": [
            {
                "design_name": row["design_name"],
                "delta_loss_size5_minus_size10_bits": row["size5_minus_size10_mask8_loss"],
                "size5_better_loss_windows": row["size5_better_mask8_loss_windows"],
                "size5_efficiency": row["size5_efficiency"],
                "size10_efficiency": row["size10_efficiency"],
            }
            for row in c46_rows
        ],
    }


def main() -> None:
    c50 = json.loads(C50_JSON.read_text(encoding="utf-8"))
    c44 = json.loads(C44_JSON.read_text(encoding="utf-8"))
    sig = signature_decomposition(c50)
    horiz = horizon_decomposition(c50)
    paired = horiz["shuffle_by_spoke"]
    checks = {
        "c50_status_ok": c50["status"] == "C50_CONTROLE_NEGATIVO_MASK8_300M_OK",
        "c44_status_ok": c44["status"] == "C44_C46_LOTE1_OK",
        "same_alpha": c50["alpha"] == c44["critical_alpha"],
        "paired_control_real_gain_above_max_size5": sig["shuffle_by_spoke"]["5"]["real_gain_above_control_max"],
        "paired_control_real_gain_above_max_size10": sig["shuffle_by_spoke"]["10"]["real_gain_above_control_max"],
        "paired_mass_component_explains_over_90pct_sample_delta": (
            abs(paired["mass_component_share_of_real_delta_loss"]) >= 0.90
        ),
    }
    status = "C51_DECOMPOSICAO_MASK8_HORIZONTE_OK" if all(checks.values()) else "C51_INCONCLUSIVO"
    print(
        json.dumps(
            {
                "status": status,
                "inputs": {
                    "c50_json": str(C50_JSON),
                    "c44_c46_json": str(C44_JSON),
                },
                "definitions": {
                    "signature_excess_information_bits": (
                        "real_gain_vs_spoke - control_gain_vs_spoke_mean"
                    ),
                    "horizon_real_delta_loss": "loss_real_size5 - loss_real_size10",
                    "horizon_mass_component": (
                        "mean(loss_control_size5 - loss_control_size10); primary = shuffle_by_spoke"
                    ),
                    "horizon_structural_residual": (
                        "horizon_real_delta_loss - horizon_mass_component"
                    ),
                },
                "parameters": {
                    "limit": c50["limit"],
                    "alpha": c50["alpha"],
                    "q_cut": c50["q_cut"],
                    "q_count": c50["q_count"],
                    "lambda": c50["lambda"],
                    "sampled_records_c50": c50["sampled_records"],
                    "seeds": len(c50["seeds"]),
                    "test_windows": c50["test_windows"],
                    "train_window_sizes": c50["train_window_sizes"],
                },
                "signature_decomposition": sig,
                "horizon_decomposition": horiz,
                "full_data_frontier_context": full_data_context(c44),
                "interpretation": {
                    "primary_negative_control": "shuffle_by_spoke",
                    "mask8_information_conclusion": (
                        "real mask8 gain is far above shuffled controls in both horizons"
                    ),
                    "horizon_conclusion": (
                        "in the sampled C50 control, most size10 advantage is reproduced by the "
                        "paired shuffle, so it is mainly a training-mass effect; full-data C44-C46 "
                        "still shows temporal sensitivity near the frontier"
                    ),
                },
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
