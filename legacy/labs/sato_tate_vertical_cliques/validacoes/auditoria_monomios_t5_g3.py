#!/usr/bin/env python3
"""Auditoria da prova da orbita G3 do bloco T5.

Alvos:

  1. Para todo par admissivel (y,z), com lambda=y(1-z)/(y-z),
     sum_x chi(x(x-1)(x-y)(x-z)) = -1 - chi(y-z)a_lambda.
  2. A parametrizacao z=y(1-lambda)/(y-lambda) e bijetiva nas fibras.
  3. As duas somas fibradas produzem:
       -sum chi((y-1)z(y-z)) = p-3
       -sum chi((y-1)z)a_lambda = sum chi(lambda-1)a_lambda^2
  4. A soma direta restrita S_475 e T5(p).
  5. Todos os 6 masks de G3 tem soma T5(p).

Independencia: recomputa tudo da definicao, sem importar outros scripts.
"""

from __future__ import annotations

PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101]
G3_MASKS = [475, 478, 487, 493, 502, 505]
FACTOR_NAMES = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def inv(a: int, p: int) -> int:
    return pow(a % p, p - 2, p)


def mask_name(mask: int) -> str:
    return "*".join(FACTOR_NAMES[i] for i in range(9) if mask >> i & 1)


def audit_prime(p: int) -> list[str]:
    chi = chi_table(p)
    av = [-sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p)) for v in range(p)]
    t5 = sum(chi[v] * av[v] * av[v] for v in range(2, p)) + p - 3
    falhas: list[str] = []

    # Lema 1: soma quartica por cross-ratio.
    for y in range(p):
        for z in range(p):
            if y in (0, 1) or z in (0, 1) or y == z:
                continue
            lam = (y * (1 - z) * inv(y - z, p)) % p
            if lam in (0, 1):
                falhas.append(f"lambda degenerado em y={y}, z={z}, lambda={lam}")
                return falhas
            quartic = sum(chi[(x * (x - 1) * (x - y) * (x - z)) % p] for x in range(p))
            predicted = -1 - chi[(y - z) % p] * av[lam]
            if quartic != predicted:
                falhas.append(
                    f"quartica: y={y}, z={z}, lambda={lam}, obtido={quartic}, esperado={predicted}"
                )
                return falhas

    # Lema 2: parametrizacao e somas por fibra.
    seen_pairs: set[tuple[int, int]] = set()
    term_const = 0
    term_av = 0
    fiber_bad = None
    for lam in range(p):
        if lam in (0, 1):
            continue
        fiber_count = 0
        fiber_weight = 0
        fiber_yz_weight = 0
        for y in range(p):
            if y in (0, 1, lam):
                continue
            z = (y * (1 - lam) * inv(y - lam, p)) % p
            if z in (0, 1) or z == y:
                fiber_bad = f"fibra invalida lambda={lam}, y={y}, z={z}"
                break
            back = (y * (1 - z) * inv(y - z, p)) % p
            if back != lam:
                fiber_bad = f"fibra nao volta lambda={lam}, y={y}, z={z}, back={back}"
                break
            if (y, z) in seen_pairs:
                fiber_bad = f"par repetido y={y}, z={z}"
                break
            seen_pairs.add((y, z))
            fiber_count += 1
            fiber_weight += chi[((y - 1) * z * (y - z)) % p]
            fiber_yz_weight += chi[((y - 1) * z) % p]
            term_const += chi[((y - 1) * z * (y - z)) % p]
            term_av += chi[((y - 1) * z) % p] * av[lam]
        if fiber_bad:
            break
        if fiber_count != p - 3:
            fiber_bad = f"tamanho fibra lambda={lam}: {fiber_count} != {p-3}"
            break
        expected_weight = (p - 3) * chi[(1 - lam) % p]
        if fiber_weight != expected_weight:
            fiber_bad = f"peso fibra lambda={lam}: {fiber_weight} != {expected_weight}"
            break
        expected_yz = -chi[(1 - lam) % p] * av[lam]
        if fiber_yz_weight != expected_yz:
            fiber_bad = f"peso yz lambda={lam}: {fiber_yz_weight} != {expected_yz}"
            break
    if fiber_bad:
        falhas.append(fiber_bad)
        return falhas

    expected_pairs = (p - 2) * (p - 3)
    if len(seen_pairs) != expected_pairs:
        falhas.append(f"pares vistos={len(seen_pairs)} != {expected_pairs}")
        return falhas

    const_contribution = -term_const
    av_contribution = -term_av
    expected_av_contribution = sum(chi[(lam - 1) % p] * av[lam] * av[lam] for lam in range(2, p))
    if const_contribution != p - 3:
        falhas.append(f"termo constante={const_contribution} != p-3={p-3}")
    if av_contribution != expected_av_contribution:
        falhas.append(f"termo av={av_contribution} != esperado={expected_av_contribution}")

    # Soma direta restrita de todos os masks G3.
    sums = {mask: 0 for mask in G3_MASKS}
    bitsets = {mask: [i for i in range(9) if mask >> i & 1] for mask in G3_MASKS}
    for x in range(p):
        for y in range(p):
            for z in range(p):
                fs = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                cs = [chi[f % p] for f in fs]
                if 0 in cs:
                    continue
                for mask, bits in bitsets.items():
                    prod = 1
                    for bit in bits:
                        prod *= cs[bit]
                    sums[mask] += prod

    for mask in G3_MASKS:
        if sums[mask] != t5:
            falhas.append(f"{mask_name(mask)}: soma={sums[mask]} != T5={t5}")

    # Conferencia especifica da decomposicao do representante.
    s475_by_decomposition = const_contribution + av_contribution
    if s475_by_decomposition != t5:
        falhas.append(f"decomposicao S475={s475_by_decomposition} != T5={t5}")

    return falhas


def run() -> int:
    print("[AUDITORIA_MONOMIOS_T5_G3]")
    print("hipotese: a orbita G3 do bloco T5 vale T5(p) por fibra de cross-ratio")
    print("arquivo_teorico: teorias/prova_monomios_t5_g3_v1.md")
    print("arquivo_teste: validacoes/auditoria_monomios_t5_g3.py")
    print(f"entrada: p em {PRIMES}; todos os pares (y,z), fibras e soma tripla restrita")
    print("nivel_rigor: R3-candidato")
    print()

    all_ok = True
    for p in PRIMES:
        falhas = audit_prime(p)
        ok = not falhas
        all_ok = all_ok and ok
        print(f"p={p:3d} status={'PASSOU' if ok else 'FALHOU'}")
        for falha in falhas:
            print(f"  falha: {falha}")

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("consequencia: 6/6 monomios G3 = T5(p); bloco 15T5 fechado junto com G1/G2")
    print("limite: escopo p == 1 mod 4; nao trata ainda a contabilidade dos 21 corretivos")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
