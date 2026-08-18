#!/usr/bin/env python3
"""Audita o bloco quadratico total de M4 para c4(Gamma_e)."""

from __future__ import annotations

from itertools import combinations

from auditoria_classificacao_quadratica_c4_gamma import (
    FACTORS,
    classify_pair,
    pair_key,
    pair_sums_many,
)
from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


EXPECTED_SIZES = {
    "Q1_anchor_same_vertex": 4,
    "Q2_anchor_distinct_same_side": 12,
    "Q3_anchor_distinct_cross": 12,
    "Q4_anchor_edge_incident": 24,
    "Q5_anchor_edge_disjoint": 24,
    "Q6_edge_edge_adjacent": 12,
    "Q7_edge_edge_disjoint": 3,
}


def q_negative(p: int) -> int:
    return -((p - 3) * (p - 4) * (p - 5))


def q_positive(p: int) -> int:
    return 2 * (p - 4) * (p - 5)


def b2_formula(p: int) -> int:
    return (p - 4) * (p - 5) * (234 - 52 * p)


def class_formula(name: str, p: int) -> int:
    if name in {
        "Q1_anchor_same_vertex",
        "Q2_anchor_distinct_same_side",
        "Q4_anchor_edge_incident",
        "Q6_edge_edge_adjacent",
    }:
        return q_negative(p)
    return q_positive(p)


def main() -> int:
    pairs = [pair_key(pair) for pair in combinations(FACTORS, 2)]
    classes: dict[str, list[tuple]] = {}
    for pair in pairs:
        classes.setdefault(classify_pair(pair), []).append(pair)

    class_sizes = {name: len(items) for name, items in classes.items()}
    size_ok = class_sizes == EXPECTED_SIZES and len(pairs) == 91
    primes = [p for p in primes_1mod4_until(53)]
    checks: list[bool] = [size_ok]

    print("[VALIDACAO]")
    print("hipotese: o bloco quadratico total B2 de M4 e polinomial por multiplicidades Q1..Q7")
    print("arquivo_teorico: teorias/bloco_quadratico_total_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_bloco_quadratico_total_c4_gamma.py")
    print("entrada: 91 pares de fatores quadraticos da expansao de M4")
    print("resultado_esperado: B2=(p-4)(p-5)(234-52p)")
    print("nivel_rigor: R2 computacional/formal local")
    print()
    print(f"class_sizes={dict(sorted(class_sizes.items()))}")
    print(f"size_ok={size_ok}")
    print()

    for p in primes:
        sums = pair_sums_many(pairs, p)
        direct_total = sum(sums[pair] for pair in pairs)
        by_class_total = 0
        class_ok = True
        class_values: dict[str, int] = {}
        for name, class_pairs in classes.items():
            values = {sums[pair] for pair in class_pairs}
            class_ok = class_ok and len(values) == 1
            class_value = next(iter(values))
            class_values[name] = class_value
            by_class_total += len(class_pairs) * class_formula(name, p)
            class_ok = class_ok and class_value == class_formula(name, p)

        expected = b2_formula(p)
        ok = direct_total == expected and by_class_total == expected and class_ok
        checks.append(ok)
        print(
            f"p={p:3d} direct_total={direct_total} by_class_total={by_class_total} "
            f"expected={expected} class_ok={class_ok} ok={ok}"
        )

    all_ok = all(checks)
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"primos_testados={len(primes)}")
    print("B2=(p-4)(p-5)(234-52p)")
    print("multiplicidades_negativas=52")
    print("multiplicidades_positivas=39")
    print("limite_da_validacao: nao cobre graus >=3, nao compara prefixo C0+L+B2 com M4 completo e nao valida W3")
    print("proximo_passo: comparar prefixo C0+L+B2 com M4 bruto para medir residuo restante")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
