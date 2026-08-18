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


def bad_u(p, lam):
    return (-lam * inv(1 - lam, p)) % p


def linear_coeffs(p, lam, w):
    beta = (w * (1 - lam) - 1) % p
    delta = (w * lam) % p
    return beta, delta


def quartic_core_direct(p, lam, w):
    u0 = bad_u(p, lam)
    total = 0
    for u in range(p):
        if u == u0:
            continue
        beta, delta = linear_coeffs(p, lam, w)
        total += chi(u * (u - 1) * (w - u) * (beta * u + delta), p)
    return total


def quartic_core_roots(p, lam, w):
    beta, delta = linear_coeffs(p, lam, w)
    u0 = bad_u(p, lam)
    if beta == 0:
        total = 0
        for u in range(p):
            if u == u0:
                continue
            total += chi(delta * u * (u - 1) * (w - u), p)
        return total, "cubic", None, None

    r = (-delta * inv(beta, p)) % p
    total_all = 0
    for u in range(p):
        total_all += chi(beta * u * (u - 1) * (w - u) * (u - r), p)
    excluded = chi(beta * u0 * (u0 - 1) * (w - u0) * (u0 - r), p)
    return total_all - excluded, "quartic", r, excluded


def kernel_by_w(p, lam, w):
    return chi(lam * (1 - lam) * w * (w - 1), p) * quartic_core_direct(p, lam, w)


def s0_lambda(p, lam):
    total = 0
    u0 = bad_u(p, lam)
    for u in range(p):
        if u == u0:
            continue
        den = a_lam(p, lam, u)
        total += chi(lam * (1 - lam) * u * (u - 1) * inv(den, p), p)
    return total


def main():
    print("[VALIDACAO]")
    print("hipotese: o kernel em u para w fixo e uma soma quartica de Legendre, com um ponto excluido A(u)=0")
    print("arquivo_teorico: teorias/kernel_quartico_legendre_v1_beta.md")
    print("arquivo_teste: validacoes/analise_kernel_quartico_legendre.py")
    print("entrada: todos lambdas !=0,1 e w em F_p; primos p==1 mod4 ate 113")
    print("criterio_sucesso: formula por raiz r=-w*lambda/(w(1-lambda)-1) coincide com kernel direto")
    print("nivel_rigor: R2 beta")
    print()

    failures = []
    summaries = []
    for p in PRIMES:
        degenerate_count = 0
        excluded_nonzero = 0
        sample = []
        for lam in range(p):
            if lam in (0, 1):
                continue
            s_kernel = 0
            s0 = s0_lambda(p, lam)
            for w in range(p):
                direct = quartic_core_direct(p, lam, w)
                roots, kind, r, excluded = quartic_core_roots(p, lam, w)
                if direct != roots:
                    failures.append((p, lam, w, direct, roots, kind, r, excluded))
                    break
                if kind == "cubic":
                    degenerate_count += 1
                if excluded not in (None, 0):
                    excluded_nonzero += 1
                s_kernel += kernel_by_w(p, lam, w)
                if len(sample) < 5 and w not in (0, 1):
                    beta, delta = linear_coeffs(p, lam, w)
                    sample.append((lam, w, kind, beta, delta, r, direct, excluded))
            if s_kernel != (p - 4) * s0:
                failures.append((p, lam, "sum", s_kernel, (p - 4) * s0))
        summaries.append((p, degenerate_count, excluded_nonzero, sample))

    for p, degenerate_count, excluded_nonzero, sample in summaries:
        print(f"p={p} casos_cubicos={degenerate_count} exclusoes_nao_zero={excluded_nonzero}")
        for row in sample:
            lam, w, kind, beta, delta, r, direct, excluded = row
            print(
                f"  lambda={lam:3d} w={w:3d} tipo={kind:7s} "
                f"beta={beta:3d} delta={delta:3d} r={str(r):>3s} "
                f"core={direct:5d} excluido={excluded}"
            )
        print()

    if failures:
        print(f"resultado_obtido: falhas={failures[:10]}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: o kernel e exatamente uma soma quartica/cubica de raizes lineares com o ponto A(u)=0 excluido")
        print("status: PASSOU")
    print("observacoes: a avaliacao fechada restante deve lidar com o termo excluido e com o caso cubico w=1/(1-lambda)")


if __name__ == "__main__":
    main()
