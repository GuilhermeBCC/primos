#!/usr/bin/env python3
"""
Comparativo beta para investigar quais dominios intrinsecos revelam melhor
a distribuicao dos primos.

Importante:
  Este script NAO usa SPF como caracteristica de entrada. SPF revela a
  composicao de um numero e, portanto, mede compostos/semiprimos melhor do que
  a natureza dos primos antes da fatoracao.

Universo:
  candidatos coprimos a 2310.

Label:
  primo vs composto.

Dominios:
  - roda: r mod M
  - quadratico: r^2 mod M
  - cubico: r^3 mod M
  - assinatura_potencias: (r^2 mod M, r^3 mod M)
  - extensao_2adica: n mod 16, n mod 32
  - quadratico_2adico: (r^2 mod M, n mod 16)
  - cubico_2adico: (r^3 mod M, n mod 16)
  - giro_casa_16: ((n // M) mod 16, r mod M)

Uso:
  python3 comparativo_natureza_primos_beta.py [LIMIT] [TRAIN_END]

Padrao:
  LIMIT=10000000, TRAIN_END=5000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from pathlib import Path
import sys

from analise_cruzada_quadratico_produto import sieve_spf, units


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_LIMIT = 10_000_000
DEFAULT_TRAIN_END = 5_000_000
MODULES = (30, 210, 2310)
BASE_MODULE = 2310
MIN_TOTAL = {
    30: 1_000,
    210: 250,
    2310: 50,
    "global": 1_000,
}


def is_common_candidate(n: int, common_units: set[int]) -> bool:
    return n % BASE_MODULE in common_units


def prime_update(counter: Counter, is_prime: bool) -> None:
    counter["total"] += 1
    if is_prime:
        counter["prime"] += 1
    else:
        counter["composite"] += 1


def prime_share(counter: Counter) -> float:
    return counter["prime"] / counter["total"] if counter["total"] else 0.0


def weighted_prime_bucket(rows: list[tuple[float, Counter]], fraction: float, reverse: bool) -> float:
    ordered = sorted(rows, key=lambda row: row[0], reverse=reverse)
    total = sum(counter["total"] for _, counter in ordered)
    if total == 0:
        return 0.0
    target = max(1.0, total * fraction)
    used = 0.0
    primes = 0.0
    for _, counter in ordered:
        if used >= target:
            break
        take = min(counter["total"], target - used)
        primes += take * prime_share(counter)
        used += take
    return primes / used if used else 0.0


def domain_keys(n: int, m: int) -> dict[str, object]:
    r = n % m
    q = pow(r, 2, m)
    c = pow(r, 3, m)
    return {
        f"M{m} roda": r,
        f"M{m} quadratico": q,
        f"M{m} cubico": c,
        f"M{m} assinatura_potencias": (q, c),
        f"M{m} quadratico_2adico16": (q, n % 16),
        f"M{m} cubico_2adico16": (c, n % 16),
        f"M{m} giro_casa_16": ((n // m) % 16, r),
    }


def global_keys(n: int) -> dict[str, object]:
    return {
        "2adico16": n % 16,
        "2adico32": n % 32,
        "2adico64": n % 64,
        "faixa_mod_logica_30x16": n % (30 * 16),
        "faixa_mod_logica_210x16": n % (210 * 16),
    }


def all_domain_labels() -> list[str]:
    labels: list[str] = []
    for m in MODULES:
        sample = domain_keys(1, m)
        labels.extend(sample)
    labels.extend(global_keys(1))
    return labels


def min_total_for(label: str) -> int:
    if label.startswith("M30 "):
        return MIN_TOTAL[30]  # type: ignore[index]
    if label.startswith("M210 "):
        return MIN_TOTAL[210]  # type: ignore[index]
    if label.startswith("M2310 "):
        return MIN_TOTAL[2310]  # type: ignore[index]
    return MIN_TOTAL["global"]  # type: ignore[index]


def iter_candidate_keys(n: int) -> dict[str, object]:
    keys: dict[str, object] = {}
    for m in MODULES:
        keys.update(domain_keys(n, m))
    keys.update(global_keys(n))
    return keys


def train_scores(train_end: int, is_prime: list[bool]) -> tuple[dict[str, dict[str, object]], float, int]:
    common_units = set(units(BASE_MODULE))
    global_counter: Counter = Counter()
    counters: dict[str, dict[object, Counter]] = {label: defaultdict(Counter) for label in all_domain_labels()}

    for n in range(2, train_end + 1):
        if not is_common_candidate(n, common_units):
            continue
        label_is_prime = is_prime[n]
        prime_update(global_counter, label_is_prime)
        for label, key in iter_candidate_keys(n).items():
            prime_update(counters[label][key], label_is_prime)

    baseline = prime_share(global_counter)
    trained: dict[str, dict[str, object]] = {}
    for label, by_key in counters.items():
        min_total = min_total_for(label)
        scores = {
            key: prime_share(counter) - baseline
            for key, counter in by_key.items()
            if counter["total"] >= min_total
        }
        trained[label] = {
            "scores": scores,
            "cells": len(scores),
            "min_total": min_total,
        }
    return trained, baseline, global_counter["total"]


def summarize(rows_by_score: dict[float, Counter], counts: Counter, global_total: int) -> dict[str, float]:
    rows = list(rows_by_score.items())
    baseline = prime_share(counts)
    top = weighted_prime_bucket(rows, 0.10, reverse=True)
    bottom = weighted_prime_bucket(rows, 0.10, reverse=False)
    return {
        "total": float(counts["total"]),
        "coverage": counts["total"] / global_total if global_total else 0.0,
        "baseline": baseline,
        "top": top,
        "bottom": bottom,
        "spread": top - bottom,
        "lift_top": top - baseline,
        "lift_bottom": bottom - baseline,
    }


def evaluate(limit: int, train_end: int, trained: dict[str, dict[str, object]], is_prime: list[bool]) -> dict[str, object]:
    common_units = set(units(BASE_MODULE))
    global_counter: Counter = Counter()
    counts_by_label: dict[str, Counter] = {label: Counter() for label in trained}
    by_score: dict[str, dict[float, Counter]] = {label: defaultdict(Counter) for label in trained}

    combo_counts: Counter = Counter()
    combo_by_score: dict[float, Counter] = defaultdict(Counter)
    intrinsic_best_counts: Counter = Counter()
    intrinsic_best_by_score: dict[float, Counter] = defaultdict(Counter)
    hist_available: Counter = Counter()

    best_labels = {
        "M210 quadratico",
        "M210 cubico",
        "M210 assinatura_potencias",
        "M210 quadratico_2adico16",
        "M210 giro_casa_16",
    }

    for n in range(train_end + 1, limit + 1):
        if not is_common_candidate(n, common_units):
            continue
        label_is_prime = is_prime[n]
        prime_update(global_counter, label_is_prime)

        values: list[float] = []
        best_values: list[float] = []
        for label, key in iter_candidate_keys(n).items():
            scores = trained[label]["scores"]  # type: ignore[assignment]
            if key not in scores:
                continue
            value = scores[key]
            values.append(value)
            prime_update(counts_by_label[label], label_is_prime)
            prime_update(by_score[label][value], label_is_prime)
            if label in best_labels:
                best_values.append(value)

        hist_available[len(values)] += 1
        if values:
            score = sum(values) / len(values)
            prime_update(combo_counts, label_is_prime)
            prime_update(combo_by_score[score], label_is_prime)
        if best_values:
            score = sum(best_values) / len(best_values)
            prime_update(intrinsic_best_counts, label_is_prime)
            prime_update(intrinsic_best_by_score[score], label_is_prime)

    global_total = global_counter["total"]
    individual = {
        label: summarize(by_score[label], counts, global_total)
        for label, counts in counts_by_label.items()
    }
    return {
        "global": global_counter,
        "individual": individual,
        "combo_all": summarize(combo_by_score, combo_counts, global_total),
        "combo_intrinsic_best": summarize(intrinsic_best_by_score, intrinsic_best_counts, global_total),
        "hist_available": hist_available,
    }


def markdown(limit: int, train_end: int, train_baseline: float, train_total: int, trained: dict[str, dict[str, object]], result: dict[str, object]) -> str:
    global_counter = result["global"]  # type: ignore[assignment]
    individual = result["individual"]  # type: ignore[assignment]
    hist_available = result["hist_available"]  # type: ignore[assignment]
    lines: list[str] = []
    lines.append("# Comparativo Beta — Natureza dos Primos")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validação: `../codigos/comparativo_natureza_primos_beta.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Treino: `[2, {train_end}]`, restrito a candidatos coprimos a `{BASE_MODULE}`.")
    lines.append(f"- Teste: `[{train_end + 1}, {limit}]`, restrito a candidatos coprimos a `{BASE_MODULE}`.")
    lines.append("- Label: primo vs composto.")
    lines.append("- Características proibidas nesta análise: `SPF`, cofactor ou qualquer informação de fatoração.")
    lines.append("- Objetivo: medir quais domínios intrínsecos de `n` revelam melhor a distribuição dos primos.")
    lines.append(f"- Linha-base do treino: `{train_baseline:.6f}` em `{train_total}` candidatos.")
    lines.append(f"- Linha-base do teste: `{prime_share(global_counter):.6f}` em `{global_counter['total']}` candidatos.")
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
        lines.append(
            f"| {label} | {stats['coverage']:.6f} | {stats['baseline']:.6f} | {stats['top']:.6f} | "
            f"{stats['lift_top']:.6f} | {stats['bottom']:.6f} | {stats['lift_bottom']:.6f} | {stats['spread']:.6f} |"
        )
    lines.append("")

    lines.append("## Combinações intrínsecas")
    lines.append("")
    lines.append("| combinação | cobertura | baseline coberta | top 10% | lift top | bottom 10% | lift bottom | spread |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|")
    for label, stats in (("todos os domínios intrínsecos", result["combo_all"]), ("seleção M210 intrínseca", result["combo_intrinsic_best"])):
        lines.append(
            f"| {label} | {stats['coverage']:.6f} | {stats['baseline']:.6f} | {stats['top']:.6f} | "
            f"{stats['lift_top']:.6f} | {stats['bottom']:.6f} | {stats['lift_bottom']:.6f} | {stats['spread']:.6f} |"
        )
    lines.append("")

    lines.append("## Histograma de scores disponíveis")
    lines.append("")
    lines.append("| quantidade de domínios com score | candidatos no teste |")
    lines.append("|---:|---:|")
    for count in sorted(hist_available):
        lines.append(f"| {count} | {hist_available[count]} |")
    lines.append("")

    lines.append("## Leitura")
    lines.append("")
    lines.append("- Se os spreads forem pequenos, os domínios modulares intrínsecos estão revelando simetria/equidistribuição, não um seletor forte de primalidade.")
    lines.append("- Um domínio que usa SPF pode separar compostos, mas não deve ser confundido com domínio intrínseco dos primos.")
    lines.append("- Se extensões 2-ádicas ou Giro × Casa superarem potência pura, a geometria relevante pode estar em refinamentos do giro e não apenas em `r^a mod M`.")
    lines.append("- O melhor domínio para a natureza dos primos deve explicar primos sem consultar fatoração dos compostos.")
    lines.append("")
    lines.append("## Próxima ação")
    lines.append("")
    lines.append("Comparar estes spreads com os domínios SPF já medidos e separar formalmente `domínios de primalidade` de `domínios de composição`.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_LIMIT
    train_end = int(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_TRAIN_END
    if not 2 <= train_end < limit:
        raise ValueError("TRAIN_END deve ser maior ou igual a 2 e menor que LIMIT")

    _, is_prime = sieve_spf(limit)
    trained, train_baseline, train_total = train_scores(train_end, is_prime)
    result = evaluate(limit, train_end, trained, is_prime)
    report = markdown(limit, train_end, train_baseline, train_total, trained, result)
    out = RESULTS / f"comparativo_natureza_primos_beta_train{train_end}_test{limit}_2026-05-08.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
