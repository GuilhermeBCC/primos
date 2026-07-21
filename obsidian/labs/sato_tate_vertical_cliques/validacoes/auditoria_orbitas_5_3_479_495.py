#!/usr/bin/env python3
"""Auditoria das orbitas (5,3) reps 479 e 495 no dominio restrito D."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]
ORBIT_479 = [479, 503, 509]
ORBIT_495 = [495, 507, 510]


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def u_for_prime(p: int) -> int:
    for a in range(isqrt(p) + 1):
        b2 = p - a * a
        b = isqrt(b2)
        if b * b != b2:
            continue
        if a % 2 == 1 and b % 2 == 0:
            return a * a - b * b
        if b % 2 == 1 and a % 2 == 0:
            return b * b - a * a
    raise ValueError(f"sem representacao p=A^2+B^2 para p={p}")


def a_values(p: int, chi: list[int]) -> list[int]:
    return [
        -sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p))
        for v in range(p)
    ]


def values9(x: int, y: int, z: int) -> tuple[int, ...]:
    return (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)


def mask_product_value(mask: int, vals: tuple[int, ...], p: int, chi: list[int]) -> int:
    prod = 1
    for i, value in enumerate(vals):
        if mask >> i & 1:
            prod = (prod * value) % p
    return chi[prod]


def mask_sum(p: int, chi: list[int], mask: int, restricted: bool) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = values9(x, y, z)
                if restricted and any(v % p == 0 for v in vals):
                    continue
                total += mask_product_value(mask, vals, p, chi)
    return total


def boundary_479_z1(p: int, chi: list[int]) -> int:
    z = 1
    total = 0
    for x in range(p):
        for y in range(p):
            total += mask_product_value(479, values9(x, y, z), p, chi)
    return total


def boundary_formula_2(p: int, chi: list[int]) -> int:
    total = 0
    for v in range(p):
        if v in (0, 1):
            continue
        total += chi[(v * (1 - v)) % p] * (-1 - chi[v])
    return total


def complete_479_decomposition(p: int, chi: list[int], av: list[int]) -> tuple[int, int, int]:
    moment_c = sum(chi[(1 - v) % p] * av[v] for v in range(2, p))
    moment_d = sum(chi[(v * (v - 1)) % p] * av[v] for v in range(2, p))
    return moment_c, moment_d, moment_c + moment_d


def involution_failures_479_to_495(p: int, chi: list[int]) -> int:
    failures = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = values9(x, y, z)
                if any(v % p == 0 for v in vals):
                    continue
                lhs = mask_product_value(479, vals, p, chi)
                rhs_vals = values9((1 - x) % p, (1 - y) % p, (1 - z) % p)
                rhs = mask_product_value(495, rhs_vals, p, chi)
                if lhs != rhs:
                    failures += 1
    return failures


def orbit_sum(p: int, chi: list[int], orbit: list[int]) -> int:
    return sum(mask_sum(p, chi, mask, restricted=True) for mask in orbit)


def run() -> int:
    print("[AUDITORIA_ORBITAS_5_3_479_495]")
    print("hipotese: no dominio restrito D, reps 479 e 495 valem -4-2u e suas orbitas valem -12-6u")
    print("arquivo_teorico: teorias/prova_orbitas_5_3_479_495_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_5_3_479_495.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        av = a_values(p, chi)
        u = u_for_prime(p)

        full_479 = mask_sum(p, chi, 479, restricted=False)
        b1_direct = boundary_479_z1(p, chi)
        b1_formula = boundary_formula_2(p, chi)
        restricted_479 = mask_sum(p, chi, 479, restricted=True)
        restricted_495 = mask_sum(p, chi, 495, restricted=True)
        o479 = orbit_sum(p, chi, ORBIT_479)
        o495 = orbit_sum(p, chi, ORBIT_495)
        moment_c, moment_d, full_decomp = complete_479_decomposition(p, chi, av)
        involution_failures = involution_failures_479_to_495(p, chi)

        rep_target = -4 - 2 * u
        orbit_target = -12 - 6 * u
        ok = (
            full_479 == -2 - 2 * u
            and moment_c == -2
            and moment_d == -2 * u
            and full_decomp == full_479
            and b1_direct == 2
            and b1_formula == 2
            and restricted_479 == rep_target
            and restricted_495 == rep_target
            and o479 == orbit_target
            and o495 == orbit_target
            and involution_failures == 0
        )
        if not ok:
            failures += 1

        print(f"p={p} u={u} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  full_479: obtido={full_479} esperado={-2-2*u}")
        print(f"  momentos: chi(1-v)a_v={moment_c} esperado=-2; chi(v(v-1))a_v={moment_d} esperado={-2*u}")
        print(f"  borda_z1: direta={b1_direct} formula={b1_formula} esperado=2")
        print(f"  rep479_D: obtido={restricted_479} esperado={rep_target}")
        print(f"  rep495_D: obtido={restricted_495} esperado={rep_target}")
        print(f"  orbita479: obtido={o479} esperado={orbit_target}")
        print(f"  orbita495: obtido={o495} esperado={orbit_target}")
        print(f"  involucao_479_para_495_falhas={involution_failures}")
        print()

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: separa soma completa e dominio restrito D; audita borda z=1")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
