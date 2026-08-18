#!/usr/bin/env python3
"""Audita a normalizacao classica de J(rho,rho).

Para p == 1 mod 4, seja rho um caractere quartico. A soma de Jacobi

  J(rho,rho) = sum_x rho(x)rho(1-x)

tem a forma:

  A + B i,

com:

  A^2 + B^2 = p,
  A == -1 mod 4.

O sinal de B depende da escolha de rho. Para a identidade do lab basta:

  2 Re(J(rho,rho)^2) = 2(A^2-B^2).

Como o lab usa p=a^2+b^2 com a impar positivo e b par positivo,
u=a^2-b^2. A condicao A^2=a^2 e B^2=b^2 fixa:

  Re(J(rho,rho)^2)=u,

independentemente da ambiguidade de sinal de A e B.
"""

from __future__ import annotations

from math import isqrt


PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193, 197, 229, 233, 241]
I_POWERS = [(1, 0), (0, 1), (-1, 0), (0, -1)]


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


def representation_odd_even_positive(p: int) -> tuple[int, int]:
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


def signed_A_mod4(a: int) -> int:
    return a if a % 4 == 3 else -a


def run() -> int:
    print("[VALIDACAO_NORMALIZACAO_JACOBI_QUARTICA_A_MOD4]")
    print("hipotese: J(rho,rho)=A+Bi com A^2+B^2=p e A == -1 mod 4")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        a, b = representation_odd_even_positive(p)
        u = a * a - b * b
        expected_A = signed_A_mod4(a)
        jrhorho = jacobi_quartic(p, 1, 1)
        square = mul_complex(jrhorho, jrhorho)
        A, B = jrhorho
        ok = (
            A == expected_A
            and A % 4 == 3
            and A * A + B * B == p
            and abs(A) == a
            and abs(B) == b
            and square[0] == u
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} a={a:2d} b={b:2d} A={A:4d} B={B:4d} "
            f"A_mod4={A % 4} A2+B2={A*A+B*B:3d} "
            f"Re_J2={square[0]:5d} u={u:5d} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("formula_validada: J(rho,rho)=A+Bi, A^2+B^2=p, A==-1 mod 4, Re(J(rho,rho)^2)=u")
    print("limite: o sinal de B depende da escolha de rho; a validacao nao substitui transcricao/OCR completo de Katre-Rajwade")
    print("proximo_passo: usar esta normalizacao para redigir a prova beta de J(p)=2u via 2Re(J(rho,rho)^2)")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
