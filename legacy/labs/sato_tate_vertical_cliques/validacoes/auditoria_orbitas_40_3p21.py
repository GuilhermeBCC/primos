#!/usr/bin/env python3
"""Auditoria das orbitas lineares (4,0) O02/O04 com formula 3p-21."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v10 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O02": (23, [23, 29, 53]),
    "O04": (43, [43, 46, 58]),
}


def rep_components(rep: int, p: int, chi: list[int]) -> tuple[list[int], int]:
    parts = [0, 0, 0]
    for x in range(p):
        for y in range(p):
            vals = (x, x - 1, y, y - 1, x - y)
            if any(v % p == 0 for v in vals):
                continue
            if rep == 23:
                weight = chi[(x * (x - 1) * y) % p]
                inner_parts = (-1, -chi[x % p], -chi[y % p])
            elif rep == 43:
                weight = chi[(x * (x - 1) * (y - 1)) % p]
                inner_parts = (-1, -chi[(x - 1) % p], -chi[(y - 1) % p])
            else:
                raise ValueError(rep)
            for i, part in enumerate(inner_parts):
                parts[i] += weight * part
    return parts, sum(parts)


def run() -> int:
    print("[AUDITORIA_ORBITAS_40_3P21]")
    print("hipotese: reps 23/43 valem p-7, orbitas (4,0) O02/O04 valem 3p-21")
    print("arquivo_teorico: teorias/prova_orbitas_40_3p21_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_40_3p21.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para duas orbitas lineares, com decomposicao interna")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        expected_parts = [-2, -2, p - 3]
        expected_rep = p - 7
        expected_orbit = 3 * p - 21
        ok = True
        print(f"p={p}")
        for name, (rep, orbit) in ORBITS.items():
            parts, total = rep_components(rep, p, chi)
            orbit_direct = sum(sums[m] for m in orbit)
            item_ok = parts == expected_parts and total == expected_rep and orbit_direct == expected_orbit
            ok = ok and item_ok
            print(
                f"  {name}: rep={rep} partes={parts} esperado_partes={expected_parts} "
                f"total={total} esperado_rep={expected_rep} "
                f"orbita={orbit_direct} esperado_orbita={expected_orbit}"
            )
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: orbitas lineares restantes de (4,0) fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
