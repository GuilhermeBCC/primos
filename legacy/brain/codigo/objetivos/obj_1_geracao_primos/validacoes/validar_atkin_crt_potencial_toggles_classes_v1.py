#!/usr/bin/env python3
"""
Validacao R1 exploratoria: potencial para reduzir geracao de toggles.

O objetivo e medir onde existe repeticao exploravel antes de implementar uma
otimizacao que apenas renomeie a enumeracao de (x,y).

Medimos:

1. eventos matematicos de toggle;
2. palavras finais tocadas depois de agregar por word;
3. assinaturas de linhas por forma:
   - form_id;
   - x mod active_modulus;
   - y_mask de sobreviventes CRT.
4. quantas linhas x reais compartilham a mesma assinatura;
5. quantos eventos poderiam ser tratados por template se uma assinatura de
   linha fosse cacheada.

Isto nao altera o algoritmo e nao e prova de ganho. E um teste de potencial:
se quase todas as linhas tiverem assinatura unica, agrupar por classe de x
nao e caminho promissor. Se houver reutilizacao alta, uma validacao seguinte
pode materializar templates por assinatura.
"""

from __future__ import annotations

import argparse
import math
import sys
import time
from collections import Counter, defaultdict
from dataclasses import dataclass
from pathlib import Path


THIS_DIR = Path(__file__).resolve().parent
if str(THIS_DIR) not in sys.path:
    sys.path.insert(0, str(THIS_DIR))

