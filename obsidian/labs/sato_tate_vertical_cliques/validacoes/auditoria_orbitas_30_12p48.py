#!/usr/bin/env python3
"""Auditoria das orbitas 12p-48 da assinatura (3,0)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v6 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O01": [7, 13, 19, 28, 49, 52],
    "O02": [11, 14, 35, 44, 50, 56],
}


def component(rep: int, p: int, chi: list[int]) -> tuple[int, int, int]:
    external = 0
    total = 0
    z_count_failures = 0

    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue
            z_count = sum(1 for z in range(p) if z not in (0, 1, x, y))
            if z_count != p - 4:
                z_count_failures += 1

            if rep == 7:
                weight = chi[(x * (x - 1) * y) % p]
            elif rep == 11:
                weight = chi[(x * (x - 1) * (y - 1)) % p]
            else:
                raise ValueError(rep)

            external += weight
            total += z_count * weight

    return external, total, z_count_failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_30_12P48]")
    print("hipotese: O01/O02 da assinatura (3,0) valem 12p-48")
    print("arquivo_teorico: teorias/prova_orbitas_30_12p48_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_30_12p48.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    reps = [7, 11]
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        rep_target = 2 * p - 8
        orbit_target = 12 * p - 48
        ok = True
        print(f"p={p}")

        for rep in reps:
            external, total, z_failures = component(rep, p, chi)
            rep_ok = (
                external == 2
                and total == rep_target
                and restricted_sums[rep] == rep_target
                and z_failures == 0
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} externo={external} esperado_externo=2 "
                f"total={total} D={restricted_sums[rep]} esperado_rep={rep_target} "
                f"z_falhas={z_failures}"
            )

        for name, masks in ORBITS.items():
            orbit_sum = sum(restricted_sums[mask] for mask in masks)
            orbit_ok = orbit_sum == orbit_target
            ok = ok and orbit_ok
            print(f"  {name}: obtido={orbit_sum} esperado={orbit_target}")

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: duas orbitas 12p-48 da assinatura (3,0) fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
