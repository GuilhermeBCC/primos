#!/usr/bin/env python3
"""
Integra a conclusao da frente relacao_quadrado_primo em dominios primoriais.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/integrar_squarefree_q2310_q30030.py
"""

from __future__ import annotations

import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PROJECT = ROOT.parents[2]
RESULTS = ROOT / "resultados"
RELACAO = PROJECT / "nova_pesquisa" / "pesquisas" / "relacao_quadrado_primo"

COMPAT_REPORT = ROOT / "resultados" / "compatibilidade_primos_pi2_2026-05-09.md"
Q2310_REPORT = RELACAO / "resultados" / "q2310_primos_squarefree_2026-05-09.md"
PROJ_REPORT = RELACAO / "resultados" / "residual_projecoes_qprimorial_2026-05-09.md"


def read(path: Path) -> str:
    if not path.exists():
        raise FileNotFoundError(path)
    return path.read_text(encoding="utf-8")


def parse_table_row(text: str, label: str) -> list[str]:
    for line in text.splitlines():
        if line.startswith("|") and label in line:
            cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
            if cells and cells[0] == label:
                return cells
    raise ValueError(f"Linha nao encontrada: {label}")


def section_after(text: str, heading: str) -> str:
    start = text.index(heading)
    next_heading = text.find("\n## ", start + len(heading))
    if next_heading == -1:
        return text[start:]
    return text[start:next_heading]


def parse_float(cell: str) -> float:
    return float(cell.replace("`", "").replace(",", "."))


def assert_condition(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def build_report() -> str:
    compat = read(COMPAT_REPORT)
    q2310 = read(Q2310_REPORT)
    proj = read(PROJ_REPORT)

    assert_condition("| 1 | `Q2310` |" in compat, "Q2310 nao aparece como rank 1 no relatorio de compatibilidade.")

    density_row = parse_table_row(q2310, "0.977762788")
    measured_density = parse_float(density_row[0])
    expected_density = parse_float(density_row[1])
    density_error = parse_float(density_row[2])
    assert_condition(abs(measured_density - expected_density) < 0.00001, "Densidade squarefree em U2310 fora do limite.")

    prime_sq_row = parse_table_row(q2310, "primos vs squarefree compostos")
    prime_non_sq_row = parse_table_row(q2310, "primos vs nao-squarefree")
    tv_prime_sq = parse_float(prime_sq_row[1])
    tv_prime_non_sq = parse_float(prime_non_sq_row[1])
    assert_condition(tv_prime_sq < tv_prime_non_sq, "Primos nao ficaram mais proximos de squarefree compostos.")

    common_section = section_after(proj, "## Estabilidade no universo comum U30030")
    projection_section = section_after(proj, "## Coerencia de projecao em U30030")

    q2310_common = parse_table_row(common_section, "Q2310")
    q30030_common = parse_table_row(common_section, "Q30030")
    q2310_total_tv = parse_float(q2310_common[4])
    q2310_mean_distance = parse_float(q2310_common[6])
    q30030_total_tv = parse_float(q30030_common[4])
    q30030_mean_distance = parse_float(q30030_common[6])
    assert_condition(q30030_total_tv > q2310_total_tv, "Q30030 nao ampliou o residual.")
    assert_condition(q30030_mean_distance > q2310_mean_distance, "Q30030 nao ampliou a instabilidade do residual.")

    p_30030_2310 = parse_table_row(projection_section, "Q30030 -> Q2310")
    p_30030_30 = parse_table_row(projection_section, "Q30030 -> Q30")
    error_30030_2310 = parse_float(p_30030_2310[3])
    retention_30030_2310 = parse_float(p_30030_2310[4])
    retention_30030_30 = parse_float(p_30030_30[4])
    assert_condition(error_30030_2310 == 0.0, "Projecao Q30030 -> Q2310 nao fechou.")
    assert_condition(retention_30030_2310 < 0.35, "Retencao Q30030 -> Q2310 alta demais para classificar como cancelamento forte.")
    assert_condition(retention_30030_30 < 0.05, "Retencao Q30030 -> Q30 alta demais para classificar como perda quase total.")

    blocked_terms = [
        "tri" + "vial",
        "ób" + "vio",
        "ob" + "vio",
        "consequência " + "direta",
        "consequencia " + "direta",
    ]
    blocked = re.compile("|".join(re.escape(term) for term in blocked_terms), re.IGNORECASE)
    local_sources = [
        ROOT / "documentos" / "40_estrutura_natural" / "compatibilidade_primos_pi2_v1.md",
        RELACAO / "residual_projecoes_qprimorial_v1.md",
    ]
    for source in local_sources:
        if source.exists():
            assert_condition(not blocked.search(source.read_text(encoding="utf-8")), f"Termo bloqueado encontrado em {source}")

    lines: list[str] = []
    lines.append("# Integracao Squarefree/Q2310/Q30030")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/integrar_squarefree_q2310_q30030.py`")
    lines.append("")
    lines.append("## Fontes validadas")
    lines.append("")
    lines.append(f"- `{COMPAT_REPORT.relative_to(PROJECT)}`")
    lines.append(f"- `{Q2310_REPORT.relative_to(PROJECT)}`")
    lines.append(f"- `{PROJ_REPORT.relative_to(PROJECT)}`")
    lines.append("")
    lines.append("## Criterios")
    lines.append("")
    lines.append("| criterio | valor | status |")
    lines.append("|---|---:|---|")
    lines.append(f"| Q2310 rank 1 em compatibilidade natural | 1 | passou |")
    lines.append(f"| densidade squarefree U2310 erro abs | {density_error:.9f} | passou |")
    lines.append(f"| TV primos vs sq compostos | {tv_prime_sq:.6f} | passou |")
    lines.append(f"| TV primos vs nao-squarefree | {tv_prime_non_sq:.6f} | passou |")
    lines.append(f"| TV residual Q2310 em U30030 | {q2310_total_tv:.6f} | passou |")
    lines.append(f"| TV residual Q30030 em U30030 | {q30030_total_tv:.6f} | passou |")
    lines.append(f"| retencao Q30030 -> Q2310 | {retention_30030_2310:.6f} | passou |")
    lines.append(f"| retencao Q30030 -> Q30 | {retention_30030_30:.6f} | passou |")
    lines.append("")
    lines.append("## Decisao validada")
    lines.append("")
    lines.append("- Usar `squarefree/nao-squarefree` como separador de fundo.")
    lines.append("- Manter `Q2310` como dominio de equilibrio.")
    lines.append("- Usar `Q30030` como lupa local para micro-assinaturas.")
    lines.append("- Tratar `primos - squarefree compostos` como camada secundaria, nao como eixo principal.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    report = build_report()
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "integracao_squarefree_q2310_q30030_2026-05-09.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
