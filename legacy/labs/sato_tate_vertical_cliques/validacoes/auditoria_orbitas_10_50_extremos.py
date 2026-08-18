#!/usr/bin/env python3
"""Auditoria local das orbitas extremas (1,0)/(5,0)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v10 import PRIMES, chi_table, hadamard, restricted_pattern_counts


QUADRATIC_ORBITS = {
    "10_O01": (1, [1, 4, 16]),
    "10_O02": (2, [2, 8, 32]),
}

LINEAR_ORBITS = {
    "50_O01": (31, [31, 55, 61]),
    "50_O02": (47, [47, 59, 62]),
}


def rep_value(rep: int, p: int, chi: list[int]) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                if any(v % p == 0 for v in vals):
                    continue
                term = 1
                for bit in range(9):
                    if (rep >> bit) & 1:
                        term *= chi[vals[bit] % p]
                total += term
    return total


def quadratic_base(rep: int, p: int, chi: list[int]) -> int:
    if rep == 1:
        return sum(chi[x % p] for x in range(p) if x % p not in (0, 1))
    if rep == 2:
        return sum(chi[(x - 1) % p] for x in range(p) if x % p not in (0, 1))
    raise ValueError(rep)


def linear_components(rep: int, p: int, chi: list[int]) -> tuple[list[int], int]:
    parts = [0, 0, 0]
    for x in range(p):
        for y in range(p):
            vals = (x, x - 1, y, y - 1, x - y)
            if any(v % p == 0 for v in vals):
                continue
            weight = chi[(x * (x - 1) * y * (y - 1)) % p]
            if rep == 31:
                inner_parts = (-1, -chi[x % p], -chi[y % p])
            elif rep == 47:
                inner_parts = (-1, -chi[(x - 1) % p], -chi[(y - 1) % p])
            else:
                raise ValueError(rep)
            for i, part in enumerate(inner_parts):
                parts[i] += weight * part
    return parts, sum(parts)


def run() -> int:
    print("[AUDITORIA_ORBITAS_10_50_EXTREMOS]")
    print("hipotese: orbitas (1,0) valem -3p^2+21p-36 e orbitas (5,0) valem 3p-21")
    print("arquivo_teorico: teorias/prova_orbitas_10_50_extremos_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_10_50_extremos.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 local se todas as decomposicoes e somas diretas passarem")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        expected_quad_base = -1
        expected_quad_rep = -(p - 3) * (p - 4)
        expected_quad_orbit = -3 * p * p + 21 * p - 36
        expected_linear_parts = [p - 3, -2, -2]
        expected_linear_rep = p - 7
        expected_linear_orbit = 3 * p - 21
        ok = True
        print(f"p={p}")

        for name, (rep, orbit) in QUADRATIC_ORBITS.items():
            base = quadratic_base(rep, p, chi)
            rep_direct = rep_value(rep, p, chi)
            orbit_direct = sum(sums[m] for m in orbit)
            item_ok = (
                base == expected_quad_base
                and rep_direct == expected_quad_rep
                and orbit_direct == expected_quad_orbit
            )
            ok = ok and item_ok
            print(
                f"  {name}: rep={rep} base={base} esperado_base={expected_quad_base} "
                f"rep_direto={rep_direct} esperado_rep={expected_quad_rep} "
                f"orbita={orbit_direct} esperado_orbita={expected_quad_orbit}"
            )

        for name, (rep, orbit) in LINEAR_ORBITS.items():
            parts, total = linear_components(rep, p, chi)
            rep_direct = rep_value(rep, p, chi)
            orbit_direct = sum(sums[m] for m in orbit)
            item_ok = (
                parts == expected_linear_parts
                and total == expected_linear_rep
                and rep_direct == expected_linear_rep
                and orbit_direct == expected_linear_orbit
            )
            ok = ok and item_ok
            print(
                f"  {name}: rep={rep} partes={parts} esperado_partes={expected_linear_parts} "
                f"total={total} rep_direto={rep_direct} esperado_rep={expected_linear_rep} "
                f"orbita={orbit_direct} esperado_orbita={expected_linear_orbit}"
            )

        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: quatro orbitas extremas fechadas por decomposicao local")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
