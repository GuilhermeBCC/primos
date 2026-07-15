#!/usr/bin/env python3
"""C52: sintese verificavel da rota da assinatura informacional.

Este script nao cria novo experimento pesado. Ele consolida os resultados C32-C51
em um estado global reproduzivel, verificando status, ground truth e conclusoes
operacionais centrais.
"""

from __future__ import annotations

import json
from pathlib import Path


BASE = Path("nova_pesquisa/pesquisas/coordenadas_primoriais")
RESULTS = BASE / "resultados"

FILES = {
    "C32": "c32_predicao_gaps_oos_2026-05-13.json",
    "C33": "c33_sensibilidade_suavizacao_2026-05-13.json",
    "C34": "c34_folds_alternativos_oos_2026-05-13.json",
    "C35": "c35_reproducao_200m_blocos_paridade_2026-05-13.json",
    "C36": "c36_generalizacao_temporal_200m_2026-05-13.json",
    "C37": "c37_degradacao_janelas_posteriores_200m_2026-05-13.json",
    "C38": "c38_treino_fixo_vs_deslizante_200m_2026-05-13.json",
    "C39": "c39_decomposicao_prior_contadores_200m_2026-05-13.json",
    "C40": "c40_horizonte_memoria_temporal_200m_2026-05-13.json",
    "C41": "c41_horizonte_5_10_300m_2026-05-13.json",
    "C42": "c42_sensibilidade_alpha_5_10_300m_2026-05-13.json",
    "C43": "c43_mapa_transicao_alpha_300m_2026-05-13.json",
    "C44_C46": "c44_c46_lote1_fronteira_alpha_300m_2026-05-13.json",
    "C50": "c50_controle_negativo_mask8_300m_2026-05-14.json",
    "C51": "c51_decomposicao_mask8_horizonte_2026-05-14.json",
}


def load_all() -> dict[str, dict[str, object]]:
    return {
        key: json.loads((RESULTS / filename).read_text(encoding="utf-8"))
        for key, filename in FILES.items()
    }


def all_checks_true(result: dict[str, object]) -> bool:
    checks = result.get("checks", {})
    return bool(checks) and all(checks.values())


def required_checks_true(key: str, result: dict[str, object]) -> bool:
    checks = dict(result.get("checks", {}))
    if key == "C42":
        # C42 foi desenhado para testar se a regra uniforme 5 vs 10 sobrevivia
        # a alpha. A falha de `size10_wins...` e o resultado informativo esperado.
        checks.pop("size10_wins_mask8_loss_all_alphas", None)
    return bool(checks) and all(checks.values())


def status_table(data: dict[str, dict[str, object]]) -> list[dict[str, object]]:
    rows = []
    for key, result in data.items():
        rows.append(
            {
                "id": key,
                "file": FILES[key],
                "status": result.get("status"),
                "checks_all_true": all_checks_true(result),
                "required_checks_true": required_checks_true(key, result),
                "prime_count": result.get("prime_count"),
                "pi_reference": result.get("pi_reference"),
                "prime_ground_truth_ok": (
                    result.get("prime_count") == result.get("pi_reference")
                    if result.get("prime_count") is not None
                    else None
                ),
            }
        )
    return rows


def extract_core_metrics(data: dict[str, dict[str, object]]) -> dict[str, object]:
    c44 = data["C44_C46"]
    c50 = data["C50"]
    c51 = data["C51"]
    paired = c51["horizon_decomposition"]["shuffle_by_spoke"]
    sig_paired = c51["signature_decomposition"]["shuffle_by_spoke"]
    return {
        "mask8_information_excess_bits_by_horizon": {
            size: sig_paired[size]["excess_information_bits"]
            for size in ["5", "10"]
        },
        "mask8_information_excess_z_by_horizon": {
            size: sig_paired[size]["excess_gain_z_score"]
            for size in ["5", "10"]
        },
        "horizon_mass_decomposition_sampled_c50": {
            "real_delta_loss_size5_minus_size10_bits": paired["real_delta_loss_size5_minus_size10_bits"],
            "mass_component_bits": paired["control_delta_loss_mean_bits"],
            "structural_residual_bits": paired["residual_structural_delta_loss_bits"],
            "mass_share": paired["mass_component_share_of_real_delta_loss"],
            "residual_share": paired["residual_share_of_real_delta_loss"],
        },
        "full_data_frontier_alpha_0675": [
            {
                "design_name": row["design_name"],
                "delta_loss_size5_minus_size10_bits": row["size5_minus_size10_mask8_loss"],
                "size5_better_loss_windows": row["size5_better_mask8_loss_windows"],
            }
            for row in c44["c46_summary"]["rows"]
        ],
        "c50_sampled_records": c50["sampled_records"],
        "c50_seeds": len(c50["seeds"]),
    }


