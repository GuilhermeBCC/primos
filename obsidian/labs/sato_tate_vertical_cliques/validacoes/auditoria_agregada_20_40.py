#!/usr/bin/env python3
"""Auditoria agregada dos blocos (2,0) e (4,0)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v10 import PRIMES, chi_table, hadamard, restricted_pattern_counts, signature


ORBITS_20 = {
    "O01": ([3, 12, 48], lambda p: -3 * p * p + 21 * p - 36),
    "O02": ([5, 17, 20], lambda p: -3 * p * p + 21 * p - 36),
    "O03": ([6, 9, 18, 24, 33, 36], lambda p: 12 * p - 48),
    "O04": ([10, 34, 40], lambda p: -3 * p * p + 21 * p - 36),
}

ORBITS_40 = {
    "O01": ([15, 51, 60], lambda p: -3 * p * p + 21 * p - 36),
    "O02": ([23, 29, 53], lambda p: 3 * p - 21),
    "O03": ([27, 30, 39, 45, 54, 57], lambda p: 12 * p - 48),
    "O04": ([43, 46, 58], lambda p: 3 * p - 21),
}


def formula_20(p: int) -> int:
    return -9 * p * p + 75 * p - 156


def formula_40(p: int) -> int:
    return -3 * p * p + 39 * p - 126


def formula_combined(p: int) -> int:
    return -12 * p * p + 114 * p - 282


def flatten(orbits: dict[str, tuple[list[int], object]]) -> list[int]:
    return [mask for orbit, _ in orbits.values() for mask in orbit]


def run() -> int:
    print("[AUDITORIA_AGREGADA_20_40]")
    print("hipotese: as orbitas provadas somam os blocos completos (2,0) e (4,0)")
    print("arquivo_teorico: teorias/prova_agregada_20_40_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_20_40.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para agregados, herdando provas locais R3")
    print()

    masks20 = flatten(ORBITS_20)
    masks40 = flatten(ORBITS_40)
    masks_all = masks20 + masks40
    unique20_ok = len(masks20) == len(set(masks20)) == 15
    unique40_ok = len(masks40) == len(set(masks40)) == 15
    combined_unique_ok = len(masks_all) == len(set(masks_all)) == 30
    signature20_ok = all(signature(mask) == (2, 0) for mask in masks20)
    signature40_ok = all(signature(mask) == (4, 0) for mask in masks40)

    print("[cobertura]")
    print(f"masks20_total={len(masks20)}")
    print(f"masks20_unicos={len(set(masks20))}")
    print(f"masks40_total={len(masks40)}")
    print(f"masks40_unicos={len(set(masks40))}")
    print(f"masks_combinados_total={len(masks_all)}")
    print(f"masks_combinados_unicos={len(set(masks_all))}")
    print(f"unique20_ok={unique20_ok}")
    print(f"unique40_ok={unique40_ok}")
    print(f"combined_unique_ok={combined_unique_ok}")
    print(f"signature20_ok={signature20_ok}")
    print(f"signature40_ok={signature40_ok}")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        direct20 = sum(sums[mask] for mask in masks20)
        direct40 = sum(sums[mask] for mask in masks40)
        direct_combined = sum(sums[mask] for mask in masks_all)
        orbit_total20 = 0
        orbit_total40 = 0
        ok = (
            unique20_ok
            and unique40_ok
            and combined_unique_ok
            and signature20_ok
            and signature40_ok
            and direct20 == formula_20(p)
            and direct40 == formula_40(p)
            and direct_combined == formula_combined(p)
        )
        print(f"p={p}")
        print("  [(2,0)]")
        for name, (orbit, formula) in ORBITS_20.items():
            got = sum(sums[mask] for mask in orbit)
            expected = formula(p)
            orbit_total20 += expected
            ok = ok and got == expected
            print(f"    {name}: obtido={got} esperado={expected}")
        print("  [(4,0)]")
        for name, (orbit, formula) in ORBITS_40.items():
            got = sum(sums[mask] for mask in orbit)
            expected = formula(p)
            orbit_total40 += expected
            ok = ok and got == expected
            print(f"    {name}: obtido={got} esperado={expected}")
        ok = ok and orbit_total20 == formula_20(p) and orbit_total40 == formula_40(p)
        print(f"  soma_orbitas_20={orbit_total20} esperado20={formula_20(p)} direto20={direct20}")
        print(f"  soma_orbitas_40={orbit_total40} esperado40={formula_40(p)} direto40={direct40}")
        print(f"  combinado={direct_combined} esperado_combinado={formula_combined(p)}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: blocos (2,0) e (4,0) fechados; proximo passo natural e mapa v11")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
