#!/usr/bin/env python3
"""Auditoria das orbitas pequenas da assinatura (3,0)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v6 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O03": [21],
    "O04": [22, 25, 37],
    "O05": [26, 38, 41],
    "O06": [42],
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

            if rep in (21, 22, 26):
                got = sum(chi[z % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[x % p], -chi[y % p]]
                if rep == 21:
                    weight = chi[(x * y) % p]
                elif rep == 22:
                    weight = chi[((x - 1) * y) % p]
                else:
                    weight = chi[((x - 1) * (y - 1)) % p]
            elif rep == 42:
                got = sum(chi[(z - 1) % p] for z in range(p) if z not in (0, 1, x, y))
                terms = [-1, -chi[(x - 1) % p], -chi[(y - 1) % p]]
                weight = chi[((x - 1) * (y - 1)) % p]
            else:
                raise ValueError(rep)

            if got != sum(terms):
                inner_failures += 1
            for i, term in enumerate(terms):
                parts[i] += weight * term
            total += weight * got

    return parts, total, inner_failures


def expected_parts(rep: int, p: int) -> list[int]:
    if rep in (21, 42):
        return [p - 3, p - 3, p - 3]
    if rep == 22:
        return [-2, -2, p - 3]
    if rep == 26:
        return [p - 3, -2, -2]
    raise ValueError(rep)


def rep_target(rep: int, p: int) -> int:
    if rep in (21, 42):
        return 3 * p - 9
    return p - 7


def orbit_target(name: str, p: int) -> int:
    if name in ("O03", "O06"):
        return 3 * p - 9
    return 3 * p - 21


def run() -> int:
    print("[AUDITORIA_ORBITAS_30_PEQUENAS]")
    print("hipotese: O03/O06 valem 3p-9 e O04/O05 valem 3p-21")
    print("arquivo_teorico: teorias/prova_orbitas_30_pequenas_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_30_pequenas.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    reps = [21, 22, 26, 42]
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        ok = True
        print(f"p={p}")

        for rep in reps:
            parts, total, inner_failures = components(rep, p, chi)
            target_parts = expected_parts(rep, p)
            target = rep_target(rep, p)
            rep_ok = (
                parts == target_parts
                and total == target
                and restricted_sums[rep] == target
                and inner_failures == 0
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} partes={parts} esperado={target_parts} "
                f"total={total} D={restricted_sums[rep]} esperado_rep={target} "
                f"inner_falhas={inner_failures}"
            )

        for name, masks in ORBITS.items():
            orbit_sum = sum(restricted_sums[mask] for mask in masks)
            target = orbit_target(name, p)
            ok = ok and orbit_sum == target
            print(f"  {name}: obtido={orbit_sum} esperado={target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: quatro orbitas pequenas da assinatura (3,0) fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
