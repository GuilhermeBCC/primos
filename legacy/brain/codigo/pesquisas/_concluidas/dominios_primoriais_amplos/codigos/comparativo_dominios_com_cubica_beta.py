#!/usr/bin/env python3
"""
Comparativo beta incorporando Elevacao Cubica aos outros dominios.

Treino e teste usam o mesmo universo comum:
  compostos coprimos a 2310.

Dominios comparados, para M em {30, 210, 2310}:
  - roda_spf:       (r mod M, SPF mod M)
  - quadratico_spf: (r^2 mod M, SPF mod M)
  - cubico_spf:     (r^3 mod M, SPF mod M)
  - produto:        (SPF mod M, cofactor mod M)

O score de cada chave e aprendido no treino:
  score = share_semiprimo(chave) - baseline_treino

Uso:
  python3 comparativo_dominios_com_cubica_beta.py [LIMIT] [TRAIN_END]

Padrao:
  LIMIT=10000000, TRAIN_END=5000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from pathlib import Path
import sys

from analise_cruzada_quadratico_produto import omega_with_multiplicity, sieve_spf, units
from classificador_portais_holdout import share, update, weighted_bucket


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_LIMIT = 10_000_000
DEFAULT_TRAIN_END = 5_000_000
MODULES = (30, 210, 2310)
DOMAINS = ("roda_spf", "quadratico_spf", "cubico_spf", "produto")
MIN_TOTAL = {
    30: {"roda_spf": 500, "quadratico_spf": 500, "cubico_spf": 500, "produto": 500},
    210: {"roda_spf": 500, "quadratico_spf": 500, "cubico_spf": 500, "produto": 250},
    2310: {"roda_spf": 100, "quadratico_spf": 250, "cubico_spf": 250, "produto": 50},
}


def is_common_candidate(n: int, is_prime: list[bool], common_units: set[int]) -> bool:
    return n % 2310 in common_units and not is_prime[n]


def key_for(domain: str, m: int, n: int, spf: list[int]) -> object:
    r = n % m
    p = spf[n]
    p_mod = p % m
    cofactor_mod = (n // p) % m
    if domain == "roda_spf":
        return (r, p_mod)
    if domain == "quadratico_spf":
        return (pow(r, 2, m), p_mod)
    if domain == "cubico_spf":
        return (pow(r, 3, m), p_mod)
    if domain == "produto":
        return (p_mod, cofactor_mod)
    raise ValueError(f"Dominio desconhecido: {domain}")


def label_for(m: int, domain: str) -> str:
    return f"M{m} {domain}"


def train(limit: int, spf: list[int], is_prime: list[bool]) -> tuple[dict[str, dict[str, object]], float, int]:
    common_units = set(units(2310))
    global_counts: Counter = Counter()
    counters: dict[str, dict[object, Counter]] = {
        label_for(m, domain): defaultdict(Counter)
        for m in MODULES
        for domain in DOMAINS
    }

    for n in range(2, limit + 1):
        if not is_common_candidate(n, is_prime, common_units):
            continue
        is_semiprime = omega_with_multiplicity(n, spf) == 2
        update(global_counts, is_semiprime)
        for m in MODULES:
            for domain in DOMAINS:
                update(counters[label_for(m, domain)][key_for(domain, m, n, spf)], is_semiprime)

    baseline = share(global_counts)
    trained: dict[str, dict[str, object]] = {}
    for m in MODULES:
        for domain in DOMAINS:
            label = label_for(m, domain)
            min_total = MIN_TOTAL[m][domain]
            scores = {
                key: share(counter) - baseline
                for key, counter in counters[label].items()
                if counter["total"] >= min_total
            }
            trained[label] = {
                "m": m,
                "domain": domain,
                "min_total": min_total,
                "scores": scores,
                "cells": len(scores),
            }
    return trained, baseline, global_counts["total"]


def evaluate(limit: int, train_end: int, trained: dict[str, dict[str, object]], spf: list[int], is_prime: list[bool]) -> dict[str, object]:
    common_units = set(units(2310))
    global_counts: Counter = Counter()
    counts_by_label: dict[str, Counter] = {label: Counter() for label in trained}
    by_score: dict[str, dict[float, Counter]] = {label: defaultdict(Counter) for label in trained}

    combo_all_counts: Counter = Counter()
    combo_all_by_score: dict[float, Counter] = defaultdict(Counter)
    combo_best_counts: Counter = Counter()
    combo_best_by_score: dict[float, Counter] = defaultdict(Counter)
    hist_available: Counter = Counter()

    for n in range(train_end + 1, limit + 1):
        if not is_common_candidate(n, is_prime, common_units):
            continue
        is_semiprime = omega_with_multiplicity(n, spf) == 2
        update(global_counts, is_semiprime)

        values: list[float] = []
        best_values: list[float] = []
        for label, model in trained.items():
            m = int(model["m"])
            domain = str(model["domain"])
            scores = model["scores"]  # type: ignore[assignment]
            key = key_for(domain, m, n, spf)
            if key not in scores:
                continue
            value = scores[key]
            values.append(value)
            update(counts_by_label[label], is_semiprime)
            update(by_score[label][value], is_semiprime)
            if label in {"M30 cubico_spf", "M210 cubico_spf", "M210 produto", "M2310 cubico_spf"}:
                best_values.append(value)

        hist_available[len(values)] += 1
        if values:
            score = sum(values) / len(values)
            update(combo_all_counts, is_semiprime)
            update(combo_all_by_score[score], is_semiprime)
        if best_values:
            score = sum(best_values) / len(best_values)
            update(combo_best_counts, is_semiprime)
            update(combo_best_by_score[score], is_semiprime)

    def summarize(rows_by_score: dict[float, Counter], counts: Counter) -> dict[str, float]:
        rows = list(rows_by_score.items())
        baseline = share(counts)
        top = weighted_bucket(rows, 0.10, reverse=True)
        bottom = weighted_bucket(rows, 0.10, reverse=False)
        return {
            "total": float(counts["total"]),
            "coverage": counts["total"] / global_counts["total"] if global_counts["total"] else 0.0,
            "baseline": baseline,
            "top": top,
            "bottom": bottom,
            "spread": top - bottom,
        }

    individual = {
        label: summarize(by_score[label], counts)
        for label, counts in counts_by_label.items()
    }
    return {
        "global": global_counts,
        "individual": individual,
        "combo_all": summarize(combo_all_by_score, combo_all_counts),
        "combo_selected": summarize(combo_best_by_score, combo_best_counts),
        "hist_available": hist_available,
    }


def markdown(limit: int, train_end: int, train_baseline: float, train_total: int, trained: dict[str, dict[str, object]], result: dict[str, object]) -> str:
    global_counts = result["global"]  # type: ignore[assignment]
    individual = result["individual"]  # type: ignore[assignment]
    hist_available = result["hist_available"]  # type: ignore[assignment]
    lines: list[str] = []
    lines.append("# Comparativo Beta — Domínios com Elevação Cúbica")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validação: `../codigos/comparativo_dominios_com_cubica_beta.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Treino: `[2, {train_end}]`, restrito a compostos coprimos a `2310`.")
    lines.append(f"- Teste: `[{train_end + 1}, {limit}]`, restrito a compostos coprimos a `2310`.")
    lines.append("- Domínios comparados: roda × SPF, quadrático × SPF, cúbico × SPF e produto/SPF.")
    lines.append(f"- Linha-base do treino comum: `{train_baseline:.6f}` em `{train_total}` compostos.")
    lines.append(f"- Linha-base do teste comum: `{share(global_counts):.6f}` em `{global_counts['total']}` compostos.")
    lines.append("")

    lines.append("## Células treinadas")
    lines.append("")
    lines.append("| domínio | min total | células com score |")
    lines.append("|---|---:|---:|")
    for label, model in trained.items():
        lines.append(f"| {label} | {model['min_total']} | {model['cells']} |")
    lines.append("")

    lines.append("## Resultado individual")
    lines.append("")
    lines.append("| domínio | cobertura | baseline coberta | top 10% | lift top | bottom 10% | lift bottom | spread |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|")
    for label, stats in sorted(individual.items(), key=lambda item: item[1]["spread"], reverse=True):
        baseline = stats["baseline"]
        top = stats["top"]
        bottom = stats["bottom"]
        lines.append(
            f"| {label} | {stats['coverage']:.6f} | {baseline:.6f} | {top:.6f} | "
            f"{top - baseline:.6f} | {bottom:.6f} | {bottom - baseline:.6f} | {stats['spread']:.6f} |"
        )
    lines.append("")

    lines.append("## Combinações")
    lines.append("")
    lines.append("| combinação | cobertura | baseline coberta | top 10% | lift top | bottom 10% | lift bottom | spread |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|")
    for label, stats in (("todos os domínios disponíveis", result["combo_all"]), ("seleção beta cúbica", result["combo_selected"])):
        baseline = stats["baseline"]
        top = stats["top"]
        bottom = stats["bottom"]
        lines.append(
            f"| {label} | {stats['coverage']:.6f} | {baseline:.6f} | {top:.6f} | "
            f"{top - baseline:.6f} | {bottom:.6f} | {bottom - baseline:.6f} | {stats['spread']:.6f} |"
        )
    lines.append("")

    lines.append("## Histograma de scores disponíveis")
    lines.append("")
    lines.append("| quantidade de domínios com score | compostos no teste |")
    lines.append("|---:|---:|")
    for count in sorted(hist_available):
        lines.append(f"| {count} | {hist_available[count]} |")
    lines.append("")

    lines.append("## Leitura")
    lines.append("")
    lines.append("- A comparação mede os domínios no mesmo universo comum, então os spreads são comparáveis entre si.")
    lines.append("- Se `cubico_spf` superar `quadratico_spf` no mesmo módulo, a Elevação Cúbica adiciona uma organização melhor para esse módulo.")
    lines.append("- Se `produto` superar as elevações, o sinal principal ainda está no par SPF/cofactor, e a elevação entra como camada auxiliar.")
    lines.append("- A seleção beta cúbica usa apenas `M30 cubico_spf`, `M210 cubico_spf`, `M210 produto` e `M2310 cubico_spf`; ela deve ser tratada como experimento, não como versão final.")
    lines.append("")
    lines.append("## Próxima ação")
    lines.append("")
    lines.append("Rodar k-fold temporal para confirmar se os melhores domínios do comparativo mantêm ordem em múltiplas janelas.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_LIMIT
    train_end = int(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_TRAIN_END
    if not 2 <= train_end < limit:
        raise ValueError("TRAIN_END deve ser maior ou igual a 2 e menor que LIMIT")

    spf, is_prime = sieve_spf(limit)
    trained, train_baseline, train_total = train(train_end, spf, is_prime)
    result = evaluate(limit, train_end, trained, spf, is_prime)
    report = markdown(limit, train_end, train_baseline, train_total, trained, result)
    out = RESULTS / f"comparativo_dominios_com_cubica_beta_train{train_end}_test{limit}_2026-05-08.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
