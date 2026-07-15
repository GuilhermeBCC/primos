#!/usr/bin/env python3
"""
Validacao R1: menor hiperplano como crivo linear.

A pergunta nao e tempo de execucao. A pergunta e se a regra

    dono(n) = menor fator primo de n

realmente marca cada composto uma vez e se, em coordenadas de roda, esse dono
coincide com a congruencia de hiperplano:

    t == -r * W^-1 (mod q)

O resultado positivo valida a equivalencia operacional com o crivo linear de
Euler. Isso nao valida uma implementacao competitiva contra primesieve.
"""

from __future__ import annotations

import argparse
import math
import time
from array import array
from dataclasses import dataclass


GROUND_TRUTH_PI = {
    10**5: 9592,
    10**6: 78498,
    10**7: 664579,
    10**8: 5761455,
}


@dataclass
class LinearOwnerResult:
    limit: int
    wheel: int
    pi_expected: int
    pi_obtained: int
    linear_marks: int
    expected_composites: int
    inner_iterations: int
    wheel_owner_marks: int
    wheel_owner_expected: int
    fixed_hyperplane_strikes: int
    hyperplane_cert_failures: int
    seconds: float


def factor_distinct(n: int) -> list[int]:
    factors: list[int] = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return factors


def egcd(a: int, b: int) -> tuple[int, int, int]:
    if b == 0:
        return a, 1, 0
    g, x1, y1 = egcd(b, a % b)
    return g, y1, x1 - (a // b) * y1


def mod_inv(a: int, m: int) -> int:
    g, x, _ = egcd(a % m, m)
    if g != 1:
        raise ValueError(f"{a} has no inverse modulo {m}")
    return x % m


def ceil_div(a: int, b: int) -> int:
    return -((-a) // b)


def live_spokes(wheel: int) -> list[int]:
    return [r for r in range(1, wheel) if math.gcd(r, wheel) == 1]


def count_wheel_candidates(limit: int, wheel: int, spokes: list[int]) -> int:
    full_turns, rem = divmod(limit, wheel)
    count = full_turns * len(spokes)
    count += sum(1 for r in spokes if r <= rem)
    if limit >= 1 and 1 in spokes:
        count -= 1
    return count


def fixed_hyperplane_strikes(
    limit: int,
    wheel: int,
    spokes: list[int],
    primes: list[int],
) -> int:
    base = set(factor_distinct(wheel))
    max_t = limit // wheel
    inv_cache: dict[int, int] = {}
    total = 0

    for q in primes:
        if q in base:
            continue
        if q * q > limit:
            break
        inv_w = inv_cache.setdefault(q, mod_inv(wheel, q))
        q2 = q * q
        for r in spokes:
            t = (-r * inv_w) % q
            min_t = max(0, ceil_div(q2 - r, wheel))
            if t < min_t:
                t += ceil_div(min_t - t, q) * q
            if t <= max_t and r + wheel * t <= limit:
                total += ((max_t - t) // q) + 1
    return total


def validate_hyperplane_owner(n: int, owner: int, wheel: int) -> bool:
    r = n % wheel
    if r == 0 or math.gcd(r, wheel) != 1:
        return True
    t = (n - r) // wheel
    inv_w = mod_inv(wheel, owner)
    expected_t_mod = (-r * inv_w) % owner
    return t % owner == expected_t_mod


def run_case(limit: int, wheel: int) -> LinearOwnerResult:
    start = time.perf_counter()
    expected_pi = GROUND_TRUTH_PI[limit]
    lpf = array("I", [0]) * (limit + 1)
    primes: list[int] = []
    base = set(factor_distinct(wheel))
    spokes = live_spokes(wheel)

    linear_marks = 0
    inner_iterations = 0
    wheel_owner_marks = 0
    cert_failures = 0

    for i in range(2, limit + 1):
        if lpf[i] == 0:
            lpf[i] = i
            primes.append(i)
        lpf_i = lpf[i]
        for p in primes:
            inner_iterations += 1
            if p > lpf_i:
                break
            x = i * p
            if x > limit:
                break
            lpf[x] = p
            linear_marks += 1
            if math.gcd(x, wheel) == 1:
                wheel_owner_marks += 1
                if p in base or not validate_hyperplane_owner(x, p, wheel):
                    cert_failures += 1
            if p == lpf_i:
                break

    pi_obtained = len(primes)
    expected_composites = limit - pi_obtained - 1
    candidates = count_wheel_candidates(limit, wheel, spokes)
    base_prime_count = sum(1 for p in base if p <= limit)
    wheel_owner_expected = candidates - (pi_obtained - base_prime_count)
    fixed_strikes = fixed_hyperplane_strikes(limit, wheel, spokes, primes)
    seconds = time.perf_counter() - start

    return LinearOwnerResult(
        limit=limit,
        wheel=wheel,
        pi_expected=expected_pi,
        pi_obtained=pi_obtained,
        linear_marks=linear_marks,
        expected_composites=expected_composites,
        inner_iterations=inner_iterations,
        wheel_owner_marks=wheel_owner_marks,
        wheel_owner_expected=wheel_owner_expected,
        fixed_hyperplane_strikes=fixed_strikes,
        hyperplane_cert_failures=cert_failures,
        seconds=seconds,
    )


def print_result(r: LinearOwnerResult) -> None:
    n_loglog = r.limit * math.log(math.log(r.limit))
    pass_ground = r.pi_obtained == r.pi_expected
    pass_unique = r.linear_marks == r.expected_composites
    pass_wheel = r.wheel_owner_marks == r.wheel_owner_expected
    pass_cert = r.hyperplane_cert_failures == 0
    status = "PASSOU" if pass_ground and pass_unique and pass_wheel and pass_cert else "FALHOU"

    print("[VALIDACAO]")
    print("hipotese: menor hiperplano equivale a dono unico por menor fator primo")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/hipotese_menor_hiperplano_linear_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_menor_hiperplano_linear_v1.py")
    print(f"entrada: N={r.limit}, W={r.wheel}")
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"linear_marks: {r.linear_marks}")
    print(f"expected_composites_N_minus_pi_minus_1: {r.expected_composites}")
    print(f"inner_iterations: {r.inner_iterations}")
    print(f"wheel_owner_marks: {r.wheel_owner_marks}")
    print(f"wheel_owner_expected: {r.wheel_owner_expected}")
    print(f"fixed_hyperplane_strikes: {r.fixed_hyperplane_strikes}")
    print(f"ratio_owner_over_fixed: {r.wheel_owner_marks / max(1, r.fixed_hyperplane_strikes):.6f}")
    print(f"ratio_inner_over_NloglogN: {r.inner_iterations / n_loglog:.6f}")
    print(f"hyperplane_cert_failures: {r.hyperplane_cert_failures}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: resultado positivo identifica a rota com crivo linear denso; nao prova competitividade")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--wheel", type=int, default=210)
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**5, 10**6, 10**7],
        help="Valores suportados com ground truth: 1e5, 1e6, 1e7, 1e8",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        result = run_case(limit, args.wheel)
        print_result(result)
        failed = failed or (
            result.pi_obtained != result.pi_expected
            or result.linear_marks != result.expected_composites
            or result.wheel_owner_marks != result.wheel_owner_expected
            or result.hyperplane_cert_failures != 0
        )
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
