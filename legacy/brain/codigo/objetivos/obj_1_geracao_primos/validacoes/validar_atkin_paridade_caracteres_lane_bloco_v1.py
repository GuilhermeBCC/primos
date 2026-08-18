#!/usr/bin/env python3
"""
Validacao R1: rota hibrida de caracteres CRT preservando (residuo,lane).

A validacao de bandas hibridas agregava apenas por n mod M. Aqui expandimos o
modulo para K = M * lane_factor, mantendo o mesmo suporte primo, e processamos
blocos alinhados de tamanho K. Dentro de um bloco [bK, (b+1)K), n mod K
identifica exatamente:

    residue = n mod M
    lane    = (n mod K - residue) / M

Assim, a convolucao por caracteres produz contribuicoes por posicao do bloco,
nao apenas por classe residual global.

Limitacao: o teste usa blocos alinhados ao periodo K e lane_factor pequeno.
Ele valida a identidade posicional antes de uma implementacao segmentada geral.
"""

from __future__ import annotations

import argparse
import bisect
import math
import sys
import time
from dataclasses import dataclass
from pathlib import Path


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_paridade_caracteres_bandas_hibridas_v1 import (  # noqa: E402
    add_vectors,
    convolve_three_reusing_b,
)
from validar_atkin_paridade_caracteres_crt_v1 import (  # noqa: E402
    chi4_value,
    chi12a_value,
    chi12b_value,
    primes_up_to,
)
from validar_atkin_paridade_sieve_multiplicativo_v1 import (  # noqa: E402
    atkin_target_parity_from_sums,
    count_baseline_toggle_events,
)
from validar_atkin_crt_bitset_linha_v1 import GROUND_TRUTH_PI  # noqa: E402


def factor_int(n: int) -> dict[int, int]:
    factors: dict[int, int] = {}
    d = 2
    while d * d <= n:
        while n % d == 0:
            factors[d] = factors.get(d, 0) + 1
            n //= d
        d += 1 if d == 2 else 2
    if n > 1:
        factors[n] = factors.get(n, 0) + 1
    return factors


