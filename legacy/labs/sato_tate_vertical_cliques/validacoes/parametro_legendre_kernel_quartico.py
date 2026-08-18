PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def inv(a, p):
    return pow(a % p, p - 2, p)


def beta_delta(p, lam, w):
    return (w * (1 - lam) - 1) % p, (w * lam) % p


def moving_root(p, lam, w):
    beta, delta = beta_delta(p, lam, w)
    if beta == 0:
        return None
    return (-delta * inv(beta, p)) % p


def legendre_parameter(p, w, r):
    # Mobius map x -> x*(1-w)/(x-w) sends 0 -> 0, 1 -> 1, w -> infinity.
    if r == w:
        return None
    return (r * (1 - w) * inv(r - w, p)) % p


def quartic_sum(p, beta, w, r):
    return sum(chi(beta * u * (u - 1) * (w - u) * (u - r), p) for u in range(p))


def legendre_trace(p, t):
    return sum(chi(x * (x - 1) * (x - t), p) for x in range(p))


def predicted_quartic_sum(p, beta, w, r):
    t = legendre_parameter(p, w, r)
    # Under x = y*w/(y-(1-w)) inverse denominator contributes square;
    # w^2 and (w-1)^2 disappear under chi, leaving beta*(w-r).
    factor = chi(beta * (w - r), p)
    missing_y = (1 - w) % p
    missing_value = chi(missing_y * (missing_y - 1) * (missing_y - t), p)
    return factor * (legendre_trace(p, t) - missing_value), t, factor


def parameter_closed_form(p, lam, w):
    den = (w * (1 - lam) - 1) % p
    if den == 0:
        return None
    r = (-w * lam * inv(den, p)) % p
    return legendre_parameter(p, w, r)


def anharmonic_orbit(p, lam):
    vals = {
        lam % p,
        (1 - lam) % p,
        inv(lam, p),
        (1 - inv(lam, p)) % p,
        inv(1 - lam, p),
        (lam * inv(lam - 1, p)) % p,
    }
    return {x for x in vals if x not in (0, 1)}


def main():
    print("[VALIDACAO]")
    print("hipotese: a quartica {0,1,w,r} reduz a traco Legendre por transformacao de Mobius")
    print("arquivo_teorico: teorias/parametro_legendre_kernel_quartico_v1_beta.md")
    print("arquivo_teste: validacoes/parametro_legendre_kernel_quartico.py")
    print("entrada: beta != 0, w fora de {0,1}; todos lambdas !=0,1; primos p==1 mod4 ate 113")
    print("criterio_sucesso: soma quartica completa = chi(beta*(w-r))*(L_p(t)-ponto_omitido)")
    print("nivel_rigor: R2 beta")
    print()

    failures = []
    summaries = []
    for p in PRIMES:
        checked = 0
        special_t = 0
        sample = []
        for lam in range(p):
            if lam in (0, 1):
                continue
            orbit = anharmonic_orbit(p, lam)
            for w in range(p):
                if w in (0, 1):
                    continue
                beta, _ = beta_delta(p, lam, w)
                if beta == 0:
                    continue
                r = moving_root(p, lam, w)
                if r in (0, 1, w):
                    special_t += 1
                    continue
                direct = quartic_sum(p, beta, w, r)
                predicted, t, factor = predicted_quartic_sum(p, beta, w, r)
                if t not in orbit or direct != predicted:
                    failures.append((p, lam, w, beta, r, t, factor, direct, predicted, sorted(orbit)))
                    break
                checked += 1
                if len(sample) < 5:
                    sample.append((lam, w, beta, r, t, factor, direct))
        summaries.append((p, checked, special_t, sample))

    for p, checked, special_t, sample in summaries:
        print(f"p={p} checados={checked} casos_especiais={special_t}")
        for lam, w, beta, r, t, factor, direct in sample:
            print(
                f"  lambda={lam:3d} w={w:3d} beta={beta:3d} "
                f"r={r:3d} t={t:3d} fator={factor:2d} soma={direct:5d}"
            )
        print()

    if failures:
        print(f"resultado_obtido: falhas={failures[:10]}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: toda quartica nao degenerada reduz ao traco Legendre com fator previsto")
        print("status: PASSOU")
    print("observacoes: o parametro t fica na orbita anharmonica de lambda; falta somar o fator em w, o ponto omitido e o caso beta=0")


if __name__ == "__main__":
    main()
