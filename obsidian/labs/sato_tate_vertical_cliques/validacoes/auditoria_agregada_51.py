#!/usr/bin/env python3
"""Auditoria agregada do bloco (5,1)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v9 import (
    PRIMES,
    chi_table,
    hadamard,
    restricted_pattern_counts,
    signature,
    u_for_prime,
)


ORBITS = {
    "O01": ([95, 183, 317], lambda p, u: -12 - 6 * u),
    "O02": ([111, 187, 318], lambda p, u: -12 - 6 * u),
    "O03": ([119, 125, 159, 189, 287, 311], lambda p, u: 6 * p - 42),
    "O04": ([123, 126, 175, 190, 303, 315], lambda p, u: 6 * p - 42),
}


def aggregate_formula(p: int, u: int) -> int:
    return 12 * p - 108 - 12 * u


def run() -> int:
    print("[AUDITORIA_AGREGADA_51]")
    print("hipotese: as 4 orbitas provadas somam o bloco completo (5,1)")
    print("arquivo_teorico: teorias/prova_agregada_51_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_51.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para agregado, herdando provas locais R3")
    print()

    masks = [mask for orbit, _ in ORBITS.values() for mask in orbit]
    unique_ok = len(masks) == len(set(masks)) == 18
    signature_ok = all(signature(mask) == (5, 1) for mask in masks)

    failures = 0
    print("[cobertura]")
    print(f"masks_total={len(masks)}")
    print(f"masks_unicos={len(set(masks))}")
    print(f"unique_ok={unique_ok}")
    print(f"signature_ok={signature_ok}")
    print()

    for p in PRIMES:
        u = u_for_prime(p)
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        expected_total = aggregate_formula(p, u)
        direct_total = sum(sums[mask] for mask in masks)
        orbit_total = 0
        ok = unique_ok and signature_ok and direct_total == expected_total
        print(f"p={p} u={u}")
        for name, (orbit, formula) in ORBITS.items():
            got = sum(sums[mask] for mask in orbit)
            expected = formula(p, u)
            orbit_total += expected
            orbit_ok = got == expected
            ok = ok and orbit_ok
            print(f"  {name}: obtido={got} esperado={expected}")
        ok = ok and orbit_total == expected_total
        print(f"  soma_orbitas_formula={orbit_total} esperado_total={expected_total}")
        print(f"  direto_18={direct_total} esperado_total={expected_total}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: bloco (5,1) fechado; proximo passo natural e atualizar mapa global v10")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
