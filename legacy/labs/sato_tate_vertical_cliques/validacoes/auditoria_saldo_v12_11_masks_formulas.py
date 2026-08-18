#!/usr/bin/env python3
"""Auditoria explicita das formulas refinadas para os 11 masks do saldo v12."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v10 import PRIMES, chi_table, hadamard, restricted_pattern_counts, u_for_prime


ORBITS = {
    "O01_00": ([0], lambda p, u: p**3 - 9 * p * p + 26 * p - 24),
    "O02_60": ([63], lambda p, u: 3 * p - 9),
    "O03_01": ([64, 128, 256], lambda p, u: 6 * p - 24),
    "O04_61": ([127, 191, 319], lambda p, u: -12 - 6 * u),
    "O05_02": ([192, 320, 384], lambda p, u: -3 * p * p + 21 * p - 36),
}


UNRESOLVED_MASKS = [mask for orbit, _ in ORBITS.values() for mask in orbit]


def formula_total(p: int, u: int) -> int:
    return p**3 - 12 * p * p + 56 * p - 105 - 6 * u


def run() -> int:
    print("[AUDITORIA_SALDO_V12_11_MASKS_FORMULAS]")
    print("hipotese: formulas do refino do saldo v12 passam em escala independente de 14 primos")
    print("arquivo_teorico: teorias/refino_saldo_v12_11_masks_v1_beta.md")
    print("arquivo_teste: validacoes/auditoria_saldo_v12_11_masks_formulas.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R2 experimental; ainda nao e prova local")
    print()

    print("[cobertura]")
    print(f"masks_total={len(UNRESOLVED_MASKS)}")
    print(f"masks_unicos={len(set(UNRESOLVED_MASKS))}")
    print(f"masks={sorted(UNRESOLVED_MASKS)}")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        direct_total = sum(sums[m] for m in UNRESOLVED_MASKS)
        expected_total = formula_total(p, u)
        ok = direct_total == expected_total
        print(f"p={p} u={u}")
        for name, (orbit, formula) in ORBITS.items():
            got = sum(sums[m] for m in orbit)
            expected = formula(p, u)
            ok = ok and got == expected
            print(f"  {name}: masks={orbit} obtido={got} esperado={expected}")
        print(f"  saldo_total={direct_total} esperado_total={expected_total}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: formulas do saldo v12 validadas; orbita O04_61 ainda exige prova aritmetica com u")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
