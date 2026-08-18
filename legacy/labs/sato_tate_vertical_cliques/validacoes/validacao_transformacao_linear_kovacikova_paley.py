from fractions import Fraction

from validacao_kovacikova_parametros_paley import (
    PRIMES,
    kovacikova_counts_paley,
    t5_value,
    u_for_prime,
)


def poly_u(p):
    return (
        Fraction(33, 256) * p
        - Fraction(103, 384) * p**2
        + Fraction(1, 6) * p**3
        - Fraction(11, 384) * p**4
        + Fraction(1, 768) * p**5
    )


def poly_t5(p):
    return (
        Fraction(13, 512) * p
        - Fraction(113, 1536) * p**2
        + Fraction(23, 384) * p**3
        - Fraction(19, 1536) * p**4
        + Fraction(1, 1536) * p**5
    )


def main():
    print("[VALIDACAO]")
    print("hipotese: combinacoes lineares dos parametros livres de Kovacikova separam as coordenadas Paley u e T5")
    print("arquivo_teorico: teorias/transformacao_linear_kovacikova_paley_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_transformacao_linear_kovacikova_paley.py")
    print("entrada: primos p == 1 mod 4 fixos de 13 a 241")
    print("nivel_rigor: R2")
    print("criterio_sucesso: U_coord=u e T5_coord=T5 exatamente para todos os primos testados")
    print()

    failures = []
    for p in PRIMES:
        counts = kovacikova_counts_paley(p)
        k14 = counts["K14"]
        k14e = counts["K14_plus_edge"]
        k23 = counts["K23"]
        expected_u = u_for_prime(p)
        expected_t5 = t5_value(p)

        u_linear = k14e + 10 * k14 + 8 * k23
        t5_linear = k14e + 2 * k14 + 4 * k23

        denom = p * (p - 1)
        observed_u = Fraction(64) * (Fraction(u_linear) - poly_u(p)) / denom
        observed_t5 = Fraction(512) * (Fraction(t5_linear) - poly_t5(p)) / denom

        ok_u = observed_u == expected_u
        ok_t5 = observed_t5 == expected_t5
        print(
            "p={p:3d} U_coord={u_obs} u={u_exp:5d} ok_u={ok_u} "
            "T5_coord={t_obs} T5={t_exp:7d} ok_t5={ok_t5}".format(
                p=p,
                u_obs=observed_u,
                u_exp=expected_u,
                ok_u=ok_u,
                t_obs=observed_t5,
                t_exp=expected_t5,
                ok_t5=ok_t5,
            )
        )
        if not ok_u or not ok_t5:
            failures.append((p, observed_u, expected_u, observed_t5, expected_t5))

    print()
    print("transformacao_linear:")
    print("U_linear = K14_plus_edge + 10*K14 + 8*K23")
    print("T5_linear = K14_plus_edge + 2*K14 + 4*K23")
    print()
    print("polinomio_U = 33p/256 - 103p^2/384 + p^3/6 - 11p^4/384 + p^5/768")
    print("polinomio_T5 = 13p/512 - 113p^2/1536 + 23p^3/384 - 19p^4/1536 + p^5/1536")
    print()
    print("U_coord = 64*(U_linear - polinomio_U)/(p*(p-1))")
    print("T5_coord = 512*(T5_linear - polinomio_T5)/(p*(p-1))")
    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
        print("observacoes: nao promover a transformacao linear.")
    else:
        print("resultado_obtido: U_coord=u e T5_coord=T5 exatamente em todos os primos testados.")
        print("status: PASSOU")
        print("observacoes: validacao exata finita; formulas ainda foram derivadas por regressao previa e exigem derivacao teorica independente.")


if __name__ == "__main__":
    main()
