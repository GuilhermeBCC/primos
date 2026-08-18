PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def inv(a, p):
    return pow(a % p, p - 2, p)


def a_lam(p, lam, u):
    return (lam + (1 - lam) * u) % p


def bad_u(p, lam):
    return (-lam * inv(1 - lam, p)) % p


def s0_lambda(p, lam):
    u0 = bad_u(p, lam)
    total = 0
    for u in range(p):
        if u == u0:
            continue
        total += chi(lam * (1 - lam) * u * (u - 1) * inv(a_lam(p, lam, u), p), p)
    return total


def legendre_trace(p, t):
    return sum(chi(y * (y - 1) * (y - t), p) for y in range(p))


def beta(p, lam, w):
    return (w * (1 - lam) - 1) % p


def cubic_w(p, lam):
    return inv(1 - lam, p)


def kernel_direct(p, lam, w):
    u0 = bad_u(p, lam)
    outer = chi(lam * (1 - lam) * w * (w - 1), p)
    total = 0
    for u in range(p):
        if u == u0:
            continue
        total += chi(lam * (1 - lam) * w * (w - 1) * u * (u - 1) * (w - u) * (w * a_lam(p, lam, u) - u), p)
    # The line above already includes the outer factor inside chi. Kept direct
    # to avoid double counting errors in this audit.
    return total


def omitted_sum_non_degenerate(p, lam):
    t = lam * inv(lam - 1, p) % p
    wc = cubic_w(p, lam)
    total = 0
    for w in range(p):
        if w in (0, 1, wc):
            continue
        y0 = (1 - w) % p
        total += chi(y0 * (y0 - 1) * (y0 - t), p)
    return total


def non_degenerate_prediction(p, lam):
    t = lam * inv(lam - 1, p) % p
    lp = legendre_trace(p, t)
    omitted = omitted_sum_non_degenerate(p, lam)
    return chi(lam, p) * ((p - 3) * lp - omitted), lp, omitted


def excluded_correction_sum(p, lam):
    wc = cubic_w(p, lam)
    total = 0
    for w in range(p):
        if w in (0, 1, wc):
            continue
        outer = chi(lam * (1 - lam) * w * (w - 1), p)
        excluded_core = chi(w * (1 - lam) + lam, p)
        total += outer * excluded_core
    return total


def main():
    print("[VALIDACAO]")
    print("hipotese: a soma em w dos tracos Legendre reduzidos prova S1_quartic(lambda)=(p-4)S0(lambda)")
    print("arquivo_teorico: teorias/soma_w_legendre_lambda_v1_beta.md")
    print("arquivo_teste: validacoes/soma_w_legendre_lambda.py")
    print("entrada: todos lambdas !=0,1; primos p==1 mod4 ate 149")
    print("criterio_sucesso: S0=chi(lambda)L(t), omitidos=L(t), correcao_excluidos=cubico, soma=(p-4)S0")
    print("nivel_rigor: R2 beta")
    print()

    failures = []
    summaries = []
    for p in PRIMES:
        sample = []
        for lam in range(p):
            if lam in (0, 1):
                continue
            t = lam * inv(lam - 1, p) % p
            s0 = s0_lambda(p, lam)
            lp = legendre_trace(p, t)
            omitted = omitted_sum_non_degenerate(p, lam)
            wc = cubic_w(p, lam)
            cubic = kernel_direct(p, lam, wc)
            excluded_corr = excluded_correction_sum(p, lam)
            nondeg_pred, _, _ = non_degenerate_prediction(p, lam)
            direct_total = sum(kernel_direct(p, lam, w) for w in range(p))

            expected_s0 = chi(lam, p) * lp
            expected_total = (p - 4) * s0
            ok = (
                s0 == expected_s0
                and omitted == lp
                and excluded_corr == cubic
                and nondeg_pred == expected_total
                and direct_total == expected_total
            )
            if not ok:
                failures.append((p, lam, t, s0, expected_s0, lp, omitted, cubic, excluded_corr, nondeg_pred, direct_total, expected_total))
                break
            if len(sample) < 5:
                sample.append((lam, t, s0, lp, omitted, cubic, excluded_corr, direct_total, expected_total))
        summaries.append((p, sample))

    for p, sample in summaries:
        print(f"p={p}")
        for lam, t, s0, lp, omitted, cubic, excluded_corr, direct_total, expected_total in sample:
            print(
                f"  lambda={lam:3d} t={t:3d} S0={s0:5d} "
                f"L={lp:5d} omitidos={omitted:5d} cubico={cubic:4d} "
                f"corr={excluded_corr:4d} "
                f"soma={direct_total:7d} alvo={expected_total:7d}"
            )
        print()

    if failures:
        print(f"resultado_obtido: falhas={failures[:10]}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: a soma em w fecha a identidade para todos os lambdas testados")
        print("status: PASSOU")
    print("observacoes: o caso cubico nao zera; ele cancela a correcao dos pontos excluidos A(u)=0 nos w nao degenerados")


if __name__ == "__main__":
    main()