def maturity_assessment(data: dict[str, dict[str, object]]) -> dict[str, object]:
    table = status_table(data)
    ok_or_expected_inconclusive = all(row["required_checks_true"] for row in table)
    c42_expected_inconclusive = data["C42"]["status"] == "C42_INCONCLUSIVO"
    c50_ok = data["C50"]["status"] == "C50_CONTROLE_NEGATIVO_MASK8_300M_OK"
    c51_ok = data["C51"]["status"] == "C51_DECOMPOSICAO_MASK8_HORIZONTE_OK"
    return {
        "current_level": "R2_forte_candidato_R3_parcial",
        "why_not_R3_general": [
            "controle negativo C50 foi amostrado, nao full-data",
            "resultado principal ainda nao foi reproduzido com controle negativo em outra escala",
            "alpha=0.70 ainda nao passou pelo mesmo controle negativo",
            "a fronteira 5 vs 10 mostrou sensibilidade temporal e foi rebaixada para parametro operacional",
        ],
        "promotion_requirements": [
            "repetir controle negativo em alpha=0.70",
            "executar controle full-data com ambiente vetorizado/compilado, ou reproduzir em escala maior",
            "conectar I_excesso com T8/T9 em uma metrica de bits removidos por assinatura",
        ],
        "checks_all_true": ok_or_expected_inconclusive,
        "c42_inconclusive_is_expected": c42_expected_inconclusive,
        "negative_control_ok": c50_ok,
        "decomposition_ok": c51_ok,
    }


def main() -> None:
    data = load_all()
    table = status_table(data)
    metrics = extract_core_metrics(data)
    maturity = maturity_assessment(data)
    checks = {
        "all_files_loaded": len(data) == len(FILES),
        "all_required_checks_true": all(row["required_checks_true"] for row in table),
        "all_ground_truth_present_ok_when_available": all(
            row["prime_ground_truth_ok"] is not False
            for row in table
        ),
        "c50_negative_control_ok": data["C50"]["status"] == "C50_CONTROLE_NEGATIVO_MASK8_300M_OK",
        "c51_decomposition_ok": data["C51"]["status"] == "C51_DECOMPOSICAO_MASK8_HORIZONTE_OK",
        "c42_inconclusive_expected": data["C42"]["status"] == "C42_INCONCLUSIVO",
    }
    print(
        json.dumps(
            {
                "status": "C52_SINTESE_ROTA_ASSINATURA_INFORMACIONAL_OK"
                if all(checks.values())
                else "C52_INCONCLUSIVO",
                "central_objective": (
                    "estabelecer a assinatura parcial de hiperplanos primoriais "
                    "como estatistica informacional legitima para classes locais de gaps"
                ),
                "central_claim_current": (
                    "mask8 carrega informacao real alem de spoke/marginais; horizonte 5 vs 10 "
                    "e parametro operacional dominado por massa estatistica de treino"
                ),
                "status_table": table,
                "core_metrics": metrics,
                "maturity_assessment": maturity,
                "checks": checks,
                "recommended_next_steps": [
                    "C53: repetir C50 em alpha=0.70",
                    "C54: preparar controle full-data se houver numpy/compilador",
                    "C55: conectar I_excesso com T8/T9 como bits removidos por assinatura",
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
