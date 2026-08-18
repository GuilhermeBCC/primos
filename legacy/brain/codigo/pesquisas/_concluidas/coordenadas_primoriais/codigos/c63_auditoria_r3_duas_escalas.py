#!/usr/bin/env python3
"""C63: auditoria R3 parcial para dois alphas e duas escalas.

Pergunta:
    C50 + C53 + C60 + C62, apoiados por C56/C57, sustentam a
    afirmacao restrita:

    "mask8 tem informacao operacional controlada positiva em dois alphas
    e duas escalas"

Escopo:
    - escalas N=200M e N=300M;
    - alphas 0.675 e 0.70;
    - desenho amostrado;
    - 20 seeds;
    - controle primario shuffle_by_spoke;
    - classes locais de gaps;
    - horizontes 5 e 10.
"""

from __future__ import annotations

import json
from pathlib import Path


BASE = Path("nova_pesquisa/pesquisas/coordenadas_primoriais/resultados")
FILES = {
    (300_000_000, 0.675): BASE / "c50_controle_negativo_mask8_300m_2026-05-14.json",
    (300_000_000, 0.70): BASE / "c53_aplicar_c57_alpha070_300m_2026-05-14.json",
    (200_000_000, 0.675): BASE / "c62_c57_segunda_escala_alpha0675_200m_2026-05-14.json",
    (200_000_000, 0.70): BASE / "c60_c57_segunda_escala_200m_2026-05-14.json",
}
C56 = BASE / "c56_validacao_informacao_operacional_controlada_2026-05-14.json"
C57 = BASE / "c57_protocolo_assinaturas_controladas_2026-05-14.json"


def load(path: Path) -> dict[str, object]:
    return json.loads(path.read_text(encoding="utf-8"))


def rows_from_c50_like(data: dict[str, object]) -> tuple[list[dict[str, object]], dict[str, object]]:
    control = next(item for item in data["controls"] if item["name"] == "shuffle_by_spoke")
    rows = []
    for size in ["5", "10"]:
        real = data["real"]["mask8_by_size"][size]
        spoke = data["real"]["spoke_by_size"][size]
        ctrl = control["summary"]["by_size"][size]
        l_base = spoke["log_loss_bits"]["mean"]
        l_sig = real["log_loss_bits"]["mean"]
        l_ctrl = ctrl["loss_bits"]["mean"]
        b_raw = l_base - l_sig
        b_ctrl = l_base - l_ctrl
        b_excesso = b_raw - b_ctrl
        rows.append(
            {
                "scale": data["limit"],
                "alpha": data["alpha"],
                "horizon": int(size),
                "q_count": data["q_count"],
                "B_raw": b_raw,
                "B_ctrl": b_ctrl,
                "B_excesso": b_excesso,
                "B_excesso_per_q": b_excesso / data["q_count"],
                "real_beats_control_max": ctrl["real_gain_above_control_max"],
            }
        )
    h_real = data["real"]["delta_loss_size5_minus_size10_bits"]
    h_massa = control["summary"]["delta_loss_size5_minus_size10_bits"]["mean"]
    return rows, {
        "scale": data["limit"],
        "alpha": data["alpha"],
        "H_real": h_real,
        "H_massa": h_massa,
        "H_residuo": h_real - h_massa,
        "H_massa_share": h_massa / h_real if h_real else None,
    }


def rows_from_protocol(data: dict[str, object]) -> tuple[list[dict[str, object]], dict[str, object]]:
    rows = []
    for row in data["protocol_metrics"]["signature_rows"]:
        rows.append(
            {
                "scale": data["limit"],
                "alpha": data["alpha"],
                "horizon": row["horizon"],
                "q_count": data["q_count"],
                "B_raw": row["B_raw_bits"],
                "B_ctrl": row["B_ctrl_bits"],
                "B_excesso": row["B_excesso_bits"],
                "B_excesso_per_q": row["B_excesso_per_q_bits"],
                "real_beats_control_max": row["real_beats_control_max"],
            }
        )
    h = data["protocol_metrics"]["horizon_decomposition"]
    return rows, {
        "scale": data["limit"],
        "alpha": data["alpha"],
        "H_real": h["H_real_bits"],
        "H_massa": h["H_massa_bits"],
        "H_residuo": h["H_residuo_bits"],
        "H_massa_share": h["H_massa_share"],
    }


