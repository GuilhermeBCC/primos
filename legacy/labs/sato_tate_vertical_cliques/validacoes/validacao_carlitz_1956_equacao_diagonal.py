#!/usr/bin/env python3
"""Valida pequenos casos do Teorema 1 de Carlitz 1956.

Carlitz conta solucoes totais em GF(q^2) da equacao diagonal:

    alpha_1 xi_1^m + ... + alpha_s xi_s^m = alpha,

com m | q+1 e alpha_i != 0. O teorema expressa N(alpha) apenas por q, m,
pelo coset A_k de alpha e pelos numeros s_i de coeficientes alpha_j em cada
coset A_i.

Esta validacao implementa GF(p^2) para p primo impar pequeno e compara contagem
direta com as formulas (1.5) e (1.6).
"""

from __future__ import annotations

from itertools import product


CASES = [
    # p, m, coefficient class indices
    (3, 2, [0, 0]),
    (3, 2, [0, 1]),
    (3, 4, [0, 1]),
    (5, 2, [0, 1]),
    (5, 3, [0, 1, 2]),
    (7, 2, [0, 0, 1]),
]


def legendre(a: int, p: int) -> int:
    a %= p
    if a == 0:
        return 0
    value = pow(a, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def nonsquare(p: int) -> int:
    for a in range(2, p):
        if legendre(a, p) == -1:
            return a
    raise ValueError(f"sem nao quadrado para p={p}")


class Fp2:
    def __init__(self, p: int):
        self.p = p
        self.d = nonsquare(p)
        self.elements = [(a, b) for a in range(p) for b in range(p)]
        self.zero = (0, 0)
        self.one = (1, 0)

    def add(self, x: tuple[int, int], y: tuple[int, int]) -> tuple[int, int]:
        return ((x[0] + y[0]) % self.p, (x[1] + y[1]) % self.p)

    def neg(self, x: tuple[int, int]) -> tuple[int, int]:
        return ((-x[0]) % self.p, (-x[1]) % self.p)

    def sub(self, x: tuple[int, int], y: tuple[int, int]) -> tuple[int, int]:
        return self.add(x, self.neg(y))

    def mul(self, x: tuple[int, int], y: tuple[int, int]) -> tuple[int, int]:
        a, b = x
        c, e = y
        return ((a * c + b * e * self.d) % self.p, (a * e + b * c) % self.p)

    def pow(self, x: tuple[int, int], n: int) -> tuple[int, int]:
        result = self.one
        base = x
        while n:
            if n & 1:
                result = self.mul(result, base)
            base = self.mul(base, base)
            n >>= 1
        return result

    def primitive(self) -> tuple[int, int]:
        order = self.p * self.p - 1
        factors = prime_factors(order)
        for x in self.elements:
            if x == self.zero:
                continue
            if all(self.pow(x, order // factor) != self.one for factor in factors):
                return x
        raise ValueError(f"sem gerador para GF({self.p}^2)")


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


def class_logs(field: Fp2, gamma: tuple[int, int], m: int) -> dict[tuple[int, int], int]:
    logs = {}
    x = field.one
    for exponent in range(field.p * field.p - 1):
        logs[x] = exponent % m
        x = field.mul(x, gamma)
    return logs


def carlitz_formula(q: int, m: int, coeff_classes: list[int], alpha_class: int | None) -> int:
    s = len(coeff_classes)
    counts = [0] * m
    for idx in coeff_classes:
        counts[idx] += 1
    alternating_sum = sum((m - 1) ** counts[j] * ((-1) ** (s - counts[j])) for j in range(m))
    if alpha_class is None:
        numerator = q ** (2 * s) + (q**s) * (q * q - 1) * alternating_sum // m
    else:
        numerator = (
            q ** (2 * s)
            + (q ** (s + 1)) * ((m - 1) ** counts[alpha_class]) * ((-1) ** (s - counts[alpha_class]))
            - (q**s) * (q + 1) * alternating_sum // m
        )
    assert numerator % (q * q) == 0
    return numerator // (q * q)


def direct_count(field: Fp2, m: int, coefficients: list[tuple[int, int]], alpha: tuple[int, int]) -> int:
    powers = {x: field.pow(x, m) for x in field.elements}
    total = 0
    for xis in product(field.elements, repeat=len(coefficients)):
        value = field.zero
        for coeff, xi in zip(coefficients, xis):
            value = field.add(value, field.mul(coeff, powers[xi]))
        if value == alpha:
            total += 1
    return total


def run() -> int:
    print("[VALIDACAO_CARLITZ_1956_EQUACAO_DIAGONAL]")
    print("hipotese: Teorema 1 de Carlitz 1956 reproduz contagens diretas pequenas em GF(p^2)")
    print("arquivo_teorico: referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md")
    print("arquivo_teste: validacoes/validacao_carlitz_1956_equacao_diagonal.py")
    print(f"entrada: {CASES}")
    print("nivel_rigor: R1 bibliografico/computacional")
    print()

    failures = 0
    for p, m, coeff_classes in CASES:
        assert (p + 1) % m == 0
        field = Fp2(p)
        gamma = field.primitive()
        logs = class_logs(field, gamma, m)
        coefficients = [field.pow(gamma, idx) for idx in coeff_classes]
        alpha_cases: list[tuple[str, tuple[int, int], int | None]] = [("zero", field.zero, None)]
        for k in range(m):
            alpha_cases.append((f"A_{k}", field.pow(gamma, k), k))

        for label, alpha, alpha_class in alpha_cases:
            direct = direct_count(field, m, coefficients, alpha)
            formula = carlitz_formula(p, m, coeff_classes, alpha_class)
            ok = direct == formula
            if not ok:
                failures += 1
            print(f"[p={p} m={m} coeff_classes={coeff_classes} alpha={label}]")
            print(f"gerador_gamma: {gamma}")
            print(f"direct: {direct}")
            print(f"formula: {formula}")
            print(f"diff: {formula - direct}")
            print(f"status: {'PASSOU' if ok else 'FALHOU'}")
            print()

        # Sanity: coefficients really landed in intended classes.
        assert [logs[c] for c in coefficients] == coeff_classes

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("limite: valida exemplos pequenos de Carlitz; nao envolve Paley, K5, c3(Gamma) nem T5")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
