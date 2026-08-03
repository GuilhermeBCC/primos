#!/usr/bin/env python3
"""Auditoria agregada do bloco (2,2)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v5 import PRIMES, chi_table, hadamard, restricted_pattern_counts, signature


ORBITS = {
    "O01": ([195, 332, 432], lambda p: 9 * p - 27),
    "O02": ([197, 209, 325, 340, 401, 404], lambda p: 12 * p - 48),
    "O03": ([198, 210, 329, 344, 417, 420], lambda p: 6 * p - 42),
    "O04": ([201, 225, 326, 356, 402, 408], lambda p: 6 * p - 42),
    "O05": ([202, 226, 330, 360, 418, 424], lambda p: 12 * p - 48),
    "O06": ([204, 240, 323, 368, 387, 396], lambda p: 6 * p - 42),
    "O07": ([212, 337, 389], lambda p: -3 * p * p + 21 * p - 36),
    "O08": ([216, 228, 338, 353, 390, 393], lambda p: 12 * p - 48),
    "O09": ([232, 354, 394], lambda p: -3 * p * p + 21 * p - 36),
}


def run() -> int:
    print("[AUDITORIA_AGREGADA_22]")
    print("hipotese: as 9 orbitas provadas somam o bloco completo (2,2)")
    print("arquivo_teorico: teorias/prova_agregada_22_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregada_22.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 para agregado, herdando provas locais R3")
    print()

    masks = [mask for orbit, _ in ORBITS.values() for mask in orbit]
    unique_ok = len(masks) == len(set(masks)) == 45
    signature_ok = all(signature(mask) == (2, 2) for mask in masks)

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
        expected_total = -6 * p * p + 105 * p - 369
        direct_total = sum(sums[mask] for mask in masks)
        orbit_total = 0
        ok = unique_ok and signature_ok and direct_total == expected_total
        print(f"p={p}")
        for name, (orbit, formula) in ORBITS.items():
            got = sum(sums[mask] for mask in orbit)
            expected = formula(p)
            orbit_total += expected
            orbit_ok = got == expected
            ok = ok and orbit_ok
            print(f"  {name}: obtido={got} esperado={expected}")
        ok = ok and orbit_total == expected_total
        print(f"  soma_orbitas_formula={orbit_total} esperado_total={expected_total}")
        print(f"  direto_45={direct_total} esperado_total={expected_total}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: bloco (2,2) fechado; proximo passo natural e atualizar mapa global")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
