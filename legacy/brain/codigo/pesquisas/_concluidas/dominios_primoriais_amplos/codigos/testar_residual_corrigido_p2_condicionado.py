#!/usr/bin/env python3
"""
Testa o residual corrigido p2 condicionado por densidade local de primos.

Pergunta:
  Depois de remover a resposta p2 prevista, o residual dos primos fica mais
  estavel quando agrupado por densidade local de primos?

Metodo:
  - divide [24.000, 30.000.000) em sub-blocos de 300.000;
  - calcula Q210, Q2310 e Q30030;
  - estima resposta p2 prevista em cada sub-bloco;
  - remove o componente alinhado a p2 no acumulado do dominio;
  - compara estabilidade global contra estabilidade condicionada por tercis
    de densidade local de primos.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_corrigido_p2_condicionado.py
"""

from __future__ import annotations

from collections import Counter
from math import gcd, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

LIMIT = 30_000_000
CUTOFF = 24_000
SUBBLOCK = 300_000
MODULES = (210, 2310, 30030)
BUCKETS = ("baixa", "media", "alta")


def sieve(limit: int) -> tuple[list[int], bytearray, bytearray]:
    is_prime = bytearray(b"\x01") * (limit + 1)
    is_prime[0:2] = b"\x00\x00"
    for p in range(2, int(sqrt(limit)) + 1):
        if is_prime[p]:
            start = p * p
            is_prime[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)

    is_squarefree = bytearray(b"\x01") * (limit + 1)
    is_squarefree[0] = 0
    for p in range(2, int(sqrt(limit)) + 1):
        if is_prime[p]:
            sq = p * p
            is_squarefree[sq : limit + 1 : sq] = b"\x00" * (((limit - sq) // sq) + 1)

    primes = [n for n in range(2, limit + 1) if is_prime[n]]
    return primes, is_prime, is_squarefree


def q_lookup(module: int) -> list[int]:
    lookup = [-1] * module
    for r in range(module):
        if gcd(r, module) == 1:
            lookup[r] = (r * r) % module
    return lookup


def q_cells(lookup: list[int]) -> tuple[int, ...]:
    return tuple(sorted({cell for cell in lookup if cell >= 0}))


def subblocks() -> list[tuple[int, int, str]]:
    out = []
    lo = CUTOFF
    while lo < LIMIT:
        hi = min(lo + SUBBLOCK, LIMIT)
        out.append((lo, hi, f"{lo}_{hi}"))
        lo = hi
    return out


def observed_counts(
    lo: int,
    hi: int,
    lookup: list[int],
    module: int,
    is_prime: bytearray,
    is_squarefree: bytearray,
) -> dict[str, Counter]:
    counts = {
        "base": Counter(),
        "prime": Counter(),
        "sq_comp": Counter(),
        "non_sq": Counter(),
    }
    for n in range(lo, hi):
        cell = lookup[n % module]
        if cell < 0:
            continue
        counts["base"][cell] += 1
        if is_prime[n]:
            counts["prime"][cell] += 1
        elif is_squarefree[n]:
            counts["sq_comp"][cell] += 1
        else:
            counts["non_sq"][cell] += 1
    return counts


def predicted_p2_counts(
    lo: int,
    hi: int,
    module: int,
    lookup: list[int],
    cells: tuple[int, ...],
    base: Counter,
    primes: list[int],
) -> Counter:
    survival = {cell: 1.0 for cell in cells}
    max_p = int(sqrt(hi - 1))
    for p in primes:
        if p > max_p:
            break
        if module % p == 0:
            continue
        sq = p * p
        start = ((lo + sq - 1) // sq) * sq
        if start >= hi:
            continue
        hits = Counter()
        for n in range(start, hi, sq):
            cell = lookup[n % module]
            if cell >= 0:
                hits[cell] += 1
        for cell, hit_count in hits.items():
            if base[cell]:
                survival[cell] *= 1 - min(1.0, hit_count / base[cell])
    return Counter({cell: base[cell] * (1 - survival[cell]) for cell in cells})


def distribution(counter: Counter, cells: tuple[int, ...]) -> dict[int, float]:
    total = sum(counter[cell] for cell in cells)
    if total == 0:
        return {cell: 0.0 for cell in cells}
    return {cell: counter[cell] / total for cell in cells}


def vec_sub(a: dict[int, float], b: dict[int, float]) -> dict[int, float]:
    return {cell: a[cell] - b[cell] for cell in a}


def vec_scale(a: dict[int, float], factor: float) -> dict[int, float]:
    return {cell: value * factor for cell, value in a.items()}


def vec_dot(a: dict[int, float], b: dict[int, float]) -> float:
    return sum(a[cell] * b[cell] for cell in a)


def vec_norm(a: dict[int, float]) -> float:
    return sqrt(sum(value * value for value in a.values()))


def vec_l1_half(a: dict[int, float]) -> float:
    return 0.5 * sum(abs(value) for value in a.values())


def cosine(a: dict[int, float], b: dict[int, float]) -> float:
    den = vec_norm(a) * vec_norm(b)
    if den == 0:
        return 0.0
    return vec_dot(a, b) / den


def merge_counts(records: list[dict[str, object]]) -> dict[str, Counter]:
    total = {
        "base": Counter(),
        "prime": Counter(),
        "sq_comp": Counter(),
        "non_sq": Counter(),
        "pred_p2": Counter(),
    }
    for record in records:
        counts = record["counts"]
        for key in total:
            total[key].update(counts[key])
    return total


def corrected_vector(counts: dict[str, Counter], cells: tuple[int, ...], alpha: float) -> dict[int, float]:
    base_dist = distribution(counts["base"], cells)
    prime_raw = vec_sub(distribution(counts["prime"], cells), distribution(counts["sq_comp"], cells))
    p2_response = vec_sub(distribution(counts["pred_p2"], cells), base_dist)
    return vec_sub(prime_raw, vec_scale(p2_response, alpha))


def p2_corrected_vector(counts: dict[str, Counter], cells: tuple[int, ...]) -> dict[int, float]:
    eligible = sum(counts["base"].values())
    if eligible == 0:
        return {cell: 0.0 for cell in cells}
    return {
        cell: (counts["non_sq"][cell] - counts["pred_p2"][cell]) / eligible
        for cell in cells
    }


def stability(vectors: list[dict[int, float]], reference: dict[int, float]) -> dict[str, float]:
    distances = [vec_l1_half(vec_sub(vector, reference)) for vector in vectors]
    cosines = [cosine(vector, reference) for vector in vectors]
    amplitudes = [vec_l1_half(vector) for vector in vectors]
    return {
        "reference_amplitude": vec_l1_half(reference),
        "mean_window_amplitude": sum(amplitudes) / len(amplitudes),
        "mean_distance": sum(distances) / len(distances),
        "max_distance": max(distances),
        "mean_cosine": sum(cosines) / len(cosines),
        "min_cosine": min(cosines),
    }


def assign_buckets(records: list[dict[str, object]]) -> dict[str, list[dict[str, object]]]:
    ordered = sorted(records, key=lambda record: float(record["prime_density"]))
    n = len(ordered)
    out = {
        "baixa": ordered[: n // 3],
        "media": ordered[n // 3 : 2 * n // 3],
        "alta": ordered[2 * n // 3 :],
    }
    return out


def summarize_module(module: int, primes: list[int], is_prime: bytearray, is_squarefree: bytearray) -> dict[str, object]:
    lookup = q_lookup(module)
    cells = q_cells(lookup)
    records = []

    for lo, hi, label in subblocks():
        counts = observed_counts(lo, hi, lookup, module, is_prime, is_squarefree)
        counts["pred_p2"] = predicted_p2_counts(lo, hi, module, lookup, cells, counts["base"], primes)
        eligible = sum(counts["base"].values())
        records.append(
            {
                "label": label,
                "lo": lo,
                "hi": hi,
                "counts": counts,
                "prime_density": sum(counts["prime"].values()) / eligible if eligible else 0.0,
            }
        )

    total_counts = merge_counts(records)
    total_base_dist = distribution(total_counts["base"], cells)
    total_prime_raw = vec_sub(distribution(total_counts["prime"], cells), distribution(total_counts["sq_comp"], cells))
    total_p2_response = vec_sub(distribution(total_counts["pred_p2"], cells), total_base_dist)
    den = vec_dot(total_p2_response, total_p2_response)
    alpha = vec_dot(total_prime_raw, total_p2_response) / den if den else 0.0
    total_corrected = corrected_vector(total_counts, cells, alpha)

    vectors = [corrected_vector(record["counts"], cells, alpha) for record in records]
    global_stability = stability(vectors, total_corrected)

    buckets = assign_buckets(records)
    bucket_rows = []
    conditioned_vectors = []
    conditioned_references = []
    for name in BUCKETS:
        bucket_records = buckets[name]
        bucket_counts = merge_counts(bucket_records)
        bucket_ref = corrected_vector(bucket_counts, cells, alpha)
        bucket_vectors = [corrected_vector(record["counts"], cells, alpha) for record in bucket_records]
        bucket_p2_vectors = [p2_corrected_vector(record["counts"], cells) for record in bucket_records]
        bucket_p2_ref = p2_corrected_vector(bucket_counts, cells)
        bucket_stability = stability(bucket_vectors, bucket_ref)
        bucket_p2_stability = stability(bucket_p2_vectors, bucket_p2_ref)
        conditioned_vectors.extend(bucket_vectors)
        conditioned_references.extend([bucket_ref] * len(bucket_vectors))
        densities = [float(record["prime_density"]) for record in bucket_records]
        bucket_rows.append(
            {
                "bucket": name,
                "count": len(bucket_records),
                "density_min": min(densities),
                "density_max": max(densities),
                "density_mean": sum(densities) / len(densities),
                "amplitude": bucket_stability["reference_amplitude"],
                "mean_distance": bucket_stability["mean_distance"],
                "mean_cosine": bucket_stability["mean_cosine"],
                "min_cosine": bucket_stability["min_cosine"],
                "p2_amplitude": bucket_p2_stability["reference_amplitude"],
                "p2_mean_cosine": bucket_p2_stability["mean_cosine"],
            }
        )

    conditioned_distances = [
        vec_l1_half(vec_sub(vector, ref))
        for vector, ref in zip(conditioned_vectors, conditioned_references)
    ]
    conditioned_cosines = [
        cosine(vector, ref)
        for vector, ref in zip(conditioned_vectors, conditioned_references)
    ]

    low_ref = corrected_vector(merge_counts(buckets["baixa"]), cells, alpha)
    high_ref = corrected_vector(merge_counts(buckets["alta"]), cells, alpha)
    density_shift = {
        "high_low_distance": vec_l1_half(vec_sub(high_ref, low_ref)),
        "high_low_cosine": cosine(high_ref, low_ref),
        "high_low_amp_ratio": vec_l1_half(high_ref) / vec_l1_half(low_ref) if vec_l1_half(low_ref) else 0.0,
    }

    return {
        "module": module,
        "cells": len(cells),
        "subblocks": len(records),
        "alpha": alpha,
        "global": global_stability,
        "conditioned": {
            "mean_distance": sum(conditioned_distances) / len(conditioned_distances),
            "max_distance": max(conditioned_distances),
            "mean_cosine": sum(conditioned_cosines) / len(conditioned_cosines),
            "min_cosine": min(conditioned_cosines),
        },
        "bucket_rows": bucket_rows,
        "density_shift": density_shift,
    }


def build_report(results: list[dict[str, object]]) -> str:
    lines = []
    lines.append("# Residual Corrigido p2 Condicionado por Densidade Local")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.")
    lines.append("> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.")
    lines.append("> Validacao: `../codigos/testar_residual_corrigido_p2_condicionado.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Sub-bloco: `{SUBBLOCK}`.")
    lines.append("- Dominios: `Q210`, `Q2310`, `Q30030`.")
    lines.append("- Condicionamento: tercis de densidade local de primos em cada dominio.")
    lines.append("- Residual: `dist(primos) - dist(squarefree_compostos)`, corrigido pelo componente alinhado a resposta `p2` prevista.")
    lines.append("")
    lines.append("## Comparativo global contra condicionado")
    lines.append("")
    lines.append("| dominio | classes Q | sub-blocos | alpha | cos global | dist global | amp global | cos condicionado | dist condicionada | ganho cos | ganho dist | dist alta-baixa | cos alta-baixa |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for result in results:
        glob = result["global"]
        cond = result["conditioned"]
        shift = result["density_shift"]
        gain_cos = cond["mean_cosine"] - glob["mean_cosine"]
        gain_dist = glob["mean_distance"] - cond["mean_distance"]
        lines.append(
            f"| Q{result['module']} | {result['cells']} | {result['subblocks']} | {result['alpha']:.6f} | "
            f"{glob['mean_cosine']:.6f} | {glob['mean_distance']:.6f} | {glob['reference_amplitude']:.6f} | "
            f"{cond['mean_cosine']:.6f} | {cond['mean_distance']:.6f} | {gain_cos:.6f} | {gain_dist:.6f} | "
            f"{shift['high_low_distance']:.6f} | {shift['high_low_cosine']:.6f} |"
        )
    lines.append("")
    lines.append("## Faixas de densidade")
    lines.append("")
    lines.append("| dominio | faixa | sub-blocos | dens min | dens media | dens max | amp residual | dist media | cos medio | cos min | amp p2 corr | cos p2 corr |")
    lines.append("|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for result in results:
        for row in result["bucket_rows"]:
            lines.append(
                f"| Q{result['module']} | {row['bucket']} | {row['count']} | "
                f"{row['density_min']:.6f} | {row['density_mean']:.6f} | {row['density_max']:.6f} | "
                f"{row['amplitude']:.6f} | {row['mean_distance']:.6f} | {row['mean_cosine']:.6f} | "
                f"{row['min_cosine']:.6f} | {row['p2_amplitude']:.9f} | {row['p2_mean_cosine']:.6f} |"
            )
    lines.append("")
    lines.append("## Leitura computacional")
    lines.append("")
    for result in results:
        glob = result["global"]
        cond = result["conditioned"]
        improves = cond["mean_cosine"] > glob["mean_cosine"] and cond["mean_distance"] < glob["mean_distance"]
        verdict = "melhora" if improves else "nao melhora"
        lines.append(
            f"- `Q{result['module']}`: condicionamento por densidade local {verdict} a estabilidade "
            f"(cos `{glob['mean_cosine']:.6f}` -> `{cond['mean_cosine']:.6f}`, "
            f"dist `{glob['mean_distance']:.6f}` -> `{cond['mean_distance']:.6f}`)."
        )
    lines.append("- A distancia alta-baixa mede se as zonas de maior densidade local de primos mudam a forma do residual corrigido.")
    lines.append("- Se o condicionamento melhora pouco, a instabilidade do residual nao e explicada apenas pela densidade local de primos nesta escala.")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    strong = [
        result for result in results
        if result["conditioned"]["mean_cosine"] > result["global"]["mean_cosine"]
        and result["conditioned"]["mean_distance"] < result["global"]["mean_distance"]
        and result["conditioned"]["mean_cosine"] >= 0.5
    ]
    if strong:
        names = ", ".join(f"Q{result['module']}" for result in strong)
        lines.append(f"O condicionamento local revelou estabilidade forte nos dominios: {names}.")
    else:
        lines.append("O condicionamento por densidade local nao revelou estabilidade forte do residual corrigido nesta escala.")
    lines.append("A ideia de zonas locais continua relevante para o fundo quadratico, mas o residual especifico dos primos ainda precisa de outro condicionador ou escala.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    primes, is_prime, is_squarefree = sieve(LIMIT)
    results = [
        summarize_module(module, primes, is_prime, is_squarefree)
        for module in MODULES
    ]
    report = build_report(results)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "residual_corrigido_p2_condicionado_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
