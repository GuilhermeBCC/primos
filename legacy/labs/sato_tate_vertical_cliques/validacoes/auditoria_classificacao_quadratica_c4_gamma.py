#!/usr/bin/env python3
"""Classifica e audita os termos quadraticos de c4(Gamma_e)."""

from __future__ import annotations

from collections import defaultdict
from itertools import combinations, permutations

from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


Factor = tuple[str, int, int | None]


def all_factors() -> list[Factor]:
    factors: list[Factor] = []
    for i in range(4):
        factors.append(("A", i, 0))
        factors.append(("A", i, 1))
    for i in range(4):
        for j in range(i + 1, 4):
            factors.append(("E", i, j))
    return factors


FACTORS = all_factors()


def canonical_edge(i: int, j: int) -> tuple[int, int]:
    return (i, j) if i < j else (j, i)


def transform_factor(f: Factor, perm: tuple[int, ...], swap_anchor: bool) -> Factor:
    kind, a, b = f
    if kind == "A":
        side = int(b)
        if swap_anchor:
            side = 1 - side
        return ("A", perm[a], side)
    i, j = canonical_edge(perm[a], perm[int(b)])
    return ("E", i, j)


def factor_key(f: Factor) -> tuple:
    return f


def pair_key(pair: tuple[Factor, Factor]) -> tuple[Factor, Factor]:
    a, b = pair
    return tuple(sorted((a, b), key=factor_key))  # type: ignore[return-value]


def pair_orbit(pair: tuple[Factor, Factor]) -> set[tuple[Factor, Factor]]:
    out = set()
    for perm in permutations(range(4)):
        for swap in (False, True):
            out.add(pair_key((transform_factor(pair[0], perm, swap), transform_factor(pair[1], perm, swap))))
    return out


def classify_pair(pair: tuple[Factor, Factor]) -> str:
    a, b = pair
    if a[0] == "A" and b[0] == "A":
        if a[1] == b[1]:
            return "Q1_anchor_same_vertex"
        return "Q2_anchor_distinct_same_side" if a[2] == b[2] else "Q3_anchor_distinct_cross"
    if a[0] == "E" and b[0] == "E":
        va = {a[1], int(a[2])}
        vb = {b[1], int(b[2])}
        return "Q6_edge_edge_adjacent" if va & vb else "Q7_edge_edge_disjoint"
    anchor = a if a[0] == "A" else b
    edge = b if a[0] == "A" else a
    edge_vertices = {edge[1], int(edge[2])}
    return "Q4_anchor_edge_incident" if anchor[1] in edge_vertices else "Q5_anchor_edge_disjoint"


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    v = pow(x, (p - 1) // 2, p)
    return -1 if v == p - 1 else v


def factor_value(f: Factor, xs: tuple[int, int, int, int], p: int) -> int:
    kind, a, b = f
    if kind == "A":
        return xs[a] if b == 0 else xs[a] - 1
    return xs[a] - xs[int(b)]


def d4_tuples(p: int):
    values = [x for x in range(p) if x not in (0, 1)]
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            for x3 in values:
                if x3 in (x1, x2):
                    continue
                for x4 in values:
                    if x4 in (x1, x2, x3):
                        continue
                    yield (x1, x2, x3, x4)


def pair_sum(pair: tuple[Factor, Factor], p: int) -> int:
    total = 0
    for xs in d4_tuples(p):
        total += chi(factor_value(pair[0], xs, p), p) * chi(factor_value(pair[1], xs, p), p)
    return total


def pair_sums_many(pairs: list[tuple[Factor, Factor]], p: int) -> dict[tuple[Factor, Factor], int]:
    totals = {pair: 0 for pair in pairs}
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        vals = {factor: chi_table[factor_value(factor, xs, p) % p] for factor in FACTORS}
        for pair in pairs:
            totals[pair] += vals[pair[0]] * vals[pair[1]]
    return totals


def main() -> int:
    all_pairs = [pair_key(pair) for pair in combinations(FACTORS, 2)]
    classes: dict[str, list[tuple[Factor, Factor]]] = defaultdict(list)
    for pair in all_pairs:
        classes[classify_pair(pair)].append(pair)

    direct_primes = [p for p in primes_1mod4_until(29)]

    print("[VALIDACAO]")
    print("hipotese: os 91 termos quadraticos de M4 se particionam em 7 classes por incidencia")
    print("arquivo_teorico: teorias/classificacao_quadratica_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_classificacao_quadratica_c4_gamma.py")
    print("entrada: 14 fatores de c4(Gamma_e), simetria S4 e troca global 0<->1")
    print("criterio_sucesso: classes somam 91, orbitas respeitam classes, valores constantes por classe em primos pequenos")
    print("nivel_rigor: R1/R2 computacional")
    print()

    expected_sizes = {
        "Q1_anchor_same_vertex": 4,
        "Q2_anchor_distinct_same_side": 12,
        "Q3_anchor_distinct_cross": 12,
        "Q4_anchor_edge_incident": 24,
        "Q5_anchor_edge_disjoint": 24,
        "Q6_edge_edge_adjacent": 12,
        "Q7_edge_edge_disjoint": 3,
    }

    class_ok = sum(len(v) for v in classes.values()) == 91 and {
        k: len(v) for k, v in classes.items()
    } == expected_sizes

    orbit_ok = True
    for name, pairs in classes.items():
        for pair in pairs:
            orbit_names = {classify_pair(q) for q in pair_orbit(pair)}
            orbit_ok = orbit_ok and orbit_names == {name}

    value_ok = True
    sums_by_prime = {p: pair_sums_many(all_pairs, p) for p in direct_primes}
    for name in sorted(classes):
        pairs = classes[name]
        print(f"[{name}] tamanho={len(pairs)} representante={pairs[0]}")
        for p in direct_primes:
            vals = [sums_by_prime[p][pair] for pair in pairs]
            unique = sorted(set(vals))
            ok = len(unique) == 1
            value_ok = value_ok and ok
            print(f"  p={p:2d} valores_unicos={unique} ok={ok}")
        print()

    all_ok = class_ok and orbit_ok and value_ok
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"classes={len(classes)}")
    print(f"tamanho_total={sum(len(v) for v in classes.values())}")
    print(f"class_ok={class_ok}")
    print(f"orbit_ok={orbit_ok}")
    print(f"value_ok={value_ok}")
    print(f"multiplicidades={dict(sorted((k, len(v)) for k, v in classes.items()))}")
    print("resultado_obtido: 91 termos quadraticos classificados em 7 classes de incidencia")
    print("limite_da_validacao: valores por classe foram auditados diretamente apenas em primos pequenos; formulas fechadas ficam para S1-242")
    print("proximo_passo: derivar formulas para Q1/Q2/Q3 por fibras")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