def extract_rows(data: dict[str, object]) -> tuple[list[dict[str, object]], dict[str, object]]:
    if "protocol_metrics" in data:
        return rows_from_protocol(data)
    return rows_from_c50_like(data)


def gt_check_key(limit: int) -> str:
    return "pi_300m_reference_ok" if limit == 300_000_000 else "pi_200m_reference_ok"


def main() -> None:
    loaded = {key: load(path) for key, path in FILES.items()}
    c56 = load(C56)
    c57 = load(C57)
    rows = []
    horizons = []
    for key in sorted(loaded):
        extracted_rows, horizon = extract_rows(loaded[key])
        rows.extend(extracted_rows)
        horizons.append(horizon)

    scales = sorted({row["scale"] for row in rows})
    alphas = sorted({row["alpha"] for row in rows})
    cells = sorted({(row["scale"], row["alpha"]) for row in rows})
    horizons_by_cell = {
        cell: sorted(row["horizon"] for row in rows if (row["scale"], row["alpha"]) == cell)
        for cell in cells
    }

    promotion_checks = {
        "two_distinct_scales": scales == [200_000_000, 300_000_000],
        "two_distinct_alphas": alphas == [0.675, 0.7],
        "four_scale_alpha_cells": len(cells) == 4,
        "horizons_5_and_10_in_all_cells": all(values == [5, 10] for values in horizons_by_cell.values()),
        "ground_truth_ok_all": all(
            data["checks"][gt_check_key(data["limit"])]
            for data in loaded.values()
        ),
        "seed_count_20_all": all(data["checks"]["seed_count_ok"] for data in loaded.values()),
        "paired_control_beaten_all": all(row["real_beats_control_max"] for row in rows),
        "B_excesso_positive_all": all(row["B_excesso"] > 0 for row in rows),
        "B_excesso_per_q_positive_all": all(row["B_excesso_per_q"] > 0 for row in rows),
        "mass_decomposition_present_all": all(
            horizon["H_massa"] is not None and horizon["H_residuo"] is not None
            for horizon in horizons
        ),
        "horizon_mostly_mass_all": all(horizon["H_massa_share"] >= 0.90 for horizon in horizons),
        "c56_metric_validated": c56["status"] == "C56_INFO_OPERACIONAL_CONTROLADA_OK",
        "c57_protocol_validated": c57["status"] == "C57_PROTOCOLO_ASSINATURAS_CONTROLADAS_OK",
    }
    promote_restricted = all(promotion_checks.values())
    red_team_blockers = {
        "full_data_missing": True,
        "sampled_supervised_evaluation": True,
        "asymptotic_claim_missing": True,
        "external_originality_check_missing": True,
        "general_gap_law_not_supported": True,
    }
    print(
        json.dumps(
            {
                "status": (
                    "C63_PROMOVER_R3_PARCIAL_DUAS_ESCALAS"
                    if promote_restricted
                    else "C63_MANTER_R3_PARCIAL_ANTERIOR"
                ),
                "claim_audited": (
                    "mask8 tem informacao operacional controlada positiva em dois alphas e duas escalas"
                ),
                "approved_claim_if_promoted": (
                    "Em N=200M e N=300M, para classes locais de gaps e no desenho amostrado com "
                    "20 seeds, mask8 apresenta B_excesso>0 e B_excesso/q>0 em alpha=0.675 e "
                    "alpha=0.70, vencendo controles negativos globais e pareados por spoke nos "
                    "horizontes 5 e 10."
                ),
                "recommended_label": (
                    "R3 parcial restrito fortalecido: dois alphas e duas escalas"
                    if promote_restricted
                    else "R3 parcial restrito anterior"
                ),
                "not_approved_claims": [
                    "lei geral dos gaps",
                    "resultado full-data",
                    "resultado assintotico",
                    "causalidade estrutural forte",
                    "vantagem estrutural do horizonte 10",
                    "previsao deterministica de primos",
                    "originalidade matematica sem verificacao externa",
                ],
                "scales": scales,
                "alphas": alphas,
                "cells": [[scale, alpha] for scale, alpha in cells],
                "rows": rows,
                "horizon_decomposition": horizons,
                "promotion_checks": promotion_checks,
                "red_team_blockers_for_stronger_claims": red_team_blockers,
                "next_requirements_for_stronger_claim": [
                    "controle full-data",
                    "controle negativo preservando marginais locais mais finas",
                    "terceira escala ou escala maior",
                    "verificacao externa de literatura/originalidade",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
