#!/usr/bin/env python3
"""Auditoria das orbitas pequenas 3p-21 da assinatura (1,2)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v8 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O01": [193, 324, 400],
    "O02": [194, 328, 416],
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
            expected = sum(terms)
            if got != expected:
                inner_failures += 1

            if rep == 193:
                outer = chi[(x * (x - y)) % p]
            elif rep == 194:
                outer = chi[((x - 1) * (x - y)) % p]
            else:
                raise ValueError(rep)

            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got

    return parts, total, inner_failures


def expected_parts(rep: int, p: int) -> list[int]:
    if rep in (193, 194):
        return [-2, -2, p - 3]
    raise ValueError(rep)


def run() -> int:
    print("[AUDITORIA_ORBITAS_12_3P21]")
    print("hipotese: O01/O02 da assinatura (1,2) valem 3p-21")
    print("arquivo_teorico: teorias/prova_orbitas_12_3p21_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_12_3p21.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        ok = True
        print(f"p={p}")

        for rep in (193, 194):
            parts, total, inner_failures = components(rep, p, chi)
            target_parts = expected_parts(rep, p)
            target = p - 7
            rep_ok = (
                parts == target_parts
                and total == target
                and restricted_sums[rep] == target
                and inner_failures == 0
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} partes={parts} esperado={target_parts} "
                f"total={total} D={restricted_sums[rep]} esperado={target} "
                f"inner_falhas={inner_failures}"
            )

        for name, masks in ORBITS.items():
            orbit_sum = sum(restricted_sums[mask] for mask in masks)
            target = 3 * p - 21
            ok = ok and orbit_sum == target
            print(f"  {name}: obtido={orbit_sum} esperado={target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: duas orbitas 3p-21 da assinatura (1,2) fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
