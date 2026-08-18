#!/usr/bin/env python3
"""Compara J=2u com a soma de Jacobsthal Phi_2(a;p^2).

Katre-Rajwade 1987 usam a soma de Jacobsthal

  Phi_2(a;q) = sum_x chi_q(x(x^2+a)).

Para q=p^2 e p=a0^2+b0^2, o parametro de ordem 4 `s` tem a forma
`a0^2-b0^2`, isto e, o `u` do lab. Pelo resultado classico citado por eles,
espera-se que a classe "quadrado mas nao quarta potencia" tenha valor `2u`.

Este script implementa F_{p^2}, escolhe representantes das classes quarta
potencia, quadrado nao quarta potencia e nao quadrado, e compara Phi_2 com J.
"""

from __future__ import annotations

from math import isqrt


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97]


def legendre_fp(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def nonsquare_mod_p(p: int) -> int:
    for d in range(2, p):
        if legendre_fp(d, p) == -1:
            return d
    raise ValueError(f"sem nao-quadrado para p={p}")


def representation_odd_even(p: int) -> tuple[int, int]:
    for x in range(isqrt(p) + 1):
        y2 = p - x * x
        y = isqrt(y2)
        if y * y != y2:
            continue
        if x % 2 == 1 and y % 2 == 0:
            return x, y
        if y % 2 == 1 and x % 2 == 0:
            return y, x
    raise ValueError(f"sem p=a^2+b^2 para p={p}")


class Fp2:
    def __init__(self, p: int, d: int):
        self.p = p
        self.d = d

    def add(self, x: tuple[int, int], y: tuple[int, int]) -> tuple[int, int]:
        return ((x[0] + y[0]) % self.p, (x[1] + y[1]) % self.p)

    def mul(self, x: tuple[int, int], y: tuple[int, int]) -> tuple[int, int]:
        a, b = x
        c, e = y
        return ((a * c + b * e * self.d) % self.p, (a * e + b * c) % self.p)

    def pow(self, x: tuple[int, int], n: int) -> tuple[int, int]:
        out = (1, 0)
        base = x
        while n:
            if n & 1:
                out = self.mul(out, base)
            base = self.mul(base, base)
            n >>= 1
        return out

    def neg(self, x: tuple[int, int]) -> tuple[int, int]:
        return ((-x[0]) % self.p, (-x[1]) % self.p)

    def elements(self) -> list[tuple[int, int]]:
        return [(a, b) for a in range(self.p) for b in range(self.p)]

    def is_zero(self, x: tuple[int, int]) -> bool:
        return x[0] % self.p == 0 and x[1] % self.p == 0

    def chi(self, x: tuple[int, int]) -> int:
        if self.is_zero(x):
            return 0
        value = self.pow(x, (self.p * self.p - 1) // 2)
        return 1 if value == (1, 0) else -1

    def class4(self, x: tuple[int, int]) -> str:
        if self.is_zero(x):
            return "zero"
        q = self.p * self.p
        if self.pow(x, (q - 1) // 4) == (1, 0):
            return "fourth"
        if self.chi(x) == 1:
            return "square_nonfourth"
        return "nonsquare"


def phi2(field: Fp2, a: tuple[int, int]) -> int:
    total = 0
    for x in field.elements():
        x2 = field.mul(x, x)
        total += field.chi(field.mul(x, field.add(x2, a)))
    return total


def first_by_class(field: Fp2) -> dict[str, tuple[int, int]]:
    out: dict[str, tuple[int, int]] = {}
    for x in field.elements():
        cls = field.class4(x)
        if cls != "zero" and cls not in out:
            out[cls] = x
    return out


def j_direct(p: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            total += legendre_fp(x * (x - 1) * y * (y - 1) * (x - y), p)
    return total


def run() -> int:
    print("[VALIDACAO_J_VS_PHI2_P2]")
    print("hipotese: em F_{p^2}, Phi2(square_nonfourth) = 2u, mesmo valor de J")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_j_vs_phi2_p2.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        d = nonsquare_mod_p(p)
        field = Fp2(p, d)
        reps = first_by_class(field)
        a0, b0 = representation_odd_even(p)
        u = a0 * a0 - b0 * b0
        j = j_direct(p)
        values = {cls: phi2(field, elem) for cls, elem in reps.items()}
        expected_square_nonfourth = 2 * u
        ok = j == expected_square_nonfourth and values.get("square_nonfourth") == expected_square_nonfourth
        all_ok = all_ok and ok
        print(
            f"p={p:3d} d={d:2d} u={u:5d} J={j:6d} "
            f"Phi2_fourth={values.get('fourth'):6d} "
            f"Phi2_square_nonfourth={values.get('square_nonfourth'):6d} "
            f"Phi2_nonsquare={values.get('nonsquare'):6d} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: compara valores e classes em F_{p^2}; ainda nao constroi isomorfismo formal entre J e Phi2")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
