#!/usr/bin/env python3
"""
Valida a resposta quadratica da camada p^2 aos primos nos dominios Q_M.

Hipotese testada:
  A camada nao-squarefree em U_M nao e independente da distribuicao dos primos
  que geram restricoes p^2. A resposta por classe Q_M pode ser prevista pelas
  restricoes modulares p^2 com erro pequeno em janelas grandes.

Modelo:
  Para cada janela e dominio Q_M:
    1. mede a camada observada nao-squarefree;
    2. calcula, para cada primo p, a fracao de cada classe atingida por n=0 mod p^2;
    3. combina as fracoes por produto de sobrevivencia:
       P(contaminado) = 1 - prod_p(1 - hit_p);
    4. compara previsao contra observacao.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/validar_resposta_quadratica_primos.py
"""

from __future__ import annotations

from collections import Counter
from math import gcd, pi, sqrt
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


def prime_factors(n: int) -> tuple[int, ...]:
    factors = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1 if d == 2 else 2
    if n > 1:
        factors.append(n)
    return tuple(factors)


def expected_non_squarefree_density_in_units(module: int) -> float:
    squarefree = 6 / (pi * pi)
    for p in prime_factors(module):
        squarefree /= 1 - 1 / (p * p)
    return 1 - squarefree


def observed_counts(lo: int, hi: int, lookup: list[int], module: int, is_squarefree: bytearray) -> tuple[Counter, Counter]:
    base = Counter()
    observed = Counter()
    for n in range(lo, hi):
        cell = lookup[n % module]
        if cell < 0:
            continue
        base[cell] += 1
        if not is_squarefree[n]:
            observed[cell] += 1
    return base, observed


