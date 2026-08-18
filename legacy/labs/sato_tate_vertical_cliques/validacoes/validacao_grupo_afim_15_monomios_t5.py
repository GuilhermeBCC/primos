#!/usr/bin/env python3
"""Orbitas dos 15 monomios T5 sob o grupo afim G = S3 x {id, t -> 1-t}.

Motivacao (LOG 2026-07-19): a involucao sigma: (x,y,z) -> (1-x,1-y,1-z)
colapsou as orbitas corretivas 1=2 e 4=5. Este teste aplica o grupo completo
G (ordem 12) aos 15 monomios do bloco T5.

Predicao:

  - sigma age nos fatores trocando x<->x-1, y<->y-1, z<->z-1 (a menos de
    sinal, irrelevante pois chi(-1)=1) e fixando as diferencas;
  - as orbitas S3 de tamanho 3 com representantes x*y*y-1*z*z-1*x-y*x-z e
    x-1*y*y-1*z*z-1*x-y*x-z se fundem em uma orbita G de tamanho 6;
  - a orbita do monomio completo (vertex=6) e sigma-invariante;
  - a orbita de tamanho 6 (vertex=4, pair=3) e fechada sob sigma;
  - total: 3 orbitas G em vez de 4, logo a prova simbolica do bloco 15T5
    precisa de apenas 3 representantes;
  - numericamente, monomios na mesma orbita G tem somas restritas iguais.

Descoberta durante a execucao (hipotese fortalecida, testada abaixo):

  - as somas das TRES orbitas G coincidem entre si, e coincidem com T5(p) =
    sum_(v!=0,1) chi(v) a_v^2 + p - 3. Ou seja, a hipotese testada passa a
    ser: CADA um dos 15 monomios tem soma restrita exatamente T5(p).

Convencao de mascara (bit i = fator i selecionado):

  0:x 1:x-1 2:y 3:y-1 4:z 5:z-1 6:x-y 7:x-z 8:y-z
"""

from __future__ import annotations

from itertools import permutations

FACTOR_NAMES = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]

T5_MASKS = [253, 375, 415, 254, 379, 431, 255, 383, 447, 475, 478, 487, 493, 502, 505]
S3_ORBITS = {
    "T1": [253, 375, 415],
    "T2": [254, 379, 431],
    "T3": [255, 383, 447],
    "T4": [475, 478, 487, 493, 502, 505],
}
NUMERIC_PRIMES = [13, 17, 29, 37, 41, 53, 61, 73]


def sigma_mask(mask: int) -> int:
    """t -> 1-t em cada variavel: troca bits (0,1), (2,3), (4,5); fixa 6,7,8."""
    out = mask & 0b111000000
    for lo, hi in ((0, 1), (2, 3), (4, 5)):
        if mask >> lo & 1:
            out |= 1 << hi
        if mask >> hi & 1:
            out |= 1 << lo
    return out


def s3_mask(mask: int, perm: tuple[int, int, int]) -> int:
    """Permuta as variaveis (x,y,z) -> (v_perm[0], v_perm[1], v_perm[2]).

    Pares de bits de vertice por variavel: x:(0,1) y:(2,3) z:(4,5).
    Diferencas indexadas por par de variaveis: {0,1}:6 {0,2}:7 {1,2}:8.
    """
    vertex_pairs = [(0, 1), (2, 3), (4, 5)]
    diff_bits = {frozenset((0, 1)): 6, frozenset((0, 2)): 7, frozenset((1, 2)): 8}
    out = 0
    for var in range(3):
        src_lo, src_hi = vertex_pairs[var]
        dst_lo, dst_hi = vertex_pairs[perm[var]]
        if mask >> src_lo & 1:
            out |= 1 << dst_lo
        if mask >> src_hi & 1:
            out |= 1 << dst_hi
    for pair, bit in diff_bits.items():
        if mask >> bit & 1:
            image = frozenset(perm[v] for v in pair)
            out |= 1 << diff_bits[image]
    return out


