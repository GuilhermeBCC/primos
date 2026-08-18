#!/usr/bin/env python3
"""Refino R1 comparativo das bordas puras (2,0) e (4,0)."""

from __future__ import annotations

from refino_assinatura_32 import (
    FEATURES,
    PRIMES,
    compact_formula,
    feature_row,
    fit_exact,
    formula_class,
    hadamard,
    mask_name,
    orbit,
    chi_table,
    sign_pattern_counts,
    signature,
)


SIGNATURES = [(2, 0), (4, 0)]
VERTEX_BITS = (1 << 6) - 1
GLOBAL_ONE_MINUS_MAP = {
    0: 1,
    1: 0,
    2: 3,
    3: 2,
    4: 5,
    5: 4,
    6: 6,
    7: 7,
    8: 8,
}


def normalize_orbits(target_masks: list[int]) -> list[list[int]]:
    seen: set[int] = set()
    orbits: list[list[int]] = []
    for mask in target_masks:
        if mask in seen:
            continue
        orb = [m for m in orbit(mask) if signature(m) == signature(mask)]
        seen.update(orb)
        orbits.append(orb)
    return orbits


def vertex_complement(mask: int) -> int:
    return mask ^ VERTEX_BITS


def full_complement(mask: int) -> int:
    return mask ^ 511


def global_one_minus(mask: int) -> int:
    out = 0
    for bit, new_bit in GLOBAL_ONE_MINUS_MAP.items():
        if (mask >> bit) & 1:
            out |= 1 << new_bit
    return out


def transform_orbit(orb: list[int], transform) -> list[int]:
    return sorted(transform(mask) for mask in orb)


def analyze_signature(sig: tuple[int, int], rows: list[list[int]], sums_by_prime: list[list[int]]) -> dict:
    target_masks = sorted(m for m in range(512) if signature(m) == sig)
    orbits = normalize_orbits(target_masks)
    values_by_orbit = [[] for _ in orbits]
    aggregate_values: list[int] = []

    for sums in sums_by_prime:
        for i, orb in enumerate(orbits):
            values_by_orbit[i].append(sum(sums[m] for m in orb))
        aggregate_values.append(sum(sums[m] for m in target_masks))

    orbit_infos = []
    failed = []
    t5_orbits = []
    u_orbits = []
    classes: dict[str, int] = {}

    for i, orb in enumerate(orbits, start=1):
        coeffs = fit_exact(rows, values_by_orbit[i - 1])
        cls = formula_class(coeffs)
        classes[cls] = classes.get(cls, 0) + 1
        if coeffs is None:
            failed.append(i)
        if coeffs is not None and coeffs[-1] != 0:
            t5_orbits.append(i)
        if coeffs is not None and (coeffs[4] != 0 or coeffs[5] != 0):
            u_orbits.append(i)
        orbit_infos.append((orb, coeffs, cls))

    aggregate_coeffs = fit_exact(rows, aggregate_values)
    return {
        "signature": sig,
        "masks": target_masks,
        "orbits": orbit_infos,
        "aggregate_coeffs": aggregate_coeffs,
        "failed": failed,
        "t5_orbits": t5_orbits,
        "u_orbits": u_orbits,
        "classes": classes,
    }


def run() -> int:
    print("[REFINO_BORDAS_PURAS_20_40]")
    print("hipotese: as assinaturas de borda pura (2,0) e (4,0) refinam por orbitas S3 e podem ser duais")
    print("arquivo_teorico: teorias/refino_bordas_puras_20_40_v1_beta.md")
    print("arquivo_teste: validacoes/refino_bordas_puras_20_40.py")
    print(f"entrada: p em {PRIMES}; assinaturas alvo {SIGNATURES}")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1 diagnostico por orbita")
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

    orbits_20 = [orb for orb, _, _ in results[(2, 0)]["orbits"]]
    orbits_40 = [orb for orb, _, _ in results[(4, 0)]["orbits"]]
    orbit_sets_20 = {tuple(orb) for orb in orbits_20}
    orbit_sets_40 = {tuple(orb) for orb in orbits_40}

    print("[comparacao_20_40]")
    print(f"orbitas_20={len(orbits_20)}")
    print(f"orbitas_40={len(orbits_40)}")
    print("observacao: complemento total troca tambem bits de diferenca e nao deve preservar pair=0")
    for i, orb in enumerate(orbits_20, start=1):
        vc = transform_orbit(orb, vertex_complement)
        fc = transform_orbit(orb, full_complement)
        gm = transform_orbit(orb, global_one_minus)
        print(f"orb20_O{i:02d}={orb}")
        print(f"  complemento_vertices={vc} match_40={tuple(vc) in orbit_sets_40}")
        print(f"  complemento_total={fc} assinatura={signature(fc[0])} match_40={tuple(fc) in orbit_sets_40}")
        print(f"  involucao_1menos={gm} match_20={tuple(gm) in orbit_sets_20} match_40={tuple(gm) in orbit_sets_40}")

    aggregate_20 = results[(2, 0)]["aggregate_coeffs"]
    aggregate_40 = results[(4, 0)]["aggregate_coeffs"]
    total_coeffs = None
    if aggregate_20 is not None and aggregate_40 is not None:
        total_coeffs = [a + b for a, b in zip(aggregate_20, aggregate_40)]

    print()
    print("[agregado_combinado_20_40]")
    print(f"formula={compact_formula(total_coeffs)} classe={formula_class(total_coeffs)}")

    ok = (
        all(len(results[sig]["masks"]) == 15 for sig in SIGNATURES)
        and all(sum(len(orb) for orb, _, _ in results[sig]["orbits"]) == 15 for sig in SIGNATURES)
        and all(not results[sig]["failed"] for sig in SIGNATURES)
        and all(not results[sig]["t5_orbits"] for sig in SIGNATURES)
        and all(tuple(transform_orbit(orb, vertex_complement)) in orbit_sets_40 for orb in orbits_20)
    )
    print()
    print("[RESUMO]")
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("conclusao_R1: bordas puras (2,0)/(4,0) refinadas; formulas ainda exigem prova dedicada")
    print("limite: ajuste finito em 11 primos; nao e demonstracao formal")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
