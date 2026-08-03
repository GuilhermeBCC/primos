#!/usr/bin/env python3
"""Auditoria das orbitas quadraticas O01/O02 da assinatura (1,1)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v7 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O01": [65, 68, 129, 144, 260, 272],
    "O02": [66, 72, 130, 160, 264, 288],
}


def component(rep: int, p: int, chi: list[int]) -> tuple[int, int, int, int, int]:
    external = 0
    twist = 0
    total = 0
    external_by_x_failures = 0
    z_count_failures = 0

    for x in range(p):
        if x in (0, 1):
            continue

        got_for_x = 0
        expected_for_x = -chi[x % p] - chi[(x - 1) % p]

        for y in range(p):
            if y in (0, 1, x):
                continue

            z_count = sum(1 for z in range(p) if z not in (0, 1, x, y))
            if z_count != p - 4:
                z_count_failures += 1

            if rep == 65:
                weight = chi[(x * (x - y)) % p]
                twist_weight = chi[(x * (x - 1)) % p]
            elif rep == 66:
                weight = chi[((x - 1) * (x - y)) % p]
                twist_weight = chi[(x * (x - 1)) % p]
            else:
                raise ValueError(rep)

            got_for_x += chi[(x - y) % p]
            external += weight
            twist += twist_weight
            total += z_count * weight

        if got_for_x != expected_for_x:
            external_by_x_failures += 1

    return external, twist, total, external_by_x_failures, z_count_failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_11_QUADRATICAS]")
    print("hipotese: O01/O02 da assinatura (1,1) valem -6p^2+42p-72")
    print("arquivo_teorico: teorias/prova_orbitas_11_quadraticas_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_11_quadraticas.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    reps = [65, 66]
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        external_target = 3 - p
        rep_target = -(p - 3) * (p - 4)
        orbit_target = -6 * p * p + 42 * p - 72
        ok = True
        print(f"p={p}")

        for rep in reps:
            external, twist, total, by_x_failures, z_failures = component(rep, p, chi)
            rep_ok = (
                external == external_target
                and twist == external_target
                and total == rep_target
                and restricted_sums[rep] == rep_target
                and by_x_failures == 0
                and z_failures == 0
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} externo={external} esperado_externo={external_target} "
                f"twist={twist} esperado_twist={external_target} "
                f"total={total} D={restricted_sums[rep]} esperado_rep={rep_target} "
                f"x_falhas={by_x_failures} z_falhas={z_failures}"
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
    print("observacoes: orbitas quadraticas (1,1) fechadas; cada representante vale -(p-3)(p-4)")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
