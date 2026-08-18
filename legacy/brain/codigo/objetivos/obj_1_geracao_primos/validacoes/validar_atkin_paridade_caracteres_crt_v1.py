#!/usr/bin/env python3
"""
Validacao R1: agregacao da paridade Atkin por caracteres CRT.

Objetivo: verificar, em escala pequena, se as somas de divisores usadas na
paridade Atkin podem ser agregadas por classes residuais via transformada de
caracteres do grupo (Z/MZ)*, sem enumerar todos os pares divisor-cofator.

Este teste nao e ainda um gerador de primos. Ele valida a identidade:

    sum_{d*m<=N, d*m=r mod M} chi_atkin(d)

por dois caminhos:

1. Referencia direta: enumera todos os pares reduzidos d*m.
2. Caracteres CRT: agrupa d por q=floor(N/d), conta m por residuo ate q,
   aplica convolucao no grupo multiplicativo usando transformada de caracteres.

Se os vetores por classe residual forem identicos para F4, F12a e F12b, a
rota espectral existe como identidade exata. O passo seguinte sera preservar
lane/posicao dentro do bloco, pois classe residual agregada ainda nao basta
para produzir o bitmap final.
"""

from __future__ import annotations

import argparse
import cmath
import math
import time
from dataclasses import dataclass


