from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def u_for_prime(p):
    for a in range(isqrt(p) + 1):
        b2 = p - a * a
        b = isqrt(b2)
        if b * b != b2:
            continue
        if a % 2 == 1 and b % 2 == 0:
            return a * a - b * b
        if b % 2 == 1 and a % 2 == 0:
            return b * b - a * a
    raise ValueError(f"sem representacao p=A^2+B^2 para p={p}")


def legendre_trace_a(p, t):
    # a_t = -sum_x chi(x(x-1)(x-t)).
    return -sum(chi(x * (x - 1) * (x - t), p) for x in range(p))


def q_sum(p):
    total = 0
    for t in range(p):
        total -= chi(t * (t - 1), p) * legendre_trace_a(p, t)
    return total


def direct_components(p):
    s0 = s_u = s_v = s_uv = 0
    values = [a for a in range(p) if a not in (0, 1)]
    for u in values:
        for v in values:
            if u == v:
                continue
            a = chi(u, p)
            b = chi(v, p)
            c = chi(1 - u, p)
            d = chi(1 - v, p)
            e = chi(u - v, p)
            s0 += c * d * e
            s_u += a * c * d * e
            s_v += b * c * d * e
            s_uv += a * b * c * d * e
    return s0, s_u, s_v, s_uv


def audit_inner_quadratic(p):
    failures = []
    for u in range(p):
        if u in (0, 1):
            continue
        inner_s0 = 0
        inner_su = 0
        for v in range(p):
            if v in (0, 1, u):
                continue
            inner_s0 += chi((1 - v) * (u - v), p)
            inner_su += chi(u * (1 - v) * (u - v), p)
        expected_s0 = -1 - chi(u, p)
        expected_su = chi(u, p) * expected_s0
        if inner_s0 != expected_s0 or inner_su != expected_su:
            failures.append((u, inner_s0, expected_s0, inner_su, expected_su))
    return failures


def audit_suv_legendre_fibers(p):
    failures = []
    for u in range(p):
        if u in (0, 1):
            continue
        inner = 0
        for v in range(p):
            if v in (0, 1, u):
                continue
            inner += chi(v * (1 - v) * (u - v), p)
        expected = -legendre_trace_a(p, u)
        if inner != expected:
            failures.append((u, inner, expected))
    return failures


def main():
    print("[VALIDACAO]")
    print("hipotese: as quatro somas duplas do kernel x satisfazem S0=Su=Sv=2 e Suv=2u")
    print("arquivo_teorico: teorias/prova_somas_duplas_kernel_x_v1_beta.md")
    print("arquivo_teste: validacoes/auditoria_somas_duplas_kernel_x.py")
    print("entrada: componentes S0,Su,Sv,Suv do nucleo A/kernel x")
    print("criterio_sucesso: formulas internas, componentes globais e Suv=Q=2u")
    print("nivel_rigor: R2 beta")
    print()

    failures = []
    for p in PRIMES:
        inner_failures = audit_inner_quadratic(p)
        legendre_failures = audit_suv_legendre_fibers(p)
        s0, s_u, s_v, s_uv = direct_components(p)
        q = q_sum(p)
        expected_q = 2 * u_for_prime(p)
        ok = (
            not inner_failures
            and not legendre_failures
            and (s0, s_u, s_v) == (2, 2, 2)
            and s_uv == q == expected_q
        )
        print(
            f"p={p:3d} inner_fail={len(inner_failures):3d} legendre_fail={len(legendre_failures):3d} "
            f"S0={s0:3d} Su={s_u:3d} Sv={s_v:3d} Suv={s_uv:5d} Q={q:5d} 2u={expected_q:5d} ok={ok}"
        )
        if not ok:
            failures.append((p, inner_failures[:3], legendre_failures[:3], s0, s_u, s_v, s_uv, q, expected_q))
    print()

    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: auditoria das quatro somas duplas passou em todos os primos testados")
        print("status: PASSOU")
    print("observacoes: usa a identidade Q=2u como elo ja estabelecido; ainda requer red team textual da prova")


if __name__ == "__main__":
    main()
