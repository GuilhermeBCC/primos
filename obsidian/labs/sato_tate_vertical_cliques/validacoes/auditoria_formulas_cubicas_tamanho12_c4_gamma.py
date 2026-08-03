#!/usr/bin/env python3
"""Audita formulas fechadas para as orbitas cubicas de tamanho 12."""

from __future__ import annotations

from auditoria_classificacao_quadratica_c4_gamma import Factor, chi, d4_tuples, factor_value
from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


C3_02: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 0, 1), ("E", 0, 1))
C3_03: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 0, 1), ("E", 1, 2))
C3_06: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 1, 0), ("E", 0, 1))
C3_08: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 1, 0), ("E", 2, 3))
C3_09: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 1, 1), ("E", 0, 1))
C3_11: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 1, 1), ("E", 2, 3))
C3_18: tuple[Factor, Factor, Factor] = (("E", 0, 1), ("E", 0, 2), ("E", 1, 3))


def u_values(p: int) -> list[int]:
    return [x for x in range(p) if x not in (0, 1)]


def cubic_sum(triple: tuple[Factor, Factor, Factor], p: int) -> int:
    total = 0
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        total += (
            chi_table[factor_value(triple[0], xs, p) % p]
            * chi_table[factor_value(triple[1], xs, p) % p]
            * chi_table[factor_value(triple[2], xs, p) % p]
        )
    return total


def f_pos(p: int) -> int:
    return 2 * (p - 4) * (p - 5)


def f_linear_neg(p: int) -> int:
    return -6 * (p - 5)


def f_c309(p: int) -> int:
    return -((p - 3) * (p - 4) * (p - 5))


def base_c302(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        inner = -chi(x1, p) - chi(x1 - 1, p)
        total += chi(x1, p) * chi(x1 - 1, p) * inner
    return total


def reduced_c303(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            inner = -chi(x2, p) - chi(x2 - 1, p) - chi(x2 - x1, p)
            total += chi(x1, p) * chi(x1 - 1, p) * inner
    return total * (p - 5)


def base_c306(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            total += chi(x1, p) * chi(x2, p) * chi(x1 - x2, p)
    return total


def reduced_edge_disjoint(anchor_factor: str, p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            edge_inner = (
                2
                + 2
                * (
                    chi(x1, p)
                    + chi(x1 - 1, p)
                    + chi(x2, p)
                    + chi(x2 - 1, p)
                )
                + 2 * chi(x1 - x2, p)
            )
            if anchor_factor == "x2":
                total += chi(x1, p) * chi(x2, p) * edge_inner
            elif anchor_factor == "x2_minus_1":
                total += chi(x1, p) * chi(x2 - 1, p) * edge_inner
            else:
                raise ValueError(anchor_factor)
    return total


def base_c309(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            total += chi(x1, p) * chi(x2 - 1, p) * chi(x1 - x2, p)
    return total


def reduced_c318(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            local_a = -chi(x1, p) - chi(x1 - 1, p) - chi(x1 - x2, p)
            local_b = -chi(x2, p) - chi(x2 - 1, p) - chi(x2 - x1, p)
            diagonal = 0
            for z in values:
                if z in (x1, x2):
                    continue
                diagonal += chi(x1 - z, p) * chi(x2 - z, p)
            total += chi(x1 - x2, p) * (local_a * local_b - diagonal)
    return total


def main() -> int:
    primes = [p for p in primes_1mod4_until(53)]
    checks: list[bool] = []

    print("[VALIDACAO]")
    print("hipotese: as sete orbitas cubicas de tamanho 12 colapsam em polinomios de borda")
    print("arquivo_teorico: teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_formulas_cubicas_tamanho12_c4_gamma.py")
    print("entrada: representantes C3_02/C3_03/C3_06/C3_08/C3_09/C3_11/C3_18")
    print("resultado_esperado: C3_02=C3_06=2(p-4)(p-5), C3_03=C3_08=C3_11=C3_18=-6(p-5), C3_09=-(p-3)(p-4)(p-5)")
    print("nivel_rigor: R2 computacional/formal local")
    print()

    for p in primes:
        direct = {
            "C3_02": cubic_sum(C3_02, p),
            "C3_03": cubic_sum(C3_03, p),
            "C3_06": cubic_sum(C3_06, p),
            "C3_08": cubic_sum(C3_08, p),
            "C3_09": cubic_sum(C3_09, p),
            "C3_11": cubic_sum(C3_11, p),
            "C3_18": cubic_sum(C3_18, p),
        }
        expected = {
            "C3_02": f_pos(p),
            "C3_03": f_linear_neg(p),
            "C3_06": f_pos(p),
            "C3_08": f_linear_neg(p),
            "C3_09": f_c309(p),
            "C3_11": f_linear_neg(p),
            "C3_18": f_linear_neg(p),
        }
        reduced = {
            "C3_02_base": base_c302(p),
            "C3_03": reduced_c303(p),
            "C3_06_base": base_c306(p),
            "C3_08": reduced_edge_disjoint("x2", p),
            "C3_09_base": base_c309(p),
            "C3_11": reduced_edge_disjoint("x2_minus_1", p),
            "C3_18": reduced_c318(p),
        }
        reduced_expected = {
            "C3_02_base": 2,
            "C3_03": f_linear_neg(p),
            "C3_06_base": 2,
            "C3_08": f_linear_neg(p),
            "C3_09_base": -(p - 3),
            "C3_11": f_linear_neg(p),
            "C3_18": f_linear_neg(p),
        }
        ok = direct == expected and reduced == reduced_expected
        checks.append(ok)
        print(
            f"p={p:3d} direct={direct} expected={expected} "
            f"reduced={reduced} reduced_expected={reduced_expected} ok={ok}"
        )

    all_ok = all(checks)
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"primos_testados={len(primes)}")
    print("formula_C3_02=2(p-4)(p-5)")
    print("formula_C3_03=-6(p-5)")
    print("formula_C3_06=2(p-4)(p-5)")
    print("formula_C3_08=-6(p-5)")
    print("formula_C3_09=-(p-3)(p-4)(p-5)")
    print("formula_C3_11=-6(p-5)")
    print("formula_C3_18=-6(p-5)")
    print("contribuicao_orbitas_12=-12(p-5)(p^2-11p+52)")
    print("limite_da_validacao: cobre apenas as sete orbitas de tamanho 12, nao fecha orbitas de tamanho 8/4 e nao valida W3")
    print("proximo_passo: consolidar subtotal cubico de 348 termos ou derivar orbitas finais de tamanho 8/4")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
