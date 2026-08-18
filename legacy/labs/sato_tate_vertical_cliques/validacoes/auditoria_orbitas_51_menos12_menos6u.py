#!/usr/bin/env python3
"""Auditoria das orbitas (5,1) com formula -12-6u."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v8 import PRIMES, chi_table, hadamard, restricted_pattern_counts, u_for_prime


ORBITS = {
    "O01": [95, 183, 317],
    "O02": [111, 187, 318],
}


def components(rep: int, p: int, chi: list[int]) -> tuple[list[int], int, int]:
    parts = [0, 0, 0]
    total = 0
    inner_failures = 0

    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue

            outer = chi[(x * (x - 1) * y * (y - 1) * (x - y)) % p]
            if rep == 95:
                got = sum(chi[z % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[x % p], -chi[y % p]]
            elif rep == 111:
                got = sum(chi[(z - 1) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x - 1) % p], -chi[(y - 1) % p]]
            else:
                raise ValueError(rep)

            if got != sum(terms):
                inner_failures += 1
            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got

    return parts, total, inner_failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_51_MENOS12_MENOS6U]")
    print("hipotese: O01/O02 da assinatura (5,1) valem -12-6u")
    print("arquivo_teorico: teorias/prova_orbitas_51_menos12_menos6u_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_51_menos12_menos6u.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        ok = True
        print(f"p={p} u={u}")

        for rep in (95, 111):
            parts, total, inner_failures = components(rep, p, chi)
            expected_parts = [-2 * u, -2, -2]
            target = -4 - 2 * u
            rep_ok = (
                parts == expected_parts
                and total == target
                and restricted_sums[rep] == target
                and inner_failures == 0
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} partes={parts} esperado={expected_parts} "
                f"total={total} D={restricted_sums[rep]} esperado={target} "
                f"inner_falhas={inner_failures}"
            )

        for name, masks in ORBITS.items():
            orbit_sum = sum(restricted_sums[mask] for mask in masks)
            target = -12 - 6 * u
            ok = ok and orbit_sum == target
            print(f"  {name}: obtido={orbit_sum} esperado={target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: duas orbitas -12-6u da assinatura (5,1) fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
