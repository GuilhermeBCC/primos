#!/usr/bin/env python3
"""
Testa residual corrigido pela resposta quadratica p^2 nos dominios Q_M.

Define:
  residual_p2_corrigido = nao_squarefree_observado - resposta_p2_prevista

Tambem testa o residual dos primos antes e depois de remover o componente
alinhado a resposta p^2 prevista:
  residual_primo_bruto = dist(primos) - dist(squarefree_compostos)
  residual_primo_corrigido = residual_primo_bruto - alpha * resposta_p2_centrada

O alpha e ajustado apenas no acumulado do dominio para medir quanto da forma
do residual dos primos fica alinhada ao fundo quadratico previsto.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_corrigido_p2.py
"""

from __future__ import annotations

from collections import Counter
from math import gcd, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

LIMIT = 30_000_000
CUTOFF = 24_000
BLOCK = 3_000_000
MODULES = (210, 2310, 30030)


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


def windows() -> list[tuple[int, int, str]]:
    out = []
    lo = CUTOFF
    while lo < LIMIT:
        hi = min(lo + BLOCK, LIMIT)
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
                ratio = min(1.0, hit_count / base[cell])
                survival[cell] *= 1 - ratio
    return Counter({cell: base[cell] * (1 - survival[cell]) for cell in cells})


def distribution(counter: Counter, cells: tuple[int, ...]) -> dict[int, float]:
    total = sum(counter[cell] for cell in cells)
    if total == 0:
        return {cell: 0.0 for cell in cells}
    return {cell: counter[cell] / total for cell in cells}


def count_density(counter: Counter, total: float, cells: tuple[int, ...]) -> dict[int, float]:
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


def stability(rows: list[dict[int, float]], total: dict[int, float]) -> dict[str, float]:
    distances = [vec_l1_half(vec_sub(row, total)) for row in rows]
    cosines = [cosine(row, total) for row in rows]
    amplitudes = [vec_l1_half(row) for row in rows]
    return {
        "total_amplitude": vec_l1_half(total),
        "mean_window_amplitude": sum(amplitudes) / len(amplitudes),
        "mean_distance": sum(distances) / len(distances),
        "max_distance": max(distances),
        "mean_cosine": sum(cosines) / len(cosines),
        "min_cosine": min(cosines),
    }


def summarize_module(module: int, primes: list[int], is_prime: bytearray, is_squarefree: bytearray) -> dict[str, object]:
    lookup = q_lookup(module)
    cells = q_cells(lookup)
    total_counts = {
        "base": Counter(),
        "prime": Counter(),
        "sq_comp": Counter(),
        "non_sq": Counter(),
        "pred_p2": Counter(),
    }
    per_window = []

    for lo, hi, label in windows():
        counts = observed_counts(lo, hi, lookup, module, is_prime, is_squarefree)
        pred = predicted_p2_counts(lo, hi, module, lookup, cells, counts["base"], primes)
        counts["pred_p2"] = pred
        for name in total_counts:
            total_counts[name].update(counts[name])
        per_window.append({"label": label, "lo": lo, "hi": hi, "counts": counts})

    total_base_dist = distribution(total_counts["base"], cells)
    total_prime_residual = vec_sub(distribution(total_counts["prime"], cells), distribution(total_counts["sq_comp"], cells))
    total_p2_response = vec_sub(distribution(total_counts["pred_p2"], cells), total_base_dist)
    p2_den = vec_dot(total_p2_response, total_p2_response)
    alpha = vec_dot(total_prime_residual, total_p2_response) / p2_den if p2_den else 0.0
    total_prime_corrected = vec_sub(total_prime_residual, vec_scale(total_p2_response, alpha))

    total_eligible = sum(total_counts["base"].values())
    total_p2_corrected = {
        cell: (total_counts["non_sq"][cell] - total_counts["pred_p2"][cell]) / total_eligible
        for cell in cells
    }

    rows_prime_raw = []
    rows_prime_corrected = []
    rows_p2_corrected = []
    window_rows = []
    for item in per_window:
        counts = item["counts"]
        base_dist = distribution(counts["base"], cells)
        prime_raw = vec_sub(distribution(counts["prime"], cells), distribution(counts["sq_comp"], cells))
        p2_response = vec_sub(distribution(counts["pred_p2"], cells), base_dist)
        prime_corrected = vec_sub(prime_raw, vec_scale(p2_response, alpha))
        eligible = sum(counts["base"].values())
        p2_corrected = {
            cell: (counts["non_sq"][cell] - counts["pred_p2"][cell]) / eligible
            for cell in cells
        }
        rows_prime_raw.append(prime_raw)
        rows_prime_corrected.append(prime_corrected)
        rows_p2_corrected.append(p2_corrected)
        window_rows.append(
            {
                "label": item["label"],
                "prime_raw_amp": vec_l1_half(prime_raw),
                "prime_corrected_amp": vec_l1_half(prime_corrected),
                "p2_corrected_amp": vec_l1_half(p2_corrected),
                "p2_mass_error": abs(sum(counts["non_sq"].values()) - sum(counts["pred_p2"].values())) / sum(counts["non_sq"].values()),
            }
        )

    prime_raw_stability = stability(rows_prime_raw, total_prime_residual)
    prime_corrected_stability = stability(rows_prime_corrected, total_prime_corrected)
    p2_corrected_stability = stability(rows_p2_corrected, total_p2_corrected)
    explained = 1.0 - (vec_norm(total_prime_corrected) / vec_norm(total_prime_residual) if vec_norm(total_prime_residual) else 0.0)

    return {
        "module": module,
        "cells": len(cells),
        "windows": len(per_window),
        "eligible": total_eligible,
        "prime_total": sum(total_counts["prime"].values()),
        "sq_comp_total": sum(total_counts["sq_comp"].values()),
        "non_sq_total": sum(total_counts["non_sq"].values()),
        "pred_p2_total": sum(total_counts["pred_p2"].values()),
        "alpha": alpha,
        "p2_alignment": cosine(total_prime_residual, total_p2_response),
        "p2_explained_norm_share": explained,
        "prime_raw": prime_raw_stability,
        "prime_corrected": prime_corrected_stability,
        "p2_corrected": p2_corrected_stability,
        "window_rows": window_rows,
    }


