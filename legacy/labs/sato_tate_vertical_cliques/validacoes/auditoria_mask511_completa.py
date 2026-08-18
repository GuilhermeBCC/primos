#!/usr/bin/env python3
"""
Auditoria independente da prova da mask completa 511.

Escopo: primos p == 1 mod 4.
"""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]


def chi_table(p: int) -> list[int]:
    chi = [0] * p
    for x in range(1, p):
        chi[(x * x) % p] = 1
    for x in range(1, p):
        if chi[x] == 0:
            chi[x] = -1
    return chi


def inv(a: int, p: int) -> int:
    return pow(a % p, p - 2, p)


def u_for_prime(p: int) -> int:
    for a in range(1, int(p**0.5) + 1):
        b2 = p - a * a
        b = int(b2**0.5)
        if b * b == b2 and a % 2 == 1:
            return a * a - b * b
    raise ValueError(f"nao achei u para p={p}")


def a_values(p: int, chi: list[int]) -> list[int]:
    vals = []
    for lam in range(p):
        s = 0
        for t in range(p):
            s += chi[(t * (t - 1) * (t - lam)) % p]
        vals.append(-s)
    return vals


def mask511_direct(p: int, chi: list[int]) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            xy_part = (x * (x - 1) * y * (y - 1) * (x - y)) % p
            if xy_part == 0:
                continue
            for z in range(p):
                prod = (
                    xy_part
                    * z
                    * (z - 1)
                    * (x - z)
                    * (y - z)
                ) % p
                total += chi[prod]
    return total


def j_sum(p: int, chi: list[int]) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            total += chi[(x * (x - 1) * y * (y - 1) * (x - y)) % p]
    return total


def quartic_fiber_audit(p: int, chi: list[int], av: list[int]) -> tuple[int, int]:
    checked = 0
    failures = 0
    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1) or y == x:
                continue
            lam = (x * (1 - y) * inv(x - y, p)) % p
            got = 0
            for z in range(p):
                got += chi[(z * (z - 1) * (z - x) * (z - y)) % p]
            expected = -1 - chi[(x - y) % p] * av[lam]
            checked += 1
            if got != expected:
                failures += 1
    return checked, failures


def cross_ratio_fiber_audit(p: int, chi: list[int]) -> tuple[int, int, int]:
    checked = 0
    failures = 0
    total_weight = 0
    for lam in range(p):
        if lam in (0, 1):
            continue
        fiber = []
        for x in range(p):
            if x in (0, 1, lam):
                continue
            y = (x * (1 - lam) * inv(x - lam, p)) % p
            fiber.append((x, y))

            back = (x * (1 - y) * inv(x - y, p)) % p
            weight = chi[(x * (x - 1) * y * (y - 1)) % p]
            expected_weight = chi[(lam * (lam - 1)) % p]
            checked += 1
            total_weight += weight

            if y in (0, 1) or y == x or back != lam or weight != expected_weight:
                failures += 1

        if len(fiber) != p - 3:
            failures += 1
    return checked, failures, total_weight


def weighted_moment(p: int, chi: list[int], av: list[int]) -> int:
    return sum(chi[(lam * (lam - 1)) % p] * av[lam] for lam in range(p))


def run() -> int:
    print("[VALIDACAO]")
    print("hipotese: mask 511 vale S_511(p)=2u(p-4) para p == 1 mod 4")
    print("arquivo_teorico: teorias/prova_mask511_completa_v1.md")
    print("arquivo_teste: validacoes/auditoria_mask511_completa.py")
    print(f"primos: {PRIMES}")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        av = a_values(p, chi)
        u = u_for_prime(p)

        direct = mask511_direct(p, chi)
        target = 2 * u * (p - 4)

        j = j_sum(p, chi)
        moment = weighted_moment(p, chi, av)
        decomposition = -j - (p - 3) * moment

        quartic_checked, quartic_failures = quartic_fiber_audit(p, chi, av)
        fiber_checked, fiber_failures, total_weight = cross_ratio_fiber_audit(p, chi)

        expected_total_weight = (p - 3) * sum(
            chi[(lam * (lam - 1)) % p] for lam in range(p)
        )

        ok = (
            direct == target
            and j == 2 * u
            and moment == -2 * u
            and decomposition == target
            and quartic_failures == 0
            and fiber_failures == 0
            and total_weight == expected_total_weight
        )
        status = "PASSOU" if ok else "FALHOU"
        if not ok:
            failures += 1

        print(f"p={p} u={u} status={status}")
        print(f"  S_511 direto: obtido={direct} esperado={target}")
        print(f"  J: obtido={j} esperado={2*u}")
        print(f"  M=sum chi(lambda(lambda-1))a_lambda: obtido={moment} esperado={-2*u}")
        print(f"  decomposicao=-J-(p-3)M: obtido={decomposition} esperado={target}")
        print(f"  quartica: pares={quartic_checked} falhas={quartic_failures}")
        print(f"  fibras: pontos={fiber_checked} falhas={fiber_failures}")
        print()

    final_status = "PASSOU" if failures == 0 else "FALHOU"
    print(f"status_global: {final_status}")
    print("nivel_rigor: R3")
    print("observacoes: auditoria ponto a ponto da decomposicao por cross-ratio")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
