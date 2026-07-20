#!/usr/bin/env python3
"""Auditoria independente da passagem split/irredutivel da Selberg quadratica.

Alvo: o elo R2-beta de `teorias/prova_beta_split_selberg_j_v1.md`:

  (i)   a aplicacao (x,y) -> c(T)=(T-x)(T-y) e exatamente 2:1 dos pares
        ordenados x != y sobre os quadraticos monicos split com raizes
        distintas, e nenhum quadratico nao-split e atingido;
  (ii)  termo a termo, chi(x(1-x)y(1-y)(x-y)) = mu(c)chi(c(0)c(1))rho(D(c)),
        e os dois pares ordenados de um mesmo par nao ordenado dao termos
        iguais (usa chi(-1)=1, valido pois p == 1 mod 4);
  (iii) cada termo do locus irredutivel e puramente imaginario e nao nulo;
  (iv)  termos com D=0 (raiz dupla) contribuem zero;
  (v)   globais: J_ordered = 2 Se_split, Se_split = Re(Se_full),
        Se_irred puramente imaginaria;
  (vi)  consistencia com a cadeia R3: Se_full = conj(Jrho^2); troca
        rho -> rho^-1 conjuga Se_full e fixa Se_split;
  (vii) fecho end-to-end: J_ordered = 2u com p=a^2+b^2, a impar, u=a^2-b^2,
        e paridade Re(Jrho) impar, Im(Jrho) par (normalizacao S1-44).

Independencia: este auditor NAO importa nenhum modulo anterior do lab.
A classificacao split/duplo/irredutivel e feita por busca bruta de raizes,
sem usar chi(D). A funcao de Mobius e derivada da fatoracao explicita.
Aritmetica gaussiana exata; nenhuma tolerancia numerica.
"""

from __future__ import annotations

PRIMES = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193, 197]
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


def quartic_table(p: int) -> list[int | None]:
    g = primitive_root(p)
    table: list[int | None] = [None] * p
    x = 1
    for k in range(p - 1):
        table[x] = k % 4
        x = (x * g) % p
    return table


def add(z, w):
    return z[0] + w[0], z[1] + w[1]


def mul(z, w):
    return z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]


def conj(z):
    return z[0], -z[1]


def rho_val(table, x, p, inverse=False):
    x %= p
    if x == 0:
        return (0, 0)
    exp = table[x]
    assert exp is not None
    if inverse:
        exp = (-exp) % 4
    return I_POWERS[exp]


def roots_bruteforce(s: int, t: int, p: int) -> list[int]:
    """Raizes de T^2 + sT + t em F_p por busca exaustiva (independente de chi)."""
    return [T for T in range(p) if (T * T + s * T + t) % p == 0]


def two_squares(p: int) -> tuple[int, int]:
    """p = a^2 + b^2 com a impar, b par, ambos positivos."""
    a = 1
    while a * a <= p:
        rest = p - a * a
        b = int(rest ** 0.5)
        for bb in (b - 1, b, b + 1):
            if bb >= 0 and bb * bb == rest:
                if a % 2 == 1:
                    return a, bb
        a += 1
    raise ValueError(f"sem representacao dois quadrados para p={p}")


