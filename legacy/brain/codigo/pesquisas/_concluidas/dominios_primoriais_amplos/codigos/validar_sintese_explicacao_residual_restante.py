#!/usr/bin/env python3
"""
Valida a sintese de explicadores candidatos para o residual corrigido restante.

Esta validacao nao cria uma nova metrica empirica pesada. Ela consolida
resultados ja validados em frentes relacionadas e verifica se sustentam a
hipotese:

  residual_restante ~= efeitos de gaps + hiperplanos parciais + carries,
  nao explicado apenas por densidade local de primos.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/validar_sintese_explicacao_residual_restante.py
"""

from __future__ import annotations

from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
NOVA_PESQUISA = ROOT.parents[1]
RESULTS = ROOT / "resultados"

SOURCES = {
    "residual_condicionado": ROOT / "resultados/residual_corrigido_p2_condicionado_2026-05-10.md",
    "p9_gap_sqfree": NOVA_PESQUISA / "pesquisas/relacao_quadrado_primo/resultados/p9_deep_gap_sqfree_2026-05-10.md",
    "p14_bacias": NOVA_PESQUISA / "pesquisas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md",
    "c10_hiperplanos": NOVA_PESQUISA / "pesquisas/contadores_primoriais/resultados/c10_assinatura_hiperplanos_2026-05-10.md",
    "c11_parcial": NOVA_PESQUISA / "pesquisas/contadores_primoriais/resultados/c11_assinatura_parcial_2026-05-10.md",
    "roda_correlacao": NOVA_PESQUISA / "pesquisas/ponte_mat_cs/resultados/resultado_roda_vs_correlacao.md",
    "fase1_decomp": NOVA_PESQUISA / "pesquisas/ponte_mat_cs/resultados/resultado_fase1_decomposicao.md",
}


def read(path: Path) -> str:
    if not path.exists():
        raise FileNotFoundError(path)
    return path.read_text(encoding="utf-8")


def must_float(pattern: str, text: str, label: str) -> float:
    match = re.search(pattern, text, re.MULTILINE)
    if not match:
        raise ValueError(f"Padrao nao encontrado: {label}")
    return float(match.group(1).replace(",", "."))


def contains(text: str, needle: str, label: str) -> bool:
    if needle not in text:
        raise ValueError(f"Texto esperado nao encontrado: {label}")
    return True


def validate() -> dict[str, object]:
    residual = read(SOURCES["residual_condicionado"])
    p9 = read(SOURCES["p9_gap_sqfree"])
    p14 = read(SOURCES["p14_bacias"])
    c10 = read(SOURCES["c10_hiperplanos"])
    c11 = read(SOURCES["c11_parcial"])
    roda = read(SOURCES["roda_correlacao"])
    fase1 = read(SOURCES["fase1_decomp"])

    q2310_cos_conditioned = must_float(
        r"\| Q2310 \| 30 \| 100 \| [-0-9.]+ \| [-0-9.]+ \| [-0-9.]+ \| [-0-9.]+ \| ([0-9.]+) \|",
        residual,
        "Q2310 cos condicionado",
    )
    q30030_cos_conditioned = must_float(
        r"\| Q30030 \| 180 \| 100 \| [-0-9.]+ \| [-0-9.]+ \| [-0-9.]+ \| [-0-9.]+ \| ([0-9.]+) \|",
        residual,
        "Q30030 cos condicionado",
    )
    p9_error = must_float(r"Erro medio \(medido - teorico\): \*\*([0-9.]+)\*\*", p9, "P9 erro medio")
    c10_load_corr = must_float(r"Pearson\(`load`, primos/giro\) \| (-?[0-9.]+) \|", c10, "C10 load corr")
    c10_gap_gain = must_float(r"\| `load \+ collision \+ gap_anterior` \| [0-9.]+ \| ([0-9.]+)% \|", c10, "C10 ganho gap")
    c11_q223_exact = must_float(r"\| 223 \| 45 \| -?[0-9.]+ \| -?[0-9.]+ \| ([0-9.]+)% \|", c11, "C11 Q223 exatos")
    c11_q223_gain = must_float(r"\| 223 \| [0-9.]+% \| ([0-9.]+)% \|", c11, "C11 Q223 dead melhoria")
    roda_extra = must_float(r"Correla..es extras:\s+([0-9.]+)%", roda, "correlacoes extras")
    r_crivo_limit = must_float(r"Limite: R_crivo . (-?[0-9.]+)", fase1, "R_crivo limite")

    contains(p14, "Posicoes frageis sao MAIS squarefree", "P14 fragilidade squarefree")
    contains(fase1, "NEGATIVA", "Fase1 autocorrelacao")

    checks = {
        "densidade_local_insuficiente": q2310_cos_conditioned < 0.5 and q30030_cos_conditioned < 0.5,
        "gap_explica_squarefree": p9_error < 0.01,
        "hiperplanos_fortes": c10_load_corr < -0.6,
        "hiperplanos_melhoram_gap": c10_gap_gain > 10.0,
        "assinatura_parcial_util": c11_q223_exact > 50.0 and c11_q223_gain > 6.0,
        "correlacao_extra_estavel": roda_extra > 20.0 and r_crivo_limit < -0.01,
    }

    return {
        "metrics": {
            "q2310_cos_conditioned": q2310_cos_conditioned,
            "q30030_cos_conditioned": q30030_cos_conditioned,
            "p9_error_mean": p9_error,
            "c10_load_corr": c10_load_corr,
            "c10_gap_gain_percent": c10_gap_gain,
            "c11_q223_exact_percent": c11_q223_exact,
            "c11_q223_dead_gain_percent": c11_q223_gain,
            "roda_extra_percent": roda_extra,
            "r_crivo_limit": r_crivo_limit,
        },
        "checks": checks,
        "status": all(checks.values()),
    }


