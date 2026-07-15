#!/usr/bin/env python3
"""Agrupa os 15 monomios candidatos a T5 por simetria S3 em x,y,z.

O objetivo e reduzir a prova simbolica: se os 15 termos formam poucas orbitas
sob permutacao dos vertices do triangulo, basta provar representantes.
"""

from __future__ import annotations

from itertools import permutations


FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]
T5_MASKS = [253, 254, 255, 375, 379, 383, 415, 431, 447, 475, 478, 487, 493, 502, 505]


def factor_expr(name: str, perm: dict[str, str]) -> str:
    if name in ("x", "y", "z"):
        return perm[name]
    if name.endswith("-1") and name[0] in "xyz":
        return f"{perm[name[0]]}-1"
    a, b = name.split("-")
    aa = perm[a]
    bb = perm[b]
    if aa == bb:
        raise ValueError("permutacao invalida")
    order = {"x": 0, "y": 1, "z": 2}
    if order[aa] < order[bb]:
        return f"{aa}-{bb}"
    return f"{bb}-{aa}"


def mask_to_factors(mask: int) -> set[str]:
    return {FACTORS[i] for i in range(len(FACTORS)) if mask & (1 << i)}


def factors_to_mask(factors: set[str]) -> int:
    out = 0
    for factor in factors:
        out |= 1 << FACTORS.index(factor)
    return out


def apply_perm(mask: int, perm_tuple: tuple[str, str, str]) -> int:
    perm = {"x": perm_tuple[0], "y": perm_tuple[1], "z": perm_tuple[2]}
    return factors_to_mask({factor_expr(f, perm) for f in mask_to_factors(mask)})


def mask_name(mask: int) -> str:
    return "*".join(FACTORS[i] for i in range(len(FACTORS)) if mask & (1 << i))


def orbit(mask: int) -> set[int]:
    return {apply_perm(mask, perm) for perm in permutations(("x", "y", "z"))}


def run() -> int:
    print("[ANALISE_ORBITAS_15_MONOMIOS_T5]")
    print("hipotese: os 15 monomios T5 formam poucas orbitas sob S3")
    print("arquivo_teorico: teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md")
    print("arquivo_teste: validacoes/analise_orbitas_15_monomios_t5.py")
    print("nivel_rigor: R1")
    print()

    t5_set = set(T5_MASKS)
    remaining = set(T5_MASKS)
    orbits: list[set[int]] = []
    closed = True
    while remaining:
        start = min(remaining)
        part = orbit(start)
        if not part <= t5_set:
            closed = False
        orbits.append(part & t5_set)
        remaining -= part

    print(f"monomios_T5: {len(t5_set)}")
    print(f"orbitas_encontradas: {len(orbits)}")
    print(f"fechado_em_S3: {closed}")
    print()

    for idx, part in enumerate(orbits, start=1):
        print(f"[orbita_{idx}]")
        print(f"tamanho: {len(part)}")
        print(f"representante: mask={min(part):03d} nome={mask_name(min(part))}")
        for mask in sorted(part):
            print(f"  mask={mask:03d} nome={mask_name(mask)}")
        print()

    print("[RESUMO]")
    print("status: PASSOU" if closed and sum(len(o) for o in orbits) == 15 else "status: FALHOU")
    print("limite: simetria combinatoria; nao prova equivalencia com T5")
    return 0 if closed and sum(len(o) for o in orbits) == 15 else 1


if __name__ == "__main__":
    raise SystemExit(run())
