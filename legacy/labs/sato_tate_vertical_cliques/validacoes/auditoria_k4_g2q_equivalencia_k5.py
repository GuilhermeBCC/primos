from itertools import combinations

from auditoria_mapa_complemento_512_final import chi_table, formula_total, t5_value, u_for_prime
from red_team_normalizacao_c5 import count_k5_direct


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
DIRECT_K5_PRIMES = {29, 37, 41, 53}


def count_k4_g2(p):
    chi = chi_table(p)
    squares = [x for x in range(1, p) if chi[x] == 1]
    total = 0
    for quad in combinations(squares, 4):
        ok = True
        for a, b in combinations(quad, 2):
            if chi[(a - b) % p] != 1:
                ok = False
                break
        if ok:
            total += 1
    return total


def k5_from_s512(p, s512):
    numerator = p * (p - 1) * s512
    denominator = 122880
    assert numerator % denominator == 0
    return numerator // denominator


def k4_g2_from_s512(p, s512):
    numerator = (p - 1) * s512
    denominator = 24576
    assert numerator % denominator == 0
    return numerator // denominator


def main():
    print("[VALIDACAO]")
    print("hipotese: K5(P_p)=p/5*K4(G2(p)) e K4(G2(p))=(p-1)S_512/24576")
    print("arquivo_teorico: referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md")
    print("arquivo_teste: validacoes/auditoria_k4_g2q_equivalencia_k5.py")
    print("entrada: G2(p) induzido nos quadrados nao nulos, S_512 final e K5 direto parcial")
    print("criterio_sucesso: contagem direta de K4(G2) coincide com 5K5/p e com (p-1)S_512/24576")
    print("nivel_rigor: R1/R2 estrutural; nao e formula fechada externa para K4(G2)")
    print()

    all_ok = True
    direct_ok_count = 0

    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        t5 = t5_value(p, chi)
        s512 = formula_total(p, u, t5)
        k5 = k5_from_s512(p, s512)
        k4_direct = count_k4_g2(p)
        k4_from_s512 = k4_g2_from_s512(p, s512)
        ok_relation = 5 * k5 == p * k4_direct
        ok_s512 = k4_direct == k4_from_s512
        k5_direct = count_k5_direct(p) if p in DIRECT_K5_PRIMES else None
        ok_direct_k5 = k5_direct is None or k5_direct == k5
        if ok_direct_k5 and k5_direct is not None:
            direct_ok_count += 1
        ok = ok_relation and ok_s512 and ok_direct_k5
        all_ok = all_ok and ok

        print(
            f"p={p:3d} u={u:5d} T5={t5:6d} S512={s512:8d} "
            f"K4G2_direct={k4_direct:6d} K4G2_s512={k4_from_s512:6d} "
            f"K5={k5:8d} K5_direct={k5_direct if k5_direct is not None else 'NA'} ok={ok}"
        )
        print(f"  checks 5*K5=p*K4G2:{ok_relation} K4G2=(p-1)S512/24576:{ok_s512}")

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"primos_testados={len(PRIMES)}")
    print(f"K5_direto_conferido={direct_ok_count}")
    print("conclusao: a equivalencia estrutural K5(P_p)=p/5*K4(G2(p)) passa localmente")
    print("limite: nao foi localizada nesta sessao uma formula fechada externa para K4(G2(q))")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
