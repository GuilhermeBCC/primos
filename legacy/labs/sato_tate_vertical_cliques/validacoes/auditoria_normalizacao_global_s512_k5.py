from auditoria_mapa_complemento_512_final import chi_table, formula_total, t5_value, u_for_prime
from red_team_normalizacao_c5 import count_k5_direct, k5_factor20, k5_factor40
from validacao_c3_gamma_ciclotomica import c3_gamma_direct, c3_gamma_indicator_ordered


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
DIRECT_K5_PRIMES = {29, 37, 41, 53}


def k5_from_s512(p, s512):
    numerator = p * (p - 1) * s512
    denominator = 122880
    assert numerator % denominator == 0
    return numerator // denominator


def main():
    print("[VALIDACAO]")
    print("hipotese: a normalizacao global e c3(Gamma)=S_512/3072 e K5(P_p)=p(p-1)S_512/122880")
    print("arquivo_teorico: teorias/normalizacao_global_s512_c3_gamma_k5_v1.md")
    print("arquivo_teste: validacoes/auditoria_normalizacao_global_s512_k5.py")
    print("entrada: formula fechada S_512, c3(Gamma) direto, soma ordenada de indicadores e K5 direto parcial")
    print("criterio_sucesso: fatores corretos passam, fatores /512 e /20 sao refutados em casos nao nulos")
    print("nivel_rigor: R2 local de normalizacao; herda o fechamento R3 local dos 512 masks")
    print()

    all_ok = True
    refuted_div512 = 0
    refuted_factor20 = 0
    refuted_ordered_as_c3 = 0

    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        t5 = t5_value(p, chi)
        s512 = formula_total(p, u, t5)
        c3_direct = c3_gamma_direct(p)
        ordered = c3_gamma_indicator_ordered(p)

        ok_ordered = ordered == 6 * c3_direct
        ok_s512_512 = s512 == 512 * ordered
        ok_s512_3072 = s512 == 3072 * c3_direct
        ok_divisibility = s512 % 3072 == 0 and (p * (p - 1) * s512) % 122880 == 0

        c3_from_s512 = s512 // 3072 if s512 % 3072 == 0 else None
        k5_from_c3 = k5_factor40(p, c3_direct)
        k5_from_formula = k5_from_s512(p, s512) if ok_divisibility else None
        k5_wrong_20 = k5_factor20(p, c3_direct)
        k5_wrong_ordered = k5_factor40(p, ordered)

        k5_direct = count_k5_direct(p) if p in DIRECT_K5_PRIMES else None
        ok_k5 = k5_from_formula == k5_from_c3 and (k5_direct is None or k5_from_formula == k5_direct)

        wrong_div512_holds = (s512 // 512 == c3_direct) if s512 % 512 == 0 else False
        if c3_direct > 0 and not wrong_div512_holds:
            refuted_div512 += 1
        if c3_direct > 0 and k5_wrong_20 != k5_from_formula:
            refuted_factor20 += 1
        if c3_direct > 0 and k5_wrong_ordered != k5_from_formula:
            refuted_ordered_as_c3 += 1

        ok = ok_ordered and ok_s512_512 and ok_s512_3072 and ok_divisibility and ok_k5
        all_ok = all_ok and ok
        print(
            f"p={p:3d} u={u:5d} T5={t5:6d} S512={s512:8d} "
            f"c3={c3_direct:5d}/{c3_from_s512:5d} ordered={ordered:5d} "
            f"K5={k5_from_formula:8d} direct={k5_direct if k5_direct is not None else 'NA'} ok={ok}"
        )
        print(
            f"  checks: ordered=6c3:{ok_ordered} S512=512ordered:{ok_s512_512} "
            f"S512=3072c3:{ok_s512_3072} divisibility:{ok_divisibility} K5:{ok_k5}"
        )
        print(
            f"  wrong: S512/512_as_c3={wrong_div512_holds} "
            f"K5_factor20={k5_wrong_20} K5_ordered_as_c3={k5_wrong_ordered}"
        )
    print()

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"alternativa_S512_div_512_como_c3_refutada: {refuted_div512}")
    print(f"alternativa_K5_fator20_refutada: {refuted_factor20}")
    print(f"alternativa_soma_ordenada_como_c3_refutada: {refuted_ordered_as_c3}")
    print("formula_c3: S_512/3072")
    print("formula_K5: p(p-1)S_512/122880")
    print("limite: normalizacao local; nao resolve precedencia historica")

    enough_refutation = refuted_div512 > 0 and refuted_factor20 > 0 and refuted_ordered_as_c3 > 0
    return 0 if all_ok and enough_refutation else 1


if __name__ == "__main__":
    raise SystemExit(main())
