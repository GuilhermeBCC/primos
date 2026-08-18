#!/usr/bin/env python3
"""Refino R1 comparativo das assinaturas extremas (1,0) e (5,0)."""

from __future__ import annotations

from refino_bordas_puras_20_40 import (
    GLOBAL_ONE_MINUS_MAP,
    VERTEX_BITS,
    analyze_signature,
    full_complement,
    global_one_minus,
    transform_orbit,
    vertex_complement,
)
from refino_assinatura_32 import (
    FEATURES,
    PRIMES,
    compact_formula,
    feature_row,
    formula_class,
    hadamard,
    mask_name,
    chi_table,
    sign_pattern_counts,
    signature,
)


SIGNATURES = [(1, 0), (5, 0)]


def run() -> int:
    print("[REFINO_EXTREMOS_10_50]")
    print("hipotese: as assinaturas extremas (1,0) e (5,0) refinam por orbitas S3 e podem ser duais")
    print("arquivo_teorico: teorias/refino_extremos_10_50_v1_beta.md")
    print("arquivo_teste: validacoes/refino_extremos_10_50.py")
    print(f"entrada: p em {PRIMES}; assinaturas alvo {SIGNATURES}")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1 diagnostico por orbita")
    print(f"vertex_bits_mask={VERTEX_BITS}")
    print(f"global_one_minus_map={GLOBAL_ONE_MINUS_MAP}")
    print()

    rows: list[list[int]] = []
    sums_by_prime: list[list[int]] = []
    for p in PRIMES:
        chi = chi_table(p)
        rows.append(feature_row(p, chi))
        sums_by_prime.append(hadamard(sign_pattern_counts(p, chi)))

    results = {sig: analyze_signature(sig, rows, sums_by_prime) for sig in SIGNATURES}

    for sig in SIGNATURES:
        result = results[sig]
        print(f"[assinatura_{sig[0]}_{sig[1]}]")
        print("[orbitas]")
        for i, (orb, coeffs, cls) in enumerate(result["orbits"], start=1):
            print(f"[orbita_{i:02d}] assinatura={sig} tamanho={len(orb)} rep={orb[0]} nome={mask_name(orb[0])}")
            print(f"  masks={orb}")
            print(f"  classe={cls}")
            print(f"  formula={compact_formula(coeffs)}")
        print()
        print(f"[agregado_assinatura_{sig[0]}_{sig[1]}]")
        print(
            f"masks={len(result['masks'])} "
            f"formula={compact_formula(result['aggregate_coeffs'])} "
            f"classe={formula_class(result['aggregate_coeffs'])}"
        )
        print()
        print("[controles]")
        print(f"masks_total={len(result['masks'])}")
        print(f"masks_cobertos_por_orbitas={sum(len(orb) for orb, _, _ in result['orbits'])}")
        print(f"orbitas={len(result['orbits'])}")
        print(f"classes={result['classes']}")
        print(f"ajustes_falhos={result['failed']}")
        print(f"orbitas_com_u={result['u_orbits']}")
        print(f"orbitas_com_T5={result['t5_orbits']}")
        print()

    orbits_10 = [orb for orb, _, _ in results[(1, 0)]["orbits"]]
    orbits_50 = [orb for orb, _, _ in results[(5, 0)]["orbits"]]
    orbit_sets_10 = {tuple(orb) for orb in orbits_10}
    orbit_sets_50 = {tuple(orb) for orb in orbits_50}

    print("[comparacao_10_50]")
    print(f"orbitas_10={len(orbits_10)}")
    print(f"orbitas_50={len(orbits_50)}")
    print("observacao: complemento de vertices preserva pair=0; complemento total troca pair=0 para pair=3")
    vertex_matches = []
    for i, orb in enumerate(orbits_10, start=1):
        vc = transform_orbit(orb, vertex_complement)
        fc = transform_orbit(orb, full_complement)
        gm = transform_orbit(orb, global_one_minus)
        matched = tuple(vc) in orbit_sets_50
        vertex_matches.append(matched)
        print(f"orb10_O{i:02d}={orb}")
        print(f"  complemento_vertices={vc} match_50={matched}")
        print(f"  complemento_total={fc} assinatura={signature(fc[0])} match_50={tuple(fc) in orbit_sets_50}")
        print(f"  involucao_1menos={gm} match_10={tuple(gm) in orbit_sets_10} match_50={tuple(gm) in orbit_sets_50}")

    aggregate_10 = results[(1, 0)]["aggregate_coeffs"]
    aggregate_50 = results[(5, 0)]["aggregate_coeffs"]
    total_coeffs = None
    if aggregate_10 is not None and aggregate_50 is not None:
        total_coeffs = [a + b for a, b in zip(aggregate_10, aggregate_50)]

    print()
    print("[agregado_combinado_10_50]")
    print(f"formula={compact_formula(total_coeffs)} classe={formula_class(total_coeffs)}")

    ok = (
        all(len(results[sig]["masks"]) == 6 for sig in SIGNATURES)
        and all(sum(len(orb) for orb, _, _ in results[sig]["orbits"]) == 6 for sig in SIGNATURES)
        and all(not results[sig]["failed"] for sig in SIGNATURES)
        and all(not results[sig]["t5_orbits"] for sig in SIGNATURES)
        and all(vertex_matches)
    )
    print()
    print("[RESUMO]")
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("conclusao_R1: extremos (1,0)/(5,0) refinados; formulas ainda exigem prova dedicada")
    print("limite: ajuste finito em 11 primos; nao e demonstracao formal")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
