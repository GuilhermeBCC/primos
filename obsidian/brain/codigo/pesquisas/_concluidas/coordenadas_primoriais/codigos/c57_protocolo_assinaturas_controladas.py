#!/usr/bin/env python3
"""C57: protocolo padrao para avaliar assinaturas controladas.

Gera um checklist reproduzivel para futuras assinaturas usando:

    B_excesso
    B_excesso/custo
    H_massa
    H_residuo
"""

from __future__ import annotations

import json


PROTOCOL_STEPS = [
    {
        "id": "P1",
        "name": "Definir alvo e desenho",
        "required_fields": ["target", "train_test_design", "windowing", "lambda_or_model", "sample_or_full_data"],
        "failure_if_missing": True,
    },
    {
        "id": "P2",
        "name": "Definir baseline estrutural",
        "required_fields": ["baseline_name", "baseline_features", "baseline_reason"],
        "failure_if_missing": True,
    },
    {
        "id": "P3",
        "name": "Definir assinatura real",
        "required_fields": ["signature_name", "signature_features", "signature_cost", "signature_cost_unit"],
        "failure_if_missing": True,
    },
    {
        "id": "P4",
        "name": "Definir controles negativos",
        "required_fields": ["control_family", "preserved_marginals", "broken_association", "seed_count"],
        "failure_if_missing": True,
        "minimum_seed_count": 20,
    },
    {
        "id": "P5",
        "name": "Medir log-loss OOS",
        "required_fields": ["L_baseline", "L_signature", "L_control_by_seed"],
        "failure_if_missing": True,
    },
    {
        "id": "P6",
        "name": "Calcular informacao operacional controlada",
        "required_fields": ["B_raw", "B_ctrl", "B_excesso", "B_excesso_por_custo"],
        "identities": [
            "B_raw = L_baseline - L_signature",
            "B_ctrl = L_baseline - mean(L_control_by_seed)",
            "B_excesso = B_raw - B_ctrl",
            "B_excesso_por_custo = B_excesso / signature_cost",
        ],
        "failure_if_missing": True,
    },
    {
        "id": "P7",
        "name": "Decompor efeito de horizonte ou massa",
        "required_fields": ["H_real", "H_massa", "H_residuo"],
        "identities": [
            "H_real = L_signature_short - L_signature_long",
            "H_massa = mean(L_control_short - L_control_long)",
            "H_residuo = H_real - H_massa",
        ],
        "failure_if_missing": False,
    },
    {
        "id": "P8",
        "name": "Aplicar criterios de decisao",
        "required_fields": ["positive_B_excesso", "real_beats_control_max", "red_team_summary", "limitations"],
        "failure_if_missing": True,
    },
    {
        "id": "P9",
        "name": "Classificar rigor",
        "required_fields": ["rigor_level", "promotion_requirements", "death_criteria"],
        "failure_if_missing": True,
    },
    {
        "id": "P10",
        "name": "Registrar reproducibilidade",
        "required_fields": ["script_path", "command", "json_result_path", "log_entry"],
        "failure_if_missing": True,
    },
]

DECISION_RULES = {
    "exploratory_positive_R2": [
        "ground_truth_ok",
        "seed_count >= 20 for random controls",
        "B_excesso > 0",
        "B_excesso_por_custo > 0",
        "real_beats_control_mean",
        "limitations_documented",
    ],
    "strong_R2": [
        "exploratory_positive_R2",
        "real_beats_control_max",
        "alternative_control_or_fold",
        "red_team_documented",
    ],
    "partial_R3": [
        "strong_R2",
        "reproduced_in_second_alpha_or_scale",
        "or_full_data_control",
        "no_failed_ground_truth",
    ],
    "do_not_promote_if": [
        "B_excesso <= 0",
        "control_reproduces_signature_gain",
        "ground_truth_failed",
        "single_seed_random_control",
        "horizon_gain_reported_as_signature_gain_without_H_massa",
    ],
}

REPORTING_TEMPLATE = {
    "required_tables": [
        "baseline_signature_control_losses",
        "B_raw_B_ctrl_B_excesso_by_horizon",
        "B_excesso_por_custo",
        "control_seed_summary_mean_std_min_max",
        "H_real_H_massa_H_residuo_if_horizons_compared",
    ],
    "required_text_sections": [
        "Hypothesis",
        "Prediction",
        "Success Criterion",
        "Failure Criterion",
        "Validation",
        "Red Team",
        "Limitations",
        "Next Step",
    ],
    "forbidden_conclusions_without_extra_evidence": [
        "lei geral dos gaps",
        "causalidade estrutural forte",
        "previsao deterministica de primos",
        "horizonte temporal como mecanismo central sem decomposicao H_massa",
    ],
}


def main() -> None:
    checks = {
        "has_10_protocol_steps": len(PROTOCOL_STEPS) == 10,
        "has_decision_rules": bool(DECISION_RULES),
        "requires_20_seeds": any(step.get("minimum_seed_count") == 20 for step in PROTOCOL_STEPS),
        "requires_B_excesso": any("B_excesso" in step.get("required_fields", []) for step in PROTOCOL_STEPS),
        "requires_B_excesso_por_custo": any("B_excesso_por_custo" in step.get("required_fields", []) for step in PROTOCOL_STEPS),
        "requires_H_massa_H_residuo": any(
            "H_massa" in step.get("required_fields", []) and "H_residuo" in step.get("required_fields", [])
            for step in PROTOCOL_STEPS
        ),
        "has_forbidden_overclaims": bool(REPORTING_TEMPLATE["forbidden_conclusions_without_extra_evidence"]),
    }
    print(
        json.dumps(
            {
                "status": "C57_PROTOCOLO_ASSINATURAS_CONTROLADAS_OK" if all(checks.values()) else "C57_INCONCLUSIVO",
                "protocol_name": "Protocolo padrao para assinaturas operacionais controladas",
                "version": "v1",
                "core_metrics": ["B_excesso", "B_excesso_por_custo", "H_massa", "H_residuo"],
                "protocol_steps": PROTOCOL_STEPS,
                "decision_rules": DECISION_RULES,
                "reporting_template": REPORTING_TEMPLATE,
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
