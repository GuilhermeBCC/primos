#!/usr/bin/env python3
"""Auditoria das orbitas unitarias do triangulo com bordas."""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]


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


def values9(x: int, y: int, z: int) -> tuple[int, ...]:
    return (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)


def mask_value(mask: int, vals: tuple[int, ...], p: int, chi: list[int]) -> int:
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
                total += mask_value(mask, vals, p, chi)
    return total


def components_448(p: int, chi: list[int]) -> tuple[list[int], int, int]:
    parts = [0, 0, 0]
    total = 0
    failures = 0
    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue
            outer = chi[(x - y) % p]
            got = sum(chi[((x - z) * (y - z)) % p] for z in range(p) if z not in (0, 1, x, y))
            terms = [-1, -chi[(x * y) % p], -chi[((x - 1) * (y - 1)) % p]]
            if got != sum(terms):
                failures += 1
            for i, term in enumerate(terms):
                parts[i] += outer * term
            total += outer * got
    return parts, total, failures


def a_values(p: int, chi: list[int]) -> list[int]:
    return [
        -sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p))
        for v in range(p)
    ]


def moment_twisted(p: int, chi: list[int], av: list[int]) -> int:
    return sum(chi[(v * (v - 1)) % p] * av[v] for v in range(p))


def boundary_469(p: int, chi: list[int], which: str) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                if which == "x" and x != 1:
                    continue
                if which == "y" and y != 1:
                    continue
                if which == "z" and z != 1:
                    continue
                total += mask_value(469, values9(x, y, z), p, chi)
    return total


def translation_failures_469_to_490(p: int, chi: list[int]) -> int:
    failures = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = values9(x, y, z)
                if any(v % p == 0 for v in vals):
                    continue
                lhs = mask_value(469, vals, p, chi)
                rhs_vals = values9((x + 1) % p, (y + 1) % p, (z + 1) % p)
                rhs = mask_value(490, rhs_vals, p, chi)
                if lhs != rhs:
                    failures += 1
    return failures


def run() -> int:
    print("[AUDITORIA_ORBITAS_UNITARIAS_TRIANGULO_BORDAS]")
    print("hipotese: reps 448=-6, 469=2u(p-4), 490=2u(p-4) no dominio D")
    print("arquivo_teorico: teorias/prova_orbitas_unitarias_triangulo_bordas_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_unitarias_triangulo_bordas.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        av = a_values(p, chi)
        parts448, total448, fail448 = components_448(p, chi)
        full469 = mask_sum(p, chi, 469, restricted=False)
        d448 = mask_sum(p, chi, 448, restricted=True)
        d469 = mask_sum(p, chi, 469, restricted=True)
        d490 = mask_sum(p, chi, 490, restricted=True)
        boundaries = [boundary_469(p, chi, axis) for axis in ("x", "y", "z")]
        transl_fail = translation_failures_469_to_490(p, chi)
        moment = moment_twisted(p, chi, av)

        ok = (
            parts448 == [-2, -2, -2]
            and total448 == -6
            and fail448 == 0
            and d448 == -6
            and moment == -2 * u
            and full469 == 2 * u * (p - 1)
            and boundaries == [2 * u, 2 * u, 2 * u]
            and d469 == 2 * u * (p - 4)
            and d490 == 2 * u * (p - 4)
            and transl_fail == 0
        )
        if not ok:
            failures += 1

        print(f"p={p} u={u} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  rep448 partes={parts448} total={total448} D={d448} esperado=-6 inner_falhas={fail448}")
        print(f"  momento=sum chi(v(v-1))a_v obtido={moment} esperado={-2*u}")
        print(f"  rep469_full={full469} esperado={2*u*(p-1)}")
        print(f"  bordas_469={boundaries} esperado={[2*u, 2*u, 2*u]}")
        print(f"  rep469_D={d469} esperado={2*u*(p-4)}")
        print(f"  rep490_D={d490} esperado={2*u*(p-4)}")
        print(f"  translacao_469_para_490_falhas={transl_fail}")
        print()

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: orbitas unitarias triangulo/bordas fechadas")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
