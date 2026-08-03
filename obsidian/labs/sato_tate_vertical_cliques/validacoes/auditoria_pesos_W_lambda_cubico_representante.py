from parametrizacao_uv_par_grande_compacto import (
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
)
from diagnostico_traco_cubico_representante_legendre import legendre_trace


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
KERNEL = ("x", "1-ux", "1-vx")


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def inv(a, p):
    return pow(a % p, -1, p)


def u_invariant(p):
    for a in range(1, p):
        for b in range(0, p):
            if a % 2 == 1 and b % 2 == 0 and a * a + b * b == p:
                return a * a - b * b
    raise ValueError(p)


def kernel_terms():
    return [
        (outer_support, coeff)
        for (outer_support, x_support), coeff in UV_EXPANSION.items()
        if x_support == KERNEL
    ]


TERMS = kernel_terms()


def outer_sum(u, v, p):
    return sum(coeff * outer_value(outer, u, v, p) for outer, coeff in TERMS)


def W_direct(lam, p):
    total = 0
    forbidden = {0, 1, inv(lam, p)}
    for u in range(p):
        if u in forbidden:
            continue
        v = (lam * u) % p
        total += outer_sum(u, v, p) * chi(u, p)
    return total


def W_formula(lam, p):
    a = chi(lam, p)
    b = chi(1 - lam, p)
    return -1 - a - b - 3 * a * b


def audit_prime(p):
    failures = []
    components = [0, 0, 0, 0]
    weighted_total = 0
    for lam in range(p):
        if lam in (0, 1):
            continue
        direct = W_direct(lam, p)
        formula = W_formula(lam, p)
        if direct != formula:
            failures.append((lam, direct, formula))
        L = legendre_trace(lam, p)
        a = chi(lam, p)
        b = chi(1 - lam, p)
        components[0] += L
        components[1] += a * L
        components[2] += b * L
        components[3] += a * b * L
        weighted_total += formula * L

    expected_components = [2, 2, 2, 2 * u_invariant(p)]
    expected_total = -6 * u_invariant(p) - 6
    return failures, components, expected_components, weighted_total, expected_total


def main():
    print("[VALIDACAO]")
    print("hipotese: o peso externo W(lambda) do cubico representante simplifica e a soma W(lambda)L(lambda) usa os componentes 2,2,2,2u")
    print("arquivo_teorico: teorias/prova_pesos_W_lambda_cubico_representante_v1.md")
    print("arquivo_teste: validacoes/auditoria_pesos_W_lambda_cubico_representante.py")
    print("entrada: W(lambda)=sum_u outer(u,lambda u)chi(u); primos p==1 mod4 ate 149")
    print("criterio_sucesso: W direto=W formula, componentes Legendre=[2,2,2,2u], total=-6u-6")
    print("nivel_rigor: R3 local se passar")
    print()

    all_ok = True
    for p in PRIMES:
        failures, components, expected_components, total, expected_total = audit_prime(p)
        ok = not failures and components == expected_components and total == expected_total
        all_ok = all_ok and ok
        print(
            f"p={p:3d} failures={len(failures):3d} components={components} "
            f"expected_components={expected_components} total={total:7d} "
            f"expected_total={expected_total:7d} ok={ok}"
        )
        if failures:
            print(f"  primeira_falha={failures[0]}")
    print()

    if all_ok:
        print("resultado_obtido: pesos W(lambda) e soma Legendre agregada passaram em todos os primos")
        print("status: PASSOU")
    else:
        print("resultado_obtido: falha na formula de W(lambda) ou nos componentes Legendre")
        print("status: FALHOU")
    print("observacoes: reutiliza a identidade R3 J=2u no componente chi(lambda)chi(1-lambda)L(lambda)")


if __name__ == "__main__":
    main()
