# research-meta
# id: research.evidencias.gate-tautologia-rotas-16-20
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-08-31
# atualizado_em: 2026-08-31

# OP-166 / RES-T-060 secao 10.1. Gate de tautologia (AGENTS.md / papel revisor-critico):
# avalia a forma fechada de cada Rota em `p` NAO PRIMO e exige que ela falhe contra a
# contagem direta de carries. Se nao falhar, a "validacao" da Rota nao tem conteudo empirico
# ligado a primalidade -- e uma identidade combinatoria de digitos em base `b` generica.
#
# Formulas fechadas transcritas verbatim dos scripts originais congelados em
# research/tarefas/T-060/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/
# experiments/{12_kummer_single_carry,13_kummer_general_carry,14_kummer_row_carry,
# 16_kummer_cumulative_valuation}.py -- so o nome das variaveis foi preservado, sem alteracao
# de algebra. Rodar: `python research/evidencias/gate-tautologia-rotas-16-20.py`.

import math


def val_p(n, k, p):
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def compute_counts(p, m):
    limit = p**m
    c1 = 0
    c2 = 0
    for n in range(limit):
        for k in range(n + 1):
            val = val_p(n, k, p)
            if val == 0:
                c1 += 1
            if val <= 1:
                c2 += 1
    return c1, c2


def binomial(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)


def get_expected_R(c, m, F):
    if c == 0:
        return 1.0
    val = 0.0
    for r in range(1, c + 1):
        val += binomial(m - c, r) * binomial(c - 1, r - 1) * (F**r)
    return val


def compute_counts_general(p, m, max_c):
    limit = p**m
    counts = [0] * (max_c + 1)
    for n in range(limit):
        for k in range(n + 1):
            val = val_p(n, k, p)
            for c in range(max_c + 1):
                if val <= c:
                    counts[c] += 1
    return counts


def get_choices_local(n_j, c_in, c_out, p):
    if c_in == 0 and c_out == 0:
        return n_j + 1
    elif c_in == 0 and c_out == 1:
        return p - 1 - n_j if n_j <= p - 2 else 0
    elif c_in == 1 and c_out == 0:
        return n_j if n_j >= 1 else 0
    elif c_in == 1 and c_out == 1:
        return p - n_j
    return 0


def get_row_carry_count(n, p, k_target):
    import itertools

    digits = []
    temp = n
    while temp > 0 or not digits:
        digits.append(temp % p)
        temp //= p
    m = len(digits)
    middle_len = m - 1
    total_ways = 0
    for middle in itertools.product([0, 1], repeat=middle_len):
        if sum(middle) == k_target:
            C = [0] + list(middle) + [0]
            prod = 1
            for j in range(m):
                prod *= get_choices_local(digits[j], C[j], C[j + 1], p)
            total_ways += prod
    return total_ways


def get_exact_row_carries(n, p):
    counts = {}
    for k in range(n + 1):
        x, y = k, n - k
        carries = 0
        carry = 0
        while x > 0 or y > 0 or carry > 0:
            rx, ry = x % p, y % p
            val = rx + ry + carry
            if val >= p:
                carries += 1
                carry = val // p
            else:
                carry = 0
            x //= p
            y //= p
        counts[carries] = counts.get(carries, 0) + 1
    return counts


def sum_valuations_brute(n, p):
    total = 0
    for k in range(n + 1):
        x, y = k, n - k
        carries = 0
        carry = 0
        while x > 0 or y > 0 or carry > 0:
            rx, ry = x % p, y % p
            val = rx + ry + carry
            if val >= p:
                carries += 1
                carry = val // p
            else:
                carry = 0
            x //= p
            y //= p
        total += carries
    return total


def get_cumulative_valuation_sum_expected(m, p):
    if m == 0:
        return 0
    term1 = (m - 1) * (p**m + 1)
    term2 = 2 * (p**m - p) // (p - 1)
    return (p**m) * (term1 - term2) // 4


def main():
    print("=== ROTA 16: gate de tautologia (p composto) ===")
    for p in [4, 6, 8, 9, 10]:
        factor = ((p - 1) / (p + 1)) ** 2
        for m in [1, 2, 3, 4]:
            c1, c2 = compute_counts(p, m)
            obs = c2 / c1
            exp = 1.0 + (m - 1) * factor
            print(f"  p={p:2d} m={m}: obs={obs:.6f} exp={exp:.6f} disc={obs - exp:.3e}")

    print("\n=== ROTA 17: gate de tautologia (p composto) ===")
    max_c = 3
    for p in [4, 6, 8, 9]:
        F = ((p - 1) / (p + 1)) ** 2
        for m in [2, 3, 4]:
            counts = compute_counts_general(p, m, max_c)
            c1 = counts[0]
            for c in range(max_c + 1):
                obs = counts[c] / c1
                exp = sum(get_expected_R(k, m, F) for k in range(c + 1))
                print(f"  p={p:2d} m={m} c={c}: obs={obs:.6f} exp={exp:.6f} disc={obs - exp:.3e}")

    print("\n=== ROTA 18: gate de tautologia (p composto) ===")
    for p in [4, 6, 8, 9]:
        bad = 0
        for n in range(0, 60):
            digits = []
            temp = n
            while temp > 0 or not digits:
                digits.append(temp % p)
                temp //= p
            max_k = len(digits) - 1
            exact = get_exact_row_carries(n, p)
            for k in range(max_k + 2):
                obs = exact.get(k, 0)
                exp = get_row_carry_count(n, p, k)
                if obs != exp:
                    bad += 1
                    print(f"  MISMATCH p={p} n={n} k={k} obs={obs} exp={exp}")
        print(f"  p={p}: mismatches={bad} (n=0..59)")

    print("\n=== ROTA 20: gate de tautologia (p composto) ===")
    for p in [4, 6, 8, 9, 10]:
        for m in [1, 2, 3, 4]:
            limit = p**m
            T = sum(sum_valuations_brute(n, p) for n in range(limit))
            exp = get_cumulative_valuation_sum_expected(m, p)
            print(f"  p={p:2d} m={m}: obs={T} exp={exp} match={T == exp}")


if __name__ == "__main__":
    main()
