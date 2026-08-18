#!/usr/bin/env python3
"""Valida formulas de Katre-Rajwade 1987 para numeros ciclotomicos de ordem 4.

Escopo: caso q=p primo, p == 1 mod 4. A validacao compara as formulas do
Teorema 1, lidas nas paginas 52-53, com a contagem direta:

    (i,j) = #{x in C_i : x + 1 in C_j},

onde C_i = <v^4> v^i e v e o gerador usado para fixar o sinal de t por
v^((p-1)/4) == s/t (mod p).
"""

from __future__ import annotations

from math import isqrt


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101]


def prime_factors(n: int) -> list[int]:
    factors = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return factors


def primitive_root(p: int) -> int:
    factors = prime_factors(p - 1)
    for g in range(2, p):
        if all(pow(g, (p - 1) // factor, p) != 1 for factor in factors):
            return g
    raise ValueError(f"nao achou gerador para p={p}")


def representation_s_t0(p: int) -> tuple[int, int]:
    for s in range(-isqrt(p), isqrt(p) + 1):
        t2 = p - s * s
        t = isqrt(t2)
        if t * t == t2 and s % 4 == 1:
            return s, t
    raise ValueError(f"nao achou p=s^2+t^2 com s=1 mod 4 para p={p}")


def discrete_logs(p: int, generator: int) -> dict[int, int]:
    logs = {}
    x = 1
    for exponent in range(p - 1):
        logs[x] = exponent
        x = (x * generator) % p
    return logs


def cyclotomic_counts_order4(p: int, generator: int) -> dict[tuple[int, int], int]:
    logs = discrete_logs(p, generator)
    counts = {(i, j): 0 for i in range(4) for j in range(4)}
    for x, exponent in logs.items():
        y = (x + 1) % p
        if y == 0:
            continue
        counts[(exponent % 4, logs[y] % 4)] += 1
    return counts


def signed_s_t(p: int, generator: int) -> tuple[int, int]:
    s, t0 = representation_s_t0(p)
    f = (p - 1) // 4
    target = (s * pow(pow(generator, f, p), -1, p)) % p
    if target == t0 % p:
        return s, t0
    if target == (-t0) % p:
        return s, -t0
    raise AssertionError(f"sinal de t incompativel para p={p}, gerador={generator}")


def katre_rajwade_formula_order4(p: int, generator: int) -> dict[tuple[int, int], int]:
    q = p
    f = (p - 1) // 4
    s, t = signed_s_t(p, generator)
    values: dict[tuple[int, int], int] = {}

    if f % 2 == 0:
        for key in [(0, 0)]:
            values[key] = (q - 11 - 6 * s) // 16
        for key in [(0, 1), (1, 0), (3, 3)]:
            values[key] = (q - 3 + 2 * s + 4 * t) // 16
        for key in [(0, 2), (2, 0), (2, 2)]:
            values[key] = (q - 3 + 2 * s) // 16
        for key in [(0, 3), (3, 0), (1, 1)]:
            values[key] = (q - 3 + 2 * s - 4 * t) // 16
        for key in [(1, 2), (2, 1), (1, 3), (3, 1), (2, 3), (3, 2)]:
            values[key] = (q + 1 - 2 * s) // 16
    else:
        for key in [(0, 0), (2, 0), (2, 2)]:
            values[key] = (q - 7 + 2 * s) // 16
        for key in [(0, 1), (1, 3), (3, 2)]:
            values[key] = (q + 1 + 2 * s - 4 * t) // 16
        for key in [(0, 2)]:
            values[key] = (q + 1 - 6 * s) // 16
        for key in [(0, 3), (1, 2), (3, 1)]:
            values[key] = (q + 1 + 2 * s + 4 * t) // 16
        for key in [(1, 0), (1, 1), (2, 1), (2, 3), (3, 0), (3, 3)]:
            values[key] = (q - 3 - 2 * s) // 16

    return values


def run() -> int:
    print("[VALIDACAO_KATRE_RAJWADE_ORDEM4]")
    print("hipotese: formulas de Katre-Rajwade 1987 para numeros ciclotomicos de ordem 4 batem com contagem direta em F_p")
    print("arquivo_teorico: referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md")
    print("arquivo_teste: validacoes/validacao_katre_rajwade_ordem4.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1 bibliografico/computacional")
    print()

    failures = 0
    for p in PRIMES:
        generator = primitive_root(p)
        s, t = signed_s_t(p, generator)
        direct = cyclotomic_counts_order4(p, generator)
        expected = katre_rajwade_formula_order4(p, generator)
        diffs = [(key, direct[key], expected[key]) for key in sorted(expected) if direct[key] != expected[key]]
        status = "PASSOU" if not diffs else "FALHOU"
        print(f"[p={p}]")
        print(f"gerador_v: {generator}")
        print(f"f=(p-1)/4: {(p - 1) // 4}")
        print(f"s: {s}")
        print(f"t: {t}")
        print(f"status: {status}")
        if diffs:
            failures += 1
            print(f"diferencas: {diffs}")
        else:
            print("diferencas: []")
        print()

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("limite: valida q=p; nao valida extensoes p^n nem transforma J(p)=2u diretamente em Phi_2")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
