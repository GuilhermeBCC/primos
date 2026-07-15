#!/usr/bin/env python3
"""
Define prioridades v2 apos a separacao fundo natural / composicao.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/definir_prioridades_dominios_v2.py
"""

from __future__ import annotations

from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PROJECT = ROOT.parents[2]
RESULTS = ROOT / "resultados"

COMPAT = ROOT / "resultados" / "compatibilidade_primos_pi2_2026-05-09.md"
INTEGRATION = ROOT / "resultados" / "integracao_squarefree_q2310_q30030_2026-05-09.md"
M2310_BG = ROOT / "resultados" / "reavaliacao_m2310_fundo_squarefree_2026-05-09.md"
ZETA3_BG = ROOT / "resultados" / "reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md"
PRIORITIES_V1 = ROOT / "resultados" / "prioridades_dominios_2026-05-09.md"


def read(path: Path) -> str:
    if not path.exists():
        raise FileNotFoundError(path)
    return path.read_text(encoding="utf-8")


def section(text: str, heading: str) -> str:
    start = text.index(heading)
    next_heading = text.find("\n## ", start + len(heading))
    if next_heading < 0:
        return text[start:]
    return text[start:next_heading]


def row_by_label(text: str, label: str) -> list[str]:
    for line in text.splitlines():
        if line.startswith("|") and label in line:
            cells = [cell.strip().strip("`") for cell in line.strip().strip("|").split("|")]
            if cells and cells[0] == label:
                return cells
    raise ValueError(f"Linha nao encontrada: {label}")


def float_cell(value: str) -> float:
    return float(value.replace(",", "."))


def validate_inputs() -> dict[str, float]:
    compat = read(COMPAT)
    integration = read(INTEGRATION)
    m2310 = read(M2310_BG)
    zeta3 = read(ZETA3_BG)
    v1 = read(PRIORITIES_V1)

    if "| 1 | `Q2310` |" not in compat:
        raise AssertionError("Q2310 nao esta em rank 1 no relatorio de compatibilidade natural.")
    if "Usar `Q30030` como lupa local" not in integration:
        raise AssertionError("Integracao Q30030 como lupa local nao encontrada.")
    if "M2310 quadratico_spf" not in v1:
        raise AssertionError("Prioridade v1 sem M2310 quadratico_spf.")

    q2310_rank_row = row_by_label(compat, "1")
    q2310_score = float_cell(q2310_rank_row[-1])

    integration_ret_2310 = row_by_label(integration, "retencao Q30030 -> Q2310")
    integration_ret_30 = row_by_label(integration, "retencao Q30030 -> Q30")
    ret_30030_2310 = float_cell(integration_ret_2310[1])
    ret_30030_30 = float_cell(integration_ret_30[1])
    if ret_30030_2310 >= 0.35 or ret_30030_30 >= 0.05:
        raise AssertionError("Q30030 nao pode ser classificado como lupa local pelos criterios atuais.")

    m2310_dist = section(m2310, "## Distancia media por janela pos-24000")
    quad_row = row_by_label(m2310_dist, "M2310 quadratico_spf")
    q2_row = row_by_label(m2310_dist, "M2310 q2 cofactor")
    quad_prime_sq = float_cell(quad_row[1])
    q2_prime_sq = float_cell(q2_row[1])
    if quad_prime_sq < 0.90 or q2_prime_sq < 0.90:
        raise AssertionError("Dominios mistos M2310 perderam separacao composicional.")

    zeta_dist = section(zeta3, "## Distancias acumuladas")
    zeta_q2 = row_by_label(zeta_dist, "M2310 q2 cofactor")
    zeta_quad = row_by_label(zeta_dist, "M2310 quadratico_spf")
    zeta_q2_boundary = float_cell(zeta_q2[1])
    zeta_q2_sq_non = float_cell(zeta_q2[2])
    zeta_quad_boundary = float_cell(zeta_quad[1])
    zeta_quad_sq_non = float_cell(zeta_quad[2])
    if zeta_q2_boundary < 0.90 or zeta_quad_boundary < 0.90:
        raise AssertionError("Fronteira zeta(3) insuficiente em M2310.")
    if zeta_q2_sq_non > 0.10:
        raise AssertionError("Fundo squarefree esta dominando q2 cofactor mais do que esperado.")

    class1 = section(zeta3, "## Classe 1 em q2 cofactor")
    inherited = row_by_label(class1, "Omega=1 herdado")
    proper = row_by_label(class1, "Omega=2 proprio")
    inherited_class1 = float_cell(inherited[3])
    proper_outside = float_cell(proper[4])
    if inherited_class1 != 1.0 or proper_outside < 0.95:
        raise AssertionError("Classe 1 nao sustentou a fronteira herdado/proprio.")

    return {
        "q2310_score": q2310_score,
        "ret_30030_2310": ret_30030_2310,
        "ret_30030_30": ret_30030_30,
        "quad_prime_sq": quad_prime_sq,
        "q2_prime_sq": q2_prime_sq,
        "zeta_q2_boundary": zeta_q2_boundary,
        "zeta_q2_sq_non": zeta_q2_sq_non,
        "zeta_quad_boundary": zeta_quad_boundary,
        "zeta_quad_sq_non": zeta_quad_sq_non,
        "inherited_class1": inherited_class1,
        "proper_outside": proper_outside,
    }


