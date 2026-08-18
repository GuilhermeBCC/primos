from collections import defaultdict


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def inv(a, p):
    return pow(a % p, p - 2, p)


def k4(p, u, v):
    return chi(u * v * (u - 1) * (v - 1) * (u - v), p)


def q_inner(p, u, v):
    return sum(
        chi(w * (w - 1) * (w - u) * (w - v), p)
        for w in range(p)
        if w not in (0, 1, u, v)
    )


def defect(p, u, v):
    return k4(p, u, v) * (q_inner(p, u, v) - (p - 4))


def cross_ratio_01uv(p, u, v):
    return (u * (1 - v) * inv(v * (1 - u), p)) % p


def v_from_lambda_u(p, lam, u):
    den = (lam + (1 - lam) * u) % p
    if den == 0:
        return None
    return (u * inv(den, p)) % p


def anharmonic_orbit(p, lam):
    vals = {
        lam % p,
        (1 - lam) % p,
        inv(lam, p),
        (1 - inv(lam, p)) % p,
        inv(1 - lam, p),
        (lam * inv(lam - 1, p)) % p,
    }
    return tuple(sorted(x for x in vals if x not in (0, 1)))


def lambda_sum(p, lam):
    total = 0
    covered = set()
    for u in range(p):
        if u in (0, 1):
            continue
        v = v_from_lambda_u(p, lam, u)
        if v is None or v in (0, 1, u):
            continue
        if cross_ratio_01uv(p, u, v) != lam % p:
            raise AssertionError((p, lam, u, v, cross_ratio_01uv(p, u, v)))
        covered.add((u, v))
        total += defect(p, u, v)
    return total, covered


def direct_class_sum(p, orbit):
    total = 0
    covered = set()
    orbit_set = set(orbit)
    for u in range(p):
        if u in (0, 1):
            continue
        for v in range(p):
            if v in (0, 1, u):
                continue
            if cross_ratio_01uv(p, u, v) in orbit_set:
                covered.add((u, v))
                total += defect(p, u, v)
    return total, covered


def main():
    print("[VALIDACAO]")
    print("hipotese: cada classe de razao cruzada pode ser parametrizada por v=u/(lambda+(1-lambda)u)")
    print("arquivo_teorico: teorias/parametrizacao_classe_razao_cruzada_r5_r4_v1_beta.md")
    print("arquivo_teste: validacoes/parametrizacao_classe_razao_cruzada_r5_r4.py")
    print("entrada: lambdas fora de {0,1}; primos p==1 mod 4")
    print("criterio_sucesso: cada soma de defeito com lambda fixo zera e a uniao das lambdas anharmonicas cobre a classe")
    print("nivel_rigor: R2 beta")
    print()

    failures = []
    for p in PRIMES:
        seen_orbits = set()
        orbit_reports = []
        for lam in range(p):
            if lam in (0, 1):
                continue
            orbit = anharmonic_orbit(p, lam)
            if orbit in seen_orbits:
                continue
            seen_orbits.add(orbit)

            lam_parts = []
            union_pairs = set()
            orbit_sum = 0
            for mu in orbit:
                part, pairs = lambda_sum(p, mu)
                lam_parts.append((mu, part, len(pairs)))
                union_pairs |= pairs
                orbit_sum += part

            direct_sum, direct_pairs = direct_class_sum(p, orbit)
            lambda_parts_zero = all(part == 0 for _, part, _ in lam_parts)
            ok = lambda_parts_zero and orbit_sum == direct_sum == 0 and union_pairs == direct_pairs
            if not ok:
                failures.append((p, orbit, orbit_sum, direct_sum, len(union_pairs), len(direct_pairs)))
            orbit_reports.append((orbit, orbit_sum, lam_parts[:6], len(union_pairs), ok))

        print(f"p={p}")
        print(f"  classes: {len(orbit_reports)}")
        print(f"  falhas: {sum(1 for report in orbit_reports if not report[-1])}")
        print(f"  primeiras_classes:")
        for orbit, orbit_sum, lam_parts, size, ok in orbit_reports[:5]:
            print(f"    orbit={orbit} tamanho={size} soma={orbit_sum} partes={lam_parts} ok={ok}")
        print()

    if failures:
        print(f"resultado_obtido: falhas={failures[:10]}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: a parametrizacao por lambda cobre exatamente cada classe e cada soma com lambda fixo zera")
        print("status: PASSOU")
    print("observacoes: o alvo formal foi refinado para uma identidade univariada em lambda, mais forte que o cancelamento por orbita")


if __name__ == "__main__":
    main()
