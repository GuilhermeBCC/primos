#!/usr/bin/env python3
"""
Validacao R1: compressao/reuso de bandas q na rota de caracteres CRT.

A FFT CRT produto preservou a identidade, mas ainda fazia tres convolucoes
completas por banda q=floor(N/d). Este teste mede duas melhorias:

1. Reusar o espectro de count_vector_upto(q) para F4, F12a e F12b.
2. Escolher por banda entre enumeracao direta d*m e FFT, conforme o custo
   estimado da banda.

O objetivo e verificar se a rota espectral deixa de ser sempre pior que
enumerar pares no regime pequeno e onde aparece o ponto de troca.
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

from validar_atkin_paridade_caracteres_fft_crt_v1 import (  # noqa: E402
    ProductCRTTransform,
    count_vector_upto,
    direct_pair_aggregate,
    factor_moduli,
    reduced_values,
)
from validar_atkin_paridade_caracteres_crt_v1 import (  # noqa: E402
    chi4_value,
    chi12a_value,
    chi12b_value,
)


@dataclass
class BandPayload:
    d_values: list[int]
    a4: list[int]
    a12a: list[int]
    a12b: list[int]


@dataclass
class HybridBandsResult:
    limit: int
    max_prime: int
    modulus: int
    group_size: int
    orders: list[int]
    reduced_value_count: int
    quotient_bands: int
    direct_pair_visits: int
    no_reuse_fft_ops_model: int
    reuse_fft_ops_model: int
    reuse_speedup_model: float
    hybrid_ops_model: int
    hybrid_ratio_over_pairs: float
    fft_bands_selected: int
    direct_bands_selected: int
    fft_pair_visits_avoided: int
    max_abs_diff: int
    max_inverse_imag: float
    status: str
    seconds: float


def build_bands(transform: ProductCRTTransform, values: list[int], limit: int) -> dict[int, BandPayload]:
    bands: dict[int, BandPayload] = {}
    for d in values:
        q = limit // d
        if q not in bands:
            bands[q] = BandPayload(
                d_values=[],
                a4=[0] * transform.size,
                a12a=[0] * transform.size,
                a12b=[0] * transform.size,
            )
        payload = bands[q]
        idx = transform.index[d % transform.modulus]
        payload.d_values.append(d)
        payload.a4[idx] += chi4_value(d)
        payload.a12a[idx] += chi12a_value(d)
        payload.a12b[idx] += chi12b_value(d)
    return bands


def add_direct_band(
    transform: ProductCRTTransform,
    out4: list[int],
    out12a: list[int],
    out12b: list[int],
    d_values: list[int],
    m_values: list[int],
) -> int:
    pair_visits = 0
    for d in d_values:
        d4 = chi4_value(d)
        d12a = chi12a_value(d)
        d12b = chi12b_value(d)
        for m in m_values:
            idx = transform.index[(d * m) % transform.modulus]
            out4[idx] += d4
            out12a[idx] += d12a
            out12b[idx] += d12b
            pair_visits += 1
    return pair_visits


def convolve_three_reusing_b(
    transform: ProductCRTTransform,
    a4: list[int],
    a12a: list[int],
    a12b: list[int],
    b: list[int],
) -> tuple[list[int], list[int], list[int], int, float]:
    b_hat, ops = transform.transform(b)
    total_ops = ops
    max_imag = 0.0
    outputs: list[list[int]] = []

    for a in (a4, a12a, a12b):
        a_hat, a_ops = transform.transform(a)
        product = [x * y for x, y in zip(a_hat, b_hat)]
        out, imag, inverse_ops = transform.inverse(product)
        total_ops += a_ops + transform.size + inverse_ops
        max_imag = max(max_imag, imag)
        outputs.append(out)

    return outputs[0], outputs[1], outputs[2], total_ops, max_imag


def add_vectors(dst: list[int], src: list[int]) -> None:
    for i, value in enumerate(src):
        dst[i] += value


def run_case(limit: int, max_prime: int) -> HybridBandsResult:
    start = time.perf_counter()
    transform = ProductCRTTransform(factor_moduli(max_prime))
    values = reduced_values(transform, limit)
    bands = build_bands(transform, values, limit)
    direct = direct_pair_aggregate(transform, values, limit)
    direct_pairs = direct[3]

    transform_cost = transform.size * sum(transform.orders)
    no_reuse_per_band = 3 * (3 * transform_cost + transform.size)
    reuse_per_band = 7 * transform_cost + 3 * transform.size
    no_reuse_fft_ops_model = len(bands) * no_reuse_per_band
    reuse_fft_ops_model = len(bands) * reuse_per_band

    out4 = [0] * transform.size
    out12a = [0] * transform.size
    out12b = [0] * transform.size
    hybrid_ops = 0
    max_imag = 0.0
    fft_bands = 0
    direct_bands = 0
    avoided = 0

    for q, payload in bands.items():
        m_count = bisect.bisect_right(values, q)
        direct_band_cost = len(payload.d_values) * m_count
        if direct_band_cost <= reuse_per_band:
            direct_bands += 1
            m_values = values[:m_count]
            hybrid_ops += add_direct_band(transform, out4, out12a, out12b, payload.d_values, m_values)
            continue

        fft_bands += 1
        avoided += direct_band_cost
        b = count_vector_upto(transform, q)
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

    max_diff = 0
    for direct_vec, hybrid_vec in zip(direct[:3], (out4, out12a, out12b)):
        for a, b in zip(direct_vec, hybrid_vec):
            max_diff = max(max_diff, abs(a - b))

    status = "PASSOU" if max_diff == 0 and max_imag < 1e-6 else "FALHOU"
    seconds = time.perf_counter() - start

    return HybridBandsResult(
        limit=limit,
        max_prime=max_prime,
        modulus=transform.modulus,
        group_size=transform.size,
        orders=transform.orders,
        reduced_value_count=len(values),
        quotient_bands=len(bands),
        direct_pair_visits=direct_pairs,
        no_reuse_fft_ops_model=no_reuse_fft_ops_model,
        reuse_fft_ops_model=reuse_fft_ops_model,
        reuse_speedup_model=no_reuse_fft_ops_model / max(1, reuse_fft_ops_model),
        hybrid_ops_model=hybrid_ops,
        hybrid_ratio_over_pairs=hybrid_ops / max(1, direct_pairs),
        fft_bands_selected=fft_bands,
        direct_bands_selected=direct_bands,
        fft_pair_visits_avoided=avoided,
        max_abs_diff=max_diff,
        max_inverse_imag=max_imag,
        status=status,
        seconds=seconds,
    )


def print_result(r: HybridBandsResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: reuso e selecao por banda reduzem custo da rota de caracteres CRT")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_bandas_hibridas_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, M={r.modulus}, "
        f"phi_M={r.group_size}, orders={r.orders}"
    )
    print("resultado_esperado: max_abs_diff=0 contra enumeracao direta d*m")
    print(f"resultado_obtido: max_abs_diff={r.max_abs_diff}, max_inverse_imag={r.max_inverse_imag:.3e}")
    print(f"status: {r.status}")
    print("nivel_rigor: R1")
    print(f"reduced_value_count: {r.reduced_value_count}")
    print(f"quotient_bands: {r.quotient_bands}")
    print(f"direct_pair_visits: {r.direct_pair_visits}")
    print(f"no_reuse_fft_ops_model: {r.no_reuse_fft_ops_model}")
    print(f"reuse_fft_ops_model: {r.reuse_fft_ops_model}")
    print(f"reuse_speedup_model: {r.reuse_speedup_model:.6f}")
    print(f"hybrid_ops_model: {r.hybrid_ops_model}")
    print(f"hybrid_ratio_over_pairs: {r.hybrid_ratio_over_pairs:.6f}")
    print(f"fft_bands_selected: {r.fft_bands_selected}")
    print(f"direct_bands_selected: {r.direct_bands_selected}")
    print(f"fft_pair_visits_avoided: {r.fft_pair_visits_avoided}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: identidade preservada; hibrido escolhe FFT apenas quando a banda justifica")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limits", type=int, nargs="+", default=[10_000, 100_000])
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
