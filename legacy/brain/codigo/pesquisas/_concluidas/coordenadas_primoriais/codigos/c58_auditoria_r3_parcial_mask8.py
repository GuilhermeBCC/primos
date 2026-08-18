#!/usr/bin/env python3
"""C58: auditoria de promocao para R3 parcial restrito.

Pergunta:
    C50 + C53 + C56 + C57 sustentam a afirmacao restrita:

    "mask8 tem informacao operacional controlada positiva em dois alphas"

Escopo restrito:
    N=300M, alpha=0.675 e 0.70, amostra estratificada, classes locais de gaps,
    controle global e controle pareado por spoke, 20 seeds.
"""

from __future__ import annotations

import json
from pathlib import Path


BASE = Path("nova_pesquisa/pesquisas/coordenadas_primoriais/resultados")
C50 = BASE / "c50_controle_negativo_mask8_300m_2026-05-14.json"
C53 = BASE / "c53_aplicar_c57_alpha070_300m_2026-05-14.json"
C56 = BASE / "c56_validacao_informacao_operacional_controlada_2026-05-14.json"
C57 = BASE / "c57_protocolo_assinaturas_controladas_2026-05-14.json"


def load(path: Path) -> dict[str, object]:
    return json.loads(path.read_text(encoding="utf-8"))


def c50_rows(c50: dict[str, object]) -> list[dict[str, object]]:
    control = next(item for item in c50["controls"] if item["name"] == "shuffle_by_spoke")
    rows = []
    for size in ["5", "10"]:
        real = c50["real"]["mask8_by_size"][size]
        spoke = c50["real"]["spoke_by_size"][size]
        ctrl = control["summary"]["by_size"][size]
        l_base = spoke["log_loss_bits"]["mean"]
        l_sig = real["log_loss_bits"]["mean"]
        l_ctrl = ctrl["loss_bits"]["mean"]
        b_raw = l_base - l_sig
        b_ctrl = l_base - l_ctrl
        b_excesso = b_raw - b_ctrl
        rows.append(
            {
                "alpha": c50["alpha"],
                "horizon": int(size),
                "q_count": c50["q_count"],
                "B_excesso": b_excesso,
                "B_excesso_per_q": b_excesso / c50["q_count"],
                "real_beats_control_max": ctrl["real_gain_above_control_max"],
            }
        )
    h_real = c50["real"]["delta_loss_size5_minus_size10_bits"]
    h_massa = control["summary"]["delta_loss_size5_minus_size10_bits"]["mean"]
    return rows, {
        "alpha": c50["alpha"],
        "H_real": h_real,
        "H_massa": h_massa,
        "H_residuo": h_real - h_massa,
        "H_massa_share": h_massa / h_real if h_real else None,
    }


def c53_rows(c53: dict[str, object]) -> tuple[list[dict[str, object]], dict[str, object]]:
    rows = [
        {
            "alpha": c53["alpha"],
            "horizon": row["horizon"],
            "q_count": c53["q_count"],
            "B_excesso": row["B_excesso_bits"],
            "B_excesso_per_q": row["B_excesso_per_q_bits"],
            "real_beats_control_max": row["real_beats_control_max"],
        }
        for row in c53["protocol_metrics"]["signature_rows"]
    ]
    h = c53["protocol_metrics"]["horizon_decomposition"]
    return rows, {
        "alpha": c53["alpha"],
        "H_real": h["H_real_bits"],
        "H_massa": h["H_massa_bits"],
        "H_residuo": h["H_residuo_bits"],
        "H_massa_share": h["H_massa_share"],
    }


def main() -> None:
    c50 = load(C50)
    c53 = load(C53)
    c56 = load(C56)
    c57 = load(C57)
    rows50, horizon50 = c50_rows(c50)
    rows53, horizon53 = c53_rows(c53)
    rows = rows50 + rows53
    horizons = [horizon50, horizon53]
    alphas = sorted({row["alpha"] for row in rows})

    promotion_checks = {
        "two_distinct_alphas": len(alphas) >= 2,
        "same_limit_300m": c50["limit"] == c53["limit"] == 300_000_000,
        "ground_truth_ok_both": (
            c50["checks"]["pi_300m_reference_ok"]
            and c53["checks"]["pi_300m_reference_ok"]
        ),
        "seed_count_20_both": (
            c50["checks"]["seed_count_ok"]
            and c53["checks"]["seed_count_ok"]
        ),
        "paired_control_beaten_all": all(row["real_beats_control_max"] for row in rows),
        "B_excesso_positive_all": all(row["B_excesso"] > 0 for row in rows),
        "B_excesso_per_q_positive_all": all(row["B_excesso_per_q"] > 0 for row in rows),
        "mass_decomposition_present_both": all(
            horizon["H_massa"] is not None and horizon["H_residuo"] is not None
            for horizon in horizons
        ),
        "horizon_mostly_mass_both": all(horizon["H_massa_share"] >= 0.90 for horizon in horizons),
        "c56_metric_validated": c56["status"] == "C56_INFO_OPERACIONAL_CONTROLADA_OK",
        "c57_protocol_validated": c57["status"] == "C57_PROTOCOLO_ASSINATURAS_CONTROLADAS_OK",
    }
    red_team_blockers = {
        "full_data_missing": True,
        "second_scale_missing": True,
        "scope_limited_to_sampled_300m": True,
        "general_gap_law_not_supported": True,
    }
    promote_restricted = all(promotion_checks.values())
    status = (
        "C58_PROMOVER_R3_PARCIAL_RESTRITO"
        if promote_restricted
        else "C58_MANTER_R2"
    )
    print(
        json.dumps(
            {
                "status": status,
                "claim_audited": "mask8 tem informacao operacional controlada positiva em dois alphas",
                "approved_claim_if_promoted": (
                    "Em N=300M, para classes locais de gaps e no desenho amostrado com 20 seeds, "
                    "mask8 apresenta B_excesso>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70, "
                    "vencendo controles negativos globais e pareados por spoke."
                ),
                "not_approved_claims": [
                    "lei geral dos gaps",
                    "resultado full-data",
                    "resultado assintotico",
                    "causalidade estrutural forte",
                    "vantagem estrutural do horizonte 10",
                ],
                "alphas": alphas,
                "rows": rows,
                "horizon_decomposition": horizons,
                "promotion_checks": promotion_checks,
                "red_team_blockers_for_stronger_claims": red_team_blockers,
                "recommended_label": (
                    "R3 parcial restrito" if promote_restricted else "R2 forte"
                ),
                "next_requirements_for_stronger_R3": [
                    "controle full-data",
                    "segunda escala",
                    "ou metodo alternativo reproduzindo B_excesso>0",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