from validar_atkin_crt_bitmap_segmentado_v1 import (  # noqa: E402
    WORD_BITS,
    WordBlock,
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
class TogglePotentialResult:
    limit: int
    max_prime: int
    block_words: int
    pi_expected: int
    filter_modulus: int
    active_modulus: int
    row_count: int
    row_signature_count: int
    row_signature_reuse_ratio: float
    repeated_signature_count: int
    max_rows_per_signature: int
    toggle_events_generated: int
    unique_target_words: int
    word_reduction_ratio: float
    row_block_active_count: int
    row_block_signature_count: int
    row_block_reuse_ratio: float
    repeated_row_block_signature_count: int
    max_row_blocks_per_signature: int
    events_in_repeated_row_signatures: int
    ratio_events_in_repeated_row_signatures: float
    top_signature_rows: list[tuple[int, int, int]]
    seconds: float


def row_signature(form_id: int, active_modulus: int, x: int, row_mask: int) -> tuple[int, int, int]:
    return (form_id, x % active_modulus, row_mask)


def run_case(limit: int, max_prime: int, block_words: int) -> TogglePotentialResult:
    start = time.perf_counter()
    root = math.isqrt(limit)
    filter_primes = [p for p in primes_up_to(max_prime) if p >= 5]
    filter_modulus = 12
    for p in filter_primes:
        filter_modulus *= p

    forms = [generate_form_bit_rows(form_id, root, filter_primes) for form_id in (1, 2, 3)]
    active_modulus = max(form.active_modulus for form in forms)
    block_bits = block_words * WORD_BITS

    row_counts: Counter[tuple[int, int, int]] = Counter()
    row_events_by_signature: Counter[tuple[int, int, int]] = Counter()
    row_count = 0

    for form in forms:
        for x, row_mask in form.rows.items():
            sig = row_signature(form.form_id, form.active_modulus, x, row_mask)
            row_counts[sig] += 1
            row_count += 1

    toggle_events = 0
    target_words: set[int] = set()
    row_block_counts: Counter[tuple[int, int, int, int, int]] = Counter()
    row_block_count = 0

    low = 0
    while low <= limit:
        high = min(limit, low + block_bits - 1)
        block = WordBlock(low, high)

        for form in forms:
            for x, row_mask in form.rows.items():
                local_mask = row_mask & y_mask_for_block(form.form_id, x, block.low, block.high)
                if not local_mask:
                    continue
                y_count = local_mask.bit_count()
                sig = row_signature(form.form_id, form.active_modulus, x, row_mask)
                row_events_by_signature[sig] += y_count
                # Assinatura de bloco inclui apenas a mascara local, nao x absoluto.
                # Se houver repeticao aqui, um template de word-mask por assinatura
                # pode ser reutilizavel em validacao posterior.
                row_block_counts[(sig[0], sig[1], sig[2], local_mask, block.low % block_bits)] += 1
                row_block_count += 1

                for y in iter_bits(local_mask):
                    n = form_n(form.form_id, x, y)
                    if not (block.low <= n <= block.high):
                        raise AssertionError(
                            f"fronteira falhou: form={form.form_id}, x={x}, y={y}, n={n}, block={block.low}-{block.high}"
                        )
                    target_words.add(n >> 6)
                    toggle_events += 1

        low = high + 1

    repeated_sigs = {sig for sig, count in row_counts.items() if count > 1}
    repeated_row_block = [count for count in row_block_counts.values() if count > 1]
    events_in_repeated = sum(row_events_by_signature[sig] for sig in repeated_sigs)
    top_rows = [
        (count, sig[0], sig[1])
        for sig, count in row_counts.most_common(10)
    ]
    seconds = time.perf_counter() - start

    return TogglePotentialResult(
        limit=limit,
        max_prime=max_prime,
        block_words=block_words,
        pi_expected=GROUND_TRUTH_PI[limit],
        filter_modulus=filter_modulus,
        active_modulus=active_modulus,
        row_count=row_count,
        row_signature_count=len(row_counts),
        row_signature_reuse_ratio=1 - (len(row_counts) / max(1, row_count)),
        repeated_signature_count=len(repeated_sigs),
        max_rows_per_signature=max(row_counts.values()) if row_counts else 0,
        toggle_events_generated=toggle_events,
        unique_target_words=len(target_words),
        word_reduction_ratio=1 - (len(target_words) / max(1, toggle_events)),
        row_block_active_count=row_block_count,
        row_block_signature_count=len(row_block_counts),
        row_block_reuse_ratio=1 - (len(row_block_counts) / max(1, row_block_count)),
        repeated_row_block_signature_count=len(repeated_row_block),
        max_row_blocks_per_signature=max(repeated_row_block) if repeated_row_block else 1,
        events_in_repeated_row_signatures=events_in_repeated,
        ratio_events_in_repeated_row_signatures=events_in_repeated / max(1, toggle_events),
        top_signature_rows=top_rows,
        seconds=seconds,
    )


def print_result(r: TogglePotentialResult) -> None:
    print("[VALIDACAO]")
    print("hipotese: medir repeticao de classes para reduzir geracao de toggles")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_potencial_toggles_classes_v1.py")
    print(
        f"entrada: N={r.limit}, max_prime={r.max_prime}, block_words={r.block_words}, "
        f"filter_W={r.filter_modulus}, active_W={r.active_modulus}"
    )
    print(f"resultado_esperado: pi({r.limit})={r.pi_expected}")
    print("resultado_obtido: analise_estrutural_sem_contagem_pi")
    print("status: PASSOU")
    print("nivel_rigor: R1")
    print(f"row_count: {r.row_count}")
    print(f"row_signature_count: {r.row_signature_count}")
    print(f"row_signature_reuse_ratio: {r.row_signature_reuse_ratio:.6f}")
    print(f"repeated_signature_count: {r.repeated_signature_count}")
    print(f"max_rows_per_signature: {r.max_rows_per_signature}")
    print(f"toggle_events_generated: {r.toggle_events_generated}")
    print(f"unique_target_words: {r.unique_target_words}")
    print(f"word_reduction_ratio: {r.word_reduction_ratio:.6f}")
    print(f"row_block_active_count: {r.row_block_active_count}")
    print(f"row_block_signature_count: {r.row_block_signature_count}")
    print(f"row_block_reuse_ratio: {r.row_block_reuse_ratio:.6f}")
    print(f"repeated_row_block_signature_count: {r.repeated_row_block_signature_count}")
    print(f"max_row_blocks_per_signature: {r.max_row_blocks_per_signature}")
    print(f"events_in_repeated_row_signatures: {r.events_in_repeated_row_signatures}")
    print(f"ratio_events_in_repeated_row_signatures: {r.ratio_events_in_repeated_row_signatures:.6f}")
    print("top_signature_rows:")
    for count, form_id, x_mod in r.top_signature_rows:
        print(f"  count={count}, form={form_id}, x_mod={x_mod}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: analise de potencial; nao substitui validacao de algoritmo otimizado")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-primes", type=int, nargs="+", default=[13])
    parser.add_argument("--block-words", type=int, nargs="+", default=[4096])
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
                result = run_case(limit, max_prime, block_words)
                print_result(result)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