def primitive_root_prime_power(p: int, exp: int) -> int:
    modulus = p**exp
    phi = (p - 1) * (p ** (exp - 1))
    phi_factors = list(factor_int(phi))
    for g in range(2, modulus):
        if math.gcd(g, modulus) != 1:
            continue
        if all(pow(g, phi // q, modulus) != 1 for q in phi_factors):
            return g
    raise ValueError(f"sem raiz primitiva para {p}^{exp}")


def base_prime_exponents(max_prime: int) -> dict[int, int]:
    exponents = {2: 2, 3: 1}
    for p in primes_up_to(max_prime):
        if p >= 5:
            exponents[p] = 1
    return exponents


def factors_from_exponents(exponents: dict[int, int]) -> list[int]:
    return [p**exponents[p] for p in sorted(exponents)]


def modulus_from_factors(factors: list[int]) -> int:
    out = 1
    for f in factors:
        out *= f
    return out


def component_tables(factors: list[int]) -> tuple[list[int], list[dict[int, int]], list[list[int]]]:
    orders: list[int] = []
    exp_maps: list[dict[int, int]] = []
    inverse_maps: list[list[int]] = []
    for factor in factors:
        if factor == 4:
            orders.append(2)
            exp_maps.append({1: 0, 3: 1})
            inverse_maps.append([1, 3])
            continue

        f = factor_int(factor)
        if len(f) != 1:
            raise ValueError(f"fator CRT nao e potencia prima: {factor}")
        p, exp = next(iter(f.items()))
        if p == 2:
            raise ValueError("apenas componente 2^2 e suportada neste prototipo")
        root = primitive_root_prime_power(p, exp)
        order = (p - 1) * (p ** (exp - 1))
        table: dict[int, int] = {}
        inverse = [0] * order
        value = 1
        for e in range(order):
            table[value] = e
            inverse[e] = value
            value = (value * root) % factor
        orders.append(order)
        exp_maps.append(table)
        inverse_maps.append(inverse)
    return orders, exp_maps, inverse_maps


def crt_from_components(components: tuple[int, ...], factors: list[int]) -> int:
    modulus = modulus_from_factors(factors)
    total = 0
    for local, factor in zip(components, factors):
        partial = modulus // factor
        total += local * partial * pow(partial, -1, factor)
    return total % modulus


def flatten(coords: tuple[int, ...], orders: list[int]) -> int:
    idx = 0
    for coord, order in zip(coords, orders):
        idx = idx * order + coord
    return idx


def unflatten(idx: int, orders: list[int]) -> tuple[int, ...]:
    coords = [0] * len(orders)
    for i in range(len(orders) - 1, -1, -1):
        coords[i] = idx % orders[i]
        idx //= orders[i]
    return tuple(coords)


class LaneCRTTransform:
    def __init__(self, factors: list[int]) -> None:
        self.factors = factors
        self.modulus = modulus_from_factors(factors)
        self.orders, exp_maps, inverse_maps = component_tables(factors)
        self.size = math.prod(self.orders)
        self.residues: list[int] = []
        for idx in range(self.size):
            coords = unflatten(idx, self.orders)
            components = tuple(inverse_maps[i][coord] for i, coord in enumerate(coords))
            self.residues.append(crt_from_components(components, factors))
        self.index = {residue: i for i, residue in enumerate(self.residues)}
        self.roots_forward = [
            [
                [complex(math.cos(-2 * math.pi * k * n / order), math.sin(-2 * math.pi * k * n / order)) for n in range(order)]
                for k in range(order)
            ]
            for order in self.orders
        ]
        self.roots_inverse = [
            [
                [complex(math.cos(2 * math.pi * k * n / order), math.sin(2 * math.pi * k * n / order)) for n in range(order)]
                for k in range(order)
            ]
            for order in self.orders
        ]

    def _axis_dft(self, data: list[complex], axis: int, inverse: bool) -> tuple[list[complex], int]:
        order = self.orders[axis]
        stride = 1
        for o in self.orders[axis + 1 :]:
            stride *= o
        block = stride * order
        roots = self.roots_inverse[axis] if inverse else self.roots_forward[axis]
        out = data[:]
        ops = 0
        for start in range(0, self.size, block):
            for offset in range(stride):
                line = [data[start + n * stride + offset] for n in range(order)]
                for k in range(order):
                    value = 0j
                    for n in range(order):
                        value += line[n] * roots[k][n]
                        ops += 1
                    out[start + k * stride + offset] = value
        return out, ops

    def transform(self, vector: list[int]) -> tuple[list[complex], int]:
        data = [complex(x, 0.0) for x in vector]
        ops = 0
        for axis in range(len(self.orders)):
            data, axis_ops = self._axis_dft(data, axis, inverse=False)
            ops += axis_ops
        return data, ops

    def inverse(self, spectrum: list[complex]) -> tuple[list[int], float, int]:
        data = spectrum[:]
        ops = 0
        for axis in range(len(self.orders)):
            data, axis_ops = self._axis_dft(data, axis, inverse=True)
            ops += axis_ops
        out: list[int] = []
        max_imag = 0.0
        for value in data:
            normalized = value / self.size
            max_imag = max(max_imag, abs(normalized.imag))
            out.append(round(normalized.real))
        return out, max_imag, ops


@dataclass
class LaneBandPayload:
    d_values: list[int]
    a4: list[int]
    a12a: list[int]
    a12b: list[int]


@dataclass
class LaneBlockResult:
    limit: int
    max_prime: int
    base_modulus: int
    lane_factor: int
    expanded_modulus: int
    group_size: int
    orders: list[int]
    pi_expected: int
    pi_obtained: int
    baseline_toggle_events: int
    blocks: int
    reduced_value_count: int
    odd_targets_before_square_clear: int
    final_popcount: int
    base_prime_count: int
    block_direct_pair_visits: int
    hybrid_ops_model: int
    hybrid_ratio_over_block_pairs: float
    hybrid_ratio_over_baseline_events: float
    fft_bands_selected: int
    direct_bands_selected: int
    square_clear_visits: int
    cleared_square_bits: int
    max_inverse_imag: float
    status: str
    seconds: float


def reduced_values(transform: LaneCRTTransform, limit: int) -> list[int]:
    residues = sorted(transform.residues)
    values: list[int] = []
    base = 0
    while base <= limit:
        for residue in residues:
            n = base + residue
            if n > limit:
                break
            values.append(n)
        base += transform.modulus
    return values


def count_vector_range(transform: LaneCRTTransform, lo: int, hi: int) -> list[int]:
    counts = [0] * transform.size
    if hi < lo:
        return counts
    for idx, residue in enumerate(transform.residues):
        first = residue
        if first < lo:
            first += ((lo - first + transform.modulus - 1) // transform.modulus) * transform.modulus
        if first <= hi:
            counts[idx] = ((hi - first) // transform.modulus) + 1
    return counts


def add_direct_band(
    transform: LaneCRTTransform,
    out4: list[int],
    out12a: list[int],
    out12b: list[int],
    d_values: list[int],
    m_values: list[int],
) -> int:
    visits = 0
    for d in d_values:
        d4 = chi4_value(d)
        d12a = chi12a_value(d)
        d12b = chi12b_value(d)
        for m in m_values:
            idx = transform.index[(d * m) % transform.modulus]
            out4[idx] += d4
            out12a[idx] += d12a
            out12b[idx] += d12b
            visits += 1
    return visits


def build_block_bands(
    transform: LaneCRTTransform,
    values: list[int],
    low: int,
    high: int,
) -> tuple[dict[tuple[int, int], LaneBandPayload], int]:
    bands: dict[tuple[int, int], LaneBandPayload] = {}
    direct_pair_visits = 0
    for d in values:
        if d > high:
            break
        lo_m = (low + d - 1) // d
        hi_m = high // d
        if hi_m < lo_m:
            continue
        lo_idx = bisect.bisect_left(values, lo_m)
        hi_idx = bisect.bisect_right(values, hi_m)
        m_count = hi_idx - lo_idx
        if m_count <= 0:
            continue
        key = (lo_m, hi_m)
        if key not in bands:
            bands[key] = LaneBandPayload(
                d_values=[],
                a4=[0] * transform.size,
                a12a=[0] * transform.size,
                a12b=[0] * transform.size,
            )
        payload = bands[key]
        idx = transform.index[d % transform.modulus]
        payload.d_values.append(d)
        payload.a4[idx] += chi4_value(d)
        payload.a12a[idx] += chi12a_value(d)
        payload.a12b[idx] += chi12b_value(d)
        direct_pair_visits += m_count
    return bands, direct_pair_visits


class WordBitmap:
    def __init__(self, limit: int) -> None:
        self.words = [0] * ((limit + 64) // 64)

    def toggle(self, n: int) -> None:
        self.words[n >> 6] ^= 1 << (n & 63)

    def clear(self, n: int) -> bool:
        idx = n >> 6
        bit = 1 << (n & 63)
        was_set = bool(self.words[idx] & bit)
        self.words[idx] &= ~bit
        return was_set

    def count(self) -> int:
        return sum(word.bit_count() for word in self.words)


def parity_from_values(n: int, f4: int, f12a: int, f12b: int) -> int:
    residue = n % 12
    if residue == 1 or residue == 5:
        square_adjust = 1 if math.isqrt(n) ** 2 == n else 0
        return ((f4 - square_adjust) // 2) & 1
    if residue == 7:
        return (f12a // 2) & 1
    if residue == 11:
        return ((-f12b) // 2) & 1
    return 0


def run_case(limit: int, max_prime: int, lane_prime: int, lane_power: int) -> LaneBlockResult:
    start = time.perf_counter()
    exponents = base_prime_exponents(max_prime)
    if lane_prime not in exponents:
        raise SystemExit("lane_prime deve estar no dominio primorial base")
    base_modulus = math.prod(p**e for p, e in exponents.items())
    lane_factor = lane_prime**lane_power
    exponents[lane_prime] += lane_power
    factors = factors_from_exponents(exponents)
    transform = LaneCRTTransform(factors)
    values = reduced_values(transform, limit)
    baseline_events, _ = count_baseline_toggle_events(limit, max_prime, 4096)
    bitmap = WordBitmap(limit)
    block_size = transform.modulus
    transform_cost = transform.size * sum(transform.orders)
    reuse_per_band = 7 * transform_cost + 3 * transform.size

    block_direct_pairs = 0
    hybrid_ops = 0
    fft_bands = 0
    direct_bands = 0
    max_imag = 0.0
    blocks = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_size - 1)
        out4 = [0] * transform.size
        out12a = [0] * transform.size
        out12b = [0] * transform.size
        bands, direct_pair_visits = build_block_bands(transform, values, low, high)
        block_direct_pairs += direct_pair_visits
        blocks += 1

        for (lo_m, hi_m), payload in bands.items():
            lo_idx = bisect.bisect_left(values, lo_m)
            hi_idx = bisect.bisect_right(values, hi_m)
            m_count = hi_idx - lo_idx
            direct_cost = len(payload.d_values) * m_count
            if direct_cost <= reuse_per_band:
                direct_bands += 1
                hybrid_ops += add_direct_band(
                    transform,
                    out4,
                    out12a,
                    out12b,
                    payload.d_values,
                    values[lo_idx:hi_idx],
                )
                continue

            fft_bands += 1
            b = count_vector_range(transform, lo_m, hi_m)
            c4, c12a, c12b, ops, imag = convolve_three_reusing_b(
                transform,
                payload.a4,
                payload.a12a,
                payload.a12b,
                b,
            )
            hybrid_ops += ops
            max_imag = max(max_imag, imag)
            add_vectors(out4, c4)
            add_vectors(out12a, c12a)
            add_vectors(out12b, c12b)

        for n in range(max(low, max_prime + 1, 5), high + 1):
            if math.gcd(n, transform.modulus) != 1:
                continue
            idx = transform.index[n % transform.modulus]
            if parity_from_values(n, out4[idx], out12a[idx], out12b[idx]):
                bitmap.toggle(n)

        low = high + 1

    odd_before_clear = bitmap.count()
    square_visits = 0
    cleared = 0
    for p in primes_up_to(math.isqrt(limit)):
        if p <= max_prime:
            continue
        square = p * p
        for n in range(square, limit + 1, square):
            square_visits += 1
            if bitmap.clear(n):
                cleared += 1

    final_popcount = bitmap.count()
    base_prime_count = sum(1 for p in primes_up_to(max_prime) if p <= limit)
    pi_obtained = base_prime_count + final_popcount
    status = "PASSOU" if pi_obtained == GROUND_TRUTH_PI[limit] else "FALHOU"
    seconds = time.perf_counter() - start

    return LaneBlockResult(
        limit=limit,
        max_prime=max_prime,
        base_modulus=base_modulus,
        lane_factor=lane_factor,
        expanded_modulus=transform.modulus,
        group_size=transform.size,
        orders=transform.orders,
        pi_expected=GROUND_TRUTH_PI[limit],
        pi_obtained=pi_obtained,
        baseline_toggle_events=baseline_events,
        blocks=blocks,
        reduced_value_count=len(values),
        odd_targets_before_square_clear=odd_before_clear,
        final_popcount=final_popcount,
        base_prime_count=base_prime_count,
        block_direct_pair_visits=block_direct_pairs,
        hybrid_ops_model=hybrid_ops,
        hybrid_ratio_over_block_pairs=hybrid_ops / max(1, block_direct_pairs),
        hybrid_ratio_over_baseline_events=hybrid_ops / max(1, baseline_events),
        fft_bands_selected=fft_bands,
        direct_bands_selected=direct_bands,
        square_clear_visits=square_visits,
        cleared_square_bits=cleared,
        max_inverse_imag=max_imag,
        status=status,
        seconds=seconds,
    )


def print_result(r: LaneBlockResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: hibrido caracteres CRT pode preservar residuo+lane por bloco")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_lane_bloco_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, M_base={r.base_modulus}, "
        f"lane_factor={r.lane_factor}, K={r.expanded_modulus}, phi_K={r.group_size}, orders={r.orders}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print(f"resultado_obtido: {r.pi_obtained}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"baseline_toggle_events: {r.baseline_toggle_events}")
    print(f"blocks: {r.blocks}")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"odd_targets_before_square_clear: {r.odd_targets_before_square_clear}")
    print(f"final_popcount: {r.final_popcount}")
    print(f"base_prime_count: {r.base_prime_count}")
    print(f"block_direct_pair_visits: {r.block_direct_pair_visits}")
    print(f"hybrid_ops_model: {r.hybrid_ops_model}")
    print(f"hybrid_ratio_over_block_pairs: {r.hybrid_ratio_over_block_pairs:.6f}")
    print(f"hybrid_ratio_over_baseline_events: {r.hybrid_ratio_over_baseline_events:.6f}")
    print(f"fft_bands_selected: {r.fft_bands_selected}")
    print(f"direct_bands_selected: {r.direct_bands_selected}")
    print(f"square_clear_visits: {r.square_clear_visits}")
    print(f"cleared_square_bits: {r.cleared_square_bits}")
    print(f"max_inverse_imag: {r.max_inverse_imag:.3e}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: blocos alinhados a K; n mod K equivale a residuo+lane")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[100_000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[5, 7])
    parser.add_argument("--lane-prime", type=int, default=5)
    parser.add_argument("--lane-power", type=int, default=1)
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            result = run_case(limit, max_prime, args.lane_prime, args.lane_power)
            print_result(result)
            failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
