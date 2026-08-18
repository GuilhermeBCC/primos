from itertools import combinations

from validacao_expansao_caracteres_t5_linear import PAIRS
from validacao_kovacikova_parametros_paley import chi


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89]


def chi_table(p):
    table = [[0] * p for _ in range(p)]
    for a in range(p):
        for b in range(a + 1, p):
            value = chi(a - b, p)
            table[a][b] = value
            table[b][a] = value
    return table


def complete_sums_s4_s5(p):
    table = chi_table(p)
    s4 = 0
    s5 = 0
    pair_sum = 0
    for a, b, c in combinations(range(p), 3):
        abc = table[a][b] * table[a][c] * table[b][c]
        for d in range(c + 1, p):
            abcd = abc * table[a][d] * table[b][d] * table[c][d]
            s4 += abcd
            k4_total_for_5_extensions = abcd
            for e in range(d + 1, p):
                ae_be_ce = table[a][e] * table[b][e] * table[c][e]
                abce = abc * ae_be_ce
                abde = table[a][b] * table[a][d] * table[b][d] * table[a][e] * table[b][e] * table[d][e]
                acde = table[a][c] * table[a][d] * table[c][d] * table[a][e] * table[c][e] * table[d][e]
                bcde = table[b][c] * table[b][d] * table[c][d] * table[b][e] * table[c][e] * table[d][e]
                abcde = abcd * ae_be_ce * table[d][e]
                s5 += abcde
                pair_sum += 5 * abcde - (k4_total_for_5_extensions + abce + abde + acde + bcde)
    return s4, s5, pair_sum


def main():
    print("[VALIDACAO]")
    print("hipotese: o par residual pequeno 00b7+03ff equivale a identidade (p-4)S4_all=5S5_all em Paley")
    print("arquivo_teorico: teorias/par_residual_pequeno_s4_s5_v1_beta.md")
    print("arquivo_teste: validacoes/auditoria_par_residual_pequeno_s4_s5.py")
    print("entrada: somas completas de caracteres sobre 4- e 5-subconjuntos; primos p=13..89")
    print("nivel_rigor: R2 beta")
    print("criterio_sucesso: pair_sum=0 e (p-4)S4_all-5S5_all=0")
    print()
    print("S4_all = sum_{|A|=4} prod_{i<j in A} chi(ai-aj)")
    print("S5_all = sum_{|B|=5} prod_{i<j in B} chi(bi-bj)")
    print()

    failures = []
    for p in PRIMES:
        s4, s5, pair_sum = complete_sums_s4_s5(p)
        relation = (p - 4) * s4 - 5 * s5
        ok = relation == 0 and pair_sum == 0
        print(
            f"p={p:3d} S4={s4:8d} S5={s5:10d} "
            f"(p-4)S4-5S5={relation:5d} pair_sum={pair_sum:5d} ok={ok}"
        )
        if not ok:
            failures.append((p, s4, s5, relation, pair_sum))

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
        print("observacoes: revisar a leitura do par pequeno ou a normalizacao por 5-subconjuntos.")
    else:
        print("resultado_obtido: o par residual pequeno e equivalente a (p-4)S4_all=5S5_all e passou nos primos testados.")
        print("status: PASSOU")
        print("observacoes: R2 beta; falta demonstrar a identidade global das somas completas de discriminantes.")


if __name__ == "__main__":
    main()
