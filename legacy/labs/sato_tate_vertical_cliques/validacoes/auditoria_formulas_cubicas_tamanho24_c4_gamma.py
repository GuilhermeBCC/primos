#!/usr/bin/env python3
"""Audita formulas fechadas para as orbitas cubicas de tamanho 24."""

from __future__ import annotations

from auditoria_classificacao_quadratica_c4_gamma import Factor, chi, d4_tuples, factor_value
from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


C3_01: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 0, 1), ("A", 1, 0))
C3_05: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 1, 0), ("A", 2, 1))
C3_12: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("E", 0, 1), ("E", 0, 2))
C3_14: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("E", 0, 1), ("E", 2, 3))
C3_15: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("E", 1, 2), ("E", 1, 3))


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


def formula_2_border(p: int) -> int:
    return 2 * (p - 4) * (p - 5)


def formula_1_border(p: int) -> int:
    return (p - 5) * (p - 7)


def formula_c314(p: int) -> int:
    return -6 * (p - 5)


def c301_base(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        inner_x2 = -1 - chi(x1, p)
        total += chi(x1, p) * chi(x1 - 1, p) * inner_x2
    return total


def c305_base(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            inner_x3 = -1 - chi(x1 - 1, p) - chi(x2 - 1, p)
            total += chi(x1, p) * chi(x2, p) * inner_x3
    return total


def c312_base(p: int) -> int:
    values = u_values(p)
    total = 0
    for x in values:
        local_sum = -chi(x, p) - chi(x - 1, p)
        diagonal = p - 3
        total += chi(x, p) * (local_sum * local_sum - diagonal)
    return total


def c314_reduced(p: int) -> int:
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
            total += chi(x1, p) * chi(x1 - x2, p) * edge_inner
    return total


def c315_reduced(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            local_sum = -chi(x2, p) - chi(x2 - 1, p) - chi(x2 - x1, p)
            total += chi(x1, p) * (local_sum * local_sum - (p - 4))
    return total


def main() -> int:
    primes = [p for p in primes_1mod4_until(53)]
    checks: list[bool] = []

    print("[VALIDACAO]")
    print("hipotese: as cinco orbitas cubicas de tamanho 24 colapsam em polinomios de borda")
    print("arquivo_teorico: teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_formulas_cubicas_tamanho24_c4_gamma.py")
    print("entrada: representantes C3_01/C3_05/C3_12/C3_14/C3_15")
    print("resultado_esperado: C3_01=2(p-4)(p-5), C3_05=C3_12=C3_15=(p-5)(p-7), C3_14=-6(p-5)")
    print("nivel_rigor: R2 computacional/formal local")
    print()

    for p in primes:
        direct = {
            "C3_01": cubic_sum(C3_01, p),
            "C3_05": cubic_sum(C3_05, p),
            "C3_12": cubic_sum(C3_12, p),
            "C3_14": cubic_sum(C3_14, p),
            "C3_15": cubic_sum(C3_15, p),
        }
        reduced = {
            "C3_01_base": c301_base(p),
            "C3_05_base": c305_base(p),
            "C3_12_base": c312_base(p),
            "C3_14": c314_reduced(p),
            "C3_15": c315_reduced(p),
        }
        reduced_expected = {
            "C3_01_base": 2,
            "C3_05_base": p - 7,
            "C3_12_base": p - 7,
            "C3_14": formula_c314(p),
            "C3_15": formula_1_border(p),
        }
        expected = {
            "C3_01": formula_2_border(p),
            "C3_05": formula_1_border(p),
            "C3_12": formula_1_border(p),
            "C3_14": formula_c314(p),
            "C3_15": formula_1_border(p),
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
    print("formula_C3_01=2(p-4)(p-5)")
    print("formula_C3_05=(p-5)(p-7)")
    print("formula_C3_12=(p-5)(p-7)")
    print("formula_C3_14=-6(p-5)")
    print("formula_C3_15=(p-5)(p-7)")
    print("contribuicao_orbitas_24=24(5p^2-60p+175)")
    print("limite_da_validacao: cobre apenas as cinco orbitas de tamanho 24, nao fecha grau 3 total e nao valida W3")
    print("proximo_passo: tratar orbitas de tamanho 12/8/4 ou consolidar subtotal cubico ja fechado")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
