#!/usr/bin/env python3
"""
Validacao R1: transformada separavel no grupo produto CRT.

A validacao anterior confirmou que as somas de divisores Atkin podem ser
agregadas por caracteres de (Z/MZ)*, mas usou uma transformada densa O(phi(M)^2)
por banda. Este teste troca a base por expoentes CRT:

    (Z/MZ)* ~= C_2 x C_2 x C_4 x C_6 x ...

e aplica DFTs pequenas por dimensao. O objetivo e verificar a mesma identidade
exata contra a enumeracao direta, medindo se o modelo cai de phi(M)^2 para
aproximadamente phi(M) * sum(ordens locais).
"""

from __future__ import annotations

import argparse
import cmath
import math
import sys
import time
from dataclasses import dataclass
from pathlib import Path


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_paridade_caracteres_crt_v1 import (  # noqa: E402
    chi4_value,
    chi12a_value,
    chi12b_value,
    component_tables,
    factor_moduli,
    modulus_from_factors,
    primes_up_to,
)


def inverse_component_maps(factors: list[int]) -> tuple[list[int], list[list[int]]]:
    orders, exp_maps = component_tables(factors)
    inverse_maps: list[list[int]] = []
    for factor, order, exp_map in zip(factors, orders, exp_maps):
        values = [0] * order
        for residue, exp in exp_map.items():
            values[exp] = residue % factor
        inverse_maps.append(values)
    return orders, inverse_maps


def flatten_index(coords: tuple[int, ...], orders: list[int]) -> int:
    idx = 0
    for coord, order in zip(coords, orders):
        idx = idx * order + coord
    return idx


def unflatten_index(index: int, orders: list[int]) -> tuple[int, ...]:
    coords = [0] * len(orders)
    for i in range(len(orders) - 1, -1, -1):
        coords[i] = index % orders[i]
        index //= orders[i]
    return tuple(coords)


def crt_from_components(components: tuple[int, ...], factors: list[int]) -> int:
    modulus = modulus_from_factors(factors)
    total = 0
    for local, factor in zip(components, factors):
        partial = modulus // factor
        total += local * partial * pow(partial, -1, factor)
    return total % modulus


