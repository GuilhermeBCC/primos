#!/usr/bin/env python3
"""Audita U diretamente pela Definicao 3.10 de Greene em aneis ciclotomicos."""

from __future__ import annotations

from sympy import Poly, ZZ, cyclotomic_poly, symbols


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73]
I_POWERS = [(1, 0), (0, 1), (-1, 0), (0, -1)]


def primitive_root(p: int) -> int:
    factors: list[int] = []
    n = p - 1
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)
    for g in range(2, p):
        if all(pow(g, (p - 1) // q, p) != 1 for q in factors):
            return g
    raise ValueError(f"sem raiz primitiva para p={p}")


def discrete_logs(p: int) -> list[int | None]:
    logs: list[int | None] = [None] * p
    g = primitive_root(p)
    value = 1
    for exponent in range(p - 1):
        logs[value] = exponent
        value = value * g % p
    return logs


def quartic(logs: list[int | None], exponent: int, value: int, p: int) -> tuple[int, int]:
    value %= p
    if value == 0:
        return (0, 0)
    log = logs[value]
    assert log is not None
    return I_POWERS[(exponent * log) % 4]


def gaussian_add(a: tuple[int, int], b: tuple[int, int]) -> tuple[int, int]:
    return a[0] + b[0], a[1] + b[1]


def gaussian_mul(a: tuple[int, int], b: tuple[int, int]) -> tuple[int, int]:
    return a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]


def u_direct(p: int, logs: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for a in range(p):
        for b in range(p):
            term = quartic(logs, 3, a, p)
            term = gaussian_mul(term, quartic(logs, 3, 1 - a, p))
            term = gaussian_mul(term, quartic(logs, 2, b, p))
            term = gaussian_mul(term, quartic(logs, 2, b - 1, p))
            term = gaussian_mul(term, quartic(logs, 2, a - b, p))
            total = gaussian_add(total, term)
    return total


def cyclic_convolution(a: list[int], b: list[int]) -> list[int]:
    n = len(a)
    out = [0] * n
    for i, ai in enumerate(a):
        if ai == 0:
            continue
        for j, bj in enumerate(b):
            if bj:
                out[(i + j) % n] += ai * bj
    return out


def jacobi_group_ring(
    p: int, logs: list[int | None], a_exp: int, b_exp: int
) -> list[int]:
    n = p - 1
    out = [0] * n
    for value in range(p):
        left = logs[value]
        right = logs[(1 - value) % p]
        if left is None or right is None:
            continue
        out[(a_exp * left + b_exp * right) % n] += 1
    return out


def binomial_numerator(
    p: int,
    logs: list[int | None],
    top_exp: int,
    bottom_exp: int,
    cache: dict[tuple[int, int], list[int]],
) -> list[int]:
    """Retorna o polinomio de p*binom(top,bottom)."""
    n = p - 1
    key = (top_exp % n, (-bottom_exp) % n)
    if key not in cache:
        cache[key] = jacobi_group_ring(p, logs, *key)
    jacobi = cache[key]
    phase = bottom_exp * (n // 2) % n
    return [jacobi[(index - phase) % n] for index in range(n)]


def definition_3_10_scaled(
    p: int, logs: list[int | None], params: tuple[int, int, int, int, int]
) -> list[int]:
    """Retorna (p-1)*p^2*3F2 como polinomio em zeta_(p-1)."""
    n = p - 1
    a0, a1, a2, b1, b2 = params
    cache: dict[tuple[int, int], list[int]] = {}
    total = [0] * n
    for character in range(n):
        p0 = binomial_numerator(p, logs, a0 + character, character, cache)
        p1 = binomial_numerator(p, logs, a1 + character, b1 + character, cache)
        p2 = binomial_numerator(p, logs, a2 + character, b2 + character, cache)
        product = cyclic_convolution(cyclic_convolution(p0, p1), p2)
        for index, coefficient in enumerate(product):
            total[index] += coefficient
    return total


def polynomial_remainder(coefficients: list[int]) -> Poly:
    n = len(coefficients)
    x = symbols("x")
    poly = Poly.from_dict(
        {(index,): coefficient for index, coefficient in enumerate(coefficients) if coefficient},
        gens=(x,),
        domain=ZZ,
    )
    modulus = Poly(cyclotomic_poly(n, x), x, domain=ZZ)
    return poly.rem(modulus)


def equals_gaussian_scaled(
    coefficients: list[int], gaussian: tuple[int, int], scale: int
) -> bool:
    n = len(coefficients)
    diff = coefficients[:]
    diff[0] -= scale * gaussian[0]
    diff[n // 4] -= scale * gaussian[1]
    return polynomial_remainder(diff).is_zero


def equals_group_ring(a: list[int], b: list[int]) -> bool:
    return polynomial_remainder([x - y for x, y in zip(a, b)]).is_zero


def ground_truth_binomials(p: int, logs: list[int | None]) -> tuple[bool, bool]:
    n = p - 1
    cache: dict[tuple[int, int], list[int]] = {}
    eps_eps = binomial_numerator(p, logs, 0, 0, cache)
    chi_eps = binomial_numerator(p, logs, n // 2, 0, cache)
    expected_eps = [0] * n
    expected_eps[0] = p - 2
    expected_chi = [0] * n
    expected_chi[0] = -1
    return equals_group_ring(eps_eps, expected_eps), equals_group_ring(chi_eps, expected_chi)


def run() -> int:
    print("[AUDITORIA_DEFINICAO_3_10_U]")
    print("hipotese: a Definicao 3.10 independente reproduz U no anel ciclotomico")
    print("arquivo_teorico: teorias/auditoria_independente_definicao_3_10_U_v1.md")
    print("arquivo_teste: validacoes/auditoria_definicao_3_10_U.py")
    print(f"entrada: p em {PRIMES}")
    print("resultado_esperado: restos exatamente zero modulo Phi_(p-1)")
    print("nivel_rigor: R3-candidato")
    print()

    all_ok = True
    for p in PRIMES:
        n = p - 1
        logs = discrete_logs(p)
        unit = n // 4
        params = (2 * unit, 2 * unit, 0, 0, 3 * unit)
        pair_swap = (2 * unit, 0, 2 * unit, 3 * unit, 0)
        u = u_direct(p, logs)
        definition = definition_3_10_scaled(p, logs, params)
        definition_pair = definition_3_10_scaled(p, logs, pair_swap)
        gt_eps, gt_chi = ground_truth_binomials(p, logs)
        value_ok = equals_gaussian_scaled(definition, u, n)
        pair_ok = equals_group_ring(definition, definition_pair)
        ok = gt_eps and gt_chi and value_ok and pair_ok
        all_ok = all_ok and ok
        print(
            f"p={p:3d} grau_ciclotomico={Poly(cyclotomic_poly(n)).degree():3d} "
            f"U={u!s:>12s} gt_eps={gt_eps} gt_chi={gt_chi} "
            f"definicao={value_ok} simetria_pares={pair_ok} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print(f"status: {'PASSOU' if all_ok else 'FALHOU'}")
    print("metodo: soma sobre todos os caracteres + reducao exata modulo polinomio ciclotomico")
    print("limite: audita o sublema U, nao toda a cadeia J=2u")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
