#!/usr/bin/env python3
"""Auditoria das orbitas comuns (2,0)/(4,0) com formula 12p-48."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v10 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBIT_20_O03 = [6, 9, 18, 24, 33, 36]
ORBIT_40_O03 = [27, 30, 39, 45, 54, 57]


def rep6_components(p: int, chi: list[int]) -> tuple[int, int]:
    base_sum = 0
    for x in range(p):
        for y in range(p):
            vals = (x, x - 1, y, y - 1, x - y)
            if any(v % p == 0 for v in vals):
                continue
            base_sum += chi[((x - 1) * y) % p]
    return base_sum, base_sum * (p - 4)


def rep27_components(p: int, chi: list[int]) -> tuple[list[int], int]:
    parts = [0, 0, 0]
    for x in range(p):
        for y in range(p):
            vals = (x, x - 1, y, y - 1, x - y)
            if any(v % p == 0 for v in vals):
                continue
            weight = chi[(x * (x - 1) * (y - 1)) % p]
            inner_parts = (-1, -chi[x % p], -chi[y % p])
            for i, part in enumerate(inner_parts):
                parts[i] += weight * part
    return parts, sum(parts)


def run() -> int:
    print("[AUDITORIA_ORBITAS_20_40_12P48]")
    print("hipotese: as orbitas O03 de (2,0) e (4,0) tem representantes 2p-8 e orbitas 12p-48")
    print("arquivo_teorico: teorias/prova_orbitas_20_40_12p48_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_20_40_12p48.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para as duas orbitas, com decomposicao interna")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        rep6_base, rep6_total = rep6_components(p, chi)
        rep27_parts, rep27_total = rep27_components(p, chi)
        expected_rep = 2 * p - 8
        expected_rep27_parts = [-2, p - 3, p - 3]
        orbit20 = sum(sums[m] for m in ORBIT_20_O03)
        orbit40 = sum(sums[m] for m in ORBIT_40_O03)
        expected_orbit = 12 * p - 48
        ok = (
            rep6_base == 2
            and rep6_total == expected_rep
            and rep27_parts == expected_rep27_parts
            and rep27_total == expected_rep
            and orbit20 == expected_orbit
            and orbit40 == expected_orbit
        )
        print(f"p={p}")
        print(f"  rep6: base={rep6_base} esperado_base=2 total={rep6_total} esperado={expected_rep}")
        print(f"  rep27: partes={rep27_parts} esperado={expected_rep27_parts} total={rep27_total} esperado={expected_rep}")
        print(f"  O03_20: obtido={orbit20} esperado={expected_orbit}")
        print(f"  O03_40: obtido={orbit40} esperado={expected_orbit}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: orbitas comuns 12p-48 de (2,0)/(4,0) fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
