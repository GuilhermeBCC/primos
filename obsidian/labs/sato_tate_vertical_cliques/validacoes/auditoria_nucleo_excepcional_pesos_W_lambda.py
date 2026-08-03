from parametrizacao_uv_par_grande_compacto import (
    UV_EXPANSION,
    outer_value,
    valid_uv_pairs,
    valid_x_for_uv,
    x_kernel_value,
)
from diagnostico_traco_cubico_representante_legendre import legendre_trace


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
KERNEL = ("1-x", "1-ux", "1-vx")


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


def inner_complete(u, v, p):
    return sum(x_kernel_value(KERNEL, x, u, v, p) for x in range(p))


def inner_restricted(u, v, p):
    return sum(x_kernel_value(KERNEL, x, u, v, p) for x in valid_x_for_uv(p, u, v))


def lambda_exceptional(u, v, p):
    return (v * (u - 1) * inv(u * (v - 1), p)) % p


def inner_factor(u, v, p):
    return chi(u * (v - 1), p)


def inner_formula(u, v, p):
    return inner_factor(u, v, p) * legendre_trace(lambda_exceptional(u, v, p), p)


def W_direct(lam, p):
    total = 0
    for u, v in valid_uv_pairs(p):
        if lambda_exceptional(u, v, p) != lam:
            continue
        total += outer_sum(u, v, p) * inner_factor(u, v, p)
    return total


def W_base(lam, p):
    a = chi(lam, p)
    b = chi(1 - lam, p)
    return -1 - a - b - 3 * a * b


def audit_prime(p):
    inner_failures = []
    W_failures = []
    restricted_failures = []
    components = [0, 0, 0, 0]
    weighted_complete = 0
    direct_complete = 0
    direct_restricted = 0
    border_total = 0

    for u, v in valid_uv_pairs(p):
        complete = inner_complete(u, v, p)
        formula = inner_formula(u, v, p)
        if complete != formula:
            inner_failures.append((u, v, complete, formula, lambda_exceptional(u, v, p)))

        restricted = inner_restricted(u, v, p)
        if restricted != complete - 1:
            restricted_failures.append((u, v, restricted, complete))

        out = outer_sum(u, v, p)
        direct_complete += out * complete
        direct_restricted += out * restricted
        border_total += out

    for lam in range(p):
        if lam in (0, 1):
            continue
        direct = W_direct(lam, p)
        expected = -8 * W_base(lam, p)
        if direct != expected:
            W_failures.append((lam, direct, expected))

        L = legendre_trace(lam, p)
        a = chi(lam, p)
        b = chi(1 - lam, p)
        components[0] += L
        components[1] += a * L
        components[2] += b * L
        components[3] += a * b * L
        weighted_complete += expected * L

    up = u_invariant(p)
    expected_components = [2, 2, 2, 2 * up]
    expected_complete = 48 * up + 48
    expected_border = -48
    expected_restricted = 48 * up + 96
    expected_minus_8A = -8 * (-6 * up - 12)
    return {
        "inner_failures": inner_failures,
        "W_failures": W_failures,
        "restricted_failures": restricted_failures,
        "components": components,
        "expected_components": expected_components,
        "weighted_complete": weighted_complete,
        "direct_complete": direct_complete,
        "expected_complete": expected_complete,
        "border_total": border_total,
        "expected_border": expected_border,
        "direct_restricted": direct_restricted,
        "expected_restricted": expected_restricted,
        "expected_minus_8A": expected_minus_8A,
    }


def main():
    print("[VALIDACAO]")
    print("hipotese: o nucleo excepcional 1-x*1-ux*1-vx e -8 vezes o peso Legendre comum, com borda agregada -48")
    print("arquivo_teorico: teorias/prova_nucleo_excepcional_pesos_W_lambda_v1.md")
    print("arquivo_teste: validacoes/auditoria_nucleo_excepcional_pesos_W_lambda.py")
    print("entrada: nucleo excepcional do par grande; primos p==1 mod4 ate 149")
    print("criterio_sucesso: inner=L(lambda), W=-8W_base, borda=-48, restrito=-8A_x")
    print("nivel_rigor: R3 local se passar")
    print()

    all_ok = True
    for p in PRIMES:
        result = audit_prime(p)
        ok = (
            not result["inner_failures"]
            and not result["W_failures"]
            and not result["restricted_failures"]
            and result["components"] == result["expected_components"]
            and result["weighted_complete"] == result["expected_complete"]
            and result["direct_complete"] == result["expected_complete"]
            and result["border_total"] == result["expected_border"]
            and result["direct_restricted"] == result["expected_restricted"]
            and result["direct_restricted"] == result["expected_minus_8A"]
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} inner_fail={len(result['inner_failures']):3d} "
            f"W_fail={len(result['W_failures']):3d} "
            f"restr_fail={len(result['restricted_failures']):3d} "
            f"components={result['components']} "
            f"complete={result['direct_complete']:7d}/{result['expected_complete']:7d} "
            f"weighted={result['weighted_complete']:7d}/{result['expected_complete']:7d} "
            f"border={result['border_total']:5d}/{result['expected_border']:5d} "
            f"restricted={result['direct_restricted']:7d}/{result['expected_restricted']:7d} "
            f"ok={ok}"
        )
        if result["inner_failures"]:
            print(f"  primeira_inner_falha={result['inner_failures'][0]}")
        if result["W_failures"]:
            print(f"  primeira_W_falha={result['W_failures'][0]}")
        if result["restricted_failures"]:
            print(f"  primeira_restr_falha={result['restricted_failures'][0]}")
    print()

    if all_ok:
        print("resultado_obtido: nucleo excepcional fechado como -8A_x por pesos Legendre e borda agregada")
        print("status: PASSOU")
    else:
        print("resultado_obtido: falha na prova local do nucleo excepcional")
        print("status: FALHOU")
    print("observacoes: esta etapa fecha o ultimo nucleo nao nulo do par residual grande, localmente")


if __name__ == "__main__":
    main()
