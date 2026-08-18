#!/usr/bin/env python3
"""Auditoria da orbita quadratica O03 do bloco L0."""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]
ORBIT = [70, 73, 146, 161, 280, 292]
OTHER_21_ORBITS_TOTAL = lambda p: 60 * p - 294
SIG_21_TOTAL = lambda p: -6 * p * p + 102 * p - 366


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def values9(x: int, y: int, z: int) -> tuple[int, ...]:
    return (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)


def restricted_pattern_counts(p: int, chi: list[int]) -> list[int]:
    counts = [0] * 512
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = values9(x, y, z)
                if any(value % p == 0 for value in vals):
                    continue
                pattern = 0
                for i, value in enumerate(vals):
                    if chi[value % p] == -1:
                        pattern |= 1 << i
                counts[pattern] += 1
    return counts


def hadamard(values: list[int]) -> list[int]:
    out = values[:]
    step = 1
    while step < len(out):
        for start in range(0, len(out), 2 * step):
            for i in range(start, start + step):
                a = out[i]
                b = out[i + step]
                out[i] = a + b
                out[i + step] = a - b
        step *= 2
    return out


def signature(mask: int) -> tuple[int, int]:
    vertex = sum(1 for bit in range(6) if mask >> bit & 1)
    pair = sum(1 for bit in range(6, 9) if mask >> bit & 1)
    return vertex, pair


def component_rep70(p: int, chi: list[int]) -> tuple[int, int, int, int]:
    external = 0
    total = 0
    failures = 0
    for y in range(p):
        if y in (0, 1):
            continue
        inner = 0
        for x in range(p):
            if x in (0, 1, y):
                continue
            inner += chi[((x - 1) * y * (x - y)) % p]
        expected_inner = -1 - chi[y % p]
        if inner != expected_inner:
            failures += 1
        external += inner
        total += (p - 4) * inner
    return external, total, -(p - 3), failures


def run() -> int:
    print("[AUDITORIA_ORBITA_QUADRATICA_L0_O03]")
    print("hipotese: O03 do refino L0 vale -6p^2+42p-72")
    print("arquivo_teorico: teorias/prova_orbita_quadratica_l0_o03_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbita_quadratica_l0_o03.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        sums = hadamard(restricted_pattern_counts(p, chi))

        external, rep_total, external_target, inner_failures = component_rep70(p, chi)
        rep_target = -(p - 3) * (p - 4)
        orbit_target = -6 * p * p + 42 * p - 72
        orbit_direct = sum(sums[m] for m in ORBIT)
        sig21_direct = sum(sums[m] for m in range(512) if signature(m) == (2, 1))
        by_difference = sig21_direct - OTHER_21_ORBITS_TOTAL(p)

        ok = (
            external == external_target
            and rep_total == rep_target
            and sums[70] == rep_target
            and orbit_direct == orbit_target
            and sig21_direct == SIG_21_TOTAL(p)
            and by_difference == orbit_target
            and inner_failures == 0
        )

        print(f"p={p} status={'PASSOU' if ok else 'FALHOU'}")
        print(f"  externo_rep70={external} esperado={external_target}")
        print(f"  rep70={rep_total} D={sums[70]} esperado={rep_target}")
        print(f"  O03_direto={orbit_direct} esperado={orbit_target}")
        print(f"  sig21_direto={sig21_direct} esperado={SIG_21_TOTAL(p)}")
        print(f"  O03_por_diferenca={by_difference} esperado={orbit_target}")
        print(f"  inner_falhas={inner_failures}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: orbita quadratica O03 do bloco L0 fechada")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
