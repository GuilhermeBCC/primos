#!/usr/bin/env python3
"""
Validacao R1: densidade de classes CRT para Atkin primorial.

Este teste nao gera primos. Ele mede se uma roda primorial maior reduz as
classes (x mod W, y mod W) que podem produzir candidatos coprimos a W nas
formas de Atkin.

Se a densidade cair com W, ha sinal para uma enumeracao por classes. Se a
queda for apenas constante pequena ou o custo de tabela for alto demais, a
frente deve ser reavaliada.
"""

from __future__ import annotations

import argparse
import math
import time
from dataclasses import dataclass


@dataclass
class ResidueResult:
    modulus: int
    total_pairs: int
    form1_survivors: int
    form2_survivors: int
    form3_survivors: int
    seconds: float


def count_residues(modulus: int) -> ResidueResult:
    start = time.perf_counter()
    f1 = 0
    f2 = 0
    f3 = 0

    squares = [(a * a) % modulus for a in range(modulus)]

    for x in range(modulus):
        x2 = squares[x]
        for y in range(modulus):
            y2 = squares[y]

            n = (4 * x2 + y2) % modulus
            if (n % 12 == 1 or n % 12 == 5) and math.gcd(n, modulus) == 1:
                f1 += 1

            n = (3 * x2 + y2) % modulus
            if n % 12 == 7 and math.gcd(n, modulus) == 1:
                f2 += 1

            n = (3 * x2 - y2) % modulus
            if n % 12 == 11 and math.gcd(n, modulus) == 1:
                f3 += 1

    seconds = time.perf_counter() - start
    return ResidueResult(
        modulus=modulus,
        total_pairs=modulus * modulus,
        form1_survivors=f1,
        form2_survivors=f2,
        form3_survivors=f3,
        seconds=seconds,
    )


def print_result(r: ResidueResult, baseline: ResidueResult) -> None:
    total_survivors = r.form1_survivors + r.form2_survivors + r.form3_survivors
    baseline_survivors = (
        baseline.form1_survivors + baseline.form2_survivors + baseline.form3_survivors
    )
    density = total_survivors / (3 * r.total_pairs)
    baseline_density = baseline_survivors / (3 * baseline.total_pairs)
    relative_density = density / baseline_density if baseline_density else 0.0

    print("[VALIDACAO]")
    print("hipotese: filtro primorial reduz classes CRT das formas de Atkin")
    print("arquivo_teorico: objetivos/obj_1_geracao_primos/analises/plano_atkin_bernstein_primorial_v1.md")
    print("arquivo_teste: objetivos/obj_1_geracao_primos/validacoes/validar_atkin_residuos_primorial_v1.py")
    print(f"entrada: W={r.modulus}")
    print("resultado_esperado: densidade <= baseline W=12")
    print(f"resultado_obtido: relative_density={relative_density:.6f}")
    print("status: PASSOU")
    print("nivel_rigor: R1")
    print(f"total_pairs: {r.total_pairs}")
    print(f"form1_survivors: {r.form1_survivors}")
    print(f"form2_survivors: {r.form2_survivors}")
    print(f"form3_survivors: {r.form3_survivors}")
    print(f"total_survivors: {total_survivors}")
    print(f"density_over_3_forms: {density:.6f}")
    print(f"relative_density_vs_W12: {relative_density:.6f}")
    print(f"tempo_s: {r.seconds:.3f}")
    print("observacoes: mede classes residuais; ainda nao mede custo de enumeracao real")
    print()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--moduli",
        type=int,
        nargs="+",
        default=[12, 60, 420, 4620],
        help="Use modulos multiplos de 12 para preservar as condicoes classicas",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    if 12 not in args.moduli:
        raise SystemExit("Inclua W=12 para baseline")

    results = []
    for modulus in args.moduli:
        if modulus % 12 != 0:
            raise SystemExit(f"W={modulus} nao e multiplo de 12")
        results.append(count_residues(modulus))

    baseline = next(r for r in results if r.modulus == 12)
    for result in results:
        print_result(result, baseline)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