def g_orbit(mask: int) -> frozenset[int]:
    seen = {mask}
    frontier = [mask]
    while frontier:
        m = frontier.pop()
        images = [sigma_mask(m)] + [s3_mask(m, perm) for perm in permutations(range(3))]
        for im in images:
            if im not in seen:
                seen.add(im)
                frontier.append(im)
    return frozenset(seen)


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def restricted_sums_all(p: int, chi: list[int]) -> dict[int, int]:
    """Somas restritas dos 15 monomios em uma unica passada sobre (x,y,z)."""
    totals = {m: 0 for m in T5_MASKS}
    bits = {m: [i for i in range(9) if m >> i & 1] for m in T5_MASKS}
    for x in range(p):
        for y in range(p):
            for z in range(p):
                fs = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                cs = [chi[f % p] for f in fs]
                if 0 in cs:
                    continue
                for m, idx in bits.items():
                    prod = 1
                    for i in idx:
                        prod *= cs[i]
                    totals[m] += prod
    return totals


def t5_value(p: int, chi: list[int]) -> int:
    av = [-sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p)) for v in range(p)]
    return sum(chi[v] * av[v] * av[v] for v in range(2, p)) + p - 3


def mask_name(mask: int) -> str:
    return "*".join(FACTOR_NAMES[i] for i in range(9) if mask >> i & 1)


def run() -> int:
    print("[VALIDACAO_GRUPO_AFIM_15_MONOMIOS_T5]")
    print("hipotese: sob G = S3 x {id, sigma}, as 4 orbitas S3 do bloco T5 colapsam em 3")
    print("arquivo_teorico: teorias/prova_momentos_lineares_av_v1.md (exploracao proativa)")
    print(f"entrada: 15 masks; verificacao numerica em p={NUMERIC_PRIMES}")
    print("nivel_rigor: R1")
    print()

    falhas: list[str] = []

    # sanity: sigma e involucao e S3 respeita composicao no conjunto
    for m in T5_MASKS:
        if sigma_mask(sigma_mask(m)) != m:
            falhas.append(f"sigma nao e involucao em mask={m}")

    # orbitas G
    orbits: list[frozenset[int]] = []
    for m in T5_MASKS:
        orb = g_orbit(m)
        if not orb.issubset(set(T5_MASKS)):
            falhas.append(f"orbita de mask={m} saiu do conjunto T5: {sorted(orb)}")
        if orb not in orbits:
            orbits.append(orb)
    print(f"orbitas_G: {len(orbits)}")
    for i, orb in enumerate(sorted(orbits, key=lambda o: (len(o), min(o))), 1):
        rep = min(orb)
        print(f"  orbita_G_{i}: tamanho={len(orb)} rep mask={rep} nome={mask_name(rep)}")
        print(f"    masks={sorted(orb)}")

    merged = g_orbit(253) == frozenset(S3_ORBITS["T1"] + S3_ORBITS["T2"])
    t3_fixed = g_orbit(255) == frozenset(S3_ORBITS["T3"])
    t4_closed = g_orbit(475) == frozenset(S3_ORBITS["T4"])
    print()
    print(f"T1 uniu com T2 sob sigma: {merged}")
    print(f"T3 sigma-invariante: {t3_fixed}")
    print(f"T4 fechada sob sigma: {t4_closed}")
    if not (merged and t3_fixed and t4_closed and len(orbits) == 3):
        falhas.append("estrutura de orbitas G diferente da predicao")

    # verificacao numerica: cada um dos 15 monomios = T5(p) exatamente
    print()
    for p in NUMERIC_PRIMES:
        chi = chi_table(p)
        t5 = t5_value(p, chi)
        sums = restricted_sums_all(p, chi)
        bad = {m: s for m, s in sums.items() if s != t5}
        ok_p = not bad
        if bad:
            falhas.append(f"p={p}: monomios != T5={t5}: {bad}")
        print(f"p={p:3d} T5={t5:6d} monomios_iguais_T5={15 - len(bad)}/15 status={'PASSOU' if ok_p else 'FALHOU'}")

    print()
    print("[RESUMO]")
    print("status: PASSOU" if not falhas else "status: FALHOU")
    for f in falhas:
        print(f"  falha: {f}")
    print("consequencia: hipotese fortalecida - cada monomio T5 vale exatamente T5(p);")
    print("              a prova simbolica reduz a 3 representantes = T5, um por orbita G")
    print("limite: igualdade numerica em amostra finita; nao e prova simbolica")
    return 0 if not falhas else 1


if __name__ == "__main__":
    raise SystemExit(run())
