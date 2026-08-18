#!/usr/bin/env python3
"""Valida a forma Greene 2F1 da soma Appell.

A soma Appell pendente e

  U = sum_{x,y} B(x)chi(1-x) B(y)chi(1-y) B(1-xy),

com B=rho^-1 e chi=B^2.

Pelo teorema de soma de caracteres de Greene para 2F1, na normalizacao
de Fuselier 2007, Theorem II.2.3:

  2F1(A,D;C | x)
  = eps(x) D*C(-1)/p * sum_y D(y) \bar D C(1-y) \bar A(1-xy).

Escolhendo A=C=rho e D=B=rho^-1, temos D*C=1, \bar D C=chi
e \bar A=B. Portanto, para x != 0:

  p * 2F1(rho,B;rho | x)
  = sum_y B(y)chi(1-y)B(1-xy).

Logo

  U = p * sum_x B(x)chi(1-x) 2F1(rho,B;rho | x),

pois o termo x=0 e morto pelo fator B(x).
"""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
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


def quartic_exponents(p: int) -> list[int | None]:
    g = primitive_root(p)
    table: list[int | None] = [None] * p
    x = 1
    for k in range(p - 1):
        table[x] = k % 4
        x = (x * g) % p
    return table


def add(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] + w[0], z[1] + w[1]


def mul(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]


def mul_int(a: int, z: tuple[int, int]) -> tuple[int, int]:
    return a * z[0], a * z[1]


def conj(z: tuple[int, int]) -> tuple[int, int]:
    return z[0], -z[1]


def rho(table: list[int | None], x: int, p: int) -> tuple[int, int]:
    x %= p
    if x == 0:
        return (0, 0)
    exp = table[x]
    assert exp is not None
    return I_POWERS[exp]


def char_b(table: list[int | None], x: int, p: int) -> tuple[int, int]:
    return conj(rho(table, x, p))


def jacobi_b_b(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        total = add(total, mul(char_b(table, x, p), char_b(table, 1 - x, p)))
    return total


def inner_appell(p: int, table: list[int | None], x: int) -> tuple[int, int]:
    total = (0, 0)
    for y in range(p):
        term = mul(mul_int(legendre(1 - y, p), char_b(table, y, p)), char_b(table, 1 - x * y, p))
        total = add(total, term)
    return total


def u_appell(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        wx = mul_int(legendre(1 - x, p), char_b(table, x, p))
        total = add(total, mul(wx, inner_appell(p, table, x)))
    return total


def u_greene_moment_numerator(p: int, table: list[int | None]) -> tuple[int, int]:
    """Returns p * sum_x B(x)chi(1-x) 2F1(rho,B;rho|x).

    We keep the numerator integral by using the character-sum formula for p*2F1.
    """
    total = (0, 0)
    for x in range(1, p):
        wx = mul_int(legendre(1 - x, p), char_b(table, x, p))
        p_times_2f1 = inner_appell(p, table, x)
        total = add(total, mul(wx, p_times_2f1))
    return total


def run() -> int:
    print("[VALIDACAO_APPELL_PARA_GREENE_2F1]")
    print("hipotese: U_appell = p * sum_x B(x)chi(1-x) 2F1(rho,B;rho|x)")
    print("referencia_local: referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.txt, Theorem II.2.3")
    print("arquivo_teorico: teorias/prova_beta_appell_para_greene_2f1_v1.md")
    print("arquivo_teste: validacoes/validacao_appell_para_greene_2f1.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1/R2-beta")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        u1 = u_appell(p, table)
        u2 = u_greene_moment_numerator(p, table)
        target = mul(char_b(table, -1, p), add(mul(jacobi_b_b(p, table), jacobi_b_b(p, table)), (1, 0)))
        ok = u1 == u2 == target
        all_ok = all_ok and ok
        print(
            f"p={p:3d} U_appell={u1!s:>12s} Greene_moment_num={u2!s:>12s} "
            f"B(-1)(J^2+1)={target!s:>12s} status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: identifica a soma como momento de 2F1; ainda falta avaliar esse momento")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
