#!/usr/bin/env python3
"""Auditoria agregada dos blocos extremos (1,0) e (5,0)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v10 import PRIMES, chi_table, hadamard, restricted_pattern_counts, signature


ORBITS_10 = {
    "O01": ([1, 4, 16], lambda p: -3 * p * p + 21 * p - 36),
    "O02": ([2, 8, 32], lambda p: -3 * p * p + 21 * p - 36),
}

ORBITS_50 = {
    "O01": ([31, 55, 61], lambda p: 3 * p - 21),
    "O02": ([47, 59, 62], lambda p: 3 * p - 21),
}


def formula_10(p: int) -> int:
    return -6 * p * p + 42 * p - 72


def formula_50(p: int) -> int:
    return 6 * p - 42


def formula_combined(p: int) -> int:
    return -6 * p * p + 48 * p - 114


def flatten(orbits: dict[str, tuple[list[int], object]]) -> list[int]:
    return [mask for orbit, _ in orbits.values() for mask in orbit]


def run() -> int:
    print("[AUDITORIA_AGREGADA_10_50]")
    print("hipotese: as orbitas provadas somam os blocos completos (1,0) e (5,0)")
    print("arquivo_teorico: teorias/prova_agregada_10_50_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_10_50.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para agregados, herdando provas locais R3")
    print()

    masks10 = flatten(ORBITS_10)
    masks50 = flatten(ORBITS_50)
    masks_all = masks10 + masks50
    unique10_ok = len(masks10) == len(set(masks10)) == 6
    unique50_ok = len(masks50) == len(set(masks50)) == 6
    combined_unique_ok = len(masks_all) == len(set(masks_all)) == 12
    signature10_ok = all(signature(mask) == (1, 0) for mask in masks10)
    signature50_ok = all(signature(mask) == (5, 0) for mask in masks50)

    print("[cobertura]")
    print(f"masks10_total={len(masks10)}")
    print(f"masks10_unicos={len(set(masks10))}")
    print(f"masks50_total={len(masks50)}")
    print(f"masks50_unicos={len(set(masks50))}")
    print(f"masks_combinados_total={len(masks_all)}")
    print(f"masks_combinados_unicos={len(set(masks_all))}")
    print(f"unique10_ok={unique10_ok}")
    print(f"unique50_ok={unique50_ok}")
    print(f"combined_unique_ok={combined_unique_ok}")
    print(f"signature10_ok={signature10_ok}")
    print(f"signature50_ok={signature50_ok}")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        direct10 = sum(sums[mask] for mask in masks10)
        direct50 = sum(sums[mask] for mask in masks50)
        direct_combined = sum(sums[mask] for mask in masks_all)
        orbit_total10 = 0
        orbit_total50 = 0
        ok = (
            unique10_ok
            and unique50_ok
            and combined_unique_ok
            and signature10_ok
            and signature50_ok
            and direct10 == formula_10(p)
            and direct50 == formula_50(p)
            and direct_combined == formula_combined(p)
        )
        print(f"p={p}")
        print("  [(1,0)]")
        for name, (orbit, formula) in ORBITS_10.items():
            got = sum(sums[mask] for mask in orbit)
            expected = formula(p)
            orbit_total10 += expected
            ok = ok and got == expected
            print(f"    {name}: obtido={got} esperado={expected}")
        print("  [(5,0)]")
        for name, (orbit, formula) in ORBITS_50.items():
            got = sum(sums[mask] for mask in orbit)
            expected = formula(p)
            orbit_total50 += expected
            ok = ok and got == expected
            print(f"    {name}: obtido={got} esperado={expected}")
        ok = ok and orbit_total10 == formula_10(p) and orbit_total50 == formula_50(p)
        print(f"  soma_orbitas_10={orbit_total10} esperado10={formula_10(p)} direto10={direct10}")
        print(f"  soma_orbitas_50={orbit_total50} esperado50={formula_50(p)} direto50={direct50}")
        print(f"  combinado={direct_combined} esperado_combinado={formula_combined(p)}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: blocos (1,0) e (5,0) fechados; proximo passo natural e mapa v12")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
