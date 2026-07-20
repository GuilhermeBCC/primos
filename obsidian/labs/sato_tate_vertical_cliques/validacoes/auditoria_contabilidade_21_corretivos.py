#!/usr/bin/env python3
"""Auditoria da contabilidade formal dos 21 corretivos sem T5.

Checa de modo independente:

  - as 5 orbitas S3 dos 21 masks corretivos;
  - as somas diretas por Hadamard/contagem de sinais;
  - as decomposicoes dos representantes O1, O3, O4 e O5;
  - a involucao afim O2 = O1;
  - o total agregado -84 - 42u.
"""

from __future__ import annotations

from itertools import permutations
from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101]
FACTORS = ["x", "x-1", "y", "y-1", "z", "z-1", "x-y", "x-z", "y-z"]
ORBIT_REPS = {
    "O1": 223,
    "O2": 239,
    "O3": 463,
    "O4": 471,
    "O5": 491,
}
EXPECTED_SIZES = {"O1": 6, "O2": 6, "O3": 3, "O4": 3, "O5": 3}


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def inv(a: int, p: int) -> int:
    return pow(a % p, p - 2, p)


def representation_odd_even(p: int) -> tuple[int, int]:
    for x in range(isqrt(p) + 1):
        y2 = p - x * x
        y = isqrt(y2)
        if y * y != y2:
            continue
        if x % 2 == 1 and y % 2 == 0:
            return x, y
        if y % 2 == 1 and x % 2 == 0:
            return y, x
    raise ValueError(f"sem representacao p=a^2+b^2 para p={p}")


def factor_expr(name: str, perm: dict[str, str]) -> str:
    if name in ("x", "y", "z"):
        return perm[name]
    if name.endswith("-1") and name[0] in "xyz":
        return f"{perm[name[0]]}-1"
    a, b = name.split("-")
    aa = perm[a]
    bb = perm[b]
    order = {"x": 0, "y": 1, "z": 2}
    return f"{aa}-{bb}" if order[aa] < order[bb] else f"{bb}-{aa}"


def mask_to_factors(mask: int) -> set[str]:
    return {FACTORS[i] for i in range(9) if mask >> i & 1}


def factors_to_mask(factors: set[str]) -> int:
    out = 0
    for factor in factors:
        out |= 1 << FACTORS.index(factor)
    return out


def apply_perm(mask: int, perm_tuple: tuple[str, str, str]) -> int:
    perm = {"x": perm_tuple[0], "y": perm_tuple[1], "z": perm_tuple[2]}
    return factors_to_mask({factor_expr(f, perm) for f in mask_to_factors(mask)})


def orbit(mask: int) -> set[int]:
    return {apply_perm(mask, perm) for perm in permutations(("x", "y", "z"))}


def sign_pattern_counts(p: int, chi: list[int]) -> list[int]:
    counts = [0] * 512
    for x in range(p):
        for y in range(p):
            for z in range(p):
                values = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                pattern = 0
                ok = True
                for i, value in enumerate(values):
                    c = chi[value % p]
                    if c == 0:
                        ok = False
                        break
                    if c == -1:
                        pattern |= 1 << i
                if ok:
                    counts[pattern] += 1
    return counts


def hadamard(values: list[int]) -> list[int]:
    out = values[:]
    step = 1
    while step < len(out):
        for start in range(0, len(out), 2 * step):
            for i in range(start, start + step):
                a = out[i]
                b = out[i + step]
                out[i] = a + b
                out[i + step] = a - b
        step *= 2
    return out


def legendre_traces(p: int, chi: list[int]) -> list[int]:
    return [-sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p)) for v in range(p)]


def rep_o1_decomp(p: int, chi: list[int], av: list[int]) -> tuple[int, int, int]:
    linear = 0
    boundary = 0
    for v in range(2, p):
        av_inv = av[inv(v, p)]
        for t in range(2, p):
            if t == v:
                continue
            outer = chi[(v * t * (1 - v) * (1 - t)) % p]
            complete_inner = -chi[v] * av_inv
            removed_boundary = chi[(t * (1 - t) * (v - t)) % p]
            linear += outer * complete_inner
            boundary -= outer * removed_boundary
    return linear + boundary, linear, boundary


def rep_o3_decomp(p: int, chi: list[int]) -> tuple[int, int, int, int]:
    main = 0
    b0 = 0
    b1 = 0
    for x in range(p):
        for y in range(p):
            outer = chi[(x * (x - 1) * y * (y - 1) * (x - y)) % p]
            if outer == 0:
                continue
            main -= outer
            b0 -= outer * chi[(x * y) % p]
            b1 -= outer * chi[((x - 1) * (y - 1)) % p]
    return main + b0 + b1, main, b0, b1


