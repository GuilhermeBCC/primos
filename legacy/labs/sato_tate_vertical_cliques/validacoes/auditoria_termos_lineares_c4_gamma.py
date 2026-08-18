#!/usr/bin/env python3
"""Audita os 14 termos lineares da expansao de c4(Gamma_e)."""

from __future__ import annotations

from pathlib import Path

from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


ROOT = Path(__file__).resolve().parents[1]


def chi(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    v = pow(x, (p - 1) // 2, p)
    return -1 if v == p - 1 else v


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


def anchor_formula(p: int) -> int:
    return -((p - 3) * (p - 4) * (p - 5))


def pair_formula(p: int) -> int:
    return 2 * (p - 4) * (p - 5)


def linear_total_formula(p: int) -> int:
    return 8 * anchor_formula(p) + 6 * pair_formula(p)


def direct_terms(p: int) -> tuple[list[int], list[int]]:
    anchor = [0] * 8
    pairs = [0] * 6
    for xs in d4_tuples(p):
        x1, x2, x3, x4 = xs
        vertices = [x1, x2, x3, x4]
        for i, x in enumerate(vertices):
            anchor[2 * i] += chi(x, p)
            anchor[2 * i + 1] += chi(x - 1, p)
        idx = 0
        for i in range(4):
            for j in range(i + 1, 4):
                pairs[idx] += chi(vertices[i] - vertices[j], p)
                idx += 1
    return anchor, pairs


def fiber_pair_sum(p: int) -> int:
    values = [x for x in range(p) if x not in (0, 1)]
    return sum(chi(x - y, p) for x in values for y in values if x != y)


def main() -> int:
    primes = primes_1mod4_until(401)
    direct_primes = [p for p in primes if p <= 53]

    print("[VALIDACAO]")
    print("hipotese: termos lineares de M4 caem em duas classes: ancorados e internos")
    print("arquivo_teorico: teorias/termos_lineares_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_termos_lineares_c4_gamma.py")
    print("entrada: D4 para primos p==1 mod4 ate 401; enumeracao direta ate 53")
    print("criterio_sucesso: formulas lineares batem com enumeracao direta e somas de fibras")
    print("nivel_rigor: R2 local")
    print()

    all_ok = True
    direct_checked = 0
    for p in primes:
        anchor_expected = anchor_formula(p)
        pair_expected = pair_formula(p)
        total_expected = linear_total_formula(p)
        fiber_anchor = sum(chi(x, p) for x in range(p) if x not in (0, 1))
        fiber_anchor_shift = sum(chi(x - 1, p) for x in range(p) if x not in (0, 1))
        fiber_pair = fiber_pair_sum(p)

        anchor_values = []
        pair_values = []
        if p in direct_primes:
            direct_checked += 1
            anchor_values, pair_values = direct_terms(p)
        direct_ok = (
            not anchor_values
            or (all(v == anchor_expected for v in anchor_values) and all(v == pair_expected for v in pair_values))
        )
        fiber_ok = fiber_anchor == -1 and fiber_anchor_shift == -1 and fiber_pair == 2
        formula_ok = total_expected == -4 * (p - 4) * (p - 5) * (2 * p - 9)
        ok = direct_ok and fiber_ok and formula_ok
        all_ok = all_ok and ok

        print(
            f"p={p:3d} anchor={anchor_expected:10d} pair={pair_expected:8d} "
            f"L_total={total_expected:10d} fiber=({fiber_anchor},{fiber_anchor_shift},{fiber_pair}) "
            f"direct={'SIM' if anchor_values else 'NAO'} ok={ok}"
        )
        if anchor_values:
            print(f"  anchor_values={anchor_values}")
            print(f"  pair_values={pair_values}")

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok and direct_checked > 0 else 'FALHOU'}")
    print(f"primos_testados={len(primes)}")
    print(f"enumeracao_direta={direct_checked}")
    print("classes_lineares=2")
    print("termos_ancorados=8")
    print("termos_internos=6")
    print("L_anchor=-(p-3)(p-4)(p-5)")
    print("L_pair=2(p-4)(p-5)")
    print("L_total=-4(p-4)(p-5)(2p-9)")
    print("resultado_obtido: bloco linear fechado sem W3, sem regressao e sem X_k")
    print("limite_da_validacao: nao cobre termos quadraticos ou superiores")
    print("proximo_passo: derivar termos quadraticos por tipo de incidencia")

    return 0 if all_ok and direct_checked > 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
