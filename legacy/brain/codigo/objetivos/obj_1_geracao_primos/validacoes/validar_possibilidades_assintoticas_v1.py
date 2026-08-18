#!/usr/bin/env python3
"""
Validador R1: possibilidades assintoticas para superar primesieve.

Este script mede modelos de trabalho, nao tempo de execucao. A pergunta e:

    qual hipotese reduz interacoes em relacao a N log log N?

Modelos:
1. hiperplanos fixos: conta strikes reais de um crivo com roda W;
2. dono unico ideal: cada composto coprimo a W e eliminado uma vez;
3. saida: limite inferior aproximado para listar todos os primos;
4. Atkin-Bernstein idealizado: escala N/loglogN como referencia assintotica;
5. blocos pulaveis por assinatura parcial: mede blocos totalmente mortos por q<=Q.

O modelo "dono unico ideal" e um limite inferior de interacoes, nao algoritmo.
"""

from __future__ import annotations

import argparse
import math
import time
from dataclasses import dataclass


GROUND_TRUTH_PI = {
    10**5: 9592,
    10**6: 78498,
    10**7: 664579,
    10**8: 5761455,
}


@dataclass
class WorkResult:
    limit: int
    wheel: int
    q_partial: int
    block_t: int
    pi_expected: int
    pi_obtained: int
    fixed_strikes: int
    unique_owner_ideal: int
    output_lower_bound: int
    atkin_bernstein_ref: float
    skipped_blocks: int
    total_blocks: int
    partial_signature_writes: int
    seconds: float


