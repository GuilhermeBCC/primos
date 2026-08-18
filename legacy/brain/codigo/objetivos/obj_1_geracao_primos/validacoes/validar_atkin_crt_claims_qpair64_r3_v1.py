#!/usr/bin/env python3
"""
Validacao R3 para os primeiros claims formais do Objetivo 1 / Atkin CRT.

Claim A: a assinatura qpair64, definida como a paridade dos pares
(x^2 mod 64, y^2 mod 64), dobra linearmente sobre F2 para o lane_mask de
64 bits das formas quadraticas de Atkin.

Claim B: para progressoes x = x0 + kL das formas 2/3, uma banda de largura
B < 3L^2 nao pode conter dois termos consecutivos de k com o mesmo y^2.
Logo, a compressao por familias de k e impossivel abaixo desse limiar.
"""

from __future__ import annotations

from dataclasses import dataclass


WORD_BITS = 64


@dataclass(frozen=True)
class Form:
    form_id: int
    coeff: int
    sign: int

    def lane_from_xy(self, x: int, y: int) -> int:
        return (self.coeff * x * x + self.sign * y * y) % WORD_BITS

    def lane_from_qpair(self, x2_mod: int, y2_mod: int) -> int:
        return (self.coeff * x2_mod + self.sign * y2_mod) % WORD_BITS


FORMS = (
    Form(1, 4, 1),
    Form(2, 3, 1),
    Form(3, 3, -1),
)


def fold_qpair_signature(form: Form, signature: int) -> int:
    mask = 0
    value = signature
    while value:
        bit = (value & -value).bit_length() - 1
        x2_mod = bit // WORD_BITS
        y2_mod = bit % WORD_BITS
        lane = form.lane_from_qpair(x2_mod, y2_mod)
        mask ^= 1 << lane
        value &= value - 1
    return mask


def unit_signature(x: int, y: int) -> int:
    x2_mod = (x * x) % WORD_BITS
    y2_mod = (y * y) % WORD_BITS
    return 1 << (x2_mod * WORD_BITS + y2_mod)


def validate_qpair_identity() -> tuple[int, dict[int, int]]:
    mismatches = 0
    reachable_lanes: dict[int, set[int]] = {form.form_id: set() for form in FORMS}

    for form in FORMS:
        for x in range(WORD_BITS):
            for y in range(WORD_BITS):
                actual_lane = form.lane_from_xy(x, y)
                folded_mask = fold_qpair_signature(form, unit_signature(x, y))
                expected_mask = 1 << actual_lane
                if folded_mask != expected_mask:
                    mismatches += 1
                reachable_lanes[form.form_id].add(actual_lane)

    return mismatches, {form_id: len(lanes) for form_id, lanes in reachable_lanes.items()}


def deterministic_signatures() -> list[int]:
    square_residues = sorted({(z * z) % WORD_BITS for z in range(WORD_BITS)})
    signatures = [0]

    all_square_pairs = 0
    diagonal_pairs = 0
    checker_pairs = 0
    for x2 in square_residues:
        for y2 in square_residues:
            bit = 1 << (x2 * WORD_BITS + y2)
            all_square_pairs ^= bit
            if x2 == y2:
                diagonal_pairs ^= bit
            if ((x2 // 4) + (y2 // 4)) & 1:
                checker_pairs ^= bit

    signatures.extend([all_square_pairs, diagonal_pairs, checker_pairs])
    for seed in range(1, 9):
        sig = 0
        for x2 in square_residues:
            for y2 in square_residues:
                if ((x2 * 17 + y2 * 31 + seed * 7) % 11) in (0, 3, 5):
                    sig ^= 1 << (x2 * WORD_BITS + y2)
        signatures.append(sig)

    return signatures


def validate_linearity() -> int:
    mismatches = 0
    signatures = deterministic_signatures()
    for form in FORMS:
        folded = [fold_qpair_signature(form, sig) for sig in signatures]
        for i, left in enumerate(signatures):
            for j, right in enumerate(signatures):
                folded_xor = fold_qpair_signature(form, left ^ right)
                if folded_xor != (folded[i] ^ folded[j]):
                    mismatches += 1
    return mismatches


def validate_band_barrier() -> list[dict[str, int | bool]]:
    cases = [
        {"name": "controle_max_prime_5_N_1e6", "limit": 10**6, "L": 960},
        {"name": "principal_max_prime_13_N_1e7", "limit": 10**7, "L": 6720},
    ]
    results: list[dict[str, int | bool]] = []
    for case in cases:
        limit = int(case["limit"])
        period = int(case["L"])
        min_delta_form23 = 3 * period * period
        full_interval_width = limit + 1
        barrier_holds = full_interval_width < min_delta_form23

        sampled_min_delta = min(
            3 * (2 * x0 * period + period * period)
            for x0 in range(min(period, 2048))
        )
        sample_ok = sampled_min_delta >= min_delta_form23

        results.append(
            {
                "limit": limit,
                "L": period,
                "full_interval_width": full_interval_width,
                "min_delta_form23": min_delta_form23,
                "barrier_holds": barrier_holds,
                "sample_ok": sample_ok,
            }
        )
    return results


def main() -> int:
    qpair_mismatches, reachable = validate_qpair_identity()
    linearity_mismatches = validate_linearity()
    band_results = validate_band_barrier()
    band_ok = all(row["barrier_holds"] and row["sample_ok"] for row in band_results)

    ok = qpair_mismatches == 0 and linearity_mismatches == 0 and band_ok

    print("[VALIDACAO]")
    print("hipotese: claims C-068/C-069 candidatos para Atkin CRT")
    print("arquivo_teste: validar_atkin_crt_claims_qpair64_r3_v1.py")
    print("entrada: residuos completos modulo 64; bandas N=1e6/L=960 e N=1e7/L=6720")
    print(f"qpair_unit_mismatches: {qpair_mismatches}")
    print(f"qpair_linearity_mismatches: {linearity_mismatches}")
    print(f"reachable_lanes_por_forma: {reachable}")
    for row in band_results:
        print(
            "band_barrier: "
            f"N={row['limit']} L={row['L']} "
            f"width={row['full_interval_width']} "
            f"min_delta_form23={row['min_delta_form23']} "
            f"barrier_holds={row['barrier_holds']} "
            f"sample_ok={row['sample_ok']}"
        )
    print(f"resultado_esperado: mismatches=0 e barreira verdadeira nos casos testados")
    print(f"resultado_obtido: {'PASSOU' if ok else 'FALHOU'}")
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("nivel_rigor: R3 para identidade modular; R3 para barreira condicional B < 3L^2")
    print(
        "observacoes: nao e claim de performance; e uma forma normal exata e um "
        "limite negativo para uma rota de compressao."
    )
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
