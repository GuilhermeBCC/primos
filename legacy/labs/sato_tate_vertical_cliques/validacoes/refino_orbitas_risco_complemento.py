#!/usr/bin/env python3
"""Refina por orbitas S3 as 52 masks de maior risco no complemento.

Assinaturas alvo:

  (4,2): 45 masks, duas diferencas sem T5 aparente.
  (5,3): 6 masks, triangulo alto sem T5 aparente.
  (6,3): 1 mask, monomio completo dos 9 fatores.

Saida esperada:

  - formulas por orbita na base [p^3,p^2,p,1,u*p,u,T5];
  - nenhum coeficiente T5;
  - uma lista curta de representantes para prova posterior.
"""

from __future__ import annotations

from fractions import Fraction
from itertools import permutations
from math import isqrt


PRIMES = [41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
FEATURES = ["p^3", "p^2", "p", "1", "u*p", "u", "T5"]
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]
TARGET_SIGNATURES = {(4, 2), (5, 3), (6, 3)}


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


def factor_expr(name: str, perm: dict[str, str]) -> str:
    if name in ("x", "y", "z"):
        return perm[name]
    if name.endswith("-1") and name[0] in "xyz":
        return f"{perm[name[0]]}-1"
    a, b = name.split("-")
    aa = perm[a]
    bb = perm[b]
    order = {"x": 0, "y": 1, "z": 2}
    return f"{aa}-{bb}" if order[aa] < order[bb] else f"{bb}-{aa}"


def mask_to_factors(mask: int) -> set[str]:
    return {FACTORS[i] for i in range(9) if mask >> i & 1}


def factors_to_mask(factors: set[str]) -> int:
    out = 0
    for factor in factors:
        out |= 1 << FACTORS.index(factor)
    return out


def apply_perm(mask: int, perm_tuple: tuple[str, str, str]) -> int:
    perm = {"x": perm_tuple[0], "y": perm_tuple[1], "z": perm_tuple[2]}
    return factors_to_mask({factor_expr(f, perm) for f in mask_to_factors(mask)})


def orbit(mask: int) -> set[int]:
    return {apply_perm(mask, perm) for perm in permutations(("x", "y", "z"))}


def target_masks() -> set[int]:
    return {mask for mask in range(512) if signature(mask) in TARGET_SIGNATURES}


def target_orbits() -> list[list[int]]:
    remaining = target_masks()
    out: list[list[int]] = []
    while remaining:
        start = min(remaining)
        part = sorted(orbit(start) & target_masks())
        out.append(part)
        remaining -= set(part)
    return out


def sign_pattern_counts(p: int, chi: list[int]) -> list[int]:
    counts = [0] * 512
    for x in range(p):
        for y in range(p):
            for z in range(p):
                values = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                pattern = 0
                ok = True
                for i, value in enumerate(values):
                    c = chi[value % p]
                    if c == 0:
                        ok = False
                        break
                    if c == -1:
                        pattern |= 1 << i
                if ok:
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
        predicted = sum(coeffs[i] * row[i] for i in range(n))
        if predicted != value:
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
    return "*".join(FACTORS[i] for i in range(9) if mask >> i & 1)


def run() -> int:
    print("[REFINO_ORBITAS_RISCO_COMPLEMENTO]")
    print("hipotese: as 52 masks de maior risco se decompõem em poucas orbitas S3 sem coeficiente T5")
    print("arquivo_teorico: teorias/refino_orbitas_risco_complemento_v1_beta.md")
    print("arquivo_teste: validacoes/refino_orbitas_risco_complemento.py")
    print(f"entrada: p em {PRIMES}; assinaturas alvo {sorted(TARGET_SIGNATURES)}")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1 diagnostico por orbita")
    print()

    orbits = target_orbits()
    rows: list[list[int]] = []
    values_by_orbit = [[] for _ in orbits]
    for p in PRIMES:
        chi = chi_table(p)
        rows.append(feature_row(p, chi))
        sums = hadamard(sign_pattern_counts(p, chi))
        for i, part in enumerate(orbits):
            values_by_orbit[i].append(sum(sums[m] for m in part))

    all_ok = True
    total_masks = sum(len(part) for part in orbits)
    t5_orbits = []
    failed = []
    formulas_seen: dict[str, int] = {}

    print("[orbitas]")
    for idx, (part, values) in enumerate(zip(orbits, values_by_orbit), start=1):
        coeffs = fit_exact(rows, values)
        if coeffs is None:
            failed.append(idx)
            all_ok = False
        elif coeffs[-1] != 0:
            t5_orbits.append((idx, coeffs[-1]))
            all_ok = False
        formula = compact_formula(coeffs)
        formulas_seen[formula] = formulas_seen.get(formula, 0) + 1
        rep = part[0]
        print(f"[orbita_{idx:02d}] tamanho={len(part)} assinatura={signature(rep)} rep={rep} nome={mask_name(rep)}")
        print(f"  masks={part}")
        print(f"  formula={formula}")

    print()
    print("[formulas_repetidas]")
    for formula, count in sorted(formulas_seen.items(), key=lambda kv: (-kv[1], kv[0])):
        print(f"count={count}: {formula}")

    print()
    print("[controles]")
    print(f"orbitas: {len(orbits)}")
    print(f"masks_total: {total_masks}")
    print(f"ajustes_falhos: {failed}")
    print(f"orbitas_com_T5: {t5_orbits}")

    status = all_ok and total_masks == 52 and len(orbits) > 0
    print()
    print("[RESUMO]")
    print("status: PASSOU" if status else "status: FALHOU")
    print("conclusao_R1: as 52 masks de maior risco refinam por orbitas S3 sem T5; formulas por orbita listadas")
    print("limite: ajuste finito por orbita; ainda nao prova as formulas")
    return 0 if status else 1


if __name__ == "__main__":
    raise SystemExit(run())
