#!/usr/bin/env python3
"""Auditoria agregada da classe triangulo de diferencas com bordas."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBIT_TARGETS = {
    "O01": ([448], lambda p, u: -6),
    "O02": ([449, 452, 464], lambda p, u: 6 * p - 24),
    "O03": ([450, 456, 480], lambda p, u: 6 * p - 24),
    "O04": ([451, 460, 496], lambda p, u: 6 * p - 24),
    "O05": ([453, 465, 468], lambda p, u: -12 - 6 * u),
    "O06": ([454, 457, 466, 472, 481, 484], lambda p, u: 6 * p - 42),
    "O07": ([455, 461, 467, 476, 497, 500], lambda p, u: 6 * p - 42),
    "O08": ([458, 482, 488], lambda p, u: -12 - 6 * u),
    "O09": ([459, 462, 483, 492, 498, 504], lambda p, u: 6 * p - 42),
    "O10": ([469], lambda p, u: 2 * u * (p - 4)),
    "O11": ([470, 473, 485], lambda p, u: -12 - 6 * u),
    "O12": ([474, 486, 489], lambda p, u: -12 - 6 * u),
    "O13": ([490], lambda p, u: 2 * u * (p - 4)),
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


def run() -> int:
    print("[AUDITORIA_AGREGADA_TRIANGULO_BORDAS]")
    print("hipotese: soma das 13 orbitas triangulo/bordas = 36p-252+4u(p-10)")
    print("arquivo_teorico: teorias/prova_agregada_triangulo_bordas_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_triangulo_bordas.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    all_masks = [mask for masks, _ in ORBIT_TARGETS.values() for mask in masks]
    print(f"masks_total={len(all_masks)} masks_unicos={len(set(all_masks))}")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        expected_total = 36 * p - 252 + 4 * u * (p - 10)
        aggregate = 0
        ok = len(all_masks) == 42 and len(set(all_masks)) == 42
        print(f"p={p} u={u} esperado_agregado={expected_total}")

        for name, (masks, target_fn) in ORBIT_TARGETS.items():
            got = sum(restricted_sums[mask] for mask in masks)
            target = target_fn(p, u)
            aggregate += got
            ok = ok and got == target
            print(f"  {name}: tamanho={len(masks)} obtido={got} esperado={target}")

        direct = sum(restricted_sums[mask] for mask in all_masks)
        ok = ok and aggregate == expected_total and direct == expected_total
        print(f"  agregado_por_orbitas={aggregate}")
        print(f"  agregado_direto={direct}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: classe triangulo_de_diferencas_com_bordas consolidada")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
