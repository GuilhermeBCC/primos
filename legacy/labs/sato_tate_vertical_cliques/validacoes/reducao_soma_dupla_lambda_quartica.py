PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def inv(a, p):
    return pow(a % p, p - 2, p)


def a_lam(p, lam, u):
    return (lam + (1 - lam) * u) % p


def v_lam(p, lam, u):
    den = a_lam(p, lam, u)
    if den == 0:
        return None
    return (u * inv(den, p)) % p


def k_direct(p, lam, u):
    v = v_lam(p, lam, u)
    if v is None or u in (0, 1) or v in (0, 1, u):
        return 0
    return chi(u * v * (u - 1) * (v - 1) * (u - v), p)


def q_direct(p, u, v):
    return sum(chi(w * (w - 1) * (w - u) * (w - v), p) for w in range(p))


def direct_s0_s1(p, lam):
    s0 = 0
    s1 = 0
    for u in range(p):
        k = k_direct(p, lam, u)
        if k == 0:
            continue
        v = v_lam(p, lam, u)
        s0 += k
        s1 += k * q_direct(p, u, v)
    return s0, s1


def k_simplified(p, lam, u):
    den = a_lam(p, lam, u)
    if den == 0:
        return 0
    return chi(lam * (1 - lam) * u * (u - 1) * inv(den, p), p)


def inner_direct_by_w(p, lam, w):
    total = 0
    for u in range(p):
        k = k_direct(p, lam, u)
        if k == 0:
            continue
        v = v_lam(p, lam, u)
        total += k * chi(w * (w - 1) * (w - u) * (w - v), p)
    return total


def quartic_kernel(p, lam, w, u):
    # K_lambda(u)*chi(w(w-1)(w-u)(w-v_lambda(u))) after clearing A_lambda(u)^2.
    linear = (w * a_lam(p, lam, u) - u) % p
    return chi(lam * (1 - lam) * w * (w - 1) * u * (u - 1) * (w - u) * linear, p)


def inner_quartic_by_w(p, lam, w):
    bad_u = (-lam * inv(1 - lam, p)) % p
    total = 0
    for u in range(p):
        if u == bad_u:
            continue
        total += quartic_kernel(p, lam, w, u)
    return total


def s1_quartic(p, lam):
    return sum(inner_quartic_by_w(p, lam, w) for w in range(p))


def main():
    print("[VALIDACAO]")
    print("hipotese: a identidade com lambda fixo reduz a somas quarticas apos trocar u,w")
    print("arquivo_teorico: teorias/reducao_soma_dupla_lambda_quartica_v1_beta.md")
    print("arquivo_teste: validacoes/reducao_soma_dupla_lambda_quartica.py")
    print("entrada: todos lambdas !=0,1 para primos p==1 mod4 ate 113")
    print("criterio_sucesso: K simplificado, inner_w quartico e S1=(p-4)S0 batem exatamente")
    print("nivel_rigor: R2 beta")
    print()

    failures = []
    summaries = []
    for p in PRIMES:
        lambda_failures = []
        sample_rows = []
        for lam in range(p):
            if lam in (0, 1):
                continue

            # Check simplified K on allowed u.
            for u in range(p):
                kd = k_direct(p, lam, u)
                ks = k_simplified(p, lam, u)
                if kd != ks:
                    lambda_failures.append((lam, "K", u, kd, ks))
                    break

            s0, s1 = direct_s0_s1(p, lam)
            sq = s1_quartic(p, lam)
            if s1 != sq or s1 != (p - 4) * s0:
                lambda_failures.append((lam, "S", s0, s1, sq, (p - 4) * s0))

            for w in range(p):
                inner_direct = inner_direct_by_w(p, lam, w)
                inner_quartic = inner_quartic_by_w(p, lam, w)
                if inner_direct != inner_quartic:
                    lambda_failures.append((lam, "I", w, inner_direct, inner_quartic))
                    break

            if len(sample_rows) < 5:
                sample_rows.append((lam, s0, s1, sq, s1 - (p - 4) * s0))

        summaries.append((p, len(lambda_failures), sample_rows))
        if lambda_failures:
            failures.append((p, lambda_failures[:5]))

    for p, nfail, sample_rows in summaries:
        print(f"p={p} falhas={nfail}")
        for row in sample_rows:
            lam, s0, s1, sq, defect = row
            print(f"  lambda={lam:3d} S0={s0:5d} S1={s1:7d} S1_quartic={sq:7d} defeito={defect:4d}")
        print()

    if failures:
        print(f"resultado_obtido: falhas={failures[:10]}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: a troca de ordem reduz exatamente S1 a soma quartica em u, e S1=(p-4)S0 para todo lambda testado")
        print("status: PASSOU")
    print("observacoes: a prova restante e avaliar a familia quartica ou provar diretamente S1_quartic=(p-4)S0")


if __name__ == "__main__":
    main()
