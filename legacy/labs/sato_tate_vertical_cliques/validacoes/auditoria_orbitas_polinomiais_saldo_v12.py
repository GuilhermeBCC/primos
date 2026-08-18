#!/usr/bin/env python3
"""Auditoria local das quatro orbitas polinomiais finais do saldo v12."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v10 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O01_00": (0, [0]),
    "O02_60": (63, [63]),
    "O03_01": (64, [64, 128, 256]),
    "O05_02": (192, [192, 320, 384]),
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


def domain_size(p: int) -> int:
    return (p - 2) * (p - 3) * (p - 4)


def rep63_power_sum(p: int, chi: list[int]) -> int:
    values = [chi[(t * (t - 1)) % p] for t in range(p) if t % p not in (0, 1)]
    s1 = sum(values)
    s2 = sum(v * v for v in values)
    s3 = sum(v * v * v for v in values)
    return s1**3 - 3 * s1 * s2 + 2 * s3


def rep64_collapsed(p: int, chi: list[int]) -> int:
    outer = 0
    for y in range(p):
        if y % p in (0, 1):
            continue
        inner = sum(chi[(x - y) % p] for x in range(p) if x % p not in (0, 1, y % p))
        outer += inner
    return (p - 4) * outer


def rep192_collapsed(p: int, chi: list[int]) -> int:
    total = 0
    for x in range(p):
        if x % p in (0, 1):
            continue
        allowed = [t for t in range(p) if t % p not in (0, 1, x % p)]
        linear = sum(chi[(x - t) % p] for t in allowed)
        total += linear * linear - len(allowed)
    return total


def run() -> int:
    print("[AUDITORIA_ORBITAS_POLINOMIAIS_SALDO_V12]")
    print("hipotese: as quatro orbitas polinomiais finais fecham por contagens elementares")
    print("arquivo_teorico: teorias/prova_orbitas_polinomiais_saldo_v12_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_polinomiais_saldo_v12.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 local")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))

        expected = {
            "O01_00": domain_size(p),
            "O02_60": 3 * p - 9,
            "O03_01": 6 * p - 24,
            "O05_02": -3 * p * p + 21 * p - 36,
        }
        collapsed = {
            "O01_00": domain_size(p),
            "O02_60": rep63_power_sum(p, chi),
            "O03_01": 3 * rep64_collapsed(p, chi),
            "O05_02": 3 * rep192_collapsed(p, chi),
        }
        rep_expected = {
            0: domain_size(p),
            63: 3 * p - 9,
            64: 2 * p - 8,
            192: -(p - 3) * (p - 4),
        }

        ok = True
        print(f"p={p}")
        for name, (rep, orbit) in ORBITS.items():
            rep_direct = rep_value(rep, p, chi)
            orbit_direct = sum(sums[m] for m in orbit)
            item_ok = (
                rep_direct == rep_expected[rep]
                and orbit_direct == expected[name]
                and collapsed[name] == expected[name]
            )
            ok = ok and item_ok
            print(
                f"  {name}: rep={rep} rep_direto={rep_direct} esperado_rep={rep_expected[rep]} "
                f"colapsado_orbita={collapsed[name]} orbita={orbit_direct} esperado_orbita={expected[name]}"
            )
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: orbitas polinomiais finais do saldo v12 fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