def primes_up_to(limit: int) -> list[int]:
    if limit < 2:
        return []
    sieve = bytearray(limit + 1)
    sieve[0:2] = b"\x01\x01"
    root = math.isqrt(limit)
    for p in range(2, root + 1):
        if not sieve[p]:
            start = p * p
            sieve[start : limit + 1 : p] = b"\x01" * (((limit - start) // p) + 1)
    return [i for i in range(2, limit + 1) if not sieve[i]]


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
    count = 0
    full_turns, rem = divmod(limit, wheel)
    count += full_turns * len(spokes)
    count += sum(1 for r in spokes if r <= rem)
    # Remove n=1, which is represented by r=1,t=0 but is not prime.
    if limit >= 1 and 1 in spokes:
        count -= 1
    return count


def fixed_hyperplane_strikes(limit: int, wheel: int, spokes: list[int], primes: list[int]) -> int:
    base = set(factor_distinct(wheel))
    max_t = limit // wheel
    total = 0
    inv_cache: dict[int, int] = {}

    for q in primes:
        if q in base:
            continue
        if q * q > limit:
            break
        inv_w = inv_cache.setdefault(q, mod_inv(wheel, q))
        q2 = q * q
        for r in spokes:
            t0 = (-r * inv_w) % q
            min_t = max(0, ceil_div(q2 - r, wheel))
            if t0 < min_t:
                t0 += ceil_div(min_t - t0, q) * q
            if t0 <= max_t and r + wheel * t0 <= limit:
                total += ((max_t - t0) // q) + 1
    return total


def partial_skip_blocks(
    limit: int,
    wheel: int,
    spokes: list[int],
    primes: list[int],
    q_partial: int,
    block_t: int,
) -> tuple[int, int, int]:
    """Marca assinatura parcial q<=Q e conta blocos de odometro totalmente mortos.

    Esse teste e deliberadamente pequeno/diagnostico. Ele mede se a ideia de
    pular blocos tem sinal estrutural, nao se e uma implementacao competitiva.
    """
    max_t = limit // wheel
    if max_t < 0:
        return 0, 0, 0
    rows = [bytearray(max_t + 1) for _ in spokes]
    base = set(factor_distinct(wheel))
    writes = 0

    for q in primes:
        if q > q_partial:
            break
        if q in base:
            continue
        inv_w = mod_inv(wheel, q)
        q2 = q * q
        for idx, r in enumerate(spokes):
            t = (-r * inv_w) % q
            min_t = max(0, ceil_div(q2 - r, wheel))
            if t < min_t:
                t += ceil_div(min_t - t, q) * q
            row = rows[idx]
            while t <= max_t:
                n = r + wheel * t
                if n > limit:
                    break
                if not row[t]:
                    writes += 1
                row[t] = 1
                t += q

    total_blocks = ceil_div(max_t + 1, block_t)
    skipped = 0
    for b in range(total_blocks):
        start = b * block_t
        end = min(max_t + 1, start + block_t)
        all_dead = True
        for idx, r in enumerate(spokes):
            row = rows[idx]
            for t in range(start, end):
                n = r + wheel * t
                if n > limit:
                    continue
                if n > 1 and not row[t]:
                    all_dead = False
                    break
            if not all_dead:
                break
        if all_dead:
            skipped += 1

    return skipped, total_blocks, writes


def atkin_bernstein_reference(limit: int) -> float:
    # Referencia assintotica normalizada. Nao e contagem exata de operacoes.
    return limit / max(1.0, math.log(math.log(limit)))


def run_case(limit: int, wheel: int, q_partial: int, block_t: int) -> WorkResult:
    start = time.perf_counter()
    expected = GROUND_TRUTH_PI[limit]
    primes = primes_up_to(limit)
    obtained = len(primes)
    spokes = live_spokes(wheel)
    candidates = count_wheel_candidates(limit, wheel, spokes)
    base_prime_count = sum(1 for p in factor_distinct(wheel) if p <= limit)
    fixed = fixed_hyperplane_strikes(limit, wheel, spokes, primes)
    unique = max(0, candidates - (obtained - base_prime_count))
    skipped, total_blocks, partial_writes = partial_skip_blocks(
        limit, wheel, spokes, primes, q_partial, block_t
    )
    seconds = time.perf_counter() - start
    return WorkResult(
        limit=limit,
        wheel=wheel,
        q_partial=q_partial,
        block_t=block_t,
        pi_expected=expected,
        pi_obtained=obtained,
        fixed_strikes=fixed,
        unique_owner_ideal=unique,
        output_lower_bound=obtained,
        atkin_bernstein_ref=atkin_bernstein_reference(limit),
        skipped_blocks=skipped,
        total_blocks=total_blocks,
        partial_signature_writes=partial_writes,
        seconds=seconds,
    )


def print_result(r: WorkResult) -> None:
    n_loglog = r.limit * math.log(math.log(r.limit))
    n_over_loglog = atkin_bernstein_reference(r.limit)
    status = "PASSOU" if r.pi_obtained == r.pi_expected else "FALHOU"
    skip_rate = r.skipped_blocks / r.total_blocks if r.total_blocks else 0.0

    print("[VALIDACAO]")
    print("hipotese: mapear quais possibilidades reduzem interacoes vs primesieve")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/mapa_possibilidades_para_superar_primesieve_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_possibilidades_assintoticas_v1.py")
    print(f"entrada: N={r.limit}, W={r.wheel}, Q_partial={r.q_partial}, block_t={r.block_t}")
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {status}")
    print("nivel_rigor: R1")
    print(f"work_primesieve_model_N_loglogN: {n_loglog:.2f}")
    print(f"work_hyperplanes_fixed_strikes: {r.fixed_strikes}")
    print(f"ratio_fixed_over_NloglogN: {r.fixed_strikes / n_loglog:.6f}")
    print(f"ratio_fixed_over_N_div_loglogN: {r.fixed_strikes / n_over_loglog:.6f}")
    print(f"work_unique_owner_ideal: {r.unique_owner_ideal}")
    print(f"ratio_unique_over_NloglogN: {r.unique_owner_ideal / n_loglog:.6f}")
    print(f"ratio_unique_over_output_piN: {r.unique_owner_ideal / max(1, r.output_lower_bound):.6f}")
    print(f"work_output_lower_bound_piN: {r.output_lower_bound}")
    print(f"work_atkin_bernstein_reference_N_div_loglogN: {r.atkin_bernstein_ref:.2f}")
    print(f"partial_signature_writes_q_le_Q: {r.partial_signature_writes}")
    print(f"partial_skip_blocks: {r.skipped_blocks}/{r.total_blocks}")
    print(f"partial_skip_rate: {skip_rate:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: unique_owner e Atkin-Bernstein sao modelos/referencias, nao algoritmos completos")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--wheel", type=int, default=210)
    parser.add_argument("--q-partial", type=int, default=223)
    parser.add_argument("--block-t", type=int, default=256)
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
        result = run_case(limit, args.wheel, args.q_partial, args.block_t)
        print_result(result)
        failed = failed or result.pi_obtained != result.pi_expected
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