def audit_prime(p: int) -> tuple[bool, str]:
    table = quartic_table(p)
    falhas: list[str] = []

    # Jacobi quartico Jrho = J(rho,rho)
    jrho = (0, 0)
    for x in range(p):
        jrho = add(jrho, mul(rho_val(table, x, p), rho_val(table, 1 - x, p)))
    jrho2 = mul(jrho, jrho)

    # --- Passo A: classificacao independente de todos os quadraticos monicos ---
    n_split = n_double = n_irred = 0
    se_full = (0, 0)
    se_split = (0, 0)
    se_irred = (0, 0)
    poly_term = {}  # (s,t) -> termo gaussiano do locus split
    poly_class = {}  # (s,t) -> 'split' | 'double' | 'irred'
    for s in range(p):
        for t in range(p):
            disc = (s * s - 4 * t) % p
            rts = roots_bruteforce(s, t, p)
            nroots = len(rts)
            # mu derivado da fatoracao explicita, sem chi(D)
            if nroots == 2:
                mu = 1
                cls = "split"
                n_split += 1
            elif nroots == 0:
                mu = -1
                cls = "irred"
                n_irred += 1
            else:
                # raiz unica <=> raiz dupla <=> nao squarefree
                mu = 0
                cls = "double"
                n_double += 1
                if disc != 0:
                    falhas.append(f"A: raiz unica com D!=0 em (s,t)=({s},{t})")
            # consistencia classificacao vs chi(D)
            chid = legendre(disc, p)
            if (nroots == 2 and chid != 1) or (nroots == 0 and chid != -1) or (nroots == 1 and disc != 0):
                falhas.append(f"A: classificacao vs chi(D) divergiu em (s,t)=({s},{t})")
            c0 = t % p
            c1 = (1 + s + t) % p
            term = mul((mu * legendre(c0 * c1, p), 0), rho_val(table, disc, p))
            se_full = add(se_full, term)
            poly_class[(s, t)] = cls
            if cls == "split":
                se_split = add(se_split, term)
                poly_term[(s, t)] = term
            elif cls == "irred":
                se_irred = add(se_irred, term)
                # Passo C: termo irredutivel puramente imaginario e nao nulo
                if term[0] != 0:
                    falhas.append(f"C: termo irredutivel com parte real {term[0]} em (s,t)=({s},{t})")
                if term == (0, 0):
                    falhas.append(f"C: termo irredutivel nulo em (s,t)=({s},{t})")
                if c0 == 0 or c1 == 0:
                    falhas.append(f"C: irredutivel com raiz em 0 ou 1 em (s,t)=({s},{t})")
            else:
                # Passo D: raiz dupla contribui zero
                if term != (0, 0):
                    falhas.append(f"D: termo com D=0 nao nulo em (s,t)=({s},{t})")

    # contagens estruturais
    if n_split != p * (p - 1) // 2:
        falhas.append(f"A: n_split={n_split} != p(p-1)/2")
    if n_double != p:
        falhas.append(f"A: n_double={n_double} != p")
    if n_irred != p * (p - 1) // 2:
        falhas.append(f"A: n_irred={n_irred} != p(p-1)/2")

    # --- Passo B: cobertura 2:1 e igualdade termo a termo no locus split ---
    hits: dict[tuple[int, int], int] = {}
    j_ordered = 0
    for x in range(p):
        for y in range(p):
            v = x * (1 - x) * y * (1 - y) * (x - y)
            j_ordered += legendre(v, p)
            if x == y:
                if legendre(v, p) != 0:
                    falhas.append(f"B: termo diagonal nao nulo em x=y={x}")
                continue
            s = (-(x + y)) % p
            t = (x * y) % p
            hits[(s, t)] = hits.get((s, t), 0) + 1
            # termo ordenado vs termo polinomial
            t_ord = legendre(v, p)
            t_poly = poly_term.get((s, t))
            if t_poly is None:
                falhas.append(f"B: par ({x},{y}) caiu em quadratico nao-split (s,t)=({s},{t})")
            elif t_poly != (t_ord, 0):
                falhas.append(f"B: termo ordenado {t_ord} != termo polinomial {t_poly} em ({x},{y})")
            # simetria do par trocado (usa chi(-1)=1)
            v_swap = y * (1 - y) * x * (1 - x) * (y - x)
            if legendre(v_swap, p) != t_ord:
                falhas.append(f"B: assimetria entre ({x},{y}) e ({y},{x})")
    for key, cls in poly_class.items():
        h = hits.get(key, 0)
        if cls == "split" and h != 2:
            falhas.append(f"B: split (s,t)={key} atingido {h} vezes, esperado 2")
        if cls != "split" and h != 0:
            falhas.append(f"B: nao-split (s,t)={key} atingido {h} vezes")

    # --- Passo E: identidades globais ---
    if se_split[1] != 0:
        falhas.append(f"E: Se_split nao real: {se_split}")
    if (2 * se_split[0], 2 * se_split[1]) != (j_ordered, 0):
        falhas.append(f"E: J_ordered={j_ordered} != 2 Se_split={se_split}")
    if se_irred[0] != 0:
        falhas.append(f"E: Se_irred com parte real: {se_irred}")
    if se_full != add(se_split, se_irred):
        falhas.append("E: Se_full != Se_split + Se_irred")
    if se_full[0] != se_split[0]:
        falhas.append("E: Re(Se_full) != Se_split")

    # --- Passo F: consistencia com a cadeia R3 e troca rho -> rho^-1 ---
    if se_full != conj(jrho2):
        falhas.append(f"F: Se_full={se_full} != conj(Jrho^2)={conj(jrho2)}")
    se_full_inv = (0, 0)
    se_split_inv = (0, 0)
    for s in range(p):
        for t in range(p):
            disc = (s * s - 4 * t) % p
            cls = poly_class[(s, t)]
            mu = 1 if cls == "split" else (-1 if cls == "irred" else 0)
            c0c1 = (t * (1 + s + t)) % p
            term = mul((mu * legendre(c0c1, p), 0), rho_val(table, disc, p, inverse=True))
            se_full_inv = add(se_full_inv, term)
            if cls == "split":
                se_split_inv = add(se_split_inv, term)
    if se_full_inv != conj(se_full):
        falhas.append(f"F: Se_full(rho^-1)={se_full_inv} != conj(Se_full)={conj(se_full)}")
    if se_split_inv != se_split:
        falhas.append(f"F: Se_split(rho^-1)={se_split_inv} != Se_split={se_split}")

    # --- Passo G: fecho end-to-end J_ordered = 2u e paridade da normalizacao ---
    a, b = two_squares(p)
    u = a * a - b * b
    if j_ordered != 2 * u:
        falhas.append(f"G: J_ordered={j_ordered} != 2u={2 * u}")
    A, B = jrho
    if A % 2 == 0 or B % 2 != 0:
        falhas.append(f"G: paridade de Jrho=({A},{B}) fora do padrao (Re impar, Im par)")
    if A % 4 != 3:
        falhas.append(f"G: Re(Jrho)={A} != -1 mod 4 (normalizacao S1-44)")
    if jrho2[0] != u:
        falhas.append(f"G: Re(Jrho^2)={jrho2[0]} != u={u}")

    resumo = (
        f"p={p:3d} Jrho={jrho!s:>10s} Se_full={se_full!s:>12s} Se_split={se_split[0]:6d} "
        f"Se_irred={se_irred!s:>10s} J_ordered={j_ordered:6d} 2u={2 * u:6d} "
        f"split/dup/irr={n_split}/{n_double}/{n_irred}"
    )
    return len(falhas) == 0, resumo if not falhas else resumo + "\n  " + "\n  ".join(falhas[:20])


def run() -> int:
    print("[AUDITORIA_SPLIT_IRRED_SELBERG_J]")
    print("alvo: passagem split/irredutivel de teorias/prova_beta_split_selberg_j_v1.md")
    print("independencia: classificacao por busca bruta de raizes; mu pela fatoracao; sem chi(D) na classificacao")
    print("checks: (A) classificacao+contagens (B) cobertura 2:1 e termos (C) irred imaginario")
    print("        (D) D=0 nulo (E) globais (F) consistencia cadeia R3 e rho^-1 (G) J_ordered=2u e paridade")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: auditoria R3 do elo isolado")
    print()

    all_ok = True
    for p in PRIMES:
        ok, resumo = audit_prime(p)
        all_ok = all_ok and ok
        print(f"{resumo} status={'PASSOU' if ok else 'FALHOU'}")

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("escopo: promove o elo split/irredutivel; a identidade global J=2u compoe este elo com a cadeia R3 existente")
    print("limite: a paridade Re(Jrho) impar esta validada computacionalmente e e classica (Gauss); citar fonte primaria antes de R4")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
