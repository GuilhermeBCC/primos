#!/usr/bin/env python3
"""C59: metadados da sintese publicavel do resultado R3 parcial restrito."""

from __future__ import annotations

import json
from pathlib import Path


BASE = Path("nova_pesquisa/pesquisas/coordenadas_primoriais/resultados")
INPUTS = {
    "c50": BASE / "c50_controle_negativo_mask8_300m_2026-05-14.json",
    "c53": BASE / "c53_aplicar_c57_alpha070_300m_2026-05-14.json",
    "c56": BASE / "c56_validacao_informacao_operacional_controlada_2026-05-14.json",
    "c57": BASE / "c57_protocolo_assinaturas_controladas_2026-05-14.json",
    "c58": BASE / "c58_auditoria_r3_parcial_mask8_2026-05-14.json",
}


def load(path: Path) -> dict[str, object]:
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> None:
    data = {key: load(path) for key, path in INPUTS.items()}
    c58 = data["c58"]
    checks = {
        "c50_ok": data["c50"]["status"] == "C50_CONTROLE_NEGATIVO_MASK8_300M_OK",
        "c53_ok": data["c53"]["status"] == "C53_C57_ALPHA070_300M_OK",
        "c56_ok": data["c56"]["status"] == "C56_INFO_OPERACIONAL_CONTROLADA_OK",
        "c57_ok": data["c57"]["status"] == "C57_PROTOCOLO_ASSINATURAS_CONTROLADAS_OK",
        "c58_promoted": c58["status"] == "C58_PROMOVER_R3_PARCIAL_RESTRITO",
    }
    print(
        json.dumps(
            {
                "status": "C59_SINTESE_PUBLICAVEL_METADATA_OK" if all(checks.values()) else "C59_INCONCLUSIVO",
                "title": "Informacao operacional controlada em uma assinatura parcial de hiperplanos primoriais",
                "author": "Guilherme Farias Lima",
                "claim_status": "R3 parcial restrito",
                "approved_claim": c58["approved_claim_if_promoted"],
                "not_approved_claims": c58["not_approved_claims"],
                "inputs": {key: str(path) for key, path in INPUTS.items()},
                "result_rows": c58["rows"],
                "horizon_decomposition": c58["horizon_decomposition"],
                "checks": checks,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
