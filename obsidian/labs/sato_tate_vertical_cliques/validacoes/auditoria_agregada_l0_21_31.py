#!/usr/bin/env python3
"""Auditoria agregada do bloco L0 nas assinaturas (2,1) e (3,1)."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBITS = {
    "O01": ([67, 76, 131, 176, 268, 304], lambda p: 12 * p - 48),
    "O02": ([69, 145, 276], lambda p: 6 * p - 24),
    "O03": ([70, 73, 146, 161, 280, 292], lambda p: -6 * p * p + 42 * p - 72),
    "O04": ([71, 77, 147, 177, 284, 308], lambda p: 12 * p - 48),
    "O05": ([74, 162, 296], lambda p: 6 * p - 24),
    "O06": ([75, 78, 163, 178, 300, 312], lambda p: 12 * p - 48),
    "O07": ([81, 84, 133, 148, 261, 273], lambda p: 6 * p - 42),
    "O08": ([82, 88, 134, 164, 265, 289], lambda p: 12 * p - 48),
    "O09": ([83, 92, 135, 180, 269, 305], lambda p: 6 * p - 42),
    "O10": ([85, 149, 277], lambda p: 6 * p - 24),
    "O11": ([86, 89, 150, 165, 281, 293], lambda p: 12 * p - 48),
    "O12": ([90, 166, 297], lambda p: -18),
    "O13": ([97, 100, 137, 152, 262, 274], lambda p: 12 * p - 48),
    "O14": ([98, 104, 138, 168, 266, 290], lambda p: 6 * p - 42),
    "O15": ([99, 108, 139, 184, 270, 306], lambda p: 6 * p - 42),
    "O16": ([101, 153, 278], lambda p: -18),
    "O17": ([102, 105, 154, 169, 282, 294], lambda p: 12 * p - 48),
    "O18": ([106, 170, 298], lambda p: 6 * p - 24),
    "O19": ([112, 140, 259], lambda p: -18),
    "O20": ([113, 116, 141, 156, 263, 275], lambda p: 12 * p - 48),
    "O21": ([114, 120, 142, 172, 267, 291], lambda p: 12 * p - 48),
}


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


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
    vertex = sum(1 for bit in range(6) if mask >> bit & 1)
    pair = sum(1 for bit in range(6, 9) if mask >> bit & 1)
    return vertex, pair


def run() -> int:
    print("[AUDITORIA_AGREGADA_L0_21_31]")
    print("hipotese: as 21 orbitas L0 (2,1)/(3,1) somam -6p^2+198p-822")
    print("arquivo_teorico: teorias/prova_agregada_l0_21_31_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_l0_21_31.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    all_masks = [mask for masks, _ in ORBITS.values() for mask in masks]
    signatures_ok = all(signature(mask) in {(2, 1), (3, 1)} for mask in all_masks)
    coverage_ok = len(all_masks) == 105 and len(set(all_masks)) == 105 and signatures_ok
    print("[cobertura]")
    print(f"masks_total={len(all_masks)}")
    print(f"masks_unicos={len(set(all_masks))}")
    print(f"signatures_ok={signatures_ok}")
    print(f"coverage_ok={coverage_ok}")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        target = -6 * p * p + 198 * p - 822
        sig21_target = -6 * p * p + 102 * p - 366
        sig31_target = 96 * p - 456

        orbit_failures = []
        by_orbits = 0
        for name, (masks, formula) in ORBITS.items():
            got = sum(sums[mask] for mask in masks)
            expected = formula(p)
            by_orbits += got
            if got != expected:
                orbit_failures.append(name)

        direct = sum(sums[mask] for mask in all_masks)
        sig21_direct = sum(sums[mask] for mask in all_masks if signature(mask) == (2, 1))
        sig31_direct = sum(sums[mask] for mask in all_masks if signature(mask) == (3, 1))
        ok = (
            coverage_ok
            and not orbit_failures
            and by_orbits == target
            and direct == target
            and sig21_direct == sig21_target
            and sig31_direct == sig31_target
        )

        print(f"p={p} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  orbitas_falhas={orbit_failures}")
        print(f"  sig21={sig21_direct} esperado={sig21_target}")
        print(f"  sig31={sig31_direct} esperado={sig31_target}")
        print(f"  soma_orbitas={by_orbits} esperado={target}")
        print(f"  soma_direta={direct} esperado={target}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: bloco L0 (2,1)/(3,1) consolidado em R3")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
