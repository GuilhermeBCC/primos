#!/usr/bin/env python3
"""Refino R1 do bloco L0 nas assinaturas (2,1) e (3,1)."""

from __future__ import annotations

from fractions import Fraction
from math import isqrt


PRIMES = [41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
FEATURES = ["p^3", "p^2", "p", "1", "u*p", "u", "T5"]
TARGET_SIGNATURES = {(2, 1), (3, 1)}
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]
PERMS = [
    (0, 1, 2),
    (0, 2, 1),
    (1, 0, 2),
    (1, 2, 0),
    (2, 0, 1),
    (2, 1, 0),
]


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def representation_odd_even(p: int) -> tuple[int, int]:
    for x in range(isqrt(p) + 1):
        y2 = p - x * x
        y = isqrt(y2)
        if y * y != y2:
            continue
        if x % 2 == 1 and y % 2 == 0:
            return x, y
        if y % 2 == 1 and x % 2 == 0:
            return y, x
    raise ValueError(f"sem representacao p=a^2+b^2 para p={p}")


def legendre_traces(p: int, chi: list[int]) -> list[int]:
    return [-sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p)) for v in range(p)]


def t5_value(p: int, chi: list[int]) -> int:
    av = legendre_traces(p, chi)
    return sum(chi[v] * av[v] * av[v] for v in range(2, p)) + p - 3


def feature_row(p: int, chi: list[int]) -> list[int]:
    a, b = representation_odd_even(p)
    u = a * a - b * b
    return [p**3, p**2, p, 1, u * p, u, t5_value(p, chi)]


def signature(mask: int) -> tuple[int, int]:
    vertex = sum(1 for bit in range(6) if mask >> bit & 1)
    pair = sum(1 for bit in range(6, 9) if mask >> bit & 1)
    return vertex, pair


def factor_index(kind: tuple[int, int | None]) -> int:
    typ, value = kind
    if typ == 0:
        return 2 * int(value)
    if typ == 1:
        return 2 * int(value) + 1
    a, b = sorted(value)  # type: ignore[arg-type]
    if (a, b) == (0, 1):
        return 6
    if (a, b) == (0, 2):
        return 7
    if (a, b) == (1, 2):
        return 8
    raise ValueError(kind)


def permute_mask(mask: int, perm: tuple[int, int, int]) -> int:
    out = 0
    for bit in range(9):
        if not (mask >> bit) & 1:
            continue
        if bit < 6:
            var = bit // 2
            offset = bit % 2
            image_var = perm[var]
            new_bit = 2 * image_var + offset
        else:
            pair = [(0, 1), (0, 2), (1, 2)][bit - 6]
            image_pair = (perm[pair[0]], perm[pair[1]])
            new_bit = factor_index((2, image_pair))
        out |= 1 << new_bit
    return out


def orbit(mask: int) -> list[int]:
    return sorted({permute_mask(mask, perm) for perm in PERMS})


def values9(x: int, y: int, z: int) -> tuple[int, ...]:
    return (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)


def sign_pattern_counts(p: int, chi: list[int]) -> list[int]:
    counts = [0] * 512
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = values9(x, y, z)
                if any(value % p == 0 for value in vals):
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


def solve_square(matrix: list[list[int]], rhs: list[int]) -> list[Fraction] | None:
    n = len(rhs)
    aug = [[Fraction(v) for v in row] + [Fraction(rhs[i])] for i, row in enumerate(matrix)]
    pivot_row = 0
    for col in range(n):
        pivot = next((r for r in range(pivot_row, n) if aug[r][col] != 0), None)
        if pivot is None:
            return None
        aug[pivot_row], aug[pivot] = aug[pivot], aug[pivot_row]
        pv = aug[pivot_row][col]
        aug[pivot_row] = [v / pv for v in aug[pivot_row]]
        for r in range(n):
            if r == pivot_row:
                continue
            factor = aug[r][col]
            if factor:
                aug[r] = [aug[r][c] - factor * aug[pivot_row][c] for c in range(n + 1)]
        pivot_row += 1
    return [aug[i][-1] for i in range(n)]