def build_report(data: dict[str, object]) -> str:
    metrics = data["metrics"]
    checks = data["checks"]
    lines: list[str] = []
    lines.append("# Sintese de Explicadores do Residual Restante")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.")
    lines.append("> Assistencia tecnica: Codex, organizando validacao de sintese a partir de resultados locais.")
    lines.append("> Validacao: `../codigos/validar_sintese_explicacao_residual_restante.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Fontes verificadas")
    lines.append("")
    for name, path in SOURCES.items():
        lines.append(f"- `{name}`: `{path.relative_to(NOVA_PESQUISA)}`")
    lines.append("")
    lines.append("## Metricas extraidas")
    lines.append("")
    lines.append("| metrica | valor | leitura |")
    lines.append("|---|---:|---|")
    lines.append(f"| cos condicionado Q2310 | {metrics['q2310_cos_conditioned']:.6f} | densidade local ainda fraca |")
    lines.append(f"| cos condicionado Q30030 | {metrics['q30030_cos_conditioned']:.6f} | lupa amplia, mas nao estabiliza |")
    lines.append(f"| erro medio P9 gap-squarefree | {metrics['p9_error_mean']:.6f} | gaps explicam contaminacao squarefree |")
    lines.append(f"| C10 corr load vs primos/giro | {metrics['c10_load_corr']:.6f} | hiperplanos/ponteiros explicam fertilidade local |")
    lines.append(f"| C10 ganho gap com load+collision+gap anterior | {metrics['c10_gap_gain_percent']:.2f}% | gaps dependem de geometria local |")
    lines.append(f"| C11 giros exatos com Q=223 | {metrics['c11_q223_exact_percent']:.2f}% | assinatura parcial ja captura muita estrutura |")
    lines.append(f"| C11 melhoria dead Q=223 | {metrics['c11_q223_dead_gain_percent']:.2f}% | hiperplanos parciais sao explicador util |")
    lines.append(f"| correlacoes extras alem da roda | {metrics['roda_extra_percent']:.2f}% | residual nao vem so da roda |")
    lines.append(f"| limite R_crivo | {metrics['r_crivo_limit']:.6f} | crivo progressivo deixa assinatura persistente |")
    lines.append("")
    lines.append("## Checks")
    lines.append("")
    lines.append("| check | status |")
    lines.append("|---|---|")
    for name, ok in checks.items():
        lines.append(f"| {name} | {'OK' if ok else 'FALHOU'} |")
    lines.append("")
    lines.append("## Conclusao operacional")
    lines.append("")
    if data["status"]:
        lines.append("A sintese e sustentada pelos resultados existentes: o residual restante nao deve ser modelado apenas por densidade local; os candidatos mais fortes sao gaps, hiperplanos parciais e acoplamento entre niveis.")
    else:
        lines.append("A sintese ficou parcialmente sustentada; algum check falhou e deve ser reavaliado antes de promover a hipotese.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    data = validate()
    report = build_report(data)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "sintese_explicacao_residual_restante_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0 if data["status"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
