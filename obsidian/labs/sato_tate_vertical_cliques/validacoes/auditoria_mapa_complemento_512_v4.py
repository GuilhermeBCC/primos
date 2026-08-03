#!/usr/bin/env python3
"""Auditoria do mapa v4 de cobertura R3 dos 512 masks."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]

T5_MASKS = [
    253, 254, 255, 375, 379, 383, 415, 431, 447,
    475, 478, 487, 493, 502, 505,
]
CORRECTIVE_MASKS = [
    223, 239, 247, 251, 351, 367, 381, 382, 439, 443, 445, 446,
    463, 471, 477, 491, 494, 499, 501, 506, 508,
]
RISK_MASKS = [
    207, 243, 335, 380, 435, 444,
    215, 349, 437,
    219, 231, 350, 365, 438, 441,
    221, 245, 343, 373, 407, 413,
    222, 246, 347, 377, 423, 429,
    235, 366, 442,
    237, 249, 359, 374, 411, 414,
    238, 250, 363, 378, 427, 430,
    252, 371, 399,
    479, 503, 509,
    495, 507, 510,
    511,
]
TRIANGLE_MASKS = [
    448,
    449, 452, 464,
    450, 456, 480,
    451, 460, 496,
    453, 465, 468,
    454, 457, 466, 472, 481, 484,
    455, 461, 467, 476, 497, 500,
    458, 482, 488,
    459, 462, 483, 492, 498, 504,
    469,
    470, 473, 485,
    474, 486, 489,
    490,
]
L0_21_31_MASKS = [
    67, 76, 131, 176, 268, 304,
    69, 145, 276,
    70, 73, 146, 161, 280, 292,
    71, 77, 147, 177, 284, 308,
    74, 162, 296,
    75, 78, 163, 178, 300, 312,
    81, 84, 133, 148, 261, 273,
    82, 88, 134, 164, 265, 289,
    83, 92, 135, 180, 269, 305,
    85, 149, 277,
    86, 89, 150, 165, 281, 293,
    90, 166, 297,
    97, 100, 137, 152, 262, 274,
    98, 104, 138, 168, 266, 290,
    99, 108, 139, 184, 270, 306,
    101, 153, 278,
    102, 105, 154, 169, 282, 294,
    106, 170, 298,
    112, 140, 259,
    113, 116, 141, 156, 263, 275,
    114, 120, 142, 172, 267, 291,
]
L0_41_MASKS = [
    79, 179, 316,
    87, 93, 151, 181, 285, 309,
    91, 94, 167, 182, 301, 313,
    103, 109, 155, 185, 286, 310,
    107, 110, 171, 186, 302, 314,
    115, 124, 143, 188, 271, 307,
    117, 157, 279,
    118, 121, 158, 173, 283, 295,
    122, 174, 299,
]


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def u_for_prime(p: int) -> int:
    for a in range(isqrt(p) + 1):
        b2 = p - a * a
        b = isqrt(b2)
        if b * b != b2:
            continue
        if a % 2 == 1 and b % 2 == 0:
            return a * a - b * b
        if b % 2 == 1 and a % 2 == 0:
            return b * b - a * a
    raise ValueError(f"sem representacao p=A^2+B^2 para p={p}")


def values9(x: int, y: int, z: int) -> tuple[int, ...]:
    return (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)


def restricted_pattern_counts(p: int, chi: list[int]) -> list[int]:
    counts = [0] * 512
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = values9(x, y, z)
                if any(v % p == 0 for v in vals):
                    continue
                pattern = 0
                for i, value in enumerate(vals):
                    if chi[value % p] == -1:
                        pattern |= 1 << i
                counts[pattern] += 1
    return counts


def hadamard(values: list[int]) -> list[int]:
    out = values[:]
    step = 1
    while step < len(out):
        for start in range(0, len(out), 2 * step):
            for i in range(start, start + step):
                a = out[i]
                b = out[i + step]
                out[i] = a + b
                out[i + step] = a - b
        step *= 2
    return out


def a_values(p: int, chi: list[int]) -> list[int]:
    return [
        -sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p))
        for v in range(p)
    ]


def t5_value(p: int, chi: list[int]) -> int:
    av = a_values(p, chi)
    return sum(chi[v] * av[v] * av[v] for v in range(2, p)) + p - 3


def signature(mask: int) -> tuple[int, int]:
    vertex = sum(1 for bit in range(6) if mask >> bit & 1)
    pair = sum(1 for bit in range(6, 9) if mask >> bit & 1)
    return vertex, pair


def run() -> int:
    print("[AUDITORIA_MAPA_COMPLEMENTO_512_V4]")
    print("hipotese: blocos R3 cobrem 280 masks dos 512, com saldo complementar 232")
    print("arquivo_teorico: teorias/mapa_complemento_512_masks_v4_beta.md")
    print("arquivo_teste: validacoes/auditoria_mapa_complemento_512_v4.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R2/R3 de contabilidade; formulas dos blocos herdadas de provas R3")
    print()

    central_masks = T5_MASKS + CORRECTIVE_MASKS
    covered = central_masks + RISK_MASKS + TRIANGLE_MASKS + L0_21_31_MASKS + L0_41_MASKS
    unresolved = sorted(set(range(512)) - set(covered))
    overlap_ok = len(covered) == len(set(covered))
    counts_ok = (
        len(central_masks) == 36
        and len(RISK_MASKS) == 52
        and len(TRIANGLE_MASKS) == 42
        and len(L0_21_31_MASKS) == 105
        and len(L0_41_MASKS) == 45
        and len(covered) == 280
        and len(unresolved) == 232
    )

    unresolved_by_signature: dict[tuple[int, int], int] = {}
    for mask in unresolved:
        unresolved_by_signature[signature(mask)] = unresolved_by_signature.get(signature(mask), 0) + 1

    print("[cobertura]")
    print(f"central_masks={len(central_masks)}")
    print(f"risco_masks={len(RISK_MASKS)}")
    print(f"triangulo_bordas_masks={len(TRIANGLE_MASKS)}")
    print(f"l0_21_31_masks={len(L0_21_31_MASKS)}")
    print(f"l0_41_masks={len(L0_41_MASKS)}")
    print(f"covered_total={len(covered)}")
    print(f"covered_unique={len(set(covered))}")
    print(f"unresolved_total={len(unresolved)}")
    print(f"overlap_ok={overlap_ok}")
    print(f"counts_ok={counts_ok}")
    print()
    print("[saldo_por_assinatura]")
    for sig in sorted(unresolved_by_signature):
        print(f"sig={sig} unresolved={unresolved_by_signature[sig]}")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        t5 = t5_value(p, chi)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))

        central_expected = 15 * t5 - 42 * u - 84
        risk_expected = 45 * p - 315 + 2 * u * p - 44 * u
        triangle_expected = 36 * p - 252 + 4 * u * (p - 10)
        l0_21_31_expected = -6 * p * p + 198 * p - 822
        l0_41_expected = 6 * u * p + 30 * p - 60 * u - 246
        covered_formula = 15 * t5 - 6 * p * p + 309 * p - 1719 + 12 * u * p - 186 * u

        central_direct = sum(restricted_sums[m] for m in central_masks)
        risk_direct = sum(restricted_sums[m] for m in RISK_MASKS)
        triangle_direct = sum(restricted_sums[m] for m in TRIANGLE_MASKS)
        l0_21_31_direct = sum(restricted_sums[m] for m in L0_21_31_MASKS)
        l0_41_direct = sum(restricted_sums[m] for m in L0_41_MASKS)
        covered_direct = sum(restricted_sums[m] for m in covered)

        ok = (
            overlap_ok
            and counts_ok
            and central_direct == central_expected
            and risk_direct == risk_expected
            and triangle_direct == triangle_expected
            and l0_21_31_direct == l0_21_31_expected
            and l0_41_direct == l0_41_expected
            and covered_direct == covered_formula
        )
        print(f"p={p} u={u} T5={t5} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  central: direto={central_direct} esperado={central_expected}")
        print(f"  risco_52: direto={risk_direct} esperado={risk_expected}")
        print(f"  triangulo_42: direto={triangle_direct} esperado={triangle_expected}")
        print(f"  l0_21_31: direto={l0_21_31_direct} esperado={l0_21_31_expected}")
        print(f"  l0_41: direto={l0_41_direct} esperado={l0_41_expected}")
        print(f"  coberto_280: direto={covered_direct} esperado={covered_formula}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: mapa v4 atualiza cobertura R3 para 280 masks; 232 permanecem pendentes")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
