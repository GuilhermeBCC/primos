#!/usr/bin/env python3
"""Auditoria das orbitas lineares O03/O04 da assinatura (1,1)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v7 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O03": [80, 132, 257],
    "O04": [96, 136, 258],
}


def component(rep: int, p: int, chi: list[int]) -> tuple[int, int, int, int, int, int]:
    sum_a = 0
    sum_b = 0
    sum_c = 0
    total = 0
    inner_failures = 0
    external_by_x_failures = 0

    for x in range(p):
        if x in (0, 1):
            continue

        got_for_x = 0
        expected_for_x = -chi[x % p] - chi[(x - 1) % p]

        for y in range(p):
            if y in (0, 1, x):
                continue

            a = chi[(x - y) % p]
            got_for_x += a

            inner = 0
            for z in range(p):
                if z in (0, 1, x, y):
                    continue
                if rep == 80:
                    inner += chi[z % p]
                elif rep == 96:
                    inner += chi[(z - 1) % p]
                else:
                    raise ValueError(rep)

            if rep == 80:
                expected_inner = -1 - chi[x % p] - chi[y % p]
                b = chi[x % p] * a
                c = chi[y % p] * a
            else:
                expected_inner = -1 - chi[(x - 1) % p] - chi[(y - 1) % p]
                b = chi[(x - 1) % p] * a
                c = chi[(y - 1) % p] * a

            if inner != expected_inner:
                inner_failures += 1

            sum_a += a
            sum_b += b
            sum_c += c
            total += a * inner

        if got_for_x != expected_for_x:
            external_by_x_failures += 1

    return sum_a, sum_b, sum_c, total, inner_failures, external_by_x_failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_11_LINEARES]")
    print("hipotese: O03/O04 da assinatura (1,1) valem 6p-24")
    print("arquivo_teorico: teorias/prova_orbitas_11_lineares_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_11_lineares.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    reps = [80, 96]
    for p in PRIMES:
        chi = chi_table(p)
        restricted_sums = hadamard(restricted_pattern_counts(p, chi))
        sum_a_target = 2
        sum_bc_target = 3 - p
        rep_target = 2 * p - 8
        orbit_target = 6 * p - 24
        ok = True
        print(f"p={p}")

        for rep in reps:
            sum_a, sum_b, sum_c, total, inner_failures, by_x_failures = component(rep, p, chi)
            rep_ok = (
                sum_a == sum_a_target
                and sum_b == sum_bc_target
                and sum_c == sum_bc_target
                and total == rep_target
                and restricted_sums[rep] == rep_target
                and inner_failures == 0
                and by_x_failures == 0
            )
            ok = ok and rep_ok
            print(
                f"  rep={rep} sum_a={sum_a} esperado_a={sum_a_target} "
                f"sum_b={sum_b} esperado_b={sum_bc_target} "
                f"sum_c={sum_c} esperado_c={sum_bc_target} "
                f"total={total} D={restricted_sums[rep]} esperado_rep={rep_target} "
                f"inner_falhas={inner_failures} x_falhas={by_x_failures}"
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
    print("observacoes: orbitas lineares (1,1) fechadas; cada representante vale 2p-8")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
