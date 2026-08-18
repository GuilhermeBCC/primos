#!/usr/bin/env python3
"""Auditoria da composicao S_T5 = 15T5 - 42u - 84.

Audita independentemente as 36 masks centrais:

  - particao 15 masks T5 + 21 masks corretivas;
  - cobertura das assinaturas (4,3), (5,2), (6,2);
  - cada mask T5 = T5(p);
  - subtotal corretivo = -84 - 42u;
  - total das 36 masks = 15T5 - 42u - 84.
"""

from __future__ import annotations

from math import isqrt


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
T5_MASKS = {
    253, 254, 255, 375, 379, 383, 415, 431, 447,
    475, 478, 487, 493, 502, 505,
}
SIGNATURES = {(4, 3), (5, 2), (6, 2)}


def signature(mask: int) -> tuple[int, int]:
    vertex = sum(1 for bit in range(6) if mask >> bit & 1)
    pair = sum(1 for bit in range(6, 9) if mask >> bit & 1)
    return vertex, pair


def central_masks() -> set[int]:
    return {mask for mask in range(512) if signature(mask) in SIGNATURES}


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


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


def legendre_traces(p: int, chi: list[int]) -> list[int]:
    return [-sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p)) for v in range(p)]


def t5_value(p: int, chi: list[int]) -> int:
    av = legendre_traces(p, chi)
    return sum(chi[v] * av[v] * av[v] for v in range(2, p)) + p - 3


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


def audit_partition() -> list[str]:
    falhas: list[str] = []
    central = central_masks()
    corrective = central - T5_MASKS
    if len(central) != 36:
        falhas.append(f"central tem {len(central)} masks, esperado 36")
    if len(T5_MASKS) != 15:
        falhas.append(f"T5 tem {len(T5_MASKS)} masks, esperado 15")
    if len(corrective) != 21:
        falhas.append(f"corretivos tem {len(corrective)} masks, esperado 21")
    if T5_MASKS - central:
        falhas.append(f"T5 fora do central: {sorted(T5_MASKS - central)}")
    if T5_MASKS & corrective:
        falhas.append("particao nao disjunta")
    return falhas


def audit_prime(p: int) -> list[str]:
    chi = chi_table(p)
    sums = hadamard(sign_pattern_counts(p, chi))
    central = central_masks()
    corrective = central - T5_MASKS
    t5 = t5_value(p, chi)
    a, b = representation_odd_even(p)
    u = a * a - b * b

    falhas: list[str] = []
    bad_t5 = [mask for mask in sorted(T5_MASKS) if sums[mask] != t5]
    if bad_t5:
        falhas.append(f"{len(bad_t5)} masks T5 != T5: {bad_t5[:5]}")

    subtotal_t5 = sum(sums[mask] for mask in T5_MASKS)
    subtotal_corr = sum(sums[mask] for mask in corrective)
    total = sum(sums[mask] for mask in central)
    expected_corr = -84 - 42 * u
    expected_total = 15 * t5 + expected_corr

    if subtotal_t5 != 15 * t5:
        falhas.append(f"subtotal T5 {subtotal_t5} != {15*t5}")
    if subtotal_corr != expected_corr:
        falhas.append(f"subtotal corretivo {subtotal_corr} != {expected_corr}")
    if total != expected_total:
        falhas.append(f"total {total} != {expected_total}")
    if total != subtotal_t5 + subtotal_corr:
        falhas.append("total nao soma subtotais")
    return falhas


def run() -> int:
    print("[AUDITORIA_ST5_36_MONOMIOS]")
    print("hipotese: as 36 masks centrais somam S_T5 = 15T5 - 42u - 84")
    print("arquivo_teorico: teorias/prova_ST5_36_monomios_v1.md")
    print("arquivo_teste: validacoes/auditoria_ST5_36_monomios.py")
    print(f"entrada: p em {PRIMES}; 36 masks das assinaturas (4,3),(5,2),(6,2)")
    print("nivel_rigor: R3-candidato")
    print()

    falhas_particao = audit_partition()
    print("[particao]")
    print("status=PASSOU" if not falhas_particao else "status=FALHOU")
    for falha in falhas_particao:
        print(f"  falha: {falha}")
    print()

    all_ok = not falhas_particao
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
    print("consequencia: S_T5 = 15T5 - 42u - 84 nas 36 masks centrais")
    print("limite: nao audita o complemento dos 512 monomios")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