def build_report(results: list[dict[str, object]]) -> str:
    lines: list[str] = []
    lines.append("# Residual Corrigido pela Resposta Quadratica p2")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.")
    lines.append("> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.")
    lines.append("> Validacao: `../codigos/testar_residual_corrigido_p2.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Bloco: `{BLOCK}`.")
    lines.append("- Dominios: `Q210`, `Q2310`, `Q30030`.")
    lines.append("- Residual p2 corrigido: `nao_squarefree_observado - resposta_p2_prevista`.")
    lines.append("- Residual dos primos: `dist(primos) - dist(squarefree_compostos)`.")
    lines.append("- Correcao dos primos: remove o componente alinhado a resposta `p2` prevista no acumulado do dominio.")
    lines.append("")
    lines.append("## Resumo central")
    lines.append("")
    lines.append("| dominio | classes Q | alpha p2 | alinhamento p2 | share norma explicado | amp primo bruto | dist bruto | cos bruto | amp primo corrigido | dist corrigido | cos corrigido | amp p2 corrigido | dist p2 corrigido | cos p2 corrigido |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for result in results:
        raw = result["prime_raw"]
        corr = result["prime_corrected"]
        p2 = result["p2_corrected"]
        lines.append(
            f"| Q{result['module']} | {result['cells']} | {result['alpha']:.6f} | "
            f"{result['p2_alignment']:.6f} | {result['p2_explained_norm_share']:.6f} | "
            f"{raw['total_amplitude']:.6f} | {raw['mean_distance']:.6f} | {raw['mean_cosine']:.6f} | "
            f"{corr['total_amplitude']:.6f} | {corr['mean_distance']:.6f} | {corr['mean_cosine']:.6f} | "
            f"{p2['total_amplitude']:.9f} | {p2['mean_distance']:.9f} | {p2['mean_cosine']:.6f} |"
        )
    lines.append("")
    lines.append("## Detalhe por janela")
    lines.append("")
    lines.append("| dominio | janela | amp primo bruto | amp primo corrigido | amp p2 corrigido | erro massa p2 |")
    lines.append("|---|---|---:|---:|---:|---:|")
    for result in results:
        for row in result["window_rows"]:
            lines.append(
                f"| Q{result['module']} | {row['label']} | {row['prime_raw_amp']:.6f} | "
                f"{row['prime_corrected_amp']:.6f} | {row['p2_corrected_amp']:.9f} | {row['p2_mass_error']:.6f} |"
            )
    lines.append("")
    lines.append("## Leitura computacional")
    lines.append("")
    for result in results:
        raw = result["prime_raw"]
        corr = result["prime_corrected"]
        p2 = result["p2_corrected"]
        stable = corr["mean_cosine"] >= 0.5 and corr["mean_distance"] <= corr["total_amplitude"]
        verdict = "tem sinal de estabilidade" if stable else "nao mostra estabilidade forte"
        lines.append(
            f"- `Q{result['module']}`: residual primo corrigido {verdict}; "
            f"cos medio `{corr['mean_cosine']:.6f}`, distancia/media amplitude `{corr['mean_distance']:.6f}/{corr['total_amplitude']:.6f}`."
        )
        lines.append(
            f"- `Q{result['module']}`: residual p2 corrigido tem amplitude `{p2['total_amplitude']:.9f}` "
            f"e cos medio `{p2['mean_cosine']:.6f}`."
        )
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    stable_modules = [
        result for result in results
        if result["prime_corrected"]["mean_cosine"] >= 0.5
        and result["prime_corrected"]["mean_distance"] <= result["prime_corrected"]["total_amplitude"]
    ]
    if stable_modules:
        names = ", ".join(f"Q{result['module']}" for result in stable_modules)
        lines.append(f"Apos descontar a resposta p2 prevista, ainda ha sinal de residual estavel nos dominios: {names}.")
    else:
        lines.append("Apos descontar a resposta p2 prevista, nao aparece residual estavel forte especifico dos primos nesta escala.")
    lines.append("O resultado deve ser lido junto com a resposta quadratica: a camada p2 e previsivel na massa, mas o residual restante fica pequeno e sensivel a janela.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    primes, is_prime, is_squarefree = sieve(LIMIT)
    results = [summarize_module(module, primes, is_prime, is_squarefree) for module in MODULES]
    report = build_report(results)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "residual_corrigido_p2_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
