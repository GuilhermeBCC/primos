#!/usr/bin/env python3
"""Red team de caminhos de prova para a ponte global de J.

Objetivo: separar o que a validacao apoia do que ela refuta.

Ponte apoiada:
  J = S4 + conjugado(S4), globalmente.

Caminhos refutados por este teste:
  1. igualdade por fibra em x;
  2. igualdade por diagonal d=x-y;
  3. cancelamento por anti-simetria simples x -> 1-x.

O teste registra esses bloqueios para evitar promover uma prova incorreta.
"""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73]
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
    table: list[int | None] = [None] * p
    g = primitive_root(p)
    x = 1
    for k in range(p - 1):
        table[x] = k % 4
        x = (x * g) % p
    return table


def add(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] + w[0], z[1] + w[1]


def mul(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]


def rho(table: list[int | None], x: int, p: int) -> tuple[int, int]:
    x %= p
    if x == 0:
        return (0, 0)
    exp = table[x]
    assert exp is not None
    return I_POWERS[exp]


def jacobi_rho_rho(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        total = add(total, mul(rho(table, x, p), rho(table, 1 - x, p)))
    return total


def j_direct(p: int) -> int:
    return sum(
        legendre(x * (x - 1) * y * (y - 1) * (x - y), p)
        for x in range(p)
        for y in range(p)
    )


def s4_value(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        for y in range(p):
            total = add(total, rho(table, x * (1 - x) * y * (1 - y), p))
    return total


def row_error(p: int, table: list[int | None], jr: tuple[int, int]) -> list[int]:
    errors = []
    for x in range(p):
        lhs = legendre(x * (1 - x), p) * sum(legendre(y * (1 - y) * (x - y), p) for y in range(p))
        rhs = 2 * mul(rho(table, x * (1 - x), p), jr)[0]
        errors.append(lhs - rhs)
    return errors


def diagonal_error(p: int, table: list[int | None]) -> list[int]:
    errors = []
    for d in range(p):
        lhs = sum(legendre(x * (1 - x) * (x - d) * (1 - (x - d)) * d, p) for x in range(p))
        rhs = sum(2 * rho(table, x * (1 - x) * (x - d) * (1 - (x - d)), p)[0] for x in range(p))
        errors.append(lhs - rhs)
    return errors


def first_nonzero(values: list[int]) -> tuple[int, int] | None:
    for i, value in enumerate(values):
        if value != 0:
            return i, value
    return None


def run() -> int:
    print("[VALIDACAO_RED_TEAM_PONTE_GLOBAL_J]")
    print("hipotese: a ponte J=S4+conj(S4) e global; provas por fibra/diagonal falham")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_red_team_ponte_global_j.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        jr = jacobi_rho_rho(p, table)
        s4 = s4_value(p, table)
        global_ok = j_direct(p) == 2 * s4[0] and s4 == mul(jr, jr)
        row = row_error(p, table, jr)
        diag = diagonal_error(p, table)
        row_refuted = first_nonzero(row) is not None and sum(row) == 0
        diag_refuted = first_nonzero(diag) is not None and sum(diag) == 0
        involution_symmetric = all(row[x] == row[(1 - x) % p] for x in range(p))
        anti_involution_refuted = any(row[x] + row[(1 - x) % p] != 0 for x in range(p))
        ok = global_ok and row_refuted and diag_refuted and involution_symmetric and anti_involution_refuted
        all_ok = all_ok and ok
        print(
            f"p={p:3d} global_ok={global_ok} "
            f"row_first_fail={first_nonzero(row)} row_sum={sum(row):4d} "
            f"diag_first_fail={first_nonzero(diag)} diag_sum={sum(diag):4d} "
            f"row_x_to_1_minus_x_symmetric={involution_symmetric} "
            f"anti_symmetry_refuted={anti_involution_refuted} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("limite: nao prova a ponte; apenas elimina caminhos locais incorretos e preserva o alvo global")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
