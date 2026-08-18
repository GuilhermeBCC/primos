#!/usr/bin/env python3
"""Auditoria das orbitas (5,1) com formula 6p-42."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v8 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O03": [119, 125, 159, 189, 287, 311],
    "O04": [123, 126, 175, 190, 303, 315],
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

            if rep == 119:
                outer = chi[(x * (x - 1) * y * (x - y)) % p]
            elif rep == 123:
                outer = chi[(x * (x - 1) * (y - 1) * (x - y)) % p]
            else:
                raise ValueError(rep)

            got = sum(chi[(z * (z - 1)) % p] for z in range(p) if z not in (0, 1, x, y))
            terms = [-1, -chi[(x * (x - 1)) % p], -chi[(y * (y - 1)) % p]]
            if got != sum(terms):
                inner_failures += 1
            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got

    return parts, total, inner_failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_51_6P42]")
    print("hipotese: O03/O04 da assinatura (5,1) valem 6p-42")
    print("arquivo_teorico: teorias/prova_orbitas_51_6p42_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_51_6p42.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        ok = True
        print(f"p={p}")

        for rep in (119, 123):
            parts, total, inner_failures = components(rep, p, chi)
            expected_parts = [-2, p - 3, -2]
            target = p - 7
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
            target = 6 * p - 42
            ok = ok and orbit_sum == target
            print(f"  {name}: obtido={orbit_sum} esperado={target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: duas orbitas 6p-42 da assinatura (5,1) fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
