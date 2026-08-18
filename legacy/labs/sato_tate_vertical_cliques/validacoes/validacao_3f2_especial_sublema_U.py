#!/usr/bin/env python3
"""Artefato v1: as somas sao exatas, mas a identificacao 3F2 foi invalidada.

Usa a formula de soma dupla de Dawsey-McCarthy (3.6):

  p^2 3F2(A,B,C;D,E|1)
  = sum_{a,b} A*bar(E)(a) C*bar(E)(1-a) B(b)
      * bar(B)*D(b-1) * bar(A)(a-b).

Com caracteres escritos como potencias de rho:

  t_main = (chi,chi,chi;eps,B) = (2,2,2;0,3)

reproduz termo a termo o sublema U original. A busca exata encontrou tambem:

  t_deg = (eps,B,eps;chi,rho) = (0,3,0;2,1),

cuja soma dupla fatoriza e vale B(-1)(J(B,B)^2+1).

A validacao confirma U = H(t_main) = H(t_deg) = alvo, mas nao prova a
transformacao especial H(t_main)=H(t_deg).
"""

from __future__ import annotations


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
I_POWERS = [(1, 0), (0, 1), (-1, 0), (0, -1)]
T_MAIN = (2, 2, 2, 0, 3)
T_DEGENERATE = (0, 3, 0, 2, 1)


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


def sub(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] - w[0], z[1] - w[1]


def mul(z: tuple[int, int], w: tuple[int, int]) -> tuple[int, int]:
    return z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]


def rho(table: list[int | None], x: int, p: int) -> tuple[int, int]:
    x %= p
    if x == 0:
        return (0, 0)
    exp = table[x]
    assert exp is not None
    return I_POWERS[exp]


def char_power(table: list[int | None], exponent: int, x: int, p: int) -> tuple[int, int]:
    x %= p
    if x == 0:
        return (0, 0)
    return I_POWERS[((table[x] or 0) * exponent) % 4]


def hypergeom_3f2_numerator(
    p: int, table: list[int | None], params: tuple[int, int, int, int, int]
) -> tuple[int, int]:
    a_exp, b_exp, c_exp, d_exp, e_exp = params
    total = (0, 0)
    for a in range(p):
        wa = mul(
            char_power(table, a_exp - e_exp, a, p),
            char_power(table, c_exp - e_exp, 1 - a, p),
        )
        for b in range(p):
            term = wa
            term = mul(term, char_power(table, b_exp, b, p))
            term = mul(term, char_power(table, d_exp - b_exp, b - 1, p))
            term = mul(term, char_power(table, -a_exp, a - b, p))
            total = add(total, term)
    return total


def jacobi_b_b(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for x in range(p):
        total = add(total, mul(char_power(table, 3, x, p), char_power(table, 3, 1 - x, p)))
    return total


def u_original(p: int, table: list[int | None]) -> tuple[int, int]:
    total = (0, 0)
    for lam in range(p):
        weight = mul(char_power(table, 3, lam, p), char_power(table, 3, 1 - lam, p))
        for x in range(p):
            kernel = legendre(x * (1 - x) * (lam - x), p)
            total = add(total, (kernel * weight[0], kernel * weight[1]))
    return total


def degenerate_factorization(p: int, table: list[int | None]) -> tuple[int, int]:
    j = jacobi_b_b(p, table)
    b_minus_1 = char_power(table, 3, -1, p)
    return mul(b_minus_1, add(mul(j, j), (1, 0)))


def run() -> int:
    print("[AVISO_NORMALIZACAO_V1_INVALIDA]")
    print("Dawsey-McCarthy (3.6) usa bar(C)*E(1-a); este artefato usou C*bar(E)(1-a).")
    print("As igualdades de somas abaixo permanecem exatas, mas nao sao os 3F2 rotulados na v1.")
    print("Use validacao_3f2_sublema_U_v2.py para a interpretacao corrigida.")
    print()
    print("[VALIDACAO_3F2_ESPECIAL_SUBLEMA_U]")
    print("hipotese: U = p^2 3F2(chi,chi,chi;eps,B|1)")
    print("candidato_degenerado: p^2 3F2(eps,B,eps;chi,rho|1)")
    print("arquivo_teorico: teorias/prova_beta_3f2_especial_sublema_U_v1.md")
    print("arquivo_teste: validacoes/validacao_3f2_especial_sublema_U.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R2-beta")
    print()

    all_ok = True
    for p in PRIMES:
        table = quartic_exponents(p)
        u = u_original(p, table)
        h_main = hypergeom_3f2_numerator(p, table, T_MAIN)
        h_deg = hypergeom_3f2_numerator(p, table, T_DEGENERATE)
        target = degenerate_factorization(p, table)
        delta = sub(h_main, h_deg)
        ok = u == h_main == h_deg == target
        all_ok = all_ok and ok
        print(
            f"p={p:3d} U={u!s:>12s} H_main={h_main!s:>12s} "
            f"H_deg={h_deg!s:>12s} alvo={target!s:>12s} delta={delta!s:>8s} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    print()
    print("[RESUMO]")
    print("status_somas: PASSOU" if all_ok else "status_somas: FALHOU")
    print("status_interpretacao_3f2: FALHOU")
    print("limite: a avaliacao degenerada fatoriza; falta provar a transformacao especial H_main=H_deg")
    return 1


if __name__ == "__main__":
    raise SystemExit(run())
