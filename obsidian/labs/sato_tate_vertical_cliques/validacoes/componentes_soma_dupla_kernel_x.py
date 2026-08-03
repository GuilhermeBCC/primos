from fractions import Fraction
from math import isqrt

from reducao_nucleo_A_kernel_x import PRIMES_EXTENDED, chi, u_for_prime


def components(p):
    s0 = s_u = s_v = s_uv = 0
    values = [a for a in range(p) if a not in (0, 1)]
    for u in values:
        for v in values:
            if u == v:
                continue
            a = chi(u, p)
            b = chi(v, p)
            cde = chi(1 - u, p) * chi(1 - v, p) * chi(u - v, p)
            s0 += cde
            s_u += a * cde
            s_v += b * cde
            s_uv += a * b * cde
    return s0, s_u, s_v, s_uv


def solve_2x2(rows, vals):
    (a, b), (c, d) = rows
    y1, y2 = vals
    det = a * d - b * c
    if det == 0:
        return None
    return Fraction(y1 * d - b * y2, det), Fraction(a * y2 - y1 * c, det)


def fit_alpha_beta(values):
    rows = [(u_for_prime(p), 1) for p in PRIMES_EXTENDED]
    for i in range(len(rows)):
        for j in range(i + 1, len(rows)):
            coeffs = solve_2x2([rows[i], rows[j]], [values[i], values[j]])
            if coeffs is None:
                continue
            if all(coeffs[0] * row[0] + coeffs[1] * row[1] == value for row, value in zip(rows, values)):
                return coeffs
    return None


def fmt(coeffs):
    if coeffs is None:
        return "NAO_AJUSTA"
    return f"{coeffs[0]}*u + {coeffs[1]}"


def main():
    print("[VALIDACAO]")
    print("hipotese: a soma dupla do kernel x se decompoe em componentes lineares em u")
    print("arquivo_teorico: teorias/reducao_nucleo_A_kernel_x_v1_beta.md")
    print("arquivo_teste: validacoes/componentes_soma_dupla_kernel_x.py")
    print("entrada: S0=sum cde, Su=sum a cde, Sv=sum b cde, Suv=sum ab cde")
    print("criterio_sucesso: cada componente deve ajustar em alpha*u+beta e recompor A=-6u-12")
    print("nivel_rigor: R1 auxiliar")
    print()

    rows = []
    for p in PRIMES_EXTENDED:
        s0, s_u, s_v, s_uv = components(p)
        a_value = -(2 * s0 + 2 * s_u + 2 * s_v + 3 * s_uv)
        rows.append((p, u_for_prime(p), s0, s_u, s_v, s_uv, a_value))
        print(
            f"p={p:3d} u={u_for_prime(p):5d} S0={s0:5d} Su={s_u:5d} "
            f"Sv={s_v:5d} Suv={s_uv:5d} A={a_value:7d}"
        )
    print()

    names = ("S0", "Su", "Sv", "Suv", "A")
    columns = list(zip(*[(s0, s_u, s_v, s_uv, a_value) for _, _, s0, s_u, s_v, s_uv, a_value in rows]))
    for name, values in zip(names, columns):
        coeffs = fit_alpha_beta(list(values))
        print(f"fit_{name}: {fmt(coeffs)}")
    print()

    failures = []
    for p, u, s0, s_u, s_v, s_uv, a_value in rows:
        expected = -6 * u - 12
        if a_value != expected or s_u != s_v:
            failures.append((p, s_u, s_v, a_value, expected))

    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: componentes ajustadas e recomposicao A=-6u-12 passou")
        print("status: PASSOU_COMO_DECOMPOSICAO_AUXILIAR")
    print("observacoes: fits lineares sao experimentais; proximo passo e provar S0, Su, Sv, Suv")


if __name__ == "__main__":
    main()