def fit_exact(rows: list[list[int]], values: list[int]) -> list[Fraction] | None:
    n = len(FEATURES)
    coeffs = solve_square(rows[:n], values[:n])
    if coeffs is None:
        return None
    for row, value in zip(rows, values):
        if sum(coeffs[i] * row[i] for i in range(n)) != value:
            return None
    return coeffs


def fmt(value: Fraction) -> str:
    if value.denominator == 1:
        return str(value.numerator)
    return f"{value.numerator}/{value.denominator}"


def compact_formula(coeffs: list[Fraction] | None) -> str:
    if coeffs is None:
        return "AJUSTE_FALHOU"
    parts = [f"{name}={fmt(coeff)}" for name, coeff in zip(FEATURES, coeffs) if coeff]
    return ", ".join(parts) if parts else "0"


def mask_name(mask: int) -> str:
    return "*".join(FACTORS[i] for i in range(9) if (mask >> i) & 1) or "1"


def run() -> int:
    print("[REFINO_L0_ASSINATURAS_21_31]")
    print("hipotese: assinaturas L0 (2,1) e (3,1) refinam por orbitas S3 sem T5")
    print("arquivo_teorico: teorias/refino_l0_assinaturas_21_31_v1_beta.md")
    print("arquivo_teste: validacoes/refino_l0_assinaturas_21_31.py")
    print(f"entrada: p em {PRIMES}; assinaturas alvo {sorted(TARGET_SIGNATURES)}")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1 diagnostico por orbita")
    print()

    target_masks = sorted(m for m in range(512) if signature(m) in TARGET_SIGNATURES)
    seen: set[int] = set()
    orbits: list[list[int]] = []
    for mask in target_masks:
        if mask in seen:
            continue
        orb = [m for m in orbit(mask) if signature(m) == signature(mask)]
        seen.update(orb)
        orbits.append(orb)

    rows: list[list[int]] = []
    values_by_orbit = [[] for _ in orbits]
    values_by_signature = {sig: [] for sig in TARGET_SIGNATURES}

    for p in PRIMES:
        chi = chi_table(p)
        rows.append(feature_row(p, chi))
        sums = hadamard(sign_pattern_counts(p, chi))
        for i, orb in enumerate(orbits):
            values_by_orbit[i].append(sum(sums[m] for m in orb))
        for sig in TARGET_SIGNATURES:
            values_by_signature[sig].append(sum(sums[m] for m in target_masks if signature(m) == sig))

    failed = []
    t5_orbits = []
    print("[orbitas]")
    for i, orb in enumerate(orbits, start=1):
        coeffs = fit_exact(rows, values_by_orbit[i - 1])
        if coeffs is None:
            failed.append(i)
        if coeffs is not None and coeffs[-1] != 0:
            t5_orbits.append(i)
        sig = signature(orb[0])
        print(f"[orbita_{i:02d}] assinatura={sig} tamanho={len(orb)} rep={orb[0]} nome={mask_name(orb[0])}")
        print(f"  masks={orb}")
        print(f"  formula={compact_formula(coeffs)}")

    print()
    print("[agregados_por_assinatura]")
    for sig in sorted(TARGET_SIGNATURES):
        coeffs = fit_exact(rows, values_by_signature[sig])
        print(f"sig={sig} masks={sum(1 for m in target_masks if signature(m) == sig)} formula={compact_formula(coeffs)}")

    print()
    print("[controles]")
    print(f"masks_total={len(target_masks)}")
    print(f"masks_cobertos_por_orbitas={sum(len(orb) for orb in orbits)}")
    print(f"orbitas={len(orbits)}")
    print(f"ajustes_falhos={failed}")
    print(f"orbitas_com_T5={t5_orbits}")

    ok = len(target_masks) == 105 and sum(len(orb) for orb in orbits) == 105 and not failed and not t5_orbits
    print()
    print("[RESUMO]")
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("conclusao_R1: bloco L0 (2,1)/(3,1) refinado por orbitas sem T5")
    print("limite: ajuste finito por orbita; ainda nao prova as formulas")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
