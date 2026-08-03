#!/usr/bin/env python3
"""Auditoria das orbitas quadraticas O07/O09 da assinatura (2,2)."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v5 import PRIMES, chi_table, hadamard, restricted_pattern_counts


ORBITS = {
    "O07": [212, 337, 389],
    "O09": [232, 354, 394],
}


def component_rep212(p: int, chi: list[int]) -> tuple[int, int, int, int, int]:
    sum_a = 0
    sum_b = 0
    total = 0
    failures = 0
    for x in range(p):
        if x in (0, 1):
            continue
        expected_a_for_x = -1 - chi[(x - 1) % p]
        got_a_for_x = 0
        for y in range(p):
            if y in (0, 1, x):
                continue
            a = chi[(y * (x - y)) % p]
            got_a_for_x += a

            inner = 0
            for z in range(p):
                if z in (0, 1, x, y):
                    continue
                inner += chi[(z * (x - z)) % p]
            expected_inner = -1 - chi[(x - 1) % p] - a
            if inner != expected_inner:
                failures += 1
            total += a * inner
            sum_a += a
            sum_b += a * chi[(x - 1) % p]
        if got_a_for_x != expected_a_for_x:
            failures += 1
    return sum_a, sum_b, total, -(p - 3), failures


def component_rep232(p: int, chi: list[int]) -> tuple[int, int, int, int, int]:
    sum_c = 0
    sum_b = 0
    total = 0
    failures = 0
    for x in range(p):
        if x in (0, 1):
            continue
        expected_c_for_x = -1 - chi[x % p]
        got_c_for_x = 0
        for y in range(p):
            if y in (0, 1, x):
                continue
            c = chi[((y - 1) * (x - y)) % p]
            got_c_for_x += c

            inner = 0
            for z in range(p):
                if z in (0, 1, x, y):
                    continue
                inner += chi[((z - 1) * (x - z)) % p]
            expected_inner = -1 - chi[x % p] - c
            if inner != expected_inner:
                failures += 1
            total += c * inner
            sum_c += c
            sum_b += c * chi[x % p]
        if got_c_for_x != expected_c_for_x:
            failures += 1
    return sum_c, sum_b, total, -(p - 3), failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_22_QUADRATICAS]")
    print("hipotese: O07/O09 da assinatura (2,2) valem -3p^2+21p-36")
    print("arquivo_teorico: teorias/prova_orbitas_22_quadraticas_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_22_quadraticas.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        rep_target = -(p - 3) * (p - 4)
        orbit_target = -3 * p * p + 21 * p - 36

        a_sum, a_twist, rep212, a_target, fail212 = component_rep212(p, chi)
        c_sum, c_twist, rep232, c_target, fail232 = component_rep232(p, chi)
        o07_direct = sum(sums[m] for m in ORBITS["O07"])
        o09_direct = sum(sums[m] for m in ORBITS["O09"])

        ok = (
            a_sum == a_target
            and a_twist == a_target
            and rep212 == rep_target
            and sums[212] == rep_target
            and o07_direct == orbit_target
            and fail212 == 0
            and c_sum == c_target
            and c_twist == c_target
            and rep232 == rep_target
            and sums[232] == rep_target
            and o09_direct == orbit_target
            and fail232 == 0
        )
        print(f"p={p} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  rep212_componentes: sum_A={a_sum} twist={a_twist} esperado={a_target}")
        print(f"  rep212={rep212} D={sums[212]} esperado={rep_target}")
        print(f"  O07_direto={o07_direct} esperado={orbit_target}")
        print(f"  rep212_falhas_internas={fail212}")
        print(f"  rep232_componentes: sum_C={c_sum} twist={c_twist} esperado={c_target}")
        print(f"  rep232={rep232} D={sums[232]} esperado={rep_target}")
        print(f"  O09_direto={o09_direct} esperado={orbit_target}")
        print(f"  rep232_falhas_internas={fail232}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: orbitas quadraticas (2,2) fechadas; cada representante vale -(p-3)(p-4)")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
