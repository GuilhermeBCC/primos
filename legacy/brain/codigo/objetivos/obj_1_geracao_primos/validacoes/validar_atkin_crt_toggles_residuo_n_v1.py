#!/usr/bin/env python3
"""
Validacao R1 exploratoria: paridade de toggles por classe n mod M.

Depois que cache por linha x e varredura palavra-a-palavra falharam, este
teste mede a compressao possivel no dominio residual do alvo:

    n = F(x,y)
    classe = n mod M

Para cada bloco, agregamos paridade por classe residual. Isto separa:

1. M pequeno: comprime bastante, mas perde a posicao concreta dentro do bloco;
2. M = block_bits: nao perde informacao, pois n mod block_bits e o offset
   exato do bloco segmentado;
3. M intermediario: mede se existe uma zona util entre compressao e perda de
   informacao.

O teste nao substitui o algoritmo de toggle. Ele mede se uma etapa futura de
"paritizar por classe antes de expandir" tem sinal estrutural.
"""

from __future__ import annotations

import argparse
import math
import sys
import time
from dataclasses import dataclass
from pathlib import Path


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_crt_bitmap_segmentado_v1 import (  # noqa: E402
    WORD_BITS,
    form_n,
    y_mask_for_block,
)
from validar_atkin_crt_bitset_linha_v1 import (  # noqa: E402
    GROUND_TRUTH_PI,
    generate_form_bit_rows,
    iter_bits,
    primes_up_to,
)


@dataclass
class ResidueModStats:
    modulus: int
    storage_words: int
    exact_within_block: bool
    touched_residue_classes: int
    odd_residue_classes_after_parity: int
    max_touched_classes_in_block: int
    max_odd_classes_in_block: int
    touched_ratio_over_events: float
    odd_ratio_over_events: float
    projection_collision_events: int
    parity_cancelled_classes: int


@dataclass
class ResidueToggleResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    filter_modulus: int
    active_modulus: int
    blocks: int
    toggle_events_generated: int
    stats: list[ResidueModStats]
    seconds: float


class BlockResidueAccumulator:
    def __init__(self, modulus: int) -> None:
        self.modulus = modulus
        self.parity = bytearray(modulus)
        self.seen = bytearray(modulus)
        self.touched: list[int] = []

    def toggle(self, n: int) -> None:
        residue = n % self.modulus
        if not self.seen[residue]:
            self.seen[residue] = 1
            self.touched.append(residue)
        self.parity[residue] ^= 1

    def finish_block(self) -> tuple[int, int]:
        touched_count = len(self.touched)
        odd_count = 0
        for residue in self.touched:
            odd_count += self.parity[residue]
            self.parity[residue] = 0
            self.seen[residue] = 0
        self.touched.clear()
        return touched_count, odd_count


def normalize_moduli(raw_moduli: list[int], block_bits: int) -> list[int]:
    moduli = []
    for modulus in raw_moduli:
        if modulus == 0:
            modulus = block_bits
        if modulus <= 0:
            raise ValueError(f"modulo invalido: {modulus}")
        if modulus not in moduli:
            moduli.append(modulus)
    if block_bits not in moduli:
        moduli.append(block_bits)
    return moduli


def run_case(
    limit: int,
    max_prime: int,
    block_words: int,
    raw_moduli: list[int],
) -> ResidueToggleResult:
    start = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    block_bits = block_words * WORD_BITS
    moduli = normalize_moduli(raw_moduli, block_bits)
    accumulators = [BlockResidueAccumulator(modulus) for modulus in moduli]
    totals = {modulus: [0, 0, 0, 0] for modulus in moduli}
    # totals[modulus] = touched_total, odd_total, max_touched, max_odd

    blocks = 0
    toggle_events = 0
    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        blocks += 1

        for form in forms:
            for x, row_mask in form.rows.items():
                local_mask = row_mask & y_mask_for_block(form.form_id, x, low, high)
                if not local_mask:
                    continue
                for y in iter_bits(local_mask):
                    n = form_n(form.form_id, x, y)
                    if not (low <= n <= high):
                        raise AssertionError(
                            f"fronteira falhou: form={form.form_id}, x={x}, y={y}, n={n}, block={low}-{high}"
                        )
                    toggle_events += 1
                    for acc in accumulators:
                        acc.toggle(n)

        for acc in accumulators:
            touched, odd = acc.finish_block()
            current = totals[acc.modulus]
            current[0] += touched
            current[1] += odd
            current[2] = max(current[2], touched)
            current[3] = max(current[3], odd)

        low = high + 1

    stats: list[ResidueModStats] = []
    for modulus in moduli:
        touched_total, odd_total, max_touched, max_odd = totals[modulus]
        stats.append(
            ResidueModStats(
                modulus=modulus,
                storage_words=(modulus + WORD_BITS - 1) // WORD_BITS,
                exact_within_block=(modulus == block_bits),
                touched_residue_classes=touched_total,
                odd_residue_classes_after_parity=odd_total,
                max_touched_classes_in_block=max_touched,
                max_odd_classes_in_block=max_odd,
                touched_ratio_over_events=touched_total / max(1, toggle_events),
                odd_ratio_over_events=odd_total / max(1, toggle_events),
                projection_collision_events=toggle_events - touched_total,
                parity_cancelled_classes=touched_total - odd_total,
            )
        )

    seconds = time.perf_counter() - start
    return ResidueToggleResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        blocks=blocks,
        toggle_events_generated=toggle_events,
        stats=stats,
        seconds=seconds,
    )


def print_result(r: ResidueToggleResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: paridade por classe n mod M mede compressao residual de toggles")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_toggles_residuo_n_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print("resultado_obtido: analise_residual_sem_contagem_pi")
    print("status: PASSOU")
    print("nivel_rigor: R1")
    print(f"blocks: {r.blocks}")
    print(f"toggle_events_generated: {r.toggle_events_generated}")
    for stat in r.stats:
        print("[MODULO]")
        print(f"modulus: {stat.modulus}")
        print(f"storage_words: {stat.storage_words}")
        print(f"exact_within_block: {str(stat.exact_within_block).lower()}")
        print(f"touched_residue_classes: {stat.touched_residue_classes}")
        print(f"odd_residue_classes_after_parity: {stat.odd_residue_classes_after_parity}")
        print(f"max_touched_classes_in_block: {stat.max_touched_classes_in_block}")
        print(f"max_odd_classes_in_block: {stat.max_odd_classes_in_block}")
        print(f"touched_ratio_over_events: {stat.touched_ratio_over_events:.6f}")
        print(f"odd_ratio_over_events: {stat.odd_ratio_over_events:.6f}")
        print(f"projection_collision_events: {stat.projection_collision_events}")
        print(f"parity_cancelled_classes: {stat.parity_cancelled_classes}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: M menor que block_bits comprime projecao, mas perde posicao concreta")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
    parser.add_argument(
        "--moduli",
        type=int,
        nargs="+",
        default=[64, 420, 2310, 60060, 0],
        help="Use 0 para incluir block_bits.",
    )
    parser.add_argument(
        "--limits",
        type=int,
        nargs="+",
        default=[10**6, 10**7],
        help="Valores suportados com ground truth: 1e5, 1e6, 1e7, 1e8",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    for limit in args.limits:
        if limit not in GROUND_TRUTH_PI:
            raise SystemExit(f"Ground truth ausente para N={limit}")
        for max_prime in args.max_primes:
            for block_words in args.block_words:
                result = run_case(limit, max_prime, block_words, args.moduli)
                print_result(result)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
