#!/usr/bin/env python3
"""Auditoria das orbitas lineares finais da assinatura (2,2)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v5 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O01": [195, 332, 432],
    "O03": [198, 210, 329, 344, 417, 420],
    "O04": [201, 225, 326, 356, 402, 408],
    "O06": [204, 240, 323, 368, 387, 396],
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

            if rep == 195:
                weight = chi[(x * (x - 1) * (x - y)) % p]
            elif rep == 198:
                weight = chi[((x - 1) * y * (x - y)) % p]
            elif rep == 201:
                weight = chi[(x * (y - 1) * (x - y)) % p]
            elif rep == 204:
                weight = chi[(y * (y - 1) * (x - y)) % p]
            else:
                raise ValueError(rep)

            if got != sum(terms):
                inner_failures += 1
            for i, term in enumerate(terms):
                parts[i] += weight * term
            total += weight * got

    return parts, total, inner_failures


def expected_parts(rep: int, p: int) -> list[int]:
    if rep == 195:
        return [p - 3, p - 3, p - 3]
    if rep == 198:
        return [-2, p - 3, -2]
    if rep == 201:
        return [p - 3, -2, -2]
    if rep == 204:
        return [-2, -2, p - 3]
    raise ValueError(rep)


def rep_target(rep: int, p: int) -> int:
    if rep == 195:
        return 3 * p - 9
    return p - 7


def orbit_target(name: str, p: int) -> int:
    if name == "O01":
        return 9 * p - 27
    return 6 * p - 42


def run() -> int:
    print("[AUDITORIA_ORBITAS_22_LINEARES_FINAIS]")
    print("hipotese: O03/O04/O06 valem 6p-42 e O01 vale 9p-27")
    print("arquivo_teorico: teorias/prova_orbitas_22_lineares_finais_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_22_lineares_finais.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    reps = [195, 198, 201, 204]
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
    print("observacoes: quatro orbitas lineares finais da assinatura (2,2) fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
