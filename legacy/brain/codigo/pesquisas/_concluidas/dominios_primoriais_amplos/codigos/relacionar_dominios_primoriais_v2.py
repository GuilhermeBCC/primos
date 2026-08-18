#!/usr/bin/env python3
"""
Valida a ponte entre dominios_primoriais_v2.md e dominios_primoriais_amplos.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/relacionar_dominios_primoriais_v2.py
"""

from __future__ import annotations

from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PROJECT = ROOT.parents[2]
RESULTS = ROOT / "resultados"

LEGACY = PROJECT / "nova_pesquisa" / "pesquisas" / "teorias" / "dominios_primoriais_v2.md"
PRIORITIES = ROOT / "documentos" / "90_decisoes" / "prioridades_dominios_v2.md"
INTEGRATION = ROOT / "documentos" / "40_estrutura_natural" / "integracao_squarefree_q2310_q30030_v1.md"
ZETA3 = ROOT / "documentos" / "10_elevacoes_zeta" / "reavaliacao_zeta3_m2310_fundo_squarefree_v1.md"


def read(path: Path) -> str:
    if not path.exists():
        raise FileNotFoundError(path)
    return path.read_text(encoding="utf-8")


def require(text: str, needle: str, source: Path) -> None:
    if needle not in text:
        raise AssertionError(f"Trecho nao encontrado em {source}: {needle}")


def build_report() -> str:
    legacy = read(LEGACY)
    priorities = read(PRIORITIES)
    integration = read(INTEGRATION)
    zeta3 = read(ZETA3)

    legacy_terms = [
        "Anatomia dos domínios primoriais",
        "Construção recursiva por translação",
        "Zona segura",
        "Bridge",
        "Intrusos",
        "Bootstrap auto-suficiente",
    ]
    for term in legacy_terms:
        require(legacy, term, LEGACY)

    current_terms = [
        "Q2310:",
        "melhor base natural dos primos",
        "M2310 q2 cofactor:",
        "M2310 quadratico_spf:",
        "Q30030/M30030:",
    ]
    for term in current_terms:
        require(priorities, term, PRIORITIES)

    require(integration, "squarefree/nao-squarefree e o separador de fundo", INTEGRATION)
    require(integration, "Q2310 e o dominio natural de equilibrio", INTEGRATION)
    require(zeta3, "cofactor=1/cofactor!=1 explica a fronteira zeta(3)", ZETA3)

    rows = [
        (
            "roda primorial",
            "fornece o universo de candidatos coprimos",
            "Q2310 mede a geometria natural dentro desse universo",
        ),
        (
            "zona segura",
            "explica onde a roda basta para garantir primalidade",
            "vira criterio para separar fundo estrutural de efeitos estatisticos",
        ),
        (
            "intrusos",
            "explicam compostos que entram no vazio primorial",
            "viram populacao de composicao analisada por SPF/cofactor",
        ),
        (
            "bridge",
            "reduz verificacao usando intrusos ja conhecidos",
            "conecta a teoria mecanica a controles operacionais",
        ),
        (
            "bootstrap",
            "mostra auto-suficiencia da cascata primorial",
            "justifica estudar dominios vizinhos e projecoes",
        ),
        (
            "DNA primorial",
            "registra dependencias entre bases",
            "vira protocolo de projecao Q30 <- Q210 <- Q2310 <- Q30030",
        ),
    ]

    lines: list[str] = []
    lines.append("# Relacao entre dominios_primoriais_v2 e dominios_primoriais_amplos")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/relacionar_dominios_primoriais_v2.py`")
    lines.append("")
    lines.append("## Fontes validadas")
    lines.append("")
    for path in (LEGACY, PRIORITIES, INTEGRATION, ZETA3):
        lines.append(f"- `{path.relative_to(PROJECT)}`")
    lines.append("")
    lines.append("## Mapa de relacao")
    lines.append("")
    lines.append("| conceito em dominios_primoriais_v2 | papel na teoria antiga | papel na pesquisa atual |")
    lines.append("|---|---|---|")
    for old, role_old, role_new in rows:
        lines.append(f"| {old} | {role_old} | {role_new} |")
    lines.append("")
    lines.append("## Resultado")
    lines.append("")
    lines.append("- A pesquisa antiga e a base mecanica: constroi e filtra o vazio primorial.")
    lines.append("- A pesquisa atual e a camada de leitura: mede quais dominios revelam fundo, fronteira e composicao.")
    lines.append("- `Q2310` nasce da roda antiga, mas agora funciona como janela natural do fundo squarefree.")
    lines.append("- `M2310 q2 cofactor` e `M2310 quadratico_spf` usam a mesma base, mas operam no eixo composicional.")
    lines.append("- `Q30030/M30030` continua a cascata primorial, mas entra como lupa local por perda de suporte.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    report = build_report()
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "relacao_dominios_primoriais_v2_2026-05-09.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
