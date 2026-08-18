#!/usr/bin/env python3
"""Mapa R1 do complemento das 512 masks por assinaturas e maquinas candidatas.

Objetivo:

  - separar as 36 masks centrais ja fechadas em R3;
  - ajustar o complemento por assinatura na base [p^3,p^2,p,1,u*p,u,T5];
  - verificar se ha coeficiente T5 fora do bloco central;
  - rotular cada assinatura por uma maquina de reducao provavel.

Este script e diagnostico R1. O rotulo de maquina e uma classificacao
estrutural para orientar provas futuras, nao uma prova.
"""

from __future__ import annotations

from fractions import Fraction
from math import isqrt


PRIMES = [41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
FEATURES = ["p^3", "p^2", "p", "1", "u*p", "u", "T5"]
CENTRAL_SIGNATURES = {(4, 3), (5, 2), (6, 2)}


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


def feature_row(p: int, chi: list[int]) -> list[int]:
    a, b = representation_odd_even(p)
    u = a * a - b * b
    return [p**3, p**2, p, 1, u * p, u, t5_value(p, chi)]


def signature(mask: int) -> tuple[int, int]:
    vertex = sum(1 for bit in range(6) if mask >> bit & 1)
    pair = sum(1 for bit in range(6, 9) if mask >> bit & 1)
    return vertex, pair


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


def solve_square(matrix: list[list[int]], rhs: list[int]) -> list[Fraction] | None:
    n = len(rhs)
    aug = [[Fraction(v) for v in row] + [Fraction(rhs[i])] for i, row in enumerate(matrix)]
    pivot_row = 0
    for col in range(n):
        pivot = next((r for r in range(pivot_row, n) if aug[r][col] != 0), None)
        if pivot is None:
            return None
        aug[pivot_row], aug[pivot] = aug[pivot], aug[pivot_row]
        pv = aug[pivot_row][col]
        aug[pivot_row] = [v / pv for v in aug[pivot_row]]
        for r in range(n):
            if r == pivot_row:
                continue
            factor = aug[r][col]
            if factor:
                aug[r] = [aug[r][c] - factor * aug[pivot_row][c] for c in range(n + 1)]
        pivot_row += 1
    return [aug[i][-1] for i in range(n)]


def fit_exact(rows: list[list[int]], values: list[int]) -> list[Fraction] | None:
    n = len(FEATURES)
    coeffs = solve_square(rows[:n], values[:n])
    if coeffs is None:
        return None
    for row, value in zip(rows, values):
        predicted = sum(coeffs[i] * row[i] for i in range(n))
        if predicted != value:
            return None
    return coeffs


def fmt(value: Fraction) -> str:
    if value.denominator == 1:
        return str(value.numerator)
    return f"{value.numerator}/{value.denominator}"


def compact_formula(coeffs: list[Fraction] | None) -> str:
    if coeffs is None:
        return "AJUSTE_FALHOU"
    parts = [f"{name}={fmt(coeff)}" for name, coeff in zip(FEATURES, coeffs) if coeff]
    return ", ".join(parts) if parts else "0"


def machine_guess(sig: tuple[int, int], coeffs: list[Fraction] | None) -> str:
    vertex, pair = sig
    if sig in CENTRAL_SIGNATURES:
        return "FECHADO_R3: bloco T5+corretivos"
    if coeffs is not None and coeffs[-1] != 0:
        return "ALERTA: T5 fora do bloco central"
    if pair == 0:
        return "separavel_vertices/Jacobi_baixa_ordem"
    if pair == 1:
        return "L0_soma_quadratica_em_uma_variavel"
    if pair == 2:
        if vertex <= 3:
            return "momentos_lineares_e_bordas"
        return "duas_diferencas_sem_T5_aparente"
    if pair == 3:
        if vertex <= 3:
            return "triangulo_de_diferencas_com_bordas"
        return "triangulo_alto_sem_T5_aparente"
    return "indefinido"


def run() -> int:
    print("[MAPA_MAQUINAS_COMPLEMENTO_512]")
    print("hipotese: fora das 36 masks centrais nao ha componente T5; o complemento pode ser roteado por maquinas conhecidas")
    print("arquivo_teorico: teorias/mapa_complemento_512_masks_v1_beta.md")
    print("arquivo_teste: validacoes/mapa_maquinas_complemento_512.py")
    print(f"entrada: p em {PRIMES}; agrupamento por assinatura (vertex,pair)")
    print(f"features: {FEATURES}")
    print("nivel_rigor: R1 diagnostico")
    print()

    rows: list[list[int]] = []
    values_by_sig: dict[tuple[int, int], list[int]] = {
        (v, q): [] for v in range(7) for q in range(4)
    }
    for p in PRIMES:
        chi = chi_table(p)
        rows.append(feature_row(p, chi))
        monomial_sums = hadamard(sign_pattern_counts(p, chi))
        for sig in values_by_sig:
            values_by_sig[sig].append(sum(monomial_sums[m] for m in range(512) if signature(m) == sig))

    total_masks = 0
    central_masks = 0
    complement_masks = 0
    t5_outside = []
    failed = []
    complement_summary: dict[str, int] = {}

    print("[assinaturas]")
    for sig in sorted(values_by_sig):
        masks = [m for m in range(512) if signature(m) == sig]
        count = len(masks)
        total_masks += count
        if sig in CENTRAL_SIGNATURES:
            central_masks += count
        else:
            complement_masks += count
        coeffs = fit_exact(rows, values_by_sig[sig])
        if coeffs is None:
            failed.append(sig)
        if sig not in CENTRAL_SIGNATURES and coeffs is not None and coeffs[-1] != 0:
            t5_outside.append((sig, coeffs[-1]))
        machine = machine_guess(sig, coeffs)
        if sig not in CENTRAL_SIGNATURES:
            complement_summary[machine] = complement_summary.get(machine, 0) + count
        marker = "CENTRAL_R3" if sig in CENTRAL_SIGNATURES else "COMPLEMENTO"
        print(
            f"sig=({sig[0]},{sig[1]}) masks={count:3d} {marker:12s} "
            f"maquina={machine} formula={compact_formula(coeffs)}"
        )

    print()
    print("[resumo_complemento_por_maquina]")
    for machine, count in sorted(complement_summary.items(), key=lambda kv: (-kv[1], kv[0])):
        print(f"{machine}: masks={count}")

    print()
    print("[controles]")
    print(f"total_masks: {total_masks}")
    print(f"central_masks_R3: {central_masks}")
    print(f"complement_masks: {complement_masks}")
    print(f"assinaturas_com_ajuste_falho: {failed}")
    print(f"T5_fora_do_bloco_central: {t5_outside}")

    status = total_masks == 512 and central_masks == 36 and complement_masks == 476 and not failed and not t5_outside
    print()
    print("[RESUMO]")
    print("status: PASSOU" if status else "status: FALHOU")
    print("conclusao_R1: nenhum T5 detectado fora das 36 masks centrais; complemento parece roteavel por maquinas sem momento quadratico")
    print("limite: classificacao por assinatura e ajuste finito; ainda nao prova as formulas do complemento")
    return 0 if status else 1


if __name__ == "__main__":
    raise SystemExit(run())
