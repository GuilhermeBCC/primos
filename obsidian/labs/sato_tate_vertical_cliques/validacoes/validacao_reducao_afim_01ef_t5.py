from validacao_kovacikova_parametros_paley import a_v, chi, t5_value


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137]


def reduced_01ef_sum(p):
    total = 0
    for x in range(p):
        if x in (0, 1):
            continue
        for y in range(p):
            if y in (0, 1, x):
                continue
            for z in range(p):
                if z in (0, 1, x, y):
                    continue
                total += chi(x * y * z * (1 - x) * (1 - y) * (1 - z) * (x - z) * (y - z), p)
    return total


def legendre_expanded_t5(p):
    total = 0
    for v in range(p):
        if v in (0, 1):
            continue
        av = a_v(v, p)
        total += chi(v, p) * av * av
    return total + p - 3


def main():
    print("[VALIDACAO]")
    print("hipotese: a classe vertical 01ef reduz por normalizacao afim a soma cubica que define T5")
    print("arquivo_teorico: teorias/classe_vertical_01ef_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_reducao_afim_01ef_t5.py")
    print("entrada: soma reduzida em x,y,z para primos p=13..137")
    print("nivel_rigor: R2 beta")
    print("criterio_sucesso: R_01ef(p) deve coincidir exatamente com T5(p)")
    print()
    print("R_01ef(p) = sum* chi(x*y*z*(1-x)*(1-y)*(1-z)*(x-z)*(y-z))")
    print("restricoes: x,y,z distintos e fora de {0,1}")
    print("T5(p) = sum_{v != 0,1} chi(v) a_v^2 + p - 3")
    print()

    failures = []
    for p in PRIMES:
        reduced = reduced_01ef_sum(p)
        t5_direct = t5_value(p)
        t5_expanded = legendre_expanded_t5(p)
        ok = reduced == t5_direct == t5_expanded
        print(f"p={p:3d} R_01ef={reduced:7d} T5={t5_direct:7d} T5_expanded={t5_expanded:7d} diff={reduced - t5_direct:4d} ok={ok}")
        if not ok:
            failures.append((p, reduced, t5_direct, t5_expanded))

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
        print("observacoes: revisar restricoes de vertices distintos ou termo corretivo p-3 de T5.")
    else:
        print("resultado_obtido: a soma reduzida da classe 01ef coincide exatamente com T5 nos primos testados.")
        print("status: PASSOU")
        print("observacoes: R2 beta; falta prova formal de que as diagonais/bordas removidas produzem exatamente o termo +p-3.")


if __name__ == "__main__":
    main()
