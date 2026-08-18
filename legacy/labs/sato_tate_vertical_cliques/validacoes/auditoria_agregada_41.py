#!/usr/bin/env python3
"""Auditoria agregada do bloco (4,1)."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O01": ([79, 179, 316], lambda p, u: 6 * u * (p - 4)),
    "O02": ([87, 93, 151, 181, 285, 309], lambda p, u: 6 * p - 42),
    "O03": ([91, 94, 167, 182, 301, 313], lambda p, u: -24 - 12 * u),
    "O04": ([103, 109, 155, 185, 286, 310], lambda p, u: -24 - 12 * u),
    "O05": ([107, 110, 171, 186, 302, 314], lambda p, u: 6 * p - 42),
    "O06": ([115, 124, 143, 188, 271, 307], lambda p, u: -24 - 12 * u),
    "O07": ([117, 157, 279], lambda p, u: 6 * p - 24),
    "O08": ([118, 121, 158, 173, 283, 295], lambda p, u: 6 * p - 42),
    "O09": ([122, 174, 299], lambda p, u: 6 * p - 24),
}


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


def signature(mask: int) -> tuple[int, int]:
    vertex = sum(1 for bit in range(6) if (mask >> bit) & 1)
    pair = sum(1 for bit in range(6, 9) if (mask >> bit) & 1)
    return vertex, pair


def run() -> int:
    print("[AUDITORIA_AGREGADA_41]")
    print("hipotese: as 9 orbitas provadas somam o bloco completo (4,1)")
    print("arquivo_teorico: teorias/prova_agregada_41_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_41.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para agregado, herdando provas locais R3")
    print()

    masks = [mask for orbit, _ in ORBITS.values() for mask in orbit]
    unique_ok = len(masks) == len(set(masks)) == 45
    signature_ok = all(signature(mask) == (4, 1) for mask in masks)

    failures = 0
    print("[cobertura]")
    print(f"masks_total={len(masks)}")
    print(f"masks_unicos={len(set(masks))}")
    print(f"unique_ok={unique_ok}")
    print(f"signature_ok={signature_ok}")
    print()

    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        expected_total = 6 * u * p + 30 * p - 60 * u - 246
        direct_total = sum(sums[mask] for mask in masks)
        orbit_total = 0
        ok = unique_ok and signature_ok and direct_total == expected_total
        print(f"p={p} u={u}")
        for name, (orbit, formula) in ORBITS.items():
            got = sum(sums[mask] for mask in orbit)
            expected = formula(p, u)
            orbit_total += expected
            orbit_ok = got == expected
            ok = ok and orbit_ok
            print(f"  {name}: obtido={got} esperado={expected}")
        ok = ok and orbit_total == expected_total
        print(f"  soma_orbitas_formula={orbit_total} esperado_total={expected_total}")
        print(f"  direto_45={direct_total} esperado_total={expected_total}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: bloco (4,1) fechado; proximo passo natural e atualizar mapa global")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
