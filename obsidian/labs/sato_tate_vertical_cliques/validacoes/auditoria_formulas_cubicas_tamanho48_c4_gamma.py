#!/usr/bin/env python3
"""Audita formulas fechadas para as orbitas cubicas de tamanho 48."""

from __future__ import annotations

from auditoria_classificacao_quadratica_c4_gamma import (
    Factor,
    chi,
    d4_tuples,
    factor_value,
)
from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


C3_07: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 1, 0), ("E", 0, 2))
C3_10: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 1, 1), ("E", 0, 2))
C3_13: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("E", 0, 1), ("E", 1, 2))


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


def formula_positive(p: int) -> int:
    return 2 * (p - 4) * (p - 5)


def formula_c307(p: int) -> int:
    return (p - 5) * (p - 7)


def c307_base(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x3 in values:
            if x3 == x1:
                continue
            inner_x2 = -1 - chi(x1, p) - chi(x3, p)
            total += chi(x1, p) * chi(x1 - x3, p) * inner_x2
    return total


def c310_base(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x3 in values:
            if x3 == x1:
                continue
            inner_x2 = -1 - chi(x1 - 1, p) - chi(x3 - 1, p)
            total += chi(x1, p) * chi(x1 - x3, p) * inner_x2
    return total


def c313_base(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            inner_x3 = -chi(x2, p) - chi(x2 - 1, p) - chi(x2 - x1, p)
            total += chi(x1, p) * chi(x1 - x2, p) * inner_x3
    return total


def main() -> int:
    primes = [p for p in primes_1mod4_until(53)]
    checks: list[bool] = []

    print("[VALIDACAO]")
    print("hipotese: as tres orbitas cubicas de tamanho 48 C3_07/C3_10/C3_13 colapsam em polinomios de borda")
    print("arquivo_teorico: teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_formulas_cubicas_tamanho48_c4_gamma.py")
    print("entrada: representantes C3_07=A10*A20*E13, C3_10=A10*A21*E13, C3_13=A10*E12*E23")
    print("resultado_esperado: C3_07=(p-5)(p-7), C3_10=C3_13=2(p-4)(p-5)")
    print("nivel_rigor: R2 computacional/formal local")
    print()

    for p in primes:
        direct = {
            "C3_07": cubic_sum(C3_07, p),
            "C3_10": cubic_sum(C3_10, p),
            "C3_13": cubic_sum(C3_13, p),
        }
        bases = {
            "C3_07": c307_base(p),
            "C3_10": c310_base(p),
            "C3_13": c313_base(p),
        }
        base_expected = {
            "C3_07": p - 7,
            "C3_10": 2 * (p - 4),
            "C3_13": 2 * (p - 4),
        }
        expected = {
            "C3_07": formula_c307(p),
            "C3_10": formula_positive(p),
            "C3_13": formula_positive(p),
        }
        ok = direct == expected and bases == base_expected
        checks.append(ok)
        print(
            f"p={p:3d} direct={direct} expected={expected} "
            f"bases={bases} base_expected={base_expected} ok={ok}"
        )

    all_ok = all(checks)
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"primos_testados={len(primes)}")
    print("formula_C3_07=(p-5)(p-7)")
    print("formula_C3_10=2(p-4)(p-5)")
    print("formula_C3_13=2(p-4)(p-5)")
    print("contribuicao_orbitas_48=48(p-5)(5p-23)")
    print("limite_da_validacao: cobre apenas as tres orbitas de tamanho 48, nao fecha grau 3 total e nao valida W3")
    print("proximo_passo: derivar orbitas cubicas de tamanho 24 ou auditar se classes restantes tambem colapsam em poucos polinomios")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
