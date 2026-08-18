#!/usr/bin/env python3
"""Valida a forma quartica da identidade auxiliar J=2u.

Para p == 1 mod 4, seja rho um caractere quartico de F_p^* com rho^2=chi.
O teste verifica numericamente:

  J(p) = sum_{x,y} chi(x(x-1)y(y-1)(x-y))
       = J(rho,rho)^2 + conjugado(J(rho,rho)^2)
       = 2 Re(J(rho,rho)^2)
       = 2u.

Isto nao e uma prova formal da transformacao da soma dupla; e uma validacao
exata da combinacao de somas de Jacobi que deve ser provada.
"""

from __future__ import annotations

from math import isqrt


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
I_POWERS = [(1, 0), (0, 1), (-1, 0), (0, -1)]


def legendre(x: int, p: int) -> int:
    x %= p
    if x == 0:
        return 0
    value = pow(x, (p - 1) // 2, p)
    return -1 if value == p - 1 else value


def primitive_root(p: int) -> int:
    factors = []
    n = p - 1
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)

    for g in range(2, p):
        if all(pow(g, (p - 1) // q, p) != 1 for q in factors):
            return g
    raise ValueError(f"sem raiz primitiva para p={p}")


def quartic_exponent_table(p: int) -> list[int | None]:
    g = primitive_root(p)
    table: list[int | None] = [None] * p
    x = 1
    for k in range(p - 1):
        table[x] = k % 4
        x = (x * g) % p
    return table


def add_complex(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] + w[0], z[1] + w[1]


def mul_complex(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]


def jacobi_quartic(p: int, alpha: int, beta: int) -> tuple[int, int]:
    """Soma J(rho^alpha,rho^beta), codificada como par (real, imag)."""
    table = quartic_exponent_table(p)
    total = (0, 0)
    for x in range(p):
        y = (1 - x) % p
        if x == 0 or y == 0:
            continue
        ex = table[x]
        ey = table[y]
        assert ex is not None and ey is not None
        total = add_complex(total, mul_complex(I_POWERS[(alpha * ex) % 4], I_POWERS[(beta * ey) % 4]))
    return total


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
    raise ValueError(f"sem representacao p=a^2+b^2 para p={p}")


def j_direct(p: int) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            total += legendre(x * (x - 1) * y * (y - 1) * (x - y), p)
    return total


def run() -> int:
    print("[VALIDACAO_J_QUARTIC_JACOBI]")
    print("hipotese: J(p) = 2 Re(J(rho,rho)^2) = 2u")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_j_quartic_jacobi.py")
    print(f"entrada: p em {PRIMES}")
    print("resultado_esperado: igualdade exata inteira para todos os p testados")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        a, b = representation_odd_even(p)
        u = a * a - b * b
        j = j_direct(p)
        jrhorho = jacobi_quartic(p, 1, 1)
        square = mul_complex(jrhorho, jrhorho)
        jacobi_value = 2 * square[0]
        ok = j == jacobi_value == 2 * u
        all_ok = all_ok and ok
        print(
            f"p={p:3d} a={a:2d} b={b:2d} u={u:5d} "
            f"J={j:6d} Jrho={jrhorho!s:>10s} "
            f"Jrho2={square!s:>12s} 2Re={jacobi_value:6d} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: valida a combinacao quartica; falta demonstrar a transformacao da soma dupla para J(rho,rho)^2 + conjugado")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
