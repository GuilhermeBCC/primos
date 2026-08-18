#!/usr/bin/env python3
"""Auditoria agregada do bloco (3,2)."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O01": ([199, 211, 333, 348, 433, 436], lambda p, u: 6 * p - 42),
    "O02": ([203, 227, 334, 364, 434, 440], lambda p, u: 6 * p - 42),
    "O03": ([205, 241, 327, 372, 403, 412], lambda p, u: -24 - 12 * u),
    "O04": ([206, 242, 331, 376, 419, 428], lambda p, u: -24 - 12 * u),
    "O05": ([213, 341, 405], lambda p, u: 3 * p - 21),
    "O06": ([214, 345, 421], lambda p, u: 9 * p - 27),
    "O07": ([217, 229, 342, 357, 406, 409], lambda p, u: 6 * p - 42),
    "O08": ([218, 230, 346, 361, 422, 425], lambda p, u: 6 * p - 42),
    "O09": ([220, 244, 339, 369, 391, 397], lambda p, u: 6 * p - 42),
    "O10": ([233, 358, 410], lambda p, u: 9 * p - 27),
    "O11": ([234, 362, 426], lambda p, u: 3 * p - 21),
    "O12": ([236, 248, 355, 370, 395, 398], lambda p, u: 6 * p - 42),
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
    print("[AUDITORIA_AGREGADA_32]")
    print("hipotese: as 12 orbitas provadas somam o bloco completo (3,2)")
    print("arquivo_teorico: teorias/prova_agregada_32_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_32.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para agregado, herdando provas locais R3")
    print()

    masks = [mask for orbit, _ in ORBITS.values() for mask in orbit]
    unique_ok = len(masks) == len(set(masks)) == 60
    signature_ok = all(signature(mask) == (3, 2) for mask in masks)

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
        expected_total = 60 * p - 396 - 24 * u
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
        print(f"  direto_60={direct_total} esperado_total={expected_total}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: bloco (3,2) fechado; proximo passo natural e atualizar mapa global")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
