#!/usr/bin/env python3
"""C71: auditoria R3 parcial com controle full-data agregado.

Pergunta:
    C67-C70 sustentam a atualizacao do R3 parcial restrito para incluir
    controle aleatorio full-data agregado em dois alphas e duas escalas?
"""

from __future__ import annotations

import json
from pathlib import Path


BASE = Path("nova_pesquisa/pesquisas/coordenadas_primoriais/resultados")
FILES = {
    (200_000_000, 0.675): BASE / "c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.json",
    (200_000_000, 0.70): BASE / "c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.json",
    (300_000_000, 0.675): BASE / "c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.json",
    (300_000_000, 0.70): BASE / "c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.json",
}
C56 = BASE / "c56_validacao_informacao_operacional_controlada_2026-05-14.json"
C57 = BASE / "c57_protocolo_assinaturas_controladas_2026-05-14.json"


def load(path: Path) -> dict[str, object]:
    return json.loads(path.read_text(encoding="utf-8"))


def gt_check_key(limit: int) -> str:
    return "pi_300m_reference_ok" if limit == 300_000_000 else "pi_200m_reference_ok"


def row_from_result(data: dict[str, object], comparison: dict[str, object]) -> dict[str, object]:
    stats = comparison["random_B_excesso_bits"]
    per_q = comparison["random_B_excesso_per_q_bits"]
    return {
        "scale": data["limit"],
        "alpha": data["alpha"],
        "horizon": comparison["horizon"],
        "q_count": data["alpha_result"]["q_count"],
        "full_data_gaps": data["alpha_result"]["total_gap_records_full_data"],
        "B_excesso_random_mean": stats["mean"],
        "B_excesso_random_std": stats["std"],
        "B_excesso_random_min": stats["min"],
        "B_excesso_random_max": stats["max"],
        "B_excesso_per_q_mean": per_q["mean"],
        "expected_B_excesso": comparison["expected_B_excesso_bits"],
        "expected_minus_random_mean": comparison["expected_minus_random_mean_bits"],
        "random_all_positive": comparison["random_all_positive"],
    }


def main() -> None:
    loaded = {key: load(path) for key, path in FILES.items()}
    c56 = load(C56)
    c57 = load(C57)
    rows = []
    timings = []
    for key in sorted(loaded):
        data = loaded[key]
        rows.extend(
            row_from_result(data, comparison)
            for comparison in data["alpha_result"]["comparison_rows"]
        )
        timings.append(
            {
                "scale": data["limit"],
                "alpha": data["alpha"],
                **data["timing_seconds"],
            }
        )

    scales = sorted({row["scale"] for row in rows})
    alphas = sorted({row["alpha"] for row in rows})
    cells = sorted({(row["scale"], row["alpha"]) for row in rows})
    horizons_by_cell = {
        cell: sorted(row["horizon"] for row in rows if (row["scale"], row["alpha"]) == cell)
        for cell in cells
    }
    total_seconds = sum(item["total"] for item in timings)
    promotion_checks = {
        "two_distinct_scales": scales == [200_000_000, 300_000_000],
        "two_distinct_alphas": alphas == [0.675, 0.7],
        "four_scale_alpha_cells": len(cells) == 4,
        "horizons_5_and_10_in_all_cells": all(values == [5, 10] for values in horizons_by_cell.values()),
        "ground_truth_ok_all": all(
            data["checks"][gt_check_key(data["limit"])]
            for data in loaded.values()
        ),
        "full_data_used_all": all(data["checks"]["full_data_used"] for data in loaded.values()),
        "seed_count_20_all": all(data["checks"]["seed_count_20"] for data in loaded.values()),
        "random_B_excesso_positive_all": all(row["random_all_positive"] for row in rows),
        "real_beats_random_max_all": all(
            data["checks"]["real_beats_random_max_all_horizons"]
            for data in loaded.values()
        ),
        "B_excesso_per_q_positive_all": all(row["B_excesso_per_q_mean"] > 0 for row in rows),
        "c56_metric_validated": c56["status"] == "C56_INFO_OPERACIONAL_CONTROLADA_OK",
        "c57_protocol_validated": c57["status"] == "C57_PROTOCOLO_ASSINATURAS_CONTROLADAS_OK",
    }
    promote = all(promotion_checks.values())
    print(
        json.dumps(
            {
                "status": (
                    "C71_PROMOVER_R3_PARCIAL_FULL_DATA_AGREGADO"
                    if promote
                    else "C71_MANTER_R3_PARCIAL_ANTERIOR"
                ),
                "claim_audited": (
                    "mask8 tem informacao operacional controlada positiva com controle "
                    "aleatorio full-data agregado em dois alphas e duas escalas"
                ),
                "approved_claim_if_promoted": (
                    "Em N=200M e N=300M, para classes locais de gaps, usando todos os gaps "
                    "e 20 seeds de controle aleatorio agregado que preserva margens por "
                    "(janela, spoke), mask8 apresenta B_excesso_random>0 e B_excesso/q>0 "
                    "em alpha=0.675 e alpha=0.70 nos horizontes 5 e 10."
                ),
                "recommended_label": (
                    "R3 parcial restrito com controle full-data agregado"
                    if promote
                    else "R3 parcial restrito fortalecido sem promocao full-data"
                ),
                "not_approved_claims": [
                    "lei geral dos gaps",
                    "resultado assintotico",
                    "causalidade estrutural forte",
                    "previsao deterministica de primos",
                    "originalidade matematica sem verificacao externa",
                    "generalizacao para qualquer alpha ou escala",
                ],
                "scales": scales,
                "alphas": alphas,
                "cells": [[scale, alpha] for scale, alpha in cells],
                "rows": rows,
                "timings_seconds": timings,
                "total_wall_seconds_across_cells": total_seconds,
                "promotion_checks": promotion_checks,
                "red_team_blockers_for_stronger_claims": {
                    "third_scale_missing": True,
                    "asymptotic_claim_missing": True,
                    "external_originality_check_missing": True,
                    "general_gap_law_not_supported": True,
                },
                "next_requirements_for_stronger_claim": [
                    "terceira escala",
                    "controle alternativo independente",
                    "verificacao externa de literatura/originalidade",
                    "formalizacao teorica mais forte da origem do sinal",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
