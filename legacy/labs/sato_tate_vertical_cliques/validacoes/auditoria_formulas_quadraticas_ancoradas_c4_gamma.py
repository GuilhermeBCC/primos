#!/usr/bin/env python3
"""Audita formulas fechadas para Q1/Q2/Q3 em c4(Gamma_e)."""

from __future__ import annotations

from auditoria_classificacao_quadratica_c4_gamma import (
    Factor,
    chi,
    d4_tuples,
    factor_value,
)
from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


Q1: tuple[Factor, Factor] = (("A", 0, 0), ("A", 0, 1))
Q2: tuple[Factor, Factor] = (("A", 0, 0), ("A", 1, 0))
Q3: tuple[Factor, Factor] = (("A", 0, 0), ("A", 1, 1))


def pair_sum(pair: tuple[Factor, Factor], p: int) -> int:
    total = 0
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        total += (
            chi_table[factor_value(pair[0], xs, p) % p]
            * chi_table[factor_value(pair[1], xs, p) % p]
        )
    return total


def q1_formula(p: int) -> int:
    return -((p - 3) * (p - 4) * (p - 5))


def q2_formula(p: int) -> int:
    return -((p - 3) * (p - 4) * (p - 5))


def q3_formula(p: int) -> int:
    return 2 * (p - 4) * (p - 5)


def u_values(p: int) -> list[int]:
    return [x for x in range(p) if x not in (0, 1)]


def fiber_identities(p: int) -> dict[str, int]:
    values = u_values(p)
    sum_chi_x = sum(chi(x, p) for x in values)
    sum_chi_x_minus_1 = sum(chi(x - 1, p) for x in values)
    sum_chi_x_x_minus_1 = sum(chi(x * (x - 1), p) for x in values)
    q2_base = sum(chi(x, p) * chi(y, p) for x in values for y in values if x != y)
    q3_base = sum(chi(x, p) * chi(y - 1, p) for x in values for y in values if x != y)
    q2_without_diagonal_wrong = sum_chi_x * sum_chi_x
    q3_without_diagonal_wrong = sum_chi_x * sum_chi_x_minus_1
    return {
        "sum_chi_x": sum_chi_x,
        "sum_chi_x_minus_1": sum_chi_x_minus_1,
        "sum_chi_x_x_minus_1": sum_chi_x_x_minus_1,
        "q2_base": q2_base,
        "q3_base": q3_base,
        "q2_without_diagonal_wrong": q2_without_diagonal_wrong,
        "q3_without_diagonal_wrong": q3_without_diagonal_wrong,
    }


def main() -> int:
    primes = [p for p in primes_1mod4_until(53)]
    checks: list[bool] = []

    print("[VALIDACAO]")
    print("hipotese: Q1/Q2/Q3 tem formulas fechadas por fibras elementares em U=F_p\\{0,1}")
    print("arquivo_teorico: teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_formulas_quadraticas_ancoradas_c4_gamma.py")
    print("entrada: representantes Q1=A10*A11, Q2=A10*A20, Q3=A10*A21")
    print("resultado_esperado: Q1=Q2=-(p-3)(p-4)(p-5), Q3=2(p-4)(p-5)")
    print("nivel_rigor: R2 computacional/formal local")
    print()

    for p in primes:
        direct = {
            "Q1": pair_sum(Q1, p),
            "Q2": pair_sum(Q2, p),
            "Q3": pair_sum(Q3, p),
        }
        expected = {
            "Q1": q1_formula(p),
            "Q2": q2_formula(p),
            "Q3": q3_formula(p),
        }
        ids = fiber_identities(p)
        ok_formulas = direct == expected
        ok_fibers = (
            ids["sum_chi_x"] == -1
            and ids["sum_chi_x_minus_1"] == -1
            and ids["sum_chi_x_x_minus_1"] == -1
            and ids["q2_base"] == -(p - 3)
            and ids["q3_base"] == 2
        )
        diagonal_controls_refute_wrong = (
            ids["q2_without_diagonal_wrong"] != ids["q2_base"]
            and ids["q3_without_diagonal_wrong"] != ids["q3_base"]
        )
        ok = ok_formulas and ok_fibers and diagonal_controls_refute_wrong
        checks.append(ok)
        print(
            f"p={p:3d} direct={direct} expected={expected} "
            f"fibers={{q2:{ids['q2_base']}, q3:{ids['q3_base']}}} "
            f"wrong_diag={{q2:{ids['q2_without_diagonal_wrong']}, q3:{ids['q3_without_diagonal_wrong']}}} "
            f"ok={ok}"
        )

    all_ok = all(checks)
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"primos_testados={len(primes)}")
    print("formula_Q1=-(p-3)(p-4)(p-5)")
    print("formula_Q2=-(p-3)(p-4)(p-5)")
    print("formula_Q3=2(p-4)(p-5)")
    print("controles_diagonal: formulas sem remover x=y foram refutadas em todos os primos testados")
    print("limite_da_validacao: nao deriva Q4/Q5/Q6/Q7 e nao valida W3")
    print("proximo_passo: derivar Q4/Q5/Q6/Q7 por translacao/fibra")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
