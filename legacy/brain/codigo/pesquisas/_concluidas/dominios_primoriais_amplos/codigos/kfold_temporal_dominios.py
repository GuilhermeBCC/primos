#!/usr/bin/env python3
"""
K-fold temporal para dominios primoriais amplos.

Objetivo:
  Separar estabilidade de dominios de primalidade e dominios de composicao.

Universo comum:
  candidatos/compostos coprimos a 2310, conforme a classe medida.

Classe primalidade:
  - label: primo vs composto
  - caracteristicas proibidas: SPF, cofactor, fatoracao

Classe composicao/misto:
  - label: semiprimo vs composto 3+
  - caracteristicas permitidas: SPF, cofactor

Uso:
  python3 kfold_temporal_dominios.py [LIMIT] [BLOCK_SIZE]

Padrao:
  LIMIT=10000000, BLOCK_SIZE=2000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from dataclasses import dataclass
from pathlib import Path
import math
import sys

from analise_cruzada_quadratico_produto import omega_with_multiplicity, sieve_spf, units


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_LIMIT = 10_000_000
DEFAULT_BLOCK = 2_000_000
BASE_MODULE = 2310

PRIMALITY_DOMAINS = (
    "2adico32",
    "M210 quadratico",
    "M210 cubico",
    "M2310 giro_casa_16",
)

COMPOSITION_DOMAINS = (
    "M210 quadratico_spf",
    "M210 cubico_spf",
    "M210 produto",
    "M2310 quadratico_spf",
)

MIN_TOTAL_PRIMALITY = {
    "2adico32": 500,
    "M210 quadratico": 500,
    "M210 cubico": 500,
    "M2310 giro_casa_16": 50,
}

MIN_TOTAL_COMPOSITION = {
    "M210 quadratico_spf": 250,
    "M210 cubico_spf": 250,
    "M210 produto": 125,
    "M2310 quadratico_spf": 125,
}


@dataclass(frozen=True)
class Fold:
    train_start: int
    train_end: int
    test_start: int
    test_end: int


def make_folds(limit: int, block_size: int) -> list[Fold]:
    blocks: list[tuple[int, int]] = []
    start = 2
    while start <= limit:
        end = min(limit, start + block_size - 1)
        blocks.append((start, end))
        start = end + 1
    return [
        Fold(train_start=a[0], train_end=a[1], test_start=b[0], test_end=b[1])
        for a, b in zip(blocks, blocks[1:])
    ]


def is_common(n: int, common_units: set[int]) -> bool:
    return n % BASE_MODULE in common_units


def binary_update(counter: Counter, positive: bool, positive_key: str, negative_key: str) -> None:
    counter["total"] += 1
    if positive:
        counter[positive_key] += 1
    else:
        counter[negative_key] += 1


def binary_share(counter: Counter, positive_key: str) -> float:
    return counter[positive_key] / counter["total"] if counter["total"] else 0.0


def weighted_bucket(rows: list[tuple[float, Counter]], fraction: float, reverse: bool, positive_key: str) -> float:
    ordered = sorted(rows, key=lambda row: row[0], reverse=reverse)
    total = sum(counter["total"] for _, counter in ordered)
    if total == 0:
        return 0.0
    target = max(1.0, total * fraction)
    used = 0.0
    positives = 0.0
    for _, counter in ordered:
        if used >= target:
            break
        take = min(counter["total"], target - used)
        positives += take * binary_share(counter, positive_key)
        used += take
    return positives / used if used else 0.0


def key_primality(domain: str, n: int) -> object:
    if domain == "2adico32":
        return n % 32
    if domain == "M210 quadratico":
        r = n % 210
        return pow(r, 2, 210)
    if domain == "M210 cubico":
        r = n % 210
        return pow(r, 3, 210)
    if domain == "M2310 giro_casa_16":
        return ((n // 2310) % 16, n % 2310)
    raise ValueError(f"Dominio de primalidade desconhecido: {domain}")


def key_composition(domain: str, n: int, spf: list[int]) -> object:
    p = spf[n]
    if domain == "M210 quadratico_spf":
        r = n % 210
        return (pow(r, 2, 210), p % 210)
    if domain == "M210 cubico_spf":
        r = n % 210
        return (pow(r, 3, 210), p % 210)
    if domain == "M210 produto":
        return (p % 210, (n // p) % 210)
    if domain == "M2310 quadratico_spf":
        r = n % 2310
        return (pow(r, 2, 2310), p % 2310)
    raise ValueError(f"Dominio de composicao desconhecido: {domain}")


def train_primality(fold: Fold, is_prime: list[bool], common_units: set[int]) -> tuple[dict[str, dict[object, float]], dict[str, int], float]:
    global_counts: Counter = Counter()
    counters: dict[str, dict[object, Counter]] = {domain: defaultdict(Counter) for domain in PRIMALITY_DOMAINS}
    for n in range(fold.train_start, fold.train_end + 1):
        if not is_common(n, common_units):
            continue
        positive = is_prime[n]
        binary_update(global_counts, positive, "prime", "composite")
        for domain in PRIMALITY_DOMAINS:
            binary_update(counters[domain][key_primality(domain, n)], positive, "prime", "composite")

    baseline = binary_share(global_counts, "prime")
    scores: dict[str, dict[object, float]] = {}
    cell_counts: dict[str, int] = {}
    for domain, by_key in counters.items():
        min_total = MIN_TOTAL_PRIMALITY[domain]
        domain_scores = {
            key: binary_share(counter, "prime") - baseline
            for key, counter in by_key.items()
            if counter["total"] >= min_total
        }
        scores[domain] = domain_scores
        cell_counts[domain] = len(domain_scores)
    return scores, cell_counts, baseline


def train_composition(fold: Fold, spf: list[int], is_prime: list[bool], common_units: set[int]) -> tuple[dict[str, dict[object, float]], dict[str, int], float]:
    global_counts: Counter = Counter()
    counters: dict[str, dict[object, Counter]] = {domain: defaultdict(Counter) for domain in COMPOSITION_DOMAINS}
    for n in range(fold.train_start, fold.train_end + 1):
        if not is_common(n, common_units) or is_prime[n]:
            continue
        positive = omega_with_multiplicity(n, spf) == 2
        binary_update(global_counts, positive, "semiprime", "composite_3plus")
        for domain in COMPOSITION_DOMAINS:
            binary_update(counters[domain][key_composition(domain, n, spf)], positive, "semiprime", "composite_3plus")

    baseline = binary_share(global_counts, "semiprime")
    scores: dict[str, dict[object, float]] = {}
    cell_counts: dict[str, int] = {}
    for domain, by_key in counters.items():
        min_total = MIN_TOTAL_COMPOSITION[domain]
        domain_scores = {
            key: binary_share(counter, "semiprime") - baseline
            for key, counter in by_key.items()
            if counter["total"] >= min_total
        }
        scores[domain] = domain_scores
        cell_counts[domain] = len(domain_scores)
    return scores, cell_counts, baseline


def evaluate_primality(fold: Fold, scores: dict[str, dict[object, float]], is_prime: list[bool], common_units: set[int]) -> dict[str, dict[str, float]]:
    counts_by_domain: dict[str, Counter] = {domain: Counter() for domain in PRIMALITY_DOMAINS}
    by_score: dict[str, dict[float, Counter]] = {domain: defaultdict(Counter) for domain in PRIMALITY_DOMAINS}
    for n in range(fold.test_start, fold.test_end + 1):
        if not is_common(n, common_units):
            continue
        positive = is_prime[n]
        for domain in PRIMALITY_DOMAINS:
            key = key_primality(domain, n)
            if key not in scores[domain]:
                continue
            value = scores[domain][key]
            binary_update(counts_by_domain[domain], positive, "prime", "composite")
            binary_update(by_score[domain][value], positive, "prime", "composite")
    return summarize_domains(counts_by_domain, by_score, "prime")


def evaluate_composition(fold: Fold, scores: dict[str, dict[object, float]], spf: list[int], is_prime: list[bool], common_units: set[int]) -> dict[str, dict[str, float]]:
    counts_by_domain: dict[str, Counter] = {domain: Counter() for domain in COMPOSITION_DOMAINS}
    by_score: dict[str, dict[float, Counter]] = {domain: defaultdict(Counter) for domain in COMPOSITION_DOMAINS}
    for n in range(fold.test_start, fold.test_end + 1):
        if not is_common(n, common_units) or is_prime[n]:
            continue
        positive = omega_with_multiplicity(n, spf) == 2
        for domain in COMPOSITION_DOMAINS:
            key = key_composition(domain, n, spf)
            if key not in scores[domain]:
                continue
            value = scores[domain][key]
            binary_update(counts_by_domain[domain], positive, "semiprime", "composite_3plus")
            binary_update(by_score[domain][value], positive, "semiprime", "composite_3plus")
    return summarize_domains(counts_by_domain, by_score, "semiprime")


def summarize_domains(counts_by_domain: dict[str, Counter], by_score: dict[str, dict[float, Counter]], positive_key: str) -> dict[str, dict[str, float]]:
    rows: dict[str, dict[str, float]] = {}
    max_total = max((counter["total"] for counter in counts_by_domain.values()), default=0)
    for domain, counts in counts_by_domain.items():
        scored_rows = list(by_score[domain].items())
        baseline = binary_share(counts, positive_key)
        top = weighted_bucket(scored_rows, 0.10, True, positive_key)
        bottom = weighted_bucket(scored_rows, 0.10, False, positive_key)
        rows[domain] = {
            "total": float(counts["total"]),
            "coverage": counts["total"] / max_total if max_total else 0.0,
            "baseline": baseline,
            "top": top,
            "bottom": bottom,
            "spread": top - bottom,
            "inverted": 1.0 if top < bottom else 0.0,
        }
    return rows


def aggregate(fold_rows: list[dict[str, dict[str, float]]], domains: tuple[str, ...]) -> dict[str, dict[str, float]]:
    result: dict[str, dict[str, float]] = {}
    for domain in domains:
        spreads = [rows[domain]["spread"] for rows in fold_rows]
        tops = [rows[domain]["top"] for rows in fold_rows]
        bottoms = [rows[domain]["bottom"] for rows in fold_rows]
        coverages = [rows[domain]["coverage"] for rows in fold_rows]
        wins = 0
        for rows in fold_rows:
            best = max(rows.items(), key=lambda item: item[1]["spread"])[0]
            if best == domain:
                wins += 1
        mean = sum(spreads) / len(spreads)
        variance = sum((x - mean) ** 2 for x in spreads) / len(spreads)
        result[domain] = {
            "mean_spread": mean,
            "std_spread": math.sqrt(variance),
            "min_spread": min(spreads),
            "max_spread": max(spreads),
            "mean_top": sum(tops) / len(tops),
            "mean_bottom": sum(bottoms) / len(bottoms),
            "mean_coverage": sum(coverages) / len(coverages),
            "wins": float(wins),
            "inversions": float(sum(1 for x in spreads if x < 0)),
        }
    return result


def markdown(limit: int, block_size: int, folds: list[Fold], primality_rows: list[dict[str, dict[str, float]]], composition_rows: list[dict[str, dict[str, float]]], primality_cells: list[dict[str, int]], composition_cells: list[dict[str, int]]) -> str:
    primality_summary = aggregate(primality_rows, PRIMALITY_DOMAINS)
    composition_summary = aggregate(composition_rows, COMPOSITION_DOMAINS)
    lines: list[str] = []
    lines.append("# K-Fold Temporal — Domínios Primoriais")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validação: `../codigos/kfold_temporal_dominios.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Limite: `{limit}`")
    lines.append(f"- Tamanho do bloco: `{block_size}`")
    lines.append("- Cada fold treina em um bloco e testa no bloco temporal seguinte.")
    lines.append("- Primalidade não usa `SPF`; composição/misto usa `SPF` para medir semiprimos vs compostos 3+.")
    lines.append("")
    lines.append("## Folds")
    lines.append("")
    lines.append("| fold | treino | teste |")
    lines.append("|---:|---|---|")
    for idx, fold in enumerate(folds, 1):
        lines.append(f"| {idx} | `{fold.train_start}..{fold.train_end}` | `{fold.test_start}..{fold.test_end}` |")
    lines.append("")

    lines.append("## Resumo — Domínios de Primalidade")
    lines.append("")
    lines.append("| domínio | média spread | desvio | min | max | média top | média bottom | cobertura média | vitórias | inversões |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for domain, stats in sorted(primality_summary.items(), key=lambda item: item[1]["mean_spread"], reverse=True):
        lines.append(
            f"| {domain} | {stats['mean_spread']:.6f} | {stats['std_spread']:.6f} | "
            f"{stats['min_spread']:.6f} | {stats['max_spread']:.6f} | {stats['mean_top']:.6f} | "
            f"{stats['mean_bottom']:.6f} | {stats['mean_coverage']:.6f} | {int(stats['wins'])} | {int(stats['inversions'])} |"
        )
    lines.append("")

    lines.append("## Resumo — Domínios de Composição/Mistos")
    lines.append("")
    lines.append("| domínio | média spread | desvio | min | max | média top | média bottom | cobertura média | vitórias | inversões |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for domain, stats in sorted(composition_summary.items(), key=lambda item: item[1]["mean_spread"], reverse=True):
        lines.append(
            f"| {domain} | {stats['mean_spread']:.6f} | {stats['std_spread']:.6f} | "
            f"{stats['min_spread']:.6f} | {stats['max_spread']:.6f} | {stats['mean_top']:.6f} | "
            f"{stats['mean_bottom']:.6f} | {stats['mean_coverage']:.6f} | {int(stats['wins'])} | {int(stats['inversions'])} |"
        )
    lines.append("")

    lines.append("## Detalhe por Fold — Primalidade")
    lines.append("")
    for idx, rows in enumerate(primality_rows, 1):
        lines.append(f"### Fold {idx}")
        lines.append("")
        lines.append("| domínio | células treino | cobertura | baseline | top 10% | bottom 10% | spread |")
        lines.append("|---|---:|---:|---:|---:|---:|---:|")
        for domain, stats in sorted(rows.items(), key=lambda item: item[1]["spread"], reverse=True):
            lines.append(
                f"| {domain} | {primality_cells[idx - 1][domain]} | {stats['coverage']:.6f} | {stats['baseline']:.6f} | "
                f"{stats['top']:.6f} | {stats['bottom']:.6f} | {stats['spread']:.6f} |"
            )
        lines.append("")

    lines.append("## Detalhe por Fold — Composição/Mistos")
    lines.append("")
    for idx, rows in enumerate(composition_rows, 1):
        lines.append(f"### Fold {idx}")
        lines.append("")
        lines.append("| domínio | células treino | cobertura | baseline | top 10% | bottom 10% | spread |")
        lines.append("|---|---:|---:|---:|---:|---:|---:|")
        for domain, stats in sorted(rows.items(), key=lambda item: item[1]["spread"], reverse=True):
            lines.append(
                f"| {domain} | {composition_cells[idx - 1][domain]} | {stats['coverage']:.6f} | {stats['baseline']:.6f} | "
                f"{stats['top']:.6f} | {stats['bottom']:.6f} | {stats['spread']:.6f} |"
            )
        lines.append("")

    lines.append("## Leitura")
    lines.append("")
    lines.append("- Um domínio de primalidade estável deve ter spread positivo em múltiplos folds e poucas inversões.")
    lines.append("- Um domínio de composição/misto estável deve manter spread alto em múltiplos folds e vencer a maioria das janelas.")
    lines.append("- Se a diferença entre as classes permanecer acima de 100x, a taxonomia primalidade/composição continua sustentada.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_LIMIT
    block_size = int(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_BLOCK
    folds = make_folds(limit, block_size)
    if not folds:
        raise ValueError("Parametros geram menos de dois blocos")

    spf, is_prime = sieve_spf(limit)
    common_units = set(units(BASE_MODULE))

    primality_rows: list[dict[str, dict[str, float]]] = []
    composition_rows: list[dict[str, dict[str, float]]] = []
    primality_cells: list[dict[str, int]] = []
    composition_cells: list[dict[str, int]] = []

    for fold in folds:
        p_scores, p_cells, _ = train_primality(fold, is_prime, common_units)
        c_scores, c_cells, _ = train_composition(fold, spf, is_prime, common_units)
        primality_rows.append(evaluate_primality(fold, p_scores, is_prime, common_units))
        composition_rows.append(evaluate_composition(fold, c_scores, spf, is_prime, common_units))
        primality_cells.append(p_cells)
        composition_cells.append(c_cells)

    report = markdown(limit, block_size, folds, primality_rows, composition_rows, primality_cells, composition_cells)
    out = RESULTS / f"kfold_temporal_dominios_N{limit}_B{block_size}_2026-05-08.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
