#!/usr/bin/env python3
"""Auditoria agregada do bloco (1,2)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v8 import PRIMES, chi_table, hadamard, restricted_pattern_counts, signature


ORBITS = {
    "O01": ([193, 324, 400], lambda p: 3 * p - 21),
    "O02": ([194, 328, 416], lambda p: 3 * p - 21),
    "O03": ([196, 208, 321, 336, 385, 388], lambda p: 12 * p - 48),
    "O04": ([200, 224, 322, 352, 386, 392], lambda p: 12 * p - 48),
}


def aggregate_formula(p: int) -> int:
    return 30 * p - 138


def run() -> int:
    print("[AUDITORIA_AGREGADA_12]")
    print("hipotese: as 4 orbitas provadas somam o bloco completo (1,2)")
    print("arquivo_teorico: teorias/prova_agregada_12_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_12.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para agregado, herdando provas locais R3")
    print()

    masks = [mask for orbit, _ in ORBITS.values() for mask in orbit]
    unique_ok = len(masks) == len(set(masks)) == 18
    signature_ok = all(signature(mask) == (1, 2) for mask in masks)

    failures = 0
    print("[cobertura]")
    print(f"masks_total={len(masks)}")
    print(f"masks_unicos={len(set(masks))}")
    print(f"unique_ok={unique_ok}")
    print(f"signature_ok={signature_ok}")
    print()

    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        expected_total = aggregate_formula(p)
        direct_total = sum(sums[mask] for mask in masks)
        orbit_total = 0
        ok = unique_ok and signature_ok and direct_total == expected_total
        print(f"p={p}")
        for name, (orbit, formula) in ORBITS.items():
            got = sum(sums[mask] for mask in orbit)
            expected = formula(p)
            orbit_total += expected
            ok = ok and got == expected
            print(f"  {name}: obtido={got} esperado={expected}")
        ok = ok and orbit_total == expected_total
        print(f"  soma_orbitas_formula={orbit_total} esperado_total={expected_total}")
        print(f"  direto_18={direct_total} esperado_total={expected_total}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: bloco (1,2) fechado; proximo passo natural e comparar/refinar (5,1)")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