class ProductCRTTransform:
    def __init__(self, factors: list[int]) -> None:
        self.factors = factors
        self.modulus = modulus_from_factors(factors)
        self.orders, inverse_maps = inverse_component_maps(factors)
        self.size = math.prod(self.orders)
        self.residues: list[int] = []

        for flat in range(self.size):
            coords = unflatten_index(flat, self.orders)
            components = tuple(inverse_maps[i][coord] for i, coord in enumerate(coords))
            residue = crt_from_components(components, factors)
            self.residues.append(residue)

        self.index = {residue: i for i, residue in enumerate(self.residues)}
        self.roots_forward = [
            [
                [cmath.exp(-2j * math.pi * k * n / order) for n in range(order)]
                for k in range(order)
            ]
            for order in self.orders
        ]
        self.roots_inverse = [
            [
                [cmath.exp(2j * math.pi * k * n / order) for n in range(order)]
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
        out = data[:]
        roots = self.roots_inverse[axis] if inverse else self.roots_forward[axis]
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
        data = [complex(v, 0.0) for v in vector]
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

    def convolve(self, left: list[int], right: list[int]) -> tuple[list[int], float, int]:
        left_hat, left_ops = self.transform(left)
        right_hat, right_ops = self.transform(right)
        product = [a * b for a, b in zip(left_hat, right_hat)]
        out, max_imag, inverse_ops = self.inverse(product)
        multiply_ops = self.size
        return out, max_imag, left_ops + right_ops + inverse_ops + multiply_ops

    def dense_ops_per_convolution(self) -> int:
        return 2 * self.size * self.size + self.size

    def fft_ops_per_convolution(self) -> int:
        return 3 * self.size * sum(self.orders) + self.size


def reduced_values(transform: ProductCRTTransform, limit: int) -> list[int]:
    values: list[int] = []
    base = 0
    while base <= limit:
        for residue in sorted(transform.residues):
            n = base + residue
            if n > limit:
                break
            values.append(n)
        base += transform.modulus
    return values


def count_vector_upto(transform: ProductCRTTransform, limit: int) -> list[int]:
    counts = [0] * transform.size
    for i, residue in enumerate(transform.residues):
        if residue <= limit:
            counts[i] = ((limit - residue) // transform.modulus) + 1
    return counts


def direct_pair_aggregate(
    transform: ProductCRTTransform,
    values: list[int],
    limit: int,
) -> tuple[list[int], list[int], list[int], int]:
    f4 = [0] * transform.size
    f12a = [0] * transform.size
    f12b = [0] * transform.size
    pair_visits = 0

    for d in values:
        max_m = limit // d
        d4 = chi4_value(d)
        d12a = chi12a_value(d)
        d12b = chi12b_value(d)
        for m in values:
            if m > max_m:
                break
            idx = transform.index[(d * m) % transform.modulus]
            f4[idx] += d4
            f12a[idx] += d12a
            f12b[idx] += d12b
            pair_visits += 1
    return f4, f12a, f12b, pair_visits


def spectral_fft_aggregate(
    transform: ProductCRTTransform,
    values: list[int],
    limit: int,
) -> tuple[list[int], list[int], list[int], int, int, int, float]:
    bands: dict[int, tuple[list[int], list[int], list[int]]] = {}
    for d in values:
        q = limit // d
        if q not in bands:
            bands[q] = ([0] * transform.size, [0] * transform.size, [0] * transform.size)
        idx = transform.index[d % transform.modulus]
        bands[q][0][idx] += chi4_value(d)
        bands[q][1][idx] += chi12a_value(d)
        bands[q][2][idx] += chi12b_value(d)

    total4 = [0] * transform.size
    total12a = [0] * transform.size
    total12b = [0] * transform.size
    transform_ops = 0
    max_imag = 0.0

    for q, (a4, a12a, a12b) in bands.items():
        b = count_vector_upto(transform, q)
        c4, imag, ops = transform.convolve(a4, b)
        transform_ops += ops
        max_imag = max(max_imag, imag)
        c12a, imag, ops = transform.convolve(a12a, b)
        transform_ops += ops
        max_imag = max(max_imag, imag)
        c12b, imag, ops = transform.convolve(a12b, b)
        transform_ops += ops
        max_imag = max(max_imag, imag)
        for i in range(transform.size):
            total4[i] += c4[i]
            total12a[i] += c12a[i]
            total12b[i] += c12b[i]

    return total4, total12a, total12b, len(values), len(bands), transform_ops, max_imag


@dataclass
class FFTCharacterResult:
    limit: int
    max_prime: int
    modulus: int
    group_size: int
    orders: list[int]
    reduced_value_count: int
    direct_pair_visits: int
    spectral_d_items: int
    quotient_bands: int
    dense_ops_per_convolution: int
    fft_ops_per_convolution: int
    spectral_fft_ops_model: int
    dense_equivalent_ops_model: int
    fft_speedup_model: float
    max_abs_diff: int
    max_inverse_imag: float
    fft_ratio_over_pairs: float
    status: str
    seconds: float


def run_case(limit: int, max_prime: int) -> FFTCharacterResult:
    start = time.perf_counter()
    transform = ProductCRTTransform(factor_moduli(max_prime))
    values = reduced_values(transform, limit)
    direct = direct_pair_aggregate(transform, values, limit)
    spectral = spectral_fft_aggregate(transform, values, limit)

    max_diff = 0
    for direct_vec, spectral_vec in zip(direct[:3], spectral[:3]):
        for a, b in zip(direct_vec, spectral_vec):
            max_diff = max(max_diff, abs(a - b))

    direct_pairs = direct[3]
    d_items, bands, fft_ops, max_imag = spectral[3:]
    dense_equivalent_ops = 3 * bands * transform.dense_ops_per_convolution()
    aggregate_model = d_items + bands * transform.size + fft_ops
    status = "PASSOU" if max_diff == 0 and max_imag < 1e-6 else "FALHOU"
    seconds = time.perf_counter() - start

    return FFTCharacterResult(
        limit=limit,
        max_prime=max_prime,
        modulus=transform.modulus,
        group_size=transform.size,
        orders=transform.orders,
        reduced_value_count=len(values),
        direct_pair_visits=direct_pairs,
        spectral_d_items=d_items,
        quotient_bands=bands,
        dense_ops_per_convolution=transform.dense_ops_per_convolution(),
        fft_ops_per_convolution=transform.fft_ops_per_convolution(),
        spectral_fft_ops_model=fft_ops,
        dense_equivalent_ops_model=dense_equivalent_ops,
        fft_speedup_model=dense_equivalent_ops / max(1, fft_ops),
        max_abs_diff=max_diff,
        max_inverse_imag=max_imag,
        fft_ratio_over_pairs=aggregate_model / max(1, direct_pairs),
        status=status,
        seconds=seconds,
    )


def print_result(r: FFTCharacterResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: transformada CRT produto reduz custo phi(M)^2 por banda")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_fft_crt_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, M={r.modulus}, "
        f"phi_M={r.group_size}, orders={r.orders}"
    )
    print("resultado_esperado: max_abs_diff=0 contra enumeracao direta d*m")
    print(f"resultado_obtido: max_abs_diff={r.max_abs_diff}, max_inverse_imag={r.max_inverse_imag:.3e}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"spectral_d_items: {r.spectral_d_items}")
    print(f"quotient_bands: {r.quotient_bands}")
    print(f"dense_ops_per_convolution: {r.dense_ops_per_convolution}")
    print(f"fft_ops_per_convolution: {r.fft_ops_per_convolution}")
    print(f"spectral_fft_ops_model: {r.spectral_fft_ops_model}")
    print(f"dense_equivalent_ops_model: {r.dense_equivalent_ops_model}")
    print(f"fft_speedup_model: {r.fft_speedup_model:.6f}")
    print(f"fft_ratio_over_pairs: {r.fft_ratio_over_pairs:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: preserva identidade por classe; ainda nao preserva lane/posicao")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[1000, 10000])
    parser.add_argument("--max-primes", type=int, nargs="+", default=[5, 7])
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    failed = False
    for limit in args.limits:
        for max_prime in args.max_primes:
            result = run_case(limit, max_prime)
            print_result(result)
            failed = failed or result.status != "PASSOU"
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
