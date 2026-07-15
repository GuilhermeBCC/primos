#!/usr/bin/env python3
"""
Consolida as prioridades atuais da pesquisa por dominios.

Esta validacao nao cria uma metrica nova. Ela fixa regras de decisao sobre
resultados ja medidos nos relatorios anteriores, para orientar os proximos
passos sem repetir dominios que ja apresentaram baixo retorno.

Uso:
  python3 definir_prioridades_dominios.py
"""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"


@dataclass(frozen=True)
class Evidence:
    domain: str
    class_name: str
    primary_metric: str
    value: float
    coverage: float | None
    support: float | None
    verdict: str
    reason: str
    source: str


EVIDENCE = [
    Evidence(
        domain="M2310 quadratico_spf",
        class_name="composicao operacional",
        primary_metric="score robusto externo",
        value=0.985637,
        coverage=0.990664,
        support=21.0,
        verdict="P1",
        reason="melhor controle operacional de zeta(3), alta separacao e alta cobertura",
        source="fronteira_m30030_cofactor_2026-05-09.md",
    ),
    Evidence(
        domain="M2310 q2 cofactor",
        class_name="fronteira estrutural",
        primary_metric="Omega=2 fora classe 1",
        value=0.965747,
        coverage=1.0,
        support=8473.0,
        verdict="P1",
        reason="explica a fronteira 1 contra 29 e sustenta a leitura do quadratico_spf",
        source="mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md",
    ),
    Evidence(
        domain="M30030 q2 cofactor",
        class_name="lente diagnostica",
        primary_metric="Omega=2 fora classe 1",
        value=0.993312,
        coverage=1.0,
        support=511.0,
        verdict="P2",
        reason="melhora pureza conceitual, mas perde suporte frente a M2310",
        source="fronteira_m30030_cofactor_2026-05-09.md",
    ),
    Evidence(
        domain="M210 cubico_spf",
        class_name="controle compacto cubico",
        primary_metric="score robusto suporte adaptativo",
        value=0.953947,
        coverage=0.998468,
        support=760.3,
        verdict="P2",
        reason="controle compacto alinhado a camada cubica, com score proximo ao melhor",
        source="ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md",
    ),
    Evidence(
        domain="M210 quadratico_spf",
        class_name="controle misto estavel",
        primary_metric="score robusto suporte adaptativo",
        value=0.878775,
        coverage=1.0,
        support=288.0,
        verdict="P2",
        reason="controle regular para comparacao e estabilidade, abaixo dos lideres",
        source="ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md",
    ),
    Evidence(
        domain="M30030 quadratico_spf",
        class_name="controle fragmentado",
        primary_metric="score robusto externo",
        value=0.938311,
        coverage=0.939433,
        support=4.0,
        verdict="P3",
        reason="spread alto, mas cobertura e mediana de suporte caem por fragmentacao",
        source="fronteira_m30030_cofactor_2026-05-09.md",
    ),
    Evidence(
        domain="M2310 cubico_spf",
        class_name="controle fragmentado",
        primary_metric="cobertura kfold interno",
        value=0.636381,
        coverage=0.636381,
        support=None,
        verdict="P3",
        reason="fragmenta em M2310 e perde cobertura na camada zeta(3)",
        source="kfold_interno_bolha200_cubica_W8_2026-05-08.md",
    ),
    Evidence(
        domain="quadratico_classe puro",
        class_name="intrinseco modular",
        primary_metric="spread classe pura M2310",
        value=0.003083,
        coverage=1.0,
        support=None,
        verdict="P3",
        reason="geometria util, mas separacao fraca sem SPF/cofactor",
        source="comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md",
    ),
    Evidence(
        domain="cubico_classe puro",
        class_name="intrinseco modular",
        primary_metric="spread classe pura M2310",
        value=0.012907,
        coverage=1.0,
        support=None,
        verdict="P3",
        reason="geometria auxiliar, mas fraca como seletor e instavel em kfold",
        source="comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md",
    ),
    Evidence(
        domain="2adico32",
        class_name="primalidade intrinseca",
        primary_metric="spread",
        value=0.000764,
        coverage=1.0,
        support=None,
        verdict="P4",
        reason="sinal intrinseco pequeno; manter como controle negativo",
        source="comparativo_natureza_primos_beta_train5000000_test10000000_2026-05-08.md",
    ),
    Evidence(
        domain="Giro x Casa",
        class_name="primalidade intrinseca",
        primary_metric="spread",
        value=-0.010683,
        coverage=1.0,
        support=None,
        verdict="P4",
        reason="nao mostrou separacao positiva nesta escala",
        source="comparativo_natureza_primos_beta_train5000000_test10000000_2026-05-08.md",
    ),
    Evidence(
        domain="produto/cofactor",
        class_name="limite diagnostico",
        primary_metric="spread comparativo",
        value=0.346865,
        coverage=0.660055,
        support=None,
        verdict="P4",
        reason="forte como diagnostico, mas usa cofactor de forma direta demais para controle final",
        source="comparativo_dominios_com_cubica_beta_train5000000_test10000000_2026-05-08.md",
    ),
]


