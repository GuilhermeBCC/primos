from itertools import combinations


PRIMES = [13, 17, 29, 37, 41, 53]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def inv(a, p):
    return pow(a % p, p - 2, p)


def a_lam(p, lam, u):
    return (lam + (1 - lam) * u) % p


def t_lam(p, lam):
    return (lam * inv(lam - 1, p)) % p


def v_lam(p, lam, u):
    den = a_lam(p, lam, u)
    if den == 0:
        return None
    return (u * inv(den, p)) % p


def lambda_of_pair(p, u, v):
    return (u * (1 - v) * inv(v * (1 - u), p)) % p


def k_direct(p, u, v):
    return chi(u * v * (u - 1) * (v - 1) * (u - v), p)


def k_lambda(p, lam, u):
    den = a_lam(p, lam, u)
    if den == 0:
        return 0
    return chi(lam * (1 - lam) * u * (u - 1) * inv(den, p), p)


def legendre_trace(p, t):
    return sum(chi(y * (y - 1) * (y - t), p) for y in range(p))


def s0_lambda(p, lam):
    t = t_lam(p, lam)
    return sum(k_lambda(p, lam, u) for u in range(p) if u != t)


def beta_delta(p, lam, w):
    return (w * (1 - lam) - 1) % p, (w * lam) % p


def moving_root(p, lam, w):
    beta, delta = beta_delta(p, lam, w)
    if beta == 0:
        return None
    return (-delta * inv(beta, p)) % p


def legendre_parameter(p, w, r):
    return (r * (1 - w) * inv(r - w, p)) % p


def quartic_complete(p, beta, w, r):
    return sum(chi(beta * u * (u - 1) * (w - u) * (u - r), p) for u in range(p))


def predicted_quartic(p, beta, w, r, t):
    y0 = (1 - w) % p
    omitted = chi(y0 * (y0 - 1) * (y0 - t), p)
    return chi(beta * (w - r), p) * (legendre_trace(p, t) - omitted)


def kernel_direct(p, lam, w):
    t = t_lam(p, lam)
    total = 0
    for u in range(p):
        if u == t:
            continue
        total += chi(
            lam
            * (1 - lam)
            * w
            * (w - 1)
            * u
            * (u - 1)
            * (w - u)
            * (w * a_lam(p, lam, u) - u),
            p,
        )
    return total


def excluded_correction_sum(p, lam):
    wc = inv(1 - lam, p)
    total = 0
    for w in range(p):
        if w in (0, 1, wc):
            continue
        total += chi(lam * (1 - lam) * w * (w - 1), p) * chi(w * (1 - lam) + lam, p)
    return total


def omitted_sum(p, lam):
    t = t_lam(p, lam)
    wc = inv(1 - lam, p)
    return sum(
        chi((1 - w) * (-w) * (1 - w - t), p)
        for w in range(p)
        if w not in (0, 1, wc)
    )


def s4_s5_direct(p):
    s4 = 0
    s5 = 0
    for A in combinations(range(p), 4):
        prod = 1
        for a, b in combinations(A, 2):
            prod *= a - b
        s4 += chi(prod, p)
    for B in combinations(range(p), 5):
        prod = 1
        for a, b in combinations(B, 2):
            prod *= a - b
        s5 += chi(prod, p)
    return s4, s5


def audit_prime(p):
    failures = []

    pair_count = 0
    lambda_u_count = 0
    for u in range(p):
        if u in (0, 1):
            continue
        for v in range(p):
            if v in (0, 1, u):
                continue
            lam = lambda_of_pair(p, u, v)
            vv = v_lam(p, lam, u)
            if lam in (0, 1) or vv != v:
                failures.append(("bijection_pair_to_lambda", u, v, lam, vv))
            pair_count += 1

    for lam in range(p):
        if lam in (0, 1):
            continue
        t = t_lam(p, lam)
        for u in range(p):
            if u in (0, 1, t):
                continue
            v = v_lam(p, lam, u)
            if v in (None, 0, 1, u) or lambda_of_pair(p, u, v) != lam:
                failures.append(("bijection_lambda_to_pair", lam, u, v))
            if k_direct(p, u, v) != k_lambda(p, lam, u):
                failures.append(("K_weight", lam, u, v, k_direct(p, u, v), k_lambda(p, lam, u)))
            lambda_u_count += 1

        s0 = s0_lambda(p, lam)
        leg = chi(lam, p) * legendre_trace(p, t)
        if s0 != leg:
            failures.append(("S0_legendre", lam, s0, leg))

        wc = inv(1 - lam, p)
        omitted = omitted_sum(p, lam)
        if omitted != legendre_trace(p, t):
            failures.append(("omitted_sum", lam, omitted, legendre_trace(p, t)))
        cubic = kernel_direct(p, lam, wc)
        corr = excluded_correction_sum(p, lam)
        if cubic != corr:
            failures.append(("cubic_correction", lam, cubic, corr))

        direct_total = sum(kernel_direct(p, lam, w) for w in range(p))
        if direct_total != (p - 4) * s0:
            failures.append(("lambda_total", lam, direct_total, (p - 4) * s0))

        for w in range(p):
            if w in (0, 1, wc):
                continue
            beta, _ = beta_delta(p, lam, w)
            r = moving_root(p, lam, w)
            tt = legendre_parameter(p, w, r)
            if tt != t:
                failures.append(("mobius_parameter", lam, w, tt, t))
            q4 = quartic_complete(p, beta, w, r)
            pred = predicted_quartic(p, beta, w, r, t)
            if q4 != pred:
                failures.append(("mobius_factor", lam, w, q4, pred))

    if pair_count != lambda_u_count:
        failures.append(("count_mismatch", pair_count, lambda_u_count))

    if p <= 37:
        s4, s5 = s4_s5_direct(p)
        if (p - 4) * s4 != 5 * s5:
            failures.append(("S4_S5", s4, s5, (p - 4) * s4 - 5 * s5))

    return failures


def main():
    print("[VALIDACAO]")
    print("hipotese: red team linha a linha da prova candidata R5=(p-4)R4 via Legendre")
    print("arquivo_teorico: teorias/prova_r5_r4_via_legendre_lambda_v1_beta.md")
    print("arquivo_teste: validacoes/red_team_prova_r5_r4_legendre.py")
    print("entrada: bijecao lambda/u, pesos, Mobius, omitidos, cubico e normalizacao S4/S5")
    print("nivel_rigor: R2 beta")
    print()

    all_failures = []
    for p in PRIMES:
        failures = audit_prime(p)
        print(f"p={p} falhas={len(failures)}")
        if failures:
            print(f"  primeiras_falhas={failures[:5]}")
            all_failures.extend((p, failure) for failure in failures[:20])

    print()
    if all_failures:
        print(f"resultado_obtido: falhas={all_failures[:20]}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: nenhum erro encontrado nos lemas auditados")
        print("status: PASSOU_COMO_RED_TEAM")
    print("observacoes: auditoria computacional nao substitui revisao formal humana; escopo p<=53 para lemas locais e p<=37 para S4/S5 direto")


if __name__ == "__main__":
    main()
