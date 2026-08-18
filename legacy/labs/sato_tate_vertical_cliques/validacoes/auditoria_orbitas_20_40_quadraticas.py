#!/usr/bin/env python3
"""Auditoria das orbitas quadraticas puras (2,0)/(4,0)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v10 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "20_O01": (3, [3, 12, 48]),
    "20_O02": (5, [5, 17, 20]),
    "20_O04": (10, [10, 34, 40]),
    "40_O01": (15, [15, 51, 60]),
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


def base_sum(rep: int, p: int, chi: list[int]) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            vals = (x, x - 1, y, y - 1, x - y)
            if any(v % p == 0 for v in vals):
                continue
            term = 1
            for bit in range(6):
                if (rep >> bit) & 1:
                    term *= chi[(x, x - 1, y, y - 1, 0, 0)[bit] % p]
            total += term
    return total


def run() -> int:
    print("[AUDITORIA_ORBITAS_20_40_QUADRATICAS]")
    print("hipotese: reps 3/5/10/15 valem -(p-3)(p-4), orbitas valem -3p^2+21p-36")
    print("arquivo_teorico: teorias/prova_orbitas_20_40_quadraticas_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_20_40_quadraticas.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para quatro orbitas quadraticas, com decomposicao base*(p-4)")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        expected_base = -(p - 3)
        expected_rep = -(p - 3) * (p - 4)
        expected_orbit = -3 * p * p + 21 * p - 36
        ok = True
        print(f"p={p}")
        for name, (rep, orbit) in ORBITS.items():
            base = base_sum(rep, p, chi)
            rep_direct = rep_value(rep, p, chi)
            orbit_direct = sum(sums[m] for m in orbit)
            item_ok = base == expected_base and rep_direct == expected_rep and orbit_direct == expected_orbit
            ok = ok and item_ok
            print(
                f"  {name}: rep={rep} base={base} esperado_base={expected_base} "
                f"rep_direto={rep_direct} esperado_rep={expected_rep} "
                f"orbita={orbit_direct} esperado_orbita={expected_orbit}"
            )
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: orbitas quadraticas puras de (2,0)/(4,0) fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
