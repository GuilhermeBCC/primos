#!/usr/bin/env python3
"""Consolida o subtotal cubico fechado nas orbitas de tamanho 48 e 24."""

from __future__ import annotations

from auditoria_formulas_cubicas_tamanho24_c4_gamma import (
    C3_01,
    C3_05,
    C3_12,
    C3_14,
    C3_15,
    cubic_sum,
    formula_c314,
    formula_1_border,
    formula_2_border,
)
from auditoria_formulas_cubicas_tamanho48_c4_gamma import (
    C3_07,
    C3_10,
    C3_13,
    formula_c307,
    formula_positive,
)
from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


def subtotal_formula_48(p: int) -> int:
    return 48 * (p - 5) * (5 * p - 23)


def subtotal_formula_24(p: int) -> int:
    return 24 * (5 * p * p - 60 * p + 175)


def subtotal_formula(p: int) -> int:
    return 24 * (15 * p * p - 156 * p + 405)


def direct_subtotal_48(p: int) -> int:
    return 48 * (
        cubic_sum(C3_07, p)
        + cubic_sum(C3_10, p)
        + cubic_sum(C3_13, p)
    )


def direct_subtotal_24(p: int) -> int:
    return 24 * (
        cubic_sum(C3_01, p)
        + cubic_sum(C3_05, p)
        + cubic_sum(C3_12, p)
        + cubic_sum(C3_14, p)
        + cubic_sum(C3_15, p)
    )


def formula_sum_from_classes(p: int) -> int:
    return 48 * (formula_c307(p) + formula_positive(p) + formula_positive(p)) + 24 * (
        formula_2_border(p)
        + formula_1_border(p)
        + formula_1_border(p)
        + formula_c314(p)
        + formula_1_border(p)
    )


def main() -> int:
    primes = [p for p in primes_1mod4_until(53)]
    checks: list[bool] = []

    print("[VALIDACAO]")
    print("hipotese: as orbitas cubicas fechadas em S1-248/S1-249 somam um subtotal polinomial")
    print("arquivo_teorico: teorias/subtotal_cubico_fechado_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_subtotal_cubico_fechado_c4_gamma.py")
    print("entrada: 3 orbitas de tamanho 48 e 5 orbitas de tamanho 24")
    print("resultado_esperado: subtotal = 24(15p^2 - 156p + 405)")
    print("nivel_rigor: R2 computacional/formal local")
    print()

    for p in primes:
        direct_48 = direct_subtotal_48(p)
        direct_24 = direct_subtotal_24(p)
        direct_total = direct_48 + direct_24
        expected_48 = subtotal_formula_48(p)
        expected_24 = subtotal_formula_24(p)
        expected_total = subtotal_formula(p)
        class_formula_total = formula_sum_from_classes(p)
        ok = (
            direct_48 == expected_48
            and direct_24 == expected_24
            and direct_total == expected_total
            and class_formula_total == expected_total
        )
        checks.append(ok)
        print(
            f"p={p:3d} direct_48={direct_48} expected_48={expected_48} "
            f"direct_24={direct_24} expected_24={expected_24} "
            f"total={direct_total} expected_total={expected_total} ok={ok}"
        )

    all_ok = all(checks)
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"primos_testados={len(primes)}")
    print("termos_cubicos_fechados=264")
    print("termos_cubicos_abertos=100")
    print("subtotal_tamanho48=48(p-5)(5p-23)")
    print("subtotal_tamanho24=24(5p^2-60p+175)")
    print("subtotal_fechado=24(15p^2-156p+405)")
    print("limite_da_validacao: nao fecha as orbitas de tamanho 12/8/4, nao fecha grau 3 total e nao valida W3")
    print("proximo_passo: derivar orbitas cubicas restantes por tamanho crescente ou por repeticao de valores")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
