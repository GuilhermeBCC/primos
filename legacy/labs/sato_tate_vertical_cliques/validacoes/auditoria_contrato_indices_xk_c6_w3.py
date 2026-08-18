#!/usr/bin/env python3
"""Audita o contrato de entrada X_k para c6/W3.

Esta auditoria nao valida W3. Ela verifica que o contrato:
- usa a definicao correta de X_k;
- preserva a tabela validada de orbitas k=2..8;
- mantem mapa atual vazio;
- bloqueia artefatos exploratorios antigos como evidencia positiva.
"""

from __future__ import annotations

from pathlib import Path

from validacao_orbitas_3f2 import EXPECTED, orbit_partition, x_set


ROOT = Path(__file__).resolve().parents[1]
DOC = ROOT / "teorias" / "contrato_indices_xk_c6_w3_v1.md"

REQUIRED_PHRASES = [
    "Nao ha, no estado atual, formula positiva",
    "termos_admitidos: 0",
    "origem_combinatoria",
    "mudanca_de_variaveis",
    "quintuplo_Xk",
    "casos_de_borda_removidos",
    "status_tautologia",
    "status_contagem_bruta",
    "features >= observacoes",
    "exploratorio_c6/c6_paley_modular_report.md",
    "exploratorio_c6/generalizacao_ck.md",
    "exploratorio_c6/w3_anatomy.md",
]

REJECTED_OLD_FILES = [
    ROOT / "exploratorio_c6" / "c6_paley_modular_report.md",
    ROOT / "exploratorio_c6" / "generalizacao_ck.md",
    ROOT / "exploratorio_c6" / "w3_anatomy.md",
]


def read_text_any(path: Path) -> str:
    data = path.read_bytes()
    for encoding in ("utf-8", "utf-16", "latin-1"):
        try:
            return data.decode(encoding)
        except UnicodeDecodeError:
            continue
    return data.decode("utf-8", errors="replace")


def main() -> int:
    print("[VALIDACAO]")
    print("hipotese: c6/W3 so pode usar orbitas 3F2 depois de mapear termos para X_k com origem combinatoria")
    print("arquivo_teorico: teorias/contrato_indices_xk_c6_w3_v1.md")
    print("arquivo_teste: validacoes/auditoria_contrato_indices_xk_c6_w3.py")
    print("entrada: contrato X_k, tabela de orbitas k=2..8, artefatos exploratorios c6")
    print("criterio_sucesso: contrato contem campos obrigatorios, mapa atual vazio e X_k reproduz tabela validada")
    print("nivel_rigor: R1 metodologico")
    print()

    text = read_text_any(DOC)
    missing = [phrase for phrase in REQUIRED_PHRASES if phrase not in text]

    orbit_ok = True
    for k, (expected_x, expected_orbits) in EXPECTED.items():
        universe = x_set(k)
        parts = orbit_partition(k)
        ok = len(universe) == expected_x and len(parts) == expected_orbits
        orbit_ok = orbit_ok and ok
        print(
            f"k={k} Xk={len(universe)}/{expected_x} "
            f"orbitas={len(parts)}/{expected_orbits} ok={ok}"
        )

    rejected_files_exist = all(path.exists() for path in REJECTED_OLD_FILES)
    old_claim_markers = {}
    for path in REJECTED_OLD_FILES:
        content = read_text_any(path) if path.exists() else ""
        old_claim_markers[path.name] = any(
            marker in content
            for marker in ("EXATA", "perfect fit", "confirming", "W_3", "W₃", "3F2", "orbits")
        )

    dangerous_positive_claim = "termos_admitidos: 0" not in text or "Nao ha, no estado atual" not in text
    all_ok = (
        not missing
        and orbit_ok
        and rejected_files_exist
        and all(old_claim_markers.values())
        and not dangerous_positive_claim
    )

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"missing_required={missing}")
    print(f"rejected_old_files_exist={rejected_files_exist}")
    print(f"old_claim_markers={old_claim_markers}")
    print(f"dangerous_positive_claim={dangerous_positive_claim}")
    print("termos_admitidos=0")
    print("resultado_obtido: contrato X_k preparado; nenhum candidato c6/W3 antigo foi admitido")
    print("limite_da_validacao: nao valida valores 3F2, W3 ou formula modular")
    print("proximo_passo: tabela c4(Gamma_e) por /60 ou derivacao combinatoria de primeiro termo X_k")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
