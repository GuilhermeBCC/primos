#!/usr/bin/env python3
"""Audita formulas fechadas para Q4/Q5/Q6/Q7 em c4(Gamma_e)."""

from __future__ import annotations

from auditoria_classificacao_quadratica_c4_gamma import (
    Factor,
    chi,
    d4_tuples,
    factor_value,
)
from tabela_bruta_c4_gamma_k6 import primes_1mod4_until


Q4: tuple[Factor, Factor] = (("A", 0, 0), ("E", 0, 1))
Q5: tuple[Factor, Factor] = (("A", 0, 0), ("E", 1, 2))
Q6: tuple[Factor, Factor] = (("E", 0, 1), ("E", 0, 2))
Q7: tuple[Factor, Factor] = (("E", 0, 1), ("E", 2, 3))


def u_values(p: int) -> list[int]:
    return [x for x in range(p) if x not in (0, 1)]


def pair_sum(pair: tuple[Factor, Factor], p: int) -> int:
    total = 0
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        total += (
            chi_table[factor_value(pair[0], xs, p) % p]
            * chi_table[factor_value(pair[1], xs, p) % p]
        )
    return total


def negative_formula(p: int) -> int:
    return -((p - 3) * (p - 4) * (p - 5))


def positive_formula(p: int) -> int:
    return 2 * (p - 4) * (p - 5)


def sum_diff_from_x(x: int, p: int) -> int:
    return sum(chi(x - y, p) for y in u_values(p) if y != x)


def q5_base(p: int) -> int:
    values = u_values(p)
    total = 0
    for x2 in values:
        for x3 in values:
            if x3 == x2:
                continue
            total += chi(x2 - x3, p) * (-1 - chi(x2, p) - chi(x3, p))
    return total


def q6_base(p: int) -> int:
    values = u_values(p)
    total = 0
    for x in values:
        local = 0
        allowed = [y for y in values if y != x]
        for x2 in allowed:
            for x3 in allowed:
                if x3 == x2:
                    continue
                local += chi(x - x2, p) * chi(x - x3, p)
        total += local
    return total


def q7_base(p: int) -> int:
    values = u_values(p)
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            forbidden = {x1, x2}
            inner = 0
            for x3 in values:
                if x3 in forbidden:
                    continue
                for x4 in values:
                    if x4 in forbidden or x4 == x3:
                        continue
                    inner += chi(x3 - x4, p)
            total += chi(x1 - x2, p) * inner
    return total


def fiber_checks(p: int) -> dict[str, bool | int]:
    values = u_values(p)
    local_diff_ok = all(
        sum_diff_from_x(x, p) == -chi(x, p) - chi(x - 1, p) for x in values
    )

    q4_base = sum(chi(x, p) * sum_diff_from_x(x, p) for x in values)
    q6_b = q6_base(p)
    q5_b = q5_base(p)
    q7_b = q7_base(p)
    return {
        "local_diff_ok": local_diff_ok,
        "q4_base": q4_base,
        "q5_base": q5_b,
        "q6_base": q6_b,
        "q7_base": q7_b,
        "q4_base_expected": -(p - 3),
        "q5_base_expected": 2 * (p - 4),
        "q6_base_expected": -((p - 3) * (p - 4)),
        "q7_base_expected": 2 * (p - 4) * (p - 5),
    }


def main() -> int:
    primes = [p for p in primes_1mod4_until(53)]
    checks: list[bool] = []

    print("[VALIDACAO]")
    print("hipotese: Q4/Q5/Q6/Q7 colapsam em dois polinomios por translacao/fibra")
    print("arquivo_teorico: teorias/formulas_quadraticas_internas_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_formulas_quadraticas_internas_c4_gamma.py")
    print("entrada: representantes Q4=A10*E12, Q5=A10*E23, Q6=E12*E13, Q7=E12*E34")
    print("resultado_esperado: Q4=Q6=-(p-3)(p-4)(p-5), Q5=Q7=2(p-4)(p-5)")
    print("nivel_rigor: R2 computacional/formal local")
    print()

    for p in primes:
        direct = {
            "Q4": pair_sum(Q4, p),
            "Q5": pair_sum(Q5, p),
            "Q6": pair_sum(Q6, p),
            "Q7": pair_sum(Q7, p),
        }
        expected = {
            "Q4": negative_formula(p),
            "Q5": positive_formula(p),
            "Q6": negative_formula(p),
            "Q7": positive_formula(p),
        }
        fibers = fiber_checks(p)
        fibers_ok = (
            fibers["local_diff_ok"] is True
            and fibers["q4_base"] == fibers["q4_base_expected"]
            and fibers["q5_base"] == fibers["q5_base_expected"]
            and fibers["q6_base"] == fibers["q6_base_expected"]
            and fibers["q7_base"] == fibers["q7_base_expected"]
        )
        ok = direct == expected and fibers_ok
        checks.append(ok)
        print(
            f"p={p:3d} direct={direct} expected={expected} "
            f"bases={{Q4:{fibers['q4_base']}, Q5:{fibers['q5_base']}, "
            f"Q6:{fibers['q6_base']}, Q7:{fibers['q7_base']}}} ok={ok}"
        )

    all_ok = all(checks)
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"primos_testados={len(primes)}")
    print("formula_Q4=-(p-3)(p-4)(p-5)")
    print("formula_Q5=2(p-4)(p-5)")
    print("formula_Q6=-(p-3)(p-4)(p-5)")
    print("formula_Q7=2(p-4)(p-5)")
    print("colapso_quadratico: Q1=Q2=Q4=Q6 e Q3=Q5=Q7")
    print("limite_da_validacao: nao classifica graus >=3 e nao valida W3")
    print("proximo_passo: consolidar bloco quadratico total de M4")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