def predicted_counts(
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
                ratio = hit_count / base[cell]
                if ratio > 1:
                    ratio = 1.0
                survival[cell] *= 1 - ratio
    predicted = Counter()
    for cell in cells:
        predicted[cell] = base[cell] * (1 - survival[cell])
    return predicted


def flat_prediction(base: Counter, density: float, cells: tuple[int, ...]) -> Counter:
    predicted = Counter()
    for cell in cells:
        predicted[cell] = base[cell] * density
    return predicted


def error_metrics(predicted: Counter, observed: Counter, cells: tuple[int, ...]) -> dict[str, float]:
    obs_total = sum(observed[cell] for cell in cells)
    pred_total = sum(predicted[cell] for cell in cells)
    abs_total = sum(abs(predicted[cell] - observed[cell]) for cell in cells)
    max_cell_rel = 0.0
    for cell in cells:
        if observed[cell] >= 20:
            max_cell_rel = max(max_cell_rel, abs(predicted[cell] - observed[cell]) / observed[cell])
    return {
        "observed": float(obs_total),
        "predicted": float(pred_total),
        "total_error": abs(pred_total - obs_total) / obs_total if obs_total else 0.0,
        "weighted_cell_error": abs_total / obs_total if obs_total else 0.0,
        "max_cell_error_ge20": max_cell_rel,
    }


def collect(primes: list[int], is_squarefree: bytearray) -> list[dict[str, object]]:
    rows: list[dict[str, object]] = []
    for module in MODULES:
        lookup = q_lookup(module)
        cells = q_cells(lookup)
        flat_density = expected_non_squarefree_density_in_units(module)
        for lo, hi, label in windows():
            base, observed = observed_counts(lo, hi, lookup, module, is_squarefree)
            modular_pred = predicted_counts(lo, hi, module, lookup, cells, base, primes)
            flat_pred = flat_prediction(base, flat_density, cells)
            modular = error_metrics(modular_pred, observed, cells)
            flat = error_metrics(flat_pred, observed, cells)
            rows.append(
                {
                    "module": module,
                    "label": label,
                    "lo": lo,
                    "hi": hi,
                    "cells": len(cells),
                    "eligible": sum(base.values()),
                    "observed": modular["observed"],
                    "modular_total_error": modular["total_error"],
                    "modular_weighted_cell_error": modular["weighted_cell_error"],
                    "modular_max_cell_error_ge20": modular["max_cell_error_ge20"],
                    "flat_total_error": flat["total_error"],
                    "flat_weighted_cell_error": flat["weighted_cell_error"],
                    "flat_max_cell_error_ge20": flat["max_cell_error_ge20"],
                }
            )
    return rows


def summarize(rows: list[dict[str, object]]) -> list[dict[str, object]]:
    summaries = []
    for module in MODULES:
        subset = [row for row in rows if row["module"] == module]
        summaries.append(
            {
                "module": module,
                "cells": subset[0]["cells"],
                "windows": len(subset),
                "observed_total": sum(float(row["observed"]) for row in subset),
                "mean_modular_total_error": sum(float(row["modular_total_error"]) for row in subset) / len(subset),
                "max_modular_total_error": max(float(row["modular_total_error"]) for row in subset),
                "mean_modular_cell_error": sum(float(row["modular_weighted_cell_error"]) for row in subset) / len(subset),
                "max_modular_cell_error": max(float(row["modular_weighted_cell_error"]) for row in subset),
                "mean_flat_total_error": sum(float(row["flat_total_error"]) for row in subset) / len(subset),
                "max_flat_total_error": max(float(row["flat_total_error"]) for row in subset),
                "mean_flat_cell_error": sum(float(row["flat_weighted_cell_error"]) for row in subset) / len(subset),
                "max_flat_cell_error": max(float(row["flat_weighted_cell_error"]) for row in subset),
            }
        )
    return summaries


def build_report(rows: list[dict[str, object]]) -> str:
    summaries = summarize(rows)
    lines: list[str] = []
    lines.append("# Validacao da Resposta Quadratica dos Primos")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.")
    lines.append("> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.")
    lines.append("> Validacao: `../codigos/validar_resposta_quadratica_primos.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Bloco: `{BLOCK}`.")
    lines.append("- Dominios: `Q210`, `Q2310`, `Q30030`.")
    lines.append("- Camada observada: numeros nao-squarefree em `U_M`.")
    lines.append("- Modelo modular: produto de sobrevivencia usando restricoes `n = 0 mod p^2` para cada primo `p`.")
    lines.append("- Controle plano: densidade media esperada em `U_M`, sem resposta por classe.")
    lines.append("")
    lines.append("## Resumo por dominio")
    lines.append("")
    lines.append("| dominio | classes Q | janelas | nao-sq observado | erro total modular medio | erro total modular max | erro celula modular medio | erro celula modular max | erro total plano medio | erro celula plano medio |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for row in summaries:
        lines.append(
            f"| Q{row['module']} | {row['cells']} | {row['windows']} | {row['observed_total']:.0f} | "
            f"{row['mean_modular_total_error']:.6f} | {row['max_modular_total_error']:.6f} | "
            f"{row['mean_modular_cell_error']:.6f} | {row['max_modular_cell_error']:.6f} | "
            f"{row['mean_flat_total_error']:.6f} | {row['mean_flat_cell_error']:.6f} |"
        )
    lines.append("")
    lines.append("## Detalhe por janela")
    lines.append("")
    lines.append("| dominio | janela | elegiveis | nao-sq obs | erro total modular | erro celula modular | erro total plano | erro celula plano |")
    lines.append("|---|---|---:|---:|---:|---:|---:|---:|")
    for row in rows:
        lines.append(
            f"| Q{row['module']} | {row['label']} | {row['eligible']} | {row['observed']:.0f} | "
            f"{row['modular_total_error']:.6f} | {row['modular_weighted_cell_error']:.6f} | "
            f"{row['flat_total_error']:.6f} | {row['flat_weighted_cell_error']:.6f} |"
        )
    lines.append("")
    lines.append("## Leitura computacional")
    lines.append("")
    for row in summaries:
        status = "abaixo de 1%" if row["max_modular_total_error"] < 0.01 else "acima de 1%"
        lines.append(f"- `Q{row['module']}`: erro total modular maximo {status} (`{row['max_modular_total_error']:.6f}`).")
    lines.append("- O erro por celula mede microestrutura; ele cresce quando o dominio tem mais classes e menos suporte por classe.")
    lines.append("- A comparacao com o controle plano mostra se a resposta por `p^2` melhora a previsao em relacao a uma densidade media sem estrutura local.")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    if all(row["max_modular_total_error"] < 0.01 for row in summaries):
        lines.append("A descoberta foi validada no nivel de massa total por janela: a camada quadratica responde as restricoes dos primos `p^2` com erro maximo abaixo de 1% nos dominios testados.")
    else:
        lines.append("A descoberta foi validada parcialmente: alguns dominios ficaram acima de 1% no erro total por janela e precisam de escala maior ou blocos maiores.")
    lines.append("A leitura por celula deve ser tratada como microestrutura, nao como garantia uniforme em todas as classes, porque `Q30030` reduz o suporte por classe.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    primes, _, is_squarefree = sieve(LIMIT)
    rows = collect(primes, is_squarefree)
    report = build_report(rows)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "resposta_quadratica_primos_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
