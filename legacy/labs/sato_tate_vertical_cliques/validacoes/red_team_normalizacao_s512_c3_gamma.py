#!/usr/bin/env python3
"""Red team da normalizacao S_512 -> c3(Gamma) -> K5(P_p).

Testa a cadeia:

    S_512 / 512 = soma ordenada de indicadores = 6 c3(Gamma)
    c3(Gamma) = S_512 / 3072
    K5(P_p) = p(p-1) S_512 / (40 * 3072)

Tambem tenta refutar fatores alternativos que confundem soma ordenada, triangulos
nao orientados e a incidencia de K5 em arestas.
"""

from __future__ import annotations

from auditoria_mapa_complemento_512_final import chi_table, formula_total, t5_value, u_for_prime
from red_team_normalizacao_c5 import count_k5_direct, k5_factor40, k5_factor20
from validacao_c3_gamma_ciclotomica import (
    PRIMES as SMALL_PRIMES,
    c3_gamma_direct,
    c3_gamma_indicator_ordered,
)


DIRECT_K5_PRIMES = {29, 37, 41, 53}


def k5_from_s512_factor40(p: int, s512: int) -> int:
    denominator = 40 * 3072
    numerator = p * (p - 1) * s512
    assert numerator % denominator == 0
    return numerator // denominator


def main() -> int:
    print("[RED_TEAM_NORMALIZACAO_S512_C3_GAMMA]")
    print("hipotese_avaliada: S_512/3072 = c3(Gamma), com triplos nao orientados")
    print("arquivo_teorico: red_team/normalizacao_s512_c3_gamma_red_team.md")
    print("arquivo_teste: validacoes/red_team_normalizacao_s512_c3_gamma.py")
    print(f"entrada: p em {SMALL_PRIMES}")
    print("nivel_rigor: R1/R2 local; depende do fechamento R3 dos 512 masks")
    print()

    all_ok = True
    wrong_missing_six_refuted = 0
    wrong_k5_factor20_refuted = 0
    wrong_k5_ordered_refuted = 0

    for p in SMALL_PRIMES:
        c3_direct = c3_gamma_direct(p)
        ordered = c3_gamma_indicator_ordered(p)
        u = u_for_prime(p)
        t5 = t5_value(p, chi_table(p))
        s512 = formula_total(p, u, t5)

        ok_ordered = ordered == 6 * c3_direct
        ok_s512_to_ordered = s512 == 512 * ordered
        ok_s512_to_c3 = s512 == 3072 * c3_direct
        ok_divisible = s512 % 512 == 0 and s512 % 3072 == 0

        s512_over_512 = s512 // 512 if s512 % 512 == 0 else None
        s512_over_3072 = s512 // 3072 if s512 % 3072 == 0 else None

        wrong_missing_six_holds = s512_over_512 == c3_direct
        if c3_direct > 0 and not wrong_missing_six_holds:
            wrong_missing_six_refuted += 1

        k5_direct = count_k5_direct(p) if p in DIRECT_K5_PRIMES else None
        k5_from_c3 = k5_factor40(p, c3_direct)
        k5_from_s512 = k5_from_s512_factor40(p, s512)
        k5_wrong_factor20 = k5_factor20(p, c3_direct)
        k5_wrong_ordered = p * (p - 1) * s512 // (40 * 512) if (p * (p - 1) * s512) % (40 * 512) == 0 else None

        ok_k5_bridge = k5_from_c3 == k5_from_s512
        ok_k5_direct = k5_direct is None or k5_from_s512 == k5_direct

        if c3_direct > 0 and k5_wrong_factor20 != k5_from_s512:
            wrong_k5_factor20_refuted += 1
        if c3_direct > 0 and k5_wrong_ordered != k5_from_s512:
            wrong_k5_ordered_refuted += 1

        status = (
            ok_ordered
            and ok_s512_to_ordered
            and ok_s512_to_c3
            and ok_divisible
            and ok_k5_bridge
            and ok_k5_direct
        )
        all_ok = all_ok and status

        print(f"[p={p}]")
        print(f"u: {u}")
        print(f"T5: {t5}")
        print(f"c3Gamma_direto: {c3_direct}")
        print(f"soma_ordenada_indicadores: {ordered}")
        print(f"S512_formula: {s512}")
        print(f"S512_div_512: {s512_over_512}")
        print(f"S512_div_3072: {s512_over_3072}")
        print(f"check_ordered_eq_6c3: {ok_ordered}")
        print(f"check_S512_eq_512_ordered: {ok_s512_to_ordered}")
        print(f"check_S512_eq_3072_c3: {ok_s512_to_c3}")
        print(f"K5_from_c3_factor40: {k5_from_c3}")
        print(f"K5_from_S512_factor40: {k5_from_s512}")
        print(f"K5_wrong_factor20: {k5_wrong_factor20}")
        print(f"K5_wrong_using_ordered_as_c3: {k5_wrong_ordered}")
        if k5_direct is not None:
            print(f"K5_direto: {k5_direct}")
            print(f"diff_K5_S512_direct: {k5_from_s512 - k5_direct}")
        else:
            print("K5_direto: NAO_EXECUTADO")
        print(f"status: {'PASSOU' if status else 'FALHOU'}")
        print()

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"alternativa_S512_div_512_como_c3_refutada_em_casos_nao_zero: {wrong_missing_six_refuted}")
    print(f"alternativa_K5_fator20_refutada_em_casos_nao_zero: {wrong_k5_factor20_refuted}")
    print(f"alternativa_usar_soma_ordenada_como_c3_refutada_em_casos_nao_zero: {wrong_k5_ordered_refuted}")
    print("conclusao: a normalizacao local correta e c3(Gamma)=S_512/3072; K5 usa fator de incidencia /40")
    print("limite_da_validacao: testa primos pequenos e herda a prova computacional dos 512 masks; nao resolve precedencia historica")

    return 0 if all_ok and wrong_missing_six_refuted > 0 and wrong_k5_factor20_refuted > 0 and wrong_k5_ordered_refuted > 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