def rep_o4_decomp(p: int, chi: list[int], av: list[int]) -> tuple[int, int, int]:
    linear = 0
    boundary = 0
    for v in range(2, p):
        c = chi[(v * (1 - v)) % p]
        linear += c * av[v] * (1 + c)
        boundary += c * (1 + chi[(v - 1) % p])
    return linear + boundary, linear, boundary


def affine_complement_mask(mask: int) -> int:
    # t -> 1-t: troca vertices e fixa diferencas, sinais ignorados pois chi(-1)=1.
    out = mask & 0b111000000
    for lo, hi in ((0, 1), (2, 3), (4, 5)):
        if mask >> lo & 1:
            out |= 1 << hi
        if mask >> hi & 1:
            out |= 1 << lo
    return out


def audit_prime(p: int) -> list[str]:
    chi = chi_table(p)
    av = legendre_traces(p, chi)
    a, b = representation_odd_even(p)
    u = a * a - b * b
    expected_orbit = {
        "O1": -24 - 12 * u,
        "O2": -24 - 12 * u,
        "O3": -12 - 6 * u,
        "O4": -12 - 6 * u,
        "O5": -12 - 6 * u,
    }
    expected_rep = {
        "O1": -4 - 2 * u,
        "O2": -4 - 2 * u,
        "O3": -4 - 2 * u,
        "O4": -4 - 2 * u,
        "O5": -4 - 2 * u,
    }
    falhas: list[str] = []

    orbits = {name: orbit(rep) for name, rep in ORBIT_REPS.items()}
    union = set().union(*orbits.values())
    if sum(len(o) for o in orbits.values()) != len(union):
        falhas.append("orbitas nao disjuntas")
    if len(union) != 21:
        falhas.append(f"uniao tem {len(union)} masks, esperado 21")
    for name, part in orbits.items():
        if len(part) != EXPECTED_SIZES[name]:
            falhas.append(f"{name}: tamanho {len(part)} != {EXPECTED_SIZES[name]}")

    monomial_sums = hadamard(sign_pattern_counts(p, chi))
    for name, part in orbits.items():
        value = sum(monomial_sums[mask] for mask in part)
        if value != expected_orbit[name]:
            falhas.append(f"{name}: soma direta {value} != {expected_orbit[name]}")

    # Representantes e decomposicoes.
    reps = {name: monomial_sums[rep] for name, rep in ORBIT_REPS.items()}
    for name, value in reps.items():
        if value != expected_rep[name]:
            falhas.append(f"{name}: representante {value} != {expected_rep[name]}")

    o1_total, o1_linear, o1_boundary = rep_o1_decomp(p, chi, av)
    if (o1_total, o1_linear, o1_boundary) != (expected_rep["O1"], -2 - 2 * u, -2):
        falhas.append(f"O1 decomp {(o1_total, o1_linear, o1_boundary)} falhou")

    o3_total, o3_main, o3_b0, o3_b1 = rep_o3_decomp(p, chi)
    if (o3_total, o3_main, o3_b0, o3_b1) != (expected_rep["O3"], -2 * u, -2, -2):
        falhas.append(f"O3 decomp {(o3_total, o3_main, o3_b0, o3_b1)} falhou")

    o4_total, o4_linear, o4_boundary = rep_o4_decomp(p, chi, av)
    if (o4_total, o4_linear, o4_boundary) != (expected_rep["O4"], -2 - 2 * u, -2):
        falhas.append(f"O4 decomp {(o4_total, o4_linear, o4_boundary)} falhou")

    # O5 usa a mesma decomposicao apos translacao; a soma direta fixa o representante.
    if reps["O5"] != o4_total:
        falhas.append(f"O5 translacao: {reps['O5']} != {o4_total}")

    # O2 e imagem de O1 pela involucao afim simultanea.
    if affine_complement_mask(ORBIT_REPS["O2"]) != ORBIT_REPS["O1"]:
        falhas.append("mask O2 nao vai para O1 pela involucao afim")

    total = sum(sum(monomial_sums[mask] for mask in part) for part in orbits.values())
    if total != -84 - 42 * u:
        falhas.append(f"total 21={total} != {-84 - 42*u}")

    return falhas


def run() -> int:
    print("[AUDITORIA_CONTABILIDADE_21_CORRETIVOS]")
    print("hipotese: os 21 corretivos sem T5 somam -84 - 42u com bordas chi(f)^2 preservadas")
    print("arquivo_teorico: teorias/prova_orbitas_corretivas_21_v1.md")
    print("arquivo_teste: validacoes/auditoria_contabilidade_21_corretivos.py")
    print(f"entrada: p em {PRIMES}; orbitas S3, somas diretas e decomposicoes")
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
    print("consequencia: soma_21_corretivos = -84 - 42u; proximo passo e consolidar S_T5")
    print("limite: escopo p == 1 mod 4; nao trata o complemento dos 512 monomios")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
