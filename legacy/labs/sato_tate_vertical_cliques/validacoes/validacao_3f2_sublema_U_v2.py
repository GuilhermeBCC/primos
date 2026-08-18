#!/usr/bin/env python3
"""Valida a normalizacao corrigida e a prova degenerada do sublema U."""

from __future__ import annotations

from validacao_3f2_especial_sublema_U import (
    PRIMES,
    add,
    char_power,
    jacobi_b_b,
    mul,
    quartic_exponents,
    u_original,
)


T_U = (2, 2, 0, 0, 3)
T_U_PAIR_SWAP = (2, 0, 2, 3, 0)
T_V1_WRONG = (2, 2, 2, 0, 3)


def hypergeom_3f2_numerator_v2(p, table, params):
    """Dawsey-McCarthy (3.6), com o fator correto bar(C)*E(1-a)."""
    a_exp, b_exp, c_exp, d_exp, e_exp = params
    total = (0, 0)
    for a in range(p):
        for b in range(p):
            term = char_power(table, a_exp - e_exp, a, p)
            term = mul(term, char_power(table, e_exp - c_exp, 1 - a, p))
            term = mul(term, char_power(table, b_exp, b, p))
            term = mul(term, char_power(table, d_exp - b_exp, b - 1, p))
            term = mul(term, char_power(table, -a_exp, a - b, p))
            total = add(total, term)
    return total


def hypergeom_3f2_numerator_symmetric(p, table, params):
    """Greene Cor. 3.14(i), multiplicado por p^2."""
    a_exp, b_exp, c_exp, d_exp, e_exp = params
    total = (0, 0)
    for y in range(p):
        for z in range(p):
            term = char_power(table, c_exp, y, p)
            term = mul(term, char_power(table, e_exp - c_exp, 1 - y, p))
            term = mul(term, char_power(table, b_exp, z, p))
            term = mul(term, char_power(table, d_exp - b_exp, 1 - z, p))
            term = mul(term, char_power(table, -a_exp, 1 - y * z, p))
            total = add(total, term)
    phase = char_power(table, b_exp + c_exp + d_exp + e_exp, -1, p)
    return mul(phase, total)


def jacobi(p, table, a_exp, b_exp):
    total = (0, 0)
    for x in range(p):
        total = add(
            total,
            mul(char_power(table, a_exp, x, p), char_power(table, b_exp, 1 - x, p)),
        )
    return total


def closed_reduction(p, table):
    b_minus_one = char_power(table, 3, -1, p)
    j_b_chi = jacobi(p, table, 3, 2)
    return mul(b_minus_one, add(mul(j_b_chi, j_b_chi), (1, 0)))


def final_target(p, table):
    b_minus_one = char_power(table, 3, -1, p)
    j_bb = jacobi_b_b(p, table)
    return mul(b_minus_one, add(mul(j_bb, j_bb), (1, 0)))


def run() -> int:
    print("[VALIDACAO_3F2_SUBLEMA_U_V2]")
    print("hipotese: a normalizacao corrigida torna U um 3F2 degenerado avaliado por Greene 3.8 e 4.9")
    print("arquivo_teorico: teorias/prova_beta_3f2_sublema_U_v2.md")
    print("arquivo_teste: validacoes/validacao_3f2_sublema_U_v2.py")
    print(f"entrada: p em {PRIMES}")
    print("resultado_esperado: todas as diferencas gaussianas exatamente zero")
    print("nivel_rigor: R2-beta")
    print()

    all_ok = True
    old_mismatch_count = 0
    for p in PRIMES:
        table = quartic_exponents(p)
        u = u_original(p, table)
        h_u = hypergeom_3f2_numerator_v2(p, table, T_U)
        h_pair = hypergeom_3f2_numerator_v2(p, table, T_U_PAIR_SWAP)
        h_symmetric = hypergeom_3f2_numerator_symmetric(p, table, T_U)
        reduction = closed_reduction(p, table)
        target = final_target(p, table)
        j_b_chi = jacobi(p, table, 3, 2)
        j_bb = jacobi_b_b(p, table)
        b_minus_one = char_power(table, 3, -1, p)
        jacobi_identity = mul(b_minus_one, j_bb)
        old_interpretation = hypergeom_3f2_numerator_v2(p, table, T_V1_WRONG)
        old_mismatch_count += int(old_interpretation != u)
        ok = (
            u == h_u == h_pair == h_symmetric == reduction == target
            and j_b_chi == jacobi_identity
        )
        all_ok = all_ok and ok
        print(
            f"p={p:3d} U={u!s:>12s} H_v2={h_u!s:>12s} par={h_pair!s:>12s} "
            f"simetrica={h_symmetric!s:>12s} reducao={reduction!s:>12s} "
            f"alvo={target!s:>12s} v1_corrigida={old_interpretation!s:>12s} "
            f"status={'PASSOU' if ok else 'FALHOU'}"
        )

    old_refuted = old_mismatch_count == len(PRIMES)
    all_ok = all_ok and old_refuted
    print()
    print("[RESUMO]")
    print(f"v1_refutada_em: {old_mismatch_count}/{len(PRIMES)}")
    print(f"status: {'PASSOU' if all_ok else 'FALHOU'}")
    print("observacoes: a prova v2 fecha o sublema; promocao aguarda auditoria independente")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
