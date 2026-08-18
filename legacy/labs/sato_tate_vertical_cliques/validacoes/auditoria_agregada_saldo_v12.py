#!/usr/bin/env python3
"""Auditoria agregada dos 11 masks finais do saldo v12."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v10 import PRIMES, chi_table, hadamard, restricted_pattern_counts, u_for_prime


ORBITS_SALDO_V12 = {
    "O01_00": ([0], lambda p, u: p**3 - 9 * p * p + 26 * p - 24),
    "O02_60": ([63], lambda p, u: 3 * p - 9),
    "O03_01": ([64, 128, 256], lambda p, u: 6 * p - 24),
    "O04_61": ([127, 191, 319], lambda p, u: -12 - 6 * u),
    "O05_02": ([192, 320, 384], lambda p, u: -3 * p * p + 21 * p - 36),
}


SALDO_V12_MASKS = [mask for orbit, _ in ORBITS_SALDO_V12.values() for mask in orbit]


def formula_saldo_v12(p: int, u: int) -> int:
    return p**3 - 12 * p * p + 56 * p - 105 - 6 * u


def run() -> int:
    print("[AUDITORIA_AGREGADA_SALDO_V12]")
    print("hipotese: as cinco orbitas provadas somam exatamente os 11 masks finais do saldo v12")
    print("arquivo_teorico: teorias/prova_agregada_saldo_v12_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_saldo_v12.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 agregado, herdando provas locais R3")
    print()

    unique_ok = len(SALDO_V12_MASKS) == len(set(SALDO_V12_MASKS)) == 11
    print("[cobertura]")
    print(f"masks_total={len(SALDO_V12_MASKS)}")
    print(f"masks_unicos={len(set(SALDO_V12_MASKS))}")
    print(f"masks={sorted(SALDO_V12_MASKS)}")
    print(f"unique_ok={unique_ok}")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        direct_total = sum(sums[m] for m in SALDO_V12_MASKS)
        orbit_total = 0
        ok = unique_ok and direct_total == formula_saldo_v12(p, u)
        print(f"p={p} u={u}")
        for name, (orbit, formula) in ORBITS_SALDO_V12.items():
            got = sum(sums[m] for m in orbit)
            expected = formula(p, u)
            orbit_total += expected
            ok = ok and got == expected
            print(f"  {name}: obtido={got} esperado={expected}")
        ok = ok and orbit_total == formula_saldo_v12(p, u)
        print(f"  soma_orbitas={orbit_total} direto={direct_total} esperado={formula_saldo_v12(p, u)}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: saldo v12 fechado; proximo passo natural e auditoria final dos 512 masks")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