def validate_priorities() -> None:
    by_domain = {row.domain: row for row in EVIDENCE}

    assert by_domain["M2310 quadratico_spf"].value > by_domain["M30030 quadratico_spf"].value
    assert by_domain["M2310 quadratico_spf"].coverage > by_domain["M30030 quadratico_spf"].coverage
    assert by_domain["M30030 q2 cofactor"].value > by_domain["M2310 q2 cofactor"].value
    assert by_domain["M30030 q2 cofactor"].support < by_domain["M2310 q2 cofactor"].support
    assert by_domain["quadratico_classe puro"].value < 0.02
    assert by_domain["cubico_classe puro"].value < 0.02
    assert by_domain["2adico32"].value < 0.001
    assert by_domain["Giro x Casa"].value < 0.0


def rows_for(verdict: str) -> list[Evidence]:
    return [row for row in EVIDENCE if row.verdict == verdict]


def table(rows: list[Evidence]) -> list[str]:
    lines = [
        "| dominio | classe | metrica | valor | cobertura | suporte | motivo | fonte |",
        "|---|---|---|---:|---:|---:|---|---|",
    ]
    for row in rows:
        coverage = "" if row.coverage is None else f"{row.coverage:.6f}"
        support = "" if row.support is None else f"{row.support:.2f}"
        lines.append(
            f"| `{row.domain}` | {row.class_name} | {row.primary_metric} | "
            f"{row.value:.6f} | {coverage} | {support} | {row.reason} | `{row.source}` |"
        )
    return lines


def build_report() -> str:
    lines: list[str] = []
    lines.append("# Prioridades Atuais dos Dominios")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/definir_prioridades_dominios.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Regra de decisao")
    lines.append("")
    lines.append("- `P1`: frente principal, deve guiar os proximos testes.")
    lines.append("- `P2`: frente de apoio, usada para controle, compactacao ou diagnostico.")
    lines.append("- `P3`: manter em observacao, sem gastar ciclos ate surgir pergunta especifica.")
    lines.append("- `P4`: congelar como controle negativo ou limite diagnostico.")
    lines.append("")
    lines.append("## P1 - Prioridade principal")
    lines.append("")
    lines.extend(table(rows_for("P1")))
    lines.append("")
    lines.append("## P2 - Apoio ativo")
    lines.append("")
    lines.extend(table(rows_for("P2")))
    lines.append("")
    lines.append("## P3 - Observacao")
    lines.append("")
    lines.extend(table(rows_for("P3")))
    lines.append("")
    lines.append("## P4 - Congelados")
    lines.append("")
    lines.extend(table(rows_for("P4")))
    lines.append("")
    lines.append("## Fila recomendada")
    lines.append("")
    lines.append("1. Testar hierarquia `M2310 -> M30030` para refinar a impureza da classe `1`.")
    lines.append("2. Usar `M2310 quadratico_spf` como controle operacional padrao de `zeta(3)`.")
    lines.append("3. Manter `M210 cubico_spf` como controle compacto cubico.")
    lines.append("4. Usar `M30030 q2 cofactor` apenas como lente diagnostica ate novo teste de suporte.")
    lines.append("5. Congelar classes puras, `2adico32`, `Giro x Casa`, `produto/cofactor` e `M2310 cubico_spf` como frentes principais.")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append("A pesquisa deve seguir centrada na fronteira quadratica do cofactor em `zeta(3)`, com `M2310 quadratico_spf` como controle operacional e `M30030` como lente de refinamento da classe `1`.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    validate_priorities()
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "prioridades_dominios_2026-05-09.md"
    report = build_report()
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