def build_report(metrics: dict[str, float]) -> str:
    lines: list[str] = []
    lines.append("# Prioridades dos Dominios v2")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/definir_prioridades_dominios_v2.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Mudanca em relacao a v1")
    lines.append("")
    lines.append("A versao `v1` colocava `M2310 quadratico_spf` como centro operacional geral.")
    lines.append("A versao `v2` separa dois eixos:")
    lines.append("")
    lines.append("```text")
    lines.append("eixo natural dos primos:")
    lines.append("  medir fundo sem SPF/cofactor")
    lines.append("")
    lines.append("eixo composicional zeta(3):")
    lines.append("  medir fronteira apos SPF/cofactor")
    lines.append("```")
    lines.append("")
    lines.append("## Validacoes usadas")
    lines.append("")
    lines.append("| criterio | valor | decisao |")
    lines.append("|---|---:|---|")
    lines.append(f"| score natural `Q2310` | {metrics['q2310_score']:.6f} | base natural |")
    lines.append(f"| retencao `Q30030 -> Q2310` | {metrics['ret_30030_2310']:.6f} | lupa local |")
    lines.append(f"| retencao `Q30030 -> Q30` | {metrics['ret_30030_30']:.6f} | detalhe fino cancela |")
    lines.append(f"| `M2310 quadratico_spf` primo vs sq comp | {metrics['quad_prime_sq']:.6f} | composicional |")
    lines.append(f"| `M2310 q2 cofactor` primo vs sq comp | {metrics['q2_prime_sq']:.6f} | fronteira cofactor |")
    lines.append(f"| `zeta(3)` q2 herdado vs proprio | {metrics['zeta_q2_boundary']:.6f} | fronteira principal |")
    lines.append(f"| `zeta(3)` q2 sq vs nao-sq | {metrics['zeta_q2_sq_non']:.6f} | fundo secundario |")
    lines.append(f"| `zeta(3)` quadratico_spf sq vs nao-sq | {metrics['zeta_quad_sq_non']:.6f} | controle de contaminacao |")
    lines.append(f"| `Omega=1` na classe 1 | {metrics['inherited_class1']:.6f} | ancora herdada |")
    lines.append(f"| `Omega=2` fora classe 1 | {metrics['proper_outside']:.6f} | camada propria |")
    lines.append("")
    lines.append("## Eixo A - Natureza dos primos")
    lines.append("")
    lines.append("| prioridade | dominio | papel | regra de uso |")
    lines.append("|---|---|---|---|")
    lines.append("| P1 | `Q2310 + squarefree/nao-squarefree` | dominio-base natural | sempre medir antes de dominios com fatoracao |")
    lines.append("| P2 | `Q30030` | lupa local | usar apenas onde `Q2310` apontar residual candidato |")
    lines.append("| P3 | `Q30`, `Q210` | controles compactos | verificar projecao e cancelamento |")
    lines.append("| P4 | `U30030`, rodas muito finas | fragmentacao | evitar como base nesta escala |")
    lines.append("")
    lines.append("## Eixo B - zeta(3) e composicao")
    lines.append("")
    lines.append("| prioridade | dominio | papel | regra de uso |")
    lines.append("|---|---|---|---|")
    lines.append("| P1 | `M2310 q2 cofactor` | fronteira explicativa | explicar `Omega=1` contra `Omega=2` |")
    lines.append("| P1 | `M2310 quadratico_spf` | controle operacional | comparar qualquer novo dominio de `zeta(3)` |")
    lines.append("| P2 | `M30030 q2 cofactor` | lupa de fronteira | refinar classe `1` quando houver suporte |")
    lines.append("| P2 | `M210 cubico_spf` | controle compacto | manter alinhamento com a camada Cubica |")
    lines.append("| P3 | `M2310 cubico_spf` | fragmentado | usar apenas com suporte adaptativo |")
    lines.append("| P4 | `produto/cofactor` direto | limite diagnostico | nao tratar como controle final |")
    lines.append("")
    lines.append("## Protocolo padrao a partir da v2")
    lines.append("")
    lines.append("Toda nova analise de dominio deve responder nesta ordem:")
    lines.append("")
    lines.append("```text")
    lines.append("1. O que aparece em Q2310 sem SPF/cofactor?")
    lines.append("2. O efeito sobrevive ao separar squarefree e nao-squarefree?")
    lines.append("3. Se for zeta(3), q2 cofactor explica a fronteira?")
    lines.append("4. quadratico_spf melhora o controle operacional?")
    lines.append("5. Q30030/M30030 adiciona detalhe com suporte suficiente?")
    lines.append("```")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append("A prioridade v2 nao descarta `M2310 quadratico_spf`; ela reposiciona o dominio.")
    lines.append("")
    lines.append("```text")
    lines.append("Q2310:")
    lines.append("  melhor base natural dos primos.")
    lines.append("")
    lines.append("M2310 q2 cofactor:")
    lines.append("  melhor explicacao da fronteira zeta(3).")
    lines.append("")
    lines.append("M2310 quadratico_spf:")
    lines.append("  melhor controle operacional quando SPF ja esta disponivel.")
    lines.append("")
    lines.append("Q30030/M30030:")
    lines.append("  lupa local, nao base principal.")
    lines.append("```")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    metrics = validate_inputs()
    report = build_report(metrics)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "prioridades_dominios_v2_2026-05-09.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
