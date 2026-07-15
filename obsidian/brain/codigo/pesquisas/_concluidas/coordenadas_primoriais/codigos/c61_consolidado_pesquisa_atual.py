#!/usr/bin/env python3
"""C61: consolida o estado atual da pesquisa de coordenadas primoriais.

Este script nao executa novo experimento caro. Ele audita os artefatos C50-C60
e gera um resumo verificavel do que pode ser afirmado apos as novas descobertas.
"""

from __future__ import annotations

import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"


def load(name: str) -> dict[str, object]:
    with (RESULTS / name).open(encoding="utf-8") as handle:
        return json.load(handle)


def rows_from_c60(c60: dict[str, object]) -> list[dict[str, object]]:
    return [
        {
            "scale": c60["limit"],
            "alpha": c60["alpha"],
            "q_count": c60["q_count"],
            "horizon": row["horizon"],
            "B_excesso": row["B_excesso_bits"],
            "B_excesso_per_q": row["B_excesso_per_q_bits"],
            "real_beats_control_max": row["real_beats_control_max"],
        }
        for row in c60["protocol_metrics"]["signature_rows"]
    ]


def main() -> None:
    c50 = load("c50_controle_negativo_mask8_300m_2026-05-14.json")
    c53 = load("c53_aplicar_c57_alpha070_300m_2026-05-14.json")
    c56 = load("c56_validacao_informacao_operacional_controlada_2026-05-14.json")
    c57 = load("c57_protocolo_assinaturas_controladas_2026-05-14.json")
    c58 = load("c58_auditoria_r3_parcial_mask8_2026-05-14.json")
    c60 = load("c60_c57_segunda_escala_200m_2026-05-14.json")

    c58_rows = c58["rows"]
    c60_rows = rows_from_c60(c60)
    all_rows = [
        {
            "scale": 300_000_000,
            "alpha": row["alpha"],
            "q_count": row["q_count"],
            "horizon": row["horizon"],
            "B_excesso": row["B_excesso"],
            "B_excesso_per_q": row["B_excesso_per_q"],
            "real_beats_control_max": row["real_beats_control_max"],
        }
        for row in c58_rows
    ] + c60_rows

    checks = {
        "c50_control_negative_ok": c50["status"] == "C50_CONTROLE_NEGATIVO_MASK8_300M_OK",
        "c53_alpha070_ok": c53["status"] == "C53_C57_ALPHA070_300M_OK",
        "c56_metric_validated": c56["status"] == "C56_INFO_OPERACIONAL_CONTROLADA_OK",
        "c57_protocol_validated": c57["status"] == "C57_PROTOCOLO_ASSINATURAS_CONTROLADAS_OK",
        "c58_r3_partial_promoted": c58["status"] == "C58_PROMOVER_R3_PARCIAL_RESTRITO",
        "c60_second_scale_ok": c60["status"] == "C60_C57_SEGUNDA_ESCALA_200M_OK",
        "all_B_excesso_positive": all(row["B_excesso"] > 0 for row in all_rows),
        "all_B_excesso_per_q_positive": all(row["B_excesso_per_q"] > 0 for row in all_rows),
        "all_rows_beat_control_max": all(row["real_beats_control_max"] for row in all_rows),
        "full_data_missing": True,
    }
    h300 = c58["horizon_decomposition"]
    h200 = c60["protocol_metrics"]["horizon_decomposition"]
    consolidated = {
        "status": "C61_CONSOLIDADO_PESQUISA_ATUAL_OK" if all(
            value for key, value in checks.items() if key != "full_data_missing"
        ) else "C61_INCONCLUSIVO",
        "recommended_global_label": "R3 parcial restrito fortalecido",
        "not_recommended_label": "R3 geral",
        "central_objective": (
            "estabelecer assinaturas parciais de hiperplanos primoriais como estatisticas "
            "informacionais controladas para classes locais de gaps"
        ),
        "strongest_supported_claim": (
            "mask8 tem informacao operacional controlada positiva em N=300M para alpha=0.675 "
            "e alpha=0.70, e reproduz o sinal em segunda escala N=200M para alpha=0.70, "
            "sempre no desenho amostrado com 20 seeds e controle pareado por spoke"
        ),
        "controlled_information_rows": all_rows,
        "horizon_decomposition": [
            {
                "scale": 300_000_000,
                "alpha": row["alpha"],
                "H_real": row["H_real"],
                "H_massa": row["H_massa"],
                "H_residuo": row["H_residuo"],
                "H_massa_share": row["H_massa_share"],
            }
            for row in h300
        ]
        + [
            {
                "scale": 200_000_000,
                "alpha": c60["alpha"],
                "H_real": h200["H_real_bits"],
                "H_massa": h200["H_massa_bits"],
                "H_residuo": h200["H_residuo_bits"],
                "H_massa_share": h200["H_massa_share"],
            }
        ],
        "main_discoveries": [
            "hiperplanos de divisibilidade dao a linguagem geometrica da assinatura",
            "spoke e endereco fixo da roda; odometro conta deslocamentos/voltas",
            "mask8 vence controles negativos preservando spoke",
            "B_excesso formaliza bits operacionais removidos pela assinatura",
            "B_excesso/q_count formaliza eficiencia por hiperplano ativo",
            "horizonte 10 e majoritariamente massa estatistica, nao mecanismo central",
            "fronteira alpha/horizonte e local e sensivel ao recorte temporal",
            "segunda escala em N=200M fortalece, mas nao substitui full-data",
        ],
        "not_supported": [
            "lei geral dos gaps",
            "previsao deterministica de primos",
            "resultado assintotico",
            "resultado full-data",
            "causalidade estrutural forte",
            "vantagem estrutural universal do horizonte 10",
        ],
        "checks": checks,
        "next_route": [
            "C62: repetir segunda escala em alpha=0.675 para simetria com C58",
            "C63: auditoria formal atualizando R3 parcial com segunda escala",
            "C64: controle full-data quando houver ambiente vetorizado/compilado",
            "C65: controle negativo mais fino preservando marginais locais adicionais",
        ],
    }
    print(json.dumps(consolidated, indent=2, ensure_ascii=True))


if __name__ == "__main__":
    main()
