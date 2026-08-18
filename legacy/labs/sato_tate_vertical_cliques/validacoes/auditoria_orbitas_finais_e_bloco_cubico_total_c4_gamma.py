#!/usr/bin/env python3
"""Audita orbitas cubicas finais e consolida o bloco cubico total."""

from __future__ import annotations

from auditoria_classificacao_quadratica_c4_gamma import Factor, chi, d4_tuples, factor_value
from auditoria_formulas_cubicas_tamanho12_c4_gamma import (
    f_c309,
    f_linear_neg,
    f_pos,
)
from auditoria_formulas_cubicas_tamanho24_c4_gamma import (
    formula_1_border,
    formula_2_border,
    formula_c314,
)
from auditoria_formulas_cubicas_tamanho48_c4_gamma import formula_c307, formula_positive
from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


C3_04: tuple[Factor, Factor, Factor] = (("A", 0, 0), ("A", 1, 0), ("A", 2, 0))
C3_16: tuple[Factor, Factor, Factor] = (("E", 0, 1), ("E", 0, 2), ("E", 0, 3))
C3_17: tuple[Factor, Factor, Factor] = (("E", 0, 1), ("E", 0, 2), ("E", 1, 2))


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


def formula_c304(p: int) -> int:
    return 3 * (p - 3) * (p - 5)


def formula_c316_c317(p: int) -> int:
    return -6 * (p - 5)


def c304_base(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            for x3 in values:
                if x3 in (x1, x2):
                    continue
                total += chi(x1, p) * chi(x2, p) * chi(x3, p)
    return total


def c316_reduced(p: int) -> int:
    values = u_values(p)
    total = 0
    for x in values:
        local = [chi(x - y, p) for y in values if y != x]
        s1 = sum(local)
        s2 = sum(v * v for v in local)
        s3 = sum(v * v * v for v in local)
        total += s1 * s1 * s1 - 3 * s1 * s2 + 2 * s3
    return total


def c317_reduced(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            inner = 0
            for x3 in values:
                if x3 in (x1, x2):
                    continue
                inner += chi(x1 - x3, p) * chi(x2 - x3, p)
            total += chi(x1 - x2, p) * inner
    return total * (p - 5)


def subtotal_48(p: int) -> int:
    return 48 * (formula_c307(p) + formula_positive(p) + formula_positive(p))


def subtotal_24(p: int) -> int:
    return 24 * (
        formula_2_border(p)
        + formula_1_border(p)
        + formula_1_border(p)
        + formula_c314(p)
        + formula_1_border(p)
    )


def subtotal_12(p: int) -> int:
    return 12 * (
        f_pos(p)
        + f_linear_neg(p)
        + f_pos(p)
        + f_linear_neg(p)
        + f_c309(p)
        + f_linear_neg(p)
        + f_linear_neg(p)
    )


def subtotal_final(p: int) -> int:
    return 8 * formula_c304(p) + 4 * formula_c316_c317(p) + 4 * formula_c316_c317(p)


def cubic_total_formula(p: int) -> int:
    return -12 * p * p * p + 576 * p * p - 5268 * p + 13440


def direct_final_subtotal(p: int) -> int:
    return 8 * cubic_sum(C3_04, p) + 4 * cubic_sum(C3_16, p) + 4 * cubic_sum(C3_17, p)


def main() -> int:
    primes = [p for p in primes_1mod4_until(53)]
    checks: list[bool] = []

    print("[VALIDACAO]")
    print("hipotese: as tres orbitas cubicas finais fecham o grau 3 como polinomio")
    print("arquivo_teorico: teorias/orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.py")
    print("entrada: C3_04 tamanho 8, C3_16/C3_17 tamanho 4, subtotais S1-248..S1-251")
    print("resultado_esperado: B3=-12p^3+576p^2-5268p+13440")
    print("nivel_rigor: R2 computacional/formal local")
    print()

    for p in primes:
        direct = {
            "C3_04": cubic_sum(C3_04, p),
            "C3_16": cubic_sum(C3_16, p),
            "C3_17": cubic_sum(C3_17, p),
        }
        expected = {
            "C3_04": formula_c304(p),
            "C3_16": formula_c316_c317(p),
            "C3_17": formula_c316_c317(p),
        }
        reduced = {
            "C3_04_base": c304_base(p),
            "C3_16": c316_reduced(p),
            "C3_17": c317_reduced(p),
        }
        reduced_expected = {
            "C3_04_base": 3 * (p - 3),
            "C3_16": formula_c316_c317(p),
            "C3_17": formula_c316_c317(p),
        }
        final_direct = direct_final_subtotal(p)
        final_expected = subtotal_final(p)
        total_formula = subtotal_48(p) + subtotal_24(p) + subtotal_12(p) + subtotal_final(p)
        ok = (
            direct == expected
            and reduced == reduced_expected
            and final_direct == final_expected
            and total_formula == cubic_total_formula(p)
        )
        checks.append(ok)
        print(
            f"p={p:3d} direct={direct} expected={expected} reduced={reduced} "
            f"final_subtotal={final_direct} total_B3={total_formula} ok={ok}"
        )

    all_ok = all(checks)
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"primos_testados={len(primes)}")
    print("formula_C3_04=3(p-3)(p-5)")
    print("formula_C3_16=-6(p-5)")
    print("formula_C3_17=-6(p-5)")
    print("subtotal_final=24(p-5)^2")
    print("bloco_cubico_total=-12p^3+576p^2-5268p+13440")
    print("limite_da_validacao: fecha grau 3, mas nao fecha graus >=4, nao valida X_k e nao valida W3")
    print("proximo_passo: comparar prefixo C0+L+B2+B3 contra M4 bruto")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
