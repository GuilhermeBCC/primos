from math import isqrt

from parametrizacao_uv_par_grande_compacto import (
    PRIMES,
    outer_value,
    valid_uv_pairs,
    valid_x_for_uv,
    x_kernel_value,
)


PRIMES_EXTENDED = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]

KERNEL_X_TERMS = (
    (("u", "v", "1-u", "1-v", "u-v"), 1),
    (("v", "1-u", "1-v", "u-v"), 1),
    (("u", "1-u", "1-v", "u-v"), 1),
)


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


def direct_kernel_x(p):
    total = 0
    for u, v in valid_uv_pairs(p):
        outer_sum = sum(coeff * outer_value(support, u, v, p) for support, coeff in KERNEL_X_TERMS)
        for x in valid_x_for_uv(p, u, v):
            total += outer_sum * x_kernel_value(("x",), x, u, v, p)
    return total


def inner_formula(u, v, p):
    # sum_{x notin {0,1,1/u,1/v}} chi(x)
    return -(1 + chi(u, p) + chi(v, p))


def reduced_kernel_x(p):
    total = 0
    for u, v in valid_uv_pairs(p):
        outer_sum = sum(coeff * outer_value(support, u, v, p) for support, coeff in KERNEL_X_TERMS)
        total += outer_sum * inner_formula(u, v, p)
    return total


def expanded_double_sum(p):
    total = 0
    for u, v in valid_uv_pairs(p):
        a = chi(u, p)
        b = chi(v, p)
        c = chi(1 - u, p)
        d = chi(1 - v, p)
        e = chi(u - v, p)
        total += -c * d * e * (2 + 2 * a + 2 * b + 3 * a * b)
    return total


def main():
    print("[VALIDACAO]")
    print("hipotese: o nucleo A representado por kernel x reduz a soma dupla -sum cde(2+2a+2b+3ab)")
    print("arquivo_teorico: teorias/reducao_nucleo_A_kernel_x_v1_beta.md")
    print("arquivo_teste: validacoes/reducao_nucleo_A_kernel_x.py")
    print("entrada: kernel x da classe residual A, primos p==1 mod4 ate 149")
    print("criterio_sucesso: direto = reduzido = soma dupla = -6u-12")
    print("nivel_rigor: R2 beta se passar; ainda nao prova a soma dupla")
    print()

    failures = []
    for p in PRIMES_EXTENDED:
        direct = direct_kernel_x(p)
        reduced = reduced_kernel_x(p)
        expanded = expanded_double_sum(p)
        expected = -6 * u_for_prime(p) - 12
        ok = direct == reduced == expanded == expected
        print(
            f"p={p:3d} direct={direct:7d} reduced={reduced:7d} "
            f"expanded={expanded:7d} expected={expected:7d} ok={ok}"
        )
        if not ok:
            failures.append((p, direct, reduced, expanded, expected))
    print()

    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: kernel x reduzido corretamente e igual a -6u-12 em todos os primos testados")
        print("status: PASSOU")
    print("observacoes: falta provar formalmente a soma dupla -sum cde(2+2a+2b+3ab)=-6u-12")


if __name__ == "__main__":
    main()