def primes_up_to(n: int) -> list[int]:
    if n < 2:
        return []
    sieve = bytearray(b"\x01") * (n + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, math.isqrt(n) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : n + 1 : p] = b"\x00" * (((n - start) // p) + 1)
    return [i for i in range(2, n + 1) if sieve[i]]


def primitive_root_prime(p: int) -> int:
    factors: list[int] = []
    x = p - 1
    for q in range(2, math.isqrt(x) + 1):
        if x % q != 0:
            continue
        factors.append(q)
        while x % q == 0:
            x //= q
    if x > 1:
        factors.append(x)

    for g in range(2, p):
        if all(pow(g, (p - 1) // q, p) != 1 for q in factors):
            return g
    raise ValueError(f"sem raiz primitiva para p={p}")


def factor_moduli(max_prime: int) -> list[int]:
    return [4, 3] + [p for p in primes_up_to(max_prime) if p >= 5]


def modulus_from_factors(factors: list[int]) -> int:
    m = 1
    for f in factors:
        m *= f
    return m


def unit_residues(modulus: int) -> list[int]:
    return [r for r in range(1, modulus) if math.gcd(r, modulus) == 1]


def component_tables(factors: list[int]) -> tuple[list[int], list[dict[int, int]]]:
    orders: list[int] = []
    exponent_maps: list[dict[int, int]] = []
    for factor in factors:
        if factor == 4:
            orders.append(2)
            exponent_maps.append({1: 0, 3: 1})
            continue
        if factor == 3:
            orders.append(2)
            exponent_maps.append({1: 0, 2: 1})
            continue

        root = primitive_root_prime(factor)
        table: dict[int, int] = {}
        value = 1
        for exp in range(factor - 1):
            table[value] = exp
            value = (value * root) % factor
        orders.append(factor - 1)
        exponent_maps.append(table)
    return orders, exponent_maps


def residue_exponents(residue: int, factors: list[int], maps: list[dict[int, int]]) -> tuple[int, ...]:
    return tuple(maps[i][residue % factors[i]] for i in range(len(factors)))


def all_frequency_vectors(orders: list[int]) -> list[tuple[int, ...]]:
    vectors: list[tuple[int, ...]] = [()]
    for order in orders:
        vectors = [prefix + (k,) for prefix in vectors for k in range(order)]
    return vectors


def character_value(freq: tuple[int, ...], exps: tuple[int, ...], orders: list[int]) -> complex:
    angle = 0.0
    for k, e, order in zip(freq, exps, orders):
        angle += (k * e) / order
    return cmath.exp(2j * math.pi * angle)


class CRTCharacterTransform:
    def __init__(self, factors: list[int]) -> None:
        self.factors = factors
        self.modulus = modulus_from_factors(factors)
        self.residues = unit_residues(self.modulus)
        self.index = {r: i for i, r in enumerate(self.residues)}
        self.orders, maps = component_tables(factors)
        exponents = [residue_exponents(r, factors, maps) for r in self.residues]
        self.freqs = all_frequency_vectors(self.orders)
        self.size = len(self.residues)
        if len(self.freqs) != self.size:
            raise ValueError("tabela de caracteres incompleta")
        self.values = [
            [character_value(freq, exp, self.orders) for exp in exponents]
            for freq in self.freqs
        ]

    def transform(self, vector: list[int]) -> list[complex]:
        return [
            sum(vector[i] * self.values[k][i].conjugate() for i in range(self.size))
            for k in range(self.size)
        ]

    def inverse(self, spectrum: list[complex]) -> tuple[list[int], float]:
        out: list[int] = []
        max_imag = 0.0
        for i in range(self.size):
            value = sum(spectrum[k] * self.values[k][i] for k in range(self.size)) / self.size
            max_imag = max(max_imag, abs(value.imag))
            out.append(round(value.real))
        return out, max_imag

    def convolve(self, left: list[int], right: list[int]) -> tuple[list[int], float, int]:
        left_hat = self.transform(left)
        right_hat = self.transform(right)
        product = [a * b for a, b in zip(left_hat, right_hat)]
        out, max_imag = self.inverse(product)
        transform_ops = 2 * self.size * self.size + self.size
        return out, max_imag, transform_ops


def chi4_value(n: int) -> int:
    return 1 if n % 4 == 1 else -1


def chi12a_value(n: int) -> int:
    return 1 if n % 12 in (1, 7) else -1


def chi12b_value(n: int) -> int:
    return 1 if n % 12 in (1, 11) else -1


def reduced_values(transform: CRTCharacterTransform, limit: int) -> list[int]:
    values: list[int] = []
    base = 0
    while base <= limit:
        for residue in transform.residues:
            n = base + residue
            if n > limit:
                break
            values.append(n)
        base += transform.modulus
    return values


def count_vector_upto(transform: CRTCharacterTransform, limit: int) -> list[int]:
    counts = [0] * transform.size
    for i, residue in enumerate(transform.residues):
        if residue <= limit:
            counts[i] = ((limit - residue) // transform.modulus) + 1
    return counts


def direct_pair_aggregate(
    transform: CRTCharacterTransform,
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


def spectral_aggregate(
    transform: CRTCharacterTransform,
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
        max_imag = max(max_imag, imag)
        transform_ops += ops
        c12a, imag, ops = transform.convolve(a12a, b)
        max_imag = max(max_imag, imag)
        transform_ops += ops
        c12b, imag, ops = transform.convolve(a12b, b)
        max_imag = max(max_imag, imag)
        transform_ops += ops
        for i in range(transform.size):
            total4[i] += c4[i]
            total12a[i] += c12a[i]
            total12b[i] += c12b[i]

    return total4, total12a, total12b, len(values), len(bands), transform_ops, max_imag


@dataclass
class CharacterRouteResult:
    limit: int
    max_prime: int
    modulus: int
    group_size: int
    reduced_value_count: int
    direct_pair_visits: int
    spectral_d_items: int
    quotient_bands: int
    spectral_transform_ops_model: int
    max_abs_diff: int
    max_inverse_imag: float
    aggregate_ratio_over_pairs: float
    status: str
    seconds: float


def run_case(limit: int, max_prime: int) -> CharacterRouteResult:
    start = time.perf_counter()
    transform = CRTCharacterTransform(factor_moduli(max_prime))
    values = reduced_values(transform, limit)
    direct = direct_pair_aggregate(transform, values, limit)
    spectral = spectral_aggregate(transform, values, limit)

    max_diff = 0
    for direct_vec, spectral_vec in zip(direct[:3], spectral[:3]):
        for a, b in zip(direct_vec, spectral_vec):
            max_diff = max(max_diff, abs(a - b))

    direct_pairs = direct[3]
    d_items, bands, transform_ops, max_imag = spectral[3:]
    status = "PASSOU" if max_diff == 0 and max_imag < 1e-6 else "FALHOU"
    aggregate_model = d_items + bands * transform.size + transform_ops
    seconds = time.perf_counter() - start

    return CharacterRouteResult(
        limit=limit,
        max_prime=max_prime,
        modulus=transform.modulus,
        group_size=transform.size,
        reduced_value_count=len(values),
        direct_pair_visits=direct_pairs,
        spectral_d_items=d_items,
        quotient_bands=bands,
        spectral_transform_ops_model=transform_ops,
        max_abs_diff=max_diff,
        max_inverse_imag=max_imag,
        aggregate_ratio_over_pairs=aggregate_model / max(1, direct_pairs),
        status=status,
        seconds=seconds,
    )


def print_result(r: CharacterRouteResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: somas de divisor Atkin podem ser agregadas por caracteres CRT")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_crt_v1.py")
    print(f"entrada: N={r.limit}, max_prime={r.max_prime}, M={r.modulus}, phi_M={r.group_size}")
    print("resultado_esperado: vetores agregados por classe iguais a enumeracao direta d*m")
    print(f"resultado_obtido: max_abs_diff={r.max_abs_diff}, max_inverse_imag={r.max_inverse_imag:.3e}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"spectral_d_items: {r.spectral_d_items}")
    print(f"quotient_bands: {r.quotient_bands}")
    print(f"spectral_transform_ops_model: {r.spectral_transform_ops_model}")
    print(f"aggregate_ratio_over_pairs: {r.aggregate_ratio_over_pairs:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: identidade por classe validada; ainda nao preserva lane/posicao do bitmap")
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
