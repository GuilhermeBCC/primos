#!/usr/bin/env python3
"""Validacao ponta a ponta da composicao J_ordered = 2 Re(Jrho^2) = 2u.

Cobre todos os primos p == 1 mod 4 com p < 500. Checa:

  (1) J_ordered = sum_{x,y} chi(x(1-x)y(1-y)(x-y))  [contagem direta]
  (2) J_ordered = 2 Re(J(rho,rho)^2)                [composicao dos elos R3]
  (3) J_ordered = 2u, p=a^2+b^2, a impar, u=a^2-b^2 [valor fechado]
  (4) Lema de paridade interno: J(rho,rho) = 2S + chi(2) com S em Z[i],
      pelo emparelhamento x <-> 1-x com ponto fixo x=1/2; logo
      Re(Jrho) impar e Im(Jrho) par, sem citacao externa.

Observacao de convencao: chi(x(x-1)y(y-1)(x-y)) = chi(x(1-x)y(1-y)(x-y))
porque os sinais trocados aparecem em pares e chi(-1)=1 para p == 1 mod 4.
"""

from __future__ import annotations

I_POWERS = [(1, 0), (0, 1), (-1, 0), (0, -1)]


def primes_1mod4(limit: int) -> list[int]:
    sieve = [True] * limit
    sieve[0] = sieve[1] = False
    for i in range(2, int(limit ** 0.5) + 1):
        if sieve[i]:
            for j in range(i * i, limit, i):
                sieve[j] = False
    return [p for p in range(5, limit) if sieve[p] and p % 4 == 1]


def chi_table(p: int) -> list[int]:
    table = [0] * p
    for x in range(1, p):
        table[(x * x) % p] = 1
    return [0] + [1 if table[x] else -1 for x in range(1, p)]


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


def quartic_table(p: int) -> list[int | None]:
    g = primitive_root(p)
    table: list[int | None] = [None] * p
    x = 1
    for k in range(p - 1):
        table[x] = k % 4
        x = (x * g) % p
    return table


def jacobi_quartic(p: int, table: list[int | None]) -> tuple[int, int]:
    re = im = 0
    for x in range(2, p):
        ex = table[x]
        ey = table[(1 - x) % p]
        z = I_POWERS[(ex + ey) % 4]
        re += z[0]
        im += z[1]
    return re, im


def j_ordered(p: int, chi: list[int]) -> int:
    w = [chi[(x * (1 - x)) % p] for x in range(p)]
    total = 0
    for x in range(p):
        wx = w[x]
        if wx == 0:
            continue
        for y in range(p):
            wy = w[y]
            if wy == 0:
                continue
            total += wx * wy * chi[(x - y) % p]
    return total


def two_squares(p: int) -> tuple[int, int]:
    a = 1
    while a * a <= p:
        rest = p - a * a
        b = int(rest ** 0.5)
        for bb in (b - 1, b, b + 1):
            if bb >= 0 and bb * bb == rest and a % 2 == 1:
                return a, bb
        a += 1
    raise ValueError(f"sem representacao para p={p}")


def run() -> int:
    print("[VALIDACAO_COMPOSICAO_J_2U_END_TO_END]")
    print("cadeia: J_ordered = 2 Se_split = 2 Re(Se_full) = 2 Re(Jrho^2) = 2u")
    print("elos R3: prova_split_irred_selberg_j_v1, prova_selberg_total_para_AB_v1,")
    print("         prova_fibras_discriminante_AB_v1, prova_ND_para_identidade_transformada_v1,")
    print("         prova_identidade_transformada_para_U_v1, prova_3f2_sublema_U_v2")
    print("lema de paridade: J(rho,rho) = 2S + chi(2), S em Z[i] (emparelhamento x <-> 1-x)")
    print("entrada: todos os p == 1 mod 4, p < 500")
    print("nivel_rigor: validacao da composicao R3")
    print()

    primes = primes_1mod4(500)
    all_ok = True
    for p in primes:
        chi = chi_table(p)
        qt = quartic_table(p)
        jr = jacobi_quartic(p, qt)
        A, B = jr
        jr2_re = A * A - B * B
        jo = j_ordered(p, chi)
        a, b = two_squares(p)
        u = a * a - b * b
        chi2 = chi[2 % p]
        # ponto fixo do emparelhamento: x = 1/2; termo = chi(2)
        inv2 = pow(2, p - 2, p)
        ex = qt[inv2]
        fixed = I_POWERS[(2 * ex) % 4]
        falhas = []
        if jo != 2 * jr2_re:
            falhas.append(f"J_ordered={jo} != 2Re(Jrho^2)={2 * jr2_re}")
        if jo != 2 * u:
            falhas.append(f"J_ordered={jo} != 2u={2 * u}")
        if A % 2 == 0 or B % 2 != 0:
            falhas.append(f"paridade Jrho=({A},{B}) fora do padrao")
        if fixed != (chi2, 0):
            falhas.append(f"ponto fixo rho(1/4)={fixed} != chi(2)={chi2}")
        if (A - chi2) % 2 != 0 or B % 2 != 0:
            falhas.append(f"J - chi(2) nao divisivel por 2 em Z[i]: ({A - chi2},{B})")
        ok = not falhas
        all_ok = all_ok and ok
        linha = (
            f"p={p:3d} Jrho=({A:4d},{B:4d}) J_ordered={jo:6d} 2u={2 * u:6d} "
            f"chi(2)={chi2:2d} status={'PASSOU' if ok else 'FALHOU'}"
        )
        print(linha if ok else linha + "\n  " + "; ".join(falhas))

    print()
    print("[RESUMO]")
    print(f"primos_testados: {len(primes)}")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("escopo: composicao ponta a ponta com todos os elos R3 e lema de paridade interno")
    print("limite: a congruencia mais fina Re(Jrho) == -1 mod 4 nao e necessaria para J=2u; segue pendente de citacao primaria")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
