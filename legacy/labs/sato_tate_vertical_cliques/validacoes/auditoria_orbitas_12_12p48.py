#!/usr/bin/env python3
"""Auditoria das orbitas O03/O04 da assinatura (1,2), ambas 12p-48."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v8 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O03": [196, 208, 321, 336, 385, 388],
    "O04": [200, 224, 322, 352, 386, 392],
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

            got = sum(chi[(x - z) % p] for z in range(p) if z not in (0, 1, x, y))
            terms = [-chi[x % p], -chi[(x - 1) % p], -chi[(x - y) % p]]

            if rep == 196:
                weight = chi[(y * (x - y)) % p]
            elif rep == 200:
                weight = chi[((y - 1) * (x - y)) % p]
            else:
                raise ValueError(rep)

            if got != sum(terms):
                inner_failures += 1
            for i, term in enumerate(terms):
                parts[i] += weight * term
            total += weight * got

    return parts, total, inner_failures


def expected_parts(rep: int, p: int) -> list[int]:
    if rep == 196:
        return [-2, p - 3, p - 3]
    if rep == 200:
        return [p - 3, -2, p - 3]
    raise ValueError(rep)


def run() -> int:
    print("[AUDITORIA_ORBITAS_12_12P48]")
    print("hipotese: O03/O04 da assinatura (1,2) valem 12p-48")
    print("arquivo_teorico: teorias/prova_orbitas_12_12p48_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_12_12p48.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    reps = [196, 200]
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        ok = True
        print(f"p={p}")

        for rep in reps:
            parts, total, inner_failures = components(rep, p, chi)
            target_parts = expected_parts(rep, p)
            target = 2 * p - 8
            rep_ok = (
                parts == target_parts
                and total == target
                and inner_failures == 0
                and restricted_sums[rep] == target
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} partes={parts} esperado={target_parts} "
                f"total={total} D={restricted_sums[rep]} esperado={target} "
                f"inner_falhas={inner_failures}"
            )

        for name, masks in ORBITS.items():
            orbit_sum = sum(restricted_sums[mask] for mask in masks)
            target = 12 * p - 48
            ok = ok and orbit_sum == target
            print(f"  {name}: obtido={orbit_sum} esperado={target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: duas orbitas 12p-48 da assinatura (1,2) fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
