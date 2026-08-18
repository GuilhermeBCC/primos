#!/usr/bin/env python3
"""Auditoria agregada do bloco (1,1)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v7 import PRIMES, chi_table, hadamard, restricted_pattern_counts, signature


ORBITS = {
    "O01": ([65, 68, 129, 144, 260, 272], lambda p: -6 * p * p + 42 * p - 72),
    "O02": ([66, 72, 130, 160, 264, 288], lambda p: -6 * p * p + 42 * p - 72),
    "O03": ([80, 132, 257], lambda p: 6 * p - 24),
    "O04": ([96, 136, 258], lambda p: 6 * p - 24),
}


def aggregate_formula(p: int) -> int:
    return -12 * p * p + 96 * p - 192


def run() -> int:
    print("[AUDITORIA_AGREGADA_11]")
    print("hipotese: as 4 orbitas provadas somam o bloco completo (1,1)")
    print("arquivo_teorico: teorias/prova_agregada_11_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_11.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para agregado, herdando provas locais R3")
    print()

    masks = [mask for orbit, _ in ORBITS.values() for mask in orbit]
    unique_ok = len(masks) == len(set(masks)) == 18
    signature_ok = all(signature(mask) == (1, 1) for mask in masks)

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
    print("observacoes: bloco (1,1) fechado; proximo passo natural e atualizar mapa global")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
